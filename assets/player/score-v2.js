import { expandMeasures } from './structure.js';

import { resolvePositions } from './positions.js';

const bad = (path, message) => {
  throw Error(`${path}: ${message}`);
};

const obj = (v, path, keys) => {
  if (!v || typeof v !== 'object' || Array.isArray(v)) bad(path, 'objeto obrigatório');
  for (const k of Object.keys(v))
    if (!keys.includes(k)) bad(path + '.' + k, 'campo desconhecido no formato v2');
};

const num = (v, lo, hi, path, whole = false) => {
  if (!Number.isFinite(v) || v < lo || v > hi || (whole && !Number.isInteger(v)))
    bad(path, `valor ${whole ? 'inteiro ' : ''}entre ${lo} e ${hi}`);
  return v;
};

const str = (v, path, max = 160) => {
  if (typeof v !== 'string' || !v.trim() || v.length > max)
    bad(path, 'texto obrigatório ou longo demais');
  return v;
};

const list = (v, path, max, empty = false) => {
  if (!Array.isArray(v) || (!empty && !v.length) || v.length > max)
    bad(path, `lista ${empty ? 'de 0' : 'de 1'} a ${max} itens`);
  return v;
};

const identity = (v, path, set) => {
  str(v, path, 120);
  if (set.has(v)) bad(path, 'identidade repetida');
  set.add(v);
};

const meter = (v, path) => {
  if (!Array.isArray(v) || v.length !== 2 || ![1, 2, 4, 8, 16, 32].includes(v[1]))
    bad(path, 'compasso inválido');
  num(v[0], 1, 32, path, true);
};

export const TECHNIQUES = [
  'tieFrom',
  'legato',
  'slide',
  'bend',
  'vibrato',
  'harmonic',
  'palmMute',
  'dead',
  'letRing',
  'tap',
];

function techniques(t, n, instrument, path) {
  if (t === undefined) return {};

  obj(t, path, TECHNIQUES);

  for (const key of ['palmMute', 'dead', 'letRing', 'tap'])
    if (t[key] !== undefined && typeof t[key] !== 'boolean')
      bad(path + '.' + key, 'use true/false');

  if (t.tieFrom !== undefined) str(t.tieFrom, path + '.tieFrom', 120);

  if (t.legato) {
    obj(t.legato, path + '.legato', ['from', 'kind']);
    str(t.legato.from, path + '.legato.from', 120);
    if (!['hammer-on', 'pull-off', 'tapping', 'slide'].includes(t.legato.kind))
      bad(path + '.legato', 'técnica de ligado inválida');
  }

  if (t.slide) {
    obj(t.slide, path + '.slide', ['toFret', 'offset', 'duration']);
    num(t.slide.toFret, 0, instrument.frets - instrument.capo, path + '.slide.toFret', true);
    num(t.slide.offset ?? 0, 0, n.duration - 1, path + '.slide.offset', true);
    num(t.slide.duration, 1, n.duration - (t.slide.offset ?? 0), path + '.slide.duration', true);
  }

  if (t.bend) {
    list(t.bend, path + '.bend', 64);
    let previous = -1;

    t.bend.forEach((p, i) => {
      obj(p, path + '.bend', ['offset', 'semitones']);
      num(p.offset, 0, n.duration, path + '.bend.offset', true);
      num(p.semitones, -12, 24, path + '.bend.semitones');
      if (p.offset <= previous) bad(path + '.bend', 'pontos precisam ser crescentes');
      previous = p.offset;
    });

    if (t.bend[0].offset !== 0)
      bad(path + '.bend', 'comece no offset zero; inclua o retorno explicitamente');
  }

  if (t.vibrato) {
    obj(t.vibrato, path + '.vibrato', ['rate', 'depth', 'delay']);
    num(t.vibrato.rate, 1, 12, path + '.vibrato.rate');
    num(t.vibrato.depth, 1, 200, path + '.vibrato.depth');
    num(t.vibrato.delay ?? 0, 0, n.duration - 1, path + '.vibrato.delay', true);
  }

  if (t.harmonic) {
    obj(t.harmonic, path + '.harmonic', ['kind', 'partial', 'touchFret']);
    if (!['natural', 'artificial'].includes(t.harmonic.kind))
      bad(path + '.harmonic', 'use natural/artificial');
    num(t.harmonic.partial, 2, 8, path + '.harmonic.partial', true);
    if (t.harmonic.touchFret !== undefined)
      num(t.harmonic.touchFret, 0, 36, path + '.harmonic.touchFret');
  }

  return structuredClone(t);
}

export function parseScoreV2(data) {
  obj(data, 'música', [
    'format',
    'version',
    'title',
    'artist',
    'ticksPerQuarter',
    'duration',
    'instruments',
    'tracks',
    'tempos',
    'measures',
    'sections',
    'swing',
    'fermatas',
    'reference',
    'provenance',
    'review',
  ]);

  if (data.format !== 'myguitar-score' || data.version !== 2)
    bad('format/version', 'use myguitar-score versão 2');

  str(data.title, 'title');
  if (data.artist !== undefined) str(data.artist, 'artist');

  const ppq = num(data.ticksPerQuarter, 24, 9600, 'ticksPerQuarter', true);

  num(data.duration, 1, ppq * 30000, 'duration', true);

  const doc = structuredClone(data),
    ids = new Set(),
    instruments = new Map();
  for (const key of ['reference', 'provenance'])
    if (
      doc[key] !== undefined &&
      (!doc[key] || typeof doc[key] !== 'object' || Array.isArray(doc[key]))
    )
      bad(key, 'objeto obrigatório');
  if (doc.reference) {
    const ref = doc.reference;
    if (ref.offset !== undefined) num(ref.offset, 0, 86400, 'reference.offset');
    if (ref.anchors !== undefined) {
      list(ref.anchors, 'reference.anchors', 512, true);
      let previousTick = -1,
        previousSeconds = -1;
      for (const anchor of ref.anchors) {
        obj(anchor, 'reference.anchor', ['tick', 'seconds']);
        num(anchor.tick, 0, Number.MAX_SAFE_INTEGER, 'reference.anchor.tick', true);
        num(anchor.seconds, 0, 86400, 'reference.anchor.seconds');
        if (anchor.tick <= previousTick || anchor.seconds <= previousSeconds)
          bad('reference.anchors', 'marcas precisam avançar em ticks e segundos');
        previousTick = anchor.tick;
        previousSeconds = anchor.seconds;
      }
    }
  }

  list(doc.instruments, 'instruments', 16).forEach((instrument, index) => {
    const path = `instruments[${index}]`;

    obj(instrument, path, ['id', 'name', 'type', 'tuning', 'capo', 'frets', 'courses']);
    identity(instrument.id, path + '.id', ids);
    str(instrument.name, path + '.name');

    if (!['acoustic', 'nylon', 'electric', 'bass', 'percussion'].includes(instrument.type))
      bad(path + '.type', 'instrumento não suportado');

    instrument.capo = num(instrument.capo ?? 0, 0, 12, path + '.capo', true);
    instrument.frets = num(instrument.frets ?? 24, instrument.capo, 36, path + '.frets', true);

    if (instrument.type === 'percussion') instrument.tuning ??= [];
    else {
      list(instrument.tuning, path + '.tuning', 12);
      if (instrument.tuning.length < 4) bad(path + '.tuning', 'instrumentos de 4 a 12 cordas');
      instrument.tuning.forEach((pitch, i) => num(pitch, 12, 100, path + `.tuning[${i}]`, true));
    }

    if (instrument.courses) {
      list(instrument.courses, path + '.courses', 12);
      const seen = new Set();
      instrument.courses.forEach((course) =>
        list(course, path + '.course', 3).forEach((s) => {
          num(s, 1, instrument.tuning.length, path + '.course.string', true);
          if (seen.has(s)) bad(path + '.courses', 'corda em mais de um curso');
          seen.add(s);
        }),
      );
    }

    instruments.set(instrument.id, instrument);
  });

  list(doc.tempos, 'tempos', 1000).forEach((tempo, index) => {
    obj(tempo, 'tempo', ['tick', 'bpm', 'endTick', 'endBpm']);
    num(tempo.tick, 0, doc.duration - 1, 'tempo.tick', true);
    num(tempo.bpm, 20, 300, 'tempo.bpm');

    if ((index === 0 && tempo.tick !== 0) || (index && tempo.tick <= doc.tempos[index - 1].tick))
      bad('tempos', 'comece em zero e ordene sem duplicatas');

    if (tempo.endTick !== undefined) {
      num(tempo.endTick, tempo.tick + 1, doc.duration, 'tempo.endTick', true);
      num(tempo.endBpm, 20, 300, 'tempo.endBpm');
      if (doc.tempos[index + 1] && tempo.endTick > doc.tempos[index + 1].tick)
        bad('tempo', 'rampas não podem sobrepor a mudança seguinte');
    } else if (tempo.endBpm !== undefined) bad('tempo.endBpm', 'informe endTick');
  });

  doc.measures ??= [{ id: 'm1', start: 0, duration: doc.duration, meter: [4, 4], free: true }];

  const measureIds = new Set();
  let cursor = 0;

  list(doc.measures, 'measures', 20000).forEach((m, index) => {
    const path = `measures[${index}]`;
    obj(m, path, [
      'id',
      'start',
      'duration',
      'meter',
      'groups',
      'pickup',
      'free',
      'repeatStart',
      'repeatEnd',
      'ending',
      'marker',
      'jump',
      'fine',
    ]);
    identity(m.id, path + '.id', measureIds);

    num(m.start, 0, doc.duration - 1, path + '.start', true);
    num(m.duration, 1, doc.duration - m.start, path + '.duration', true);
    if (m.start !== cursor) bad(path, 'compassos devem cobrir a música sem lacunas');
    cursor += m.duration;

    meter(m.meter, path + '.meter');
    const full = (ppq * 4 * m.meter[0]) / m.meter[1];
    if (m.duration !== full && !m.free && !(m.pickup && m.duration < full))
      bad(path, 'duração difere do compasso; anacruse exige pickup');

    m.groups ??= [m.meter[0]];
    list(m.groups, path + '.groups', 32);
    m.groups.forEach((g) => num(g, 1, 32, path + '.group', true));
    if (m.groups.reduce((a, b) => a + b, 0) !== m.meter[0])
      bad(path + '.groups', 'a soma deve corresponder ao numerador');

    if (m.repeatEnd !== undefined) num(m.repeatEnd, 2, 16, path + '.repeatEnd', true);

    if (m.ending) {
      list(m.ending, path + '.ending', 16);
      m.ending.forEach((p) => num(p, 1, 16, path + '.ending.pass', true));
    }

    if (m.marker !== undefined) str(m.marker, path + '.marker', 80);

    if (m.fine !== undefined && !['always', 'afterJump'].includes(m.fine))
      bad(path + '.fine', 'use always/afterJump');

    if (m.jump) {
      obj(m.jump, path + '.jump', ['target', 'condition', 'times', 'al', 'requires']);
      str(m.jump.target, path + '.jump.target', 120);
      if (m.jump.condition !== undefined && !['always', 'afterJump'].includes(m.jump.condition))
        bad(path + '.jump.condition', 'condição inválida');
      num(m.jump.times ?? 1, 1, 4, path + '.jump.times', true);
      if (m.jump.al !== undefined && !['none', 'fine', 'coda', 'doubleCoda'].includes(m.jump.al))
        bad(path + '.jump.al', 'destino de navegação inválido');
      if (
        m.jump.requires !== undefined &&
        !['fine', 'coda', 'doubleCoda'].includes(m.jump.requires)
      )
        bad(path + '.jump.requires', 'condição de navegação inválida');
    }
  });

  if (cursor !== doc.duration) bad('measures', 'o fim do último compasso deve ser duration');

  doc.swing ??= [];
  list(doc.swing, 'swing', 500, true).forEach((s, i) => {
    obj(s, 'swing', ['tick', 'unit', 'ratio']);
    num(s.tick, 0, doc.duration - 1, 'swing.tick', true);
    num(s.unit, 2, ppq * 8, 'swing.unit', true);
    num(s.ratio, 0.5, 0.8, 'swing.ratio');
    if (i && s.tick <= doc.swing[i - 1].tick) bad('swing', 'ordene sem duplicatas');
  });

  doc.fermatas ??= [];
  list(doc.fermatas, 'fermatas', 500, true).forEach((f) => {
    obj(f, 'fermata', ['tick', 'extraTicks']);
    num(f.tick, 1, doc.duration, 'fermata.tick', true);
    num(f.extraTicks, 1, ppq * 32, 'fermata.extraTicks', true);
  });

  doc.sections ??= [];
  list(doc.sections, 'sections', 500, true).forEach((s) => {
    obj(s, 'section', ['name', 'start', 'end']);
    str(s.name, 'section.name', 80);
    num(s.start, 0, doc.duration - 1, 'section.start', true);
    num(s.end, s.start + 1, doc.duration, 'section.end', true);
  });

  if (doc.review !== undefined) {
    list(doc.review, 'review', 10000, true);
    for (const issue of doc.review) {
      if (!issue || typeof issue !== 'object') bad('review', 'objeto obrigatório');
      str(issue.message, 'review.message', 2000);
    }
  }

  const issues = [],
    eventIds = new Set(),
    trackIds = new Set();
  let eventCount = 0;

  list(doc.tracks, 'tracks', 16).forEach((track, ti) => {
    const path = `tracks[${ti}]`;
    obj(track, path, [
      'id',
      'name',
      'instrumentId',
      'role',
      'volume',
      'pan',
      'muted',
      'solo',
      'voices',
    ]);
    identity(track.id, path + '.id', trackIds);
    str(track.name, path + '.name');

    const instrument = instruments.get(track.instrumentId);
    if (!instrument) bad(path + '.instrumentId', 'instrumento inexistente');
    track.volume = num(track.volume ?? 0.8, 0, 1, path + '.volume');
    track.pan = num(track.pan ?? 0, -1, 1, path + '.pan');

    for (const key of ['muted', 'solo'])
      if (track[key] !== undefined && typeof track[key] !== 'boolean')
        bad(path + '.' + key, 'use true/false');

    if (
      track.role !== undefined &&
      !['melody', 'accompaniment', 'bass', 'percussion', 'other'].includes(track.role)
    )
      bad(path + '.role', 'papel inválido');

    const voiceIds = new Set();
    list(track.voices, path + '.voices', 8).forEach((voice, vi) => {
      obj(voice, path + '.voice', ['id', 'name', 'events']);
      identity(voice.id, path + '.voice.id', voiceIds);
      if (voice.name !== undefined) str(voice.name, path + '.voice.name');

      list(voice.events, path + '.events', 30000, true).forEach((event, ei) => {
        const p = path + `.voices[${vi}].events[${ei}]`;
        obj(event, p, [
          'id',
          'type',
          'tick',
          'duration',
          'string',
          'fret',
          'pitch',
          'velocity',
          'finger',
          'leftFinger',
          'techniques',
          'stroke',
          'muteStrings',
          'label',
          'confidence',
          'reviewed',
          'positionSuggested',
          'unplayable',
        ]);
        identity(event.id, p + '.id', eventIds);

        if (++eventCount > 30000) bad('events', 'limite de 30.000 eventos no documento');

        if (!['note', 'rest', 'percussion'].includes(event.type))
          bad(p + '.type', 'use note/rest/percussion');

        num(event.tick, 0, doc.duration - 1, p + '.tick', true);
        num(event.duration, 1, doc.duration - event.tick, p + '.duration', true);
        event.velocity = num(event.velocity ?? 0.7, 0.01, 1, p + '.velocity');

        if (event.label !== undefined) str(event.label, p + '.label', 160);
        if (event.confidence !== undefined) num(event.confidence, 0, 1, p + '.confidence');
        for (const key of ['reviewed', 'positionSuggested', 'unplayable'])
          if (event[key] !== undefined && typeof event[key] !== 'boolean')
            bad(p + '.' + key, 'use true/false');

        if (event.type === 'note') {
          if (instrument.type === 'percussion') bad(p, 'nota exige instrumento afinado');

          if ((event.string === undefined) !== (event.fret === undefined))
            bad(p, 'informe corda e casa juntas');

          if (event.string !== undefined) {
            num(event.string, 1, instrument.tuning.length, p + '.string', true);
            num(event.fret, 0, instrument.frets - instrument.capo, p + '.fret', true);
          }

          if (event.pitch !== undefined) num(event.pitch, 0, 127, p + '.pitch');
          else if (event.string === undefined) bad(p, 'informe pitch ou posição');

          if (event.finger !== undefined && !['p', 'i', 'm', 'a', 'c', 't'].includes(event.finger))
            bad(p + '.finger', 'dedo inválido');

          if (event.leftFinger !== undefined) num(event.leftFinger, 0, 4, p + '.leftFinger', true);
          event.techniques = techniques(event.techniques, event, instrument, p + '.techniques');

          if (event.string === undefined && event.techniques.harmonic)
            bad(
              p,
              'harmônico exige corda e posição explícitas; a altura sozinha não identifica o nó',
            );

          if (event.string !== undefined) {
            const fundamental =
              instrument.tuning[instrument.tuning.length - event.string] +
              instrument.capo +
              event.fret;

            const natural = event.techniques.harmonic?.kind === 'natural';

            const expected =
              (natural
                ? instrument.tuning[instrument.tuning.length - event.string] + instrument.capo
                : fundamental) +
              12 * Math.log2(event.techniques.harmonic?.partial ?? 1) +
              (event.techniques.bend?.[0].semitones ?? 0);

            if (event.pitch === undefined) event.pitch = num(expected, 0, 127, p + '.pitch');
            else if (Math.abs(event.pitch - expected) > 0.05)
              bad(
                p + '.pitch',
                'altura não corresponde à posição e técnica; corrija pitch ou a técnica',
              );
          }
        } else if (event.type === 'percussion') {
          if (
            !['body', 'thumb', 'slap', 'muted-strum', 'kick', 'snare', 'hat'].includes(event.stroke)
          )
            bad(p + '.stroke', 'golpe não suportado');

          event.muteStrings ??= [];
          list(event.muteStrings, p + '.muteStrings', 12, true).forEach((s) =>
            num(s, 1, instrument.tuning.length || 12, p + '.muteStrings.string', true),
          );
        } else if (
          ['string', 'fret', 'pitch', 'techniques', 'stroke'].some((k) => event[k] !== undefined)
        )
          bad(p, 'pausa não contém execução');
      });
    });

    const all = track.voices.flatMap((v) => v.events);
    issues.push(
      ...resolvePositions(all, instrument).issues.map((issue) => ({ ...issue, trackId: track.id })),
    );

    const byId = new Map(all.map((e) => [e.id, e]));

    for (const n of all.filter((e) => e.type === 'note')) {
      const link = n.techniques.tieFrom || n.techniques.legato?.from;
      if (n.techniques.tieFrom && n.techniques.legato)
        bad(n.id, 'use sustentação ou ligado, sem duas origens simultâneas');

      if (!link) continue;
      const previous = byId.get(link);

      if (
        !previous ||
        previous.type !== 'note' ||
        previous.tick + previous.duration !== n.tick ||
        previous.string !== n.string
      )
        bad(n.id, 'sustentação/ligado exige nota anterior contígua na mesma corda e pista');

      const previousEndPitch =
        previous.pitch -
        (previous.techniques.bend?.[0]?.semitones ?? 0) +
        (previous.techniques.bend?.at(-1)?.semitones ?? 0) +
        (previous.techniques.slide ? previous.techniques.slide.toFret - previous.fret : 0);
      if (n.techniques.tieFrom && Math.abs(n.pitch - previousEndPitch) > 0.01)
        bad(n.id, 'ligadura de sustentação precisa da mesma altura');

      if (
        (n.techniques.legato?.kind === 'hammer-on' && n.fret <= previous.fret) ||
        (n.techniques.legato?.kind === 'pull-off' && n.fret >= previous.fret)
      )
        bad(n.id, 'direção do ligado não corresponde às casas');
    }

    const ends = new Map();

    for (const n of all
      .filter((e) => e.type === 'note' && !e.unplayable)
      .sort((a, b) => a.tick - b.tick)) {
      if (n.tick < (ends.get(n.string) ?? -1))
        bad(
          n.id,
          'sobreposição na mesma corda deste instrumento; use outra posição ou encerre a anterior',
        );

      ends.set(n.string, n.tick + n.duration);
    }
  });

  // Empty voices are valid editor drafts. The transport refuses silent playback.

  return compileScoreV2(doc, issues);
}

export function tempoAt(tempos, tick) {
  let lo = 0,
    hi = tempos.length;

  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (tempos[mid].tick <= tick) lo = mid + 1;
    else hi = mid;
  }

  const tempo = tempos[Math.max(0, lo - 1)];

  if (tempo.endTick !== undefined && tick < tempo.endTick)
    return (
      tempo.bpm + ((tempo.endBpm - tempo.bpm) * (tick - tempo.tick)) / (tempo.endTick - tempo.tick)
    );

  return tempo.endBpm ?? tempo.bpm;
}

export function compileScoreV2(document, issues = []) {
  const path = expandMeasures(document.measures),
    notes = [],
    events = [],
    percussion = [],
    tempos = [],
    swing = [],
    fermatas = [],
    sections = [],
    lastSections = new Map();

  const buckets = document.measures.map(() => []);

  for (const track of document.tracks)
    for (const voice of track.voices)
      for (const raw of voice.events) {
        let lo = 0,
          hi = document.measures.length;
        while (lo < hi) {
          const mid = (lo + hi) >> 1;
          if (document.measures[mid].start <= raw.tick) lo = mid + 1;
          else hi = mid;
        }
        buckets[Math.max(0, lo - 1)].push({ track, voice, raw });
      }

  let eventNumber = 0;

  for (const measure of path.measures) {
    const rawStart = measure.sourceStart,
      rawEnd = rawStart + measure.duration;

    const knots = [
      ...new Set([
        rawStart,
        ...document.tempos.flatMap((t) =>
          [t.tick, t.endTick].filter((x) => x > rawStart && x < rawEnd),
        ),
        rawEnd,
      ]),
    ].sort((a, b) => a - b);

    for (let i = 0; i < knots.length - 1; i++) {
      const start = knots[i],
        end = knots[i + 1],
        a = tempoAt(document.tempos, start),
        b = tempoAt(document.tempos, end - 1e-7);

      tempos.push({
        tick: measure.start + start - rawStart,
        bpm: a,
        ...(Math.abs(a - b) > 0.00001
          ? { endTick: measure.start + end - rawStart, endBpm: b }
          : {}),
      });
    }

    const selectedSwing = document.swing.filter((s) => s.tick <= rawStart).at(-1);

    if (selectedSwing) swing.push({ ...selectedSwing, tick: measure.start });

    for (const s of document.swing.filter((s) => s.tick > rawStart && s.tick < rawEnd))
      swing.push({ ...s, tick: measure.start + s.tick - rawStart });

    for (const f of document.fermatas.filter((f) => f.tick > rawStart && f.tick <= rawEnd))
      fermatas.push({ ...f, tick: measure.start + f.tick - rawStart });

    document.sections.forEach((section, index) => {
      const start = Math.max(rawStart, section.start),
        end = Math.min(rawEnd, section.end);
      if (start >= end) return;
      const name = section.name + (measure.pass > 1 ? ` · volta ${measure.pass}` : ''),
        key = `${index}:${measure.pass}`;
      const performedStart = measure.start + start - rawStart,
        performedEnd = measure.start + end - rawStart,
        previous = lastSections.get(key);
      if (previous && previous.sourceEnd === start && previous.section.end === performedStart)
        previous.section.end = performedEnd;
      else {
        const item = { name, start: performedStart, end: performedEnd };
        sections.push(item);
        lastSections.set(key, { section: item, sourceEnd: end });
      }
      lastSections.get(key).sourceEnd = end;
    });

    for (const { track, voice, raw } of buckets[measure.sourceIndex]) {
      if (events.length >= 120000) bad('structure', 'expansão acima de 120.000 eventos');

      if (raw.tick < rawStart || raw.tick >= rawEnd) continue;

      const tick = measure.start + raw.tick - rawStart,
        remaining = raw.duration;

      let end = tick + remaining;

      for (let i = measure.visit; i < path.measures.length - 1; i++) {
        const current = path.measures[i],
          next = path.measures[i + 1];

        if (end <= current.start + current.duration) break;

        if (next.sourceStart !== current.sourceStart + current.duration) {
          end = current.start + current.duration;
          break;
        }
      }

      end = Math.min(path.duration, end);

      const id = `${track.id}/${voice.id}/${raw.id}@${measure.visit}`;

      const event = {
        ...raw,
        id,
        eventId: raw.id,
        trackId: track.id,
        voiceId: voice.id,
        instrumentId: track.instrumentId,
        sourceTick: raw.tick,
        tick,
        end,
        duration: end - tick,
        sourceMeasure: measure.sourceIndex,
      };

      event.id = eventNumber++;
      events.push(event);

      if (raw.type === 'note' && !raw.unplayable)
        notes.push({
          ...event,
          id,
          noteId: id,
          event: event.id,
          string:
            document.instruments.find((i) => i.id === track.instrumentId).tuning.length -
            raw.string,
          displayString: raw.string,
          techniques: structuredClone(raw.techniques),
        });

      if (raw.type === 'percussion') percussion.push({ ...event, id, event: event.id });
    }
  }

  if (notes.length + percussion.length > 120000)
    bad('structure', 'expansão acima de 120.000 ataques');

  notes.sort((a, b) => a.tick - b.tick || a.string - b.string);

  for (const track of document.tracks) {
    const previous = new Map();

    for (const n of notes.filter((n) => n.trackId === track.id)) {
      const origin = n.techniques.tieFrom || n.techniques.legato?.from;

      const source = origin ? previous.get(origin) : null;

      if (origin && source?.end === n.tick) n.linkFrom = source.id;
      else if (origin)
        issues.push({
          severity: 'review',
          trackId: track.id,
          eventId: n.eventId,
          tick: n.sourceTick,
          message:
            'A repetição/salto não mantém a origem do ligado; ataque reconstruído na entrada.',
        });

      previous.set(n.eventId, n);
    }
  }

  const first = document.instruments.find((i) => i.type !== 'percussion') || {
    tuning: [40, 45, 50, 55, 59, 64],
    capo: 0,
  };

  return {
    format: document.format,
    version: 2,
    title: document.title,
    artist: document.artist,
    ticksPerQuarter: document.ticksPerQuarter,
    duration: path.duration,
    tuning: first.tuning,
    capo: first.capo,
    meter: document.measures[0].meter,
    tempos,
    sections,
    notes,
    events,
    percussion,
    measures: path.measures,
    swing,
    fermatas,
    instruments: document.instruments,
    tracks: document.tracks,
    document,
    issues: [...issues, ...(document.review || [])],
  };
}

export function upgradeV1(score) {
  const events = score.notes.map((n, index) => ({
    id: `n${index + 1}`,
    type: 'note',
    tick: n.tick,
    duration: n.end - n.tick,
    string: 6 - n.string,
    fret: n.fret,
    velocity: n.velocity,
    ...(n.finger ? { finger: n.finger } : {}),
  }));

  for (const e of score.events.filter((e) => e.type === 'rest'))
    events.push({ id: `r${e.id}`, type: 'rest', tick: e.tick, duration: e.duration });

  const bar = (score.ticksPerQuarter * 4 * score.meter[0]) / score.meter[1],
    measures = [];

  for (let start = 0; start < score.duration; start += bar)
    measures.push({
      id: `m${measures.length + 1}`,
      start,
      duration: Math.min(bar, score.duration - start),
      meter: score.meter,
      ...(score.duration - start < bar ? { pickup: true } : {}),
    });

  return {
    format: 'myguitar-score',
    version: 2,
    title: score.title,
    ...(score.artist ? { artist: score.artist } : {}),
    ticksPerQuarter: score.ticksPerQuarter,
    duration: score.duration,
    instruments: [
      {
        id: 'guitar',
        name: 'Violão',
        type: 'acoustic',
        tuning: score.tuning,
        capo: score.capo,
        frets: 24,
      },
    ],
    tracks: [
      {
        id: 'guitar',
        name: 'Violão',
        instrumentId: 'guitar',
        role: 'other',
        voices: [{ id: 'voice1', name: 'Voz 1', events }],
      },
    ],
    tempos: score.tempos.map((t) => ({ ...t })),
    measures,
    sections: score.sections.map((s) => ({ ...s })),
  };
}
