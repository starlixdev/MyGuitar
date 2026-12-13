import { parseScoreV2 } from './score-v2.js';
import { createV2TimeMap } from './time-v2.js';
// V1 remains normative for legacy files; V2 has an independent parser/compiler.
export const STANDARD = [40, 45, 50, 55, 59, 64];
const fail = (path, message) => {
  throw new Error(`${path}: ${message}`);
};
const object = (v, p, keys) => {
  if (!v || typeof v !== 'object' || Array.isArray(v)) fail(p, 'esperado objeto.');
  for (const k of Object.keys(v))
    if (!keys.includes(k)) fail(`${p}.${k}`, 'campo desconhecido. Consulte o formato v1.');
};
const integer = (v, min, max, p) => {
  if (!Number.isInteger(v) || v < min || v > max) fail(p, `use um inteiro de ${min} a ${max}.`);
  return v;
};
const number = (v, min, max, p) => {
  if (!Number.isFinite(v) || v < min || v > max) fail(p, `use um número de ${min} a ${max}.`);
  return v;
};
const text = (v, p, max = 160) => {
  if (typeof v !== 'string' || !v.trim() || v.length > max)
    fail(p, `texto obrigatório, até ${max} caracteres.`);
  return v;
};
export function parseScore(source) {
  if (typeof source === 'string' && new TextEncoder().encode(source).byteLength > 8_000_000)
    fail('Arquivo', 'limite de 8 MB.');
  const large =
    typeof source === 'string' && new TextEncoder().encode(source).byteLength > 2_000_000;
  let data;
  try {
    data =
      typeof source === 'string'
        ? JSON.parse(source.replace(/^\uFEFF/, ''))
        : structuredClone(source);
  } catch {
    if (large) fail('Arquivo', 'limite de 2 MB para o formato v1.');
    fail('JSON', 'não foi possível ler. Confira vírgulas, aspas e chaves.');
  }
  if (data?.version === 2) {
    const score = parseScoreV2(data);
    if (createV2TimeMap(score).duration > 8 * 3600)
      fail('duration', 'execução expandida acima de oito horas.');
    return score;
  }
  if (large) fail('Arquivo', 'limite de 2 MB para o formato v1.');
  object(data, 'música', [
    'format',
    'version',
    'title',
    'artist',
    'ticksPerQuarter',
    'duration',
    'tuning',
    'capo',
    'meter',
    'tempos',
    'chords',
    'sections',
    'events',
  ]);
  if (data.format !== 'myguitar-score' || data.version !== 1)
    fail('format/version', 'use "myguitar-score" e versão 1.');
  text(data.title, 'title');
  if (data.artist !== undefined) text(data.artist, 'artist');
  const ppq = integer(data.ticksPerQuarter, 24, 9600, 'ticksPerQuarter');
  integer(data.duration, 1, ppq * 30000, 'duration');
  if (!Array.isArray(data.tuning) || data.tuning.length !== 6)
    fail('tuning', 'seis notas MIDI, da 6ª à 1ª corda.');
  data.tuning.forEach((n, i) => integer(n, 28, 88, `tuning[${i}]`));
  data.capo = integer(data.capo ?? 0, 0, 12, 'capo');
  if (
    !Array.isArray(data.meter) ||
    data.meter.length !== 2 ||
    ![2, 4, 8, 16].includes(data.meter[1])
  )
    fail('meter', 'use [numerador, denominador], denominador 2, 4, 8 ou 16.');
  integer(data.meter[0], 1, 16, 'meter[0]');
  if (!Array.isArray(data.tempos) || !data.tempos.length || data.tempos.length > 500)
    fail('tempos', 'informe de 1 a 500 mudanças.');
  data.tempos.forEach((t, i) => {
    object(t, `tempos[${i}]`, ['tick', 'bpm']);
    integer(t.tick, 0, data.duration - 1, `tempos[${i}].tick`);
    number(t.bpm, 20, 300, `tempos[${i}].bpm`);
    if ((!i && t.tick !== 0) || (i && t.tick <= data.tempos[i - 1].tick))
      fail('tempos', 'inicie em 0 e ordene sem posições repetidas.');
  });
  const frets = (v, p) => {
    if (!Array.isArray(v) || v.length !== 6) fail(p, 'seis casas da 6ª à 1ª, null para não tocar.');
    v.forEach((f, i) => {
      if (f !== null) integer(f, 0, 24 - data.capo, `${p}[${i}]`);
    });
    if (v.every((f) => f === null)) fail(p, 'inclua ao menos uma corda.');
  };
  data.chords ??= [];
  if (!Array.isArray(data.chords) || data.chords.length > 500)
    fail('chords', 'lista com até 500 acordes.');
  const chords = new Map();
  data.chords.forEach((c, i) => {
    object(c, `chords[${i}]`, ['id', 'name', 'frets']);
    text(c.id, 'chord.id', 80);
    text(c.name, 'chord.name', 80);
    frets(c.frets, 'chord.frets');
    if (chords.has(c.id)) fail('chords', 'id repetido.');
    chords.set(c.id, c);
  });
  data.sections ??= [];
  if (!Array.isArray(data.sections) || data.sections.length > 500)
    fail('sections', 'lista com até 500 trechos.');
  data.sections.forEach((s, i) => {
    object(s, `sections[${i}]`, ['name', 'start', 'end']);
    text(s.name, 'section.name', 80);
    integer(s.start, 0, data.duration - 1, 'section.start');
    integer(s.end, s.start + 1, data.duration, 'section.end');
    if (i && s.start < data.sections[i - 1].end)
      fail('sections', 'ordene trechos sem sobreposição.');
  });
  if (!Array.isArray(data.events) || !data.events.length || data.events.length > 10000)
    fail('events', 'informe de 1 a 10000 eventos.');
  const notes = [],
    events = [];
  data.events.forEach((e, i) => {
    const p = `events[${i}]`;
    object(e, p, [
      'type',
      'tick',
      'duration',
      'string',
      'fret',
      'notes',
      'chord',
      'direction',
      'spread',
      'velocity',
      'finger',
      'label',
    ]);
    if (!['note', 'chord', 'strum', 'rest'].includes(e.type))
      fail(`${p}.type`, 'use note, chord, strum ou rest.');
    const allowed = {
      note: ['string', 'fret', 'finger'],
      chord: ['notes', 'chord'],
      strum: ['notes', 'chord', 'direction', 'spread'],
      rest: [],
    }[e.type];
    for (const k of ['string', 'fret', 'finger', 'notes', 'chord', 'direction', 'spread'])
      if (e[k] !== undefined && !allowed.includes(k))
        fail(`${p}.${k}`, `campo não pertence ao evento ${e.type}.`);
    integer(e.tick, 0, data.duration - 1, `${p}.tick`);
    integer(e.duration, 1, data.duration - e.tick, `${p}.duration`);
    number(e.velocity ?? 0.7, 0.05, 1, `${p}.velocity`);
    if (e.label !== undefined) text(e.label, `${p}.label`, 80);
    if (e.finger !== undefined && !['p', 'i', 'm', 'a'].includes(e.finger))
      fail(`${p}.finger`, 'use p, i, m ou a.');
    const event = { ...e, id: i, end: e.tick + e.duration };
    let ns = [];
    if (e.type === 'note') ns = [{ string: e.string, fret: e.fret, finger: e.finger }];
    if (e.type === 'chord' || e.type === 'strum') {
      if (!!e.chord === !!e.notes) fail(p, 'informe apenas chord (id) ou notes (lista explícita).');
      if (e.chord) {
        const c = chords.get(e.chord);
        if (!c) fail(`${p}.chord`, 'id não encontrado em chords.');
        event.label = e.label || c.name;
        ns = c.frets.flatMap((f, j) => (f === null ? [] : [{ string: 6 - j, fret: f }]));
      } else {
        if (!Array.isArray(e.notes) || !e.notes.length || e.notes.length > 6)
          fail(`${p}.notes`, 'lista de 1 a 6 notas.');
        ns = e.notes;
      }
    }
    if (e.type === 'strum') {
      if (!['down', 'up'].includes(e.direction)) fail(`${p}.direction`, 'use down ou up.');
      integer(e.spread, 0, e.duration - 1, `${p}.spread`);
      ns = [...ns].sort((a, b) =>
        e.direction === 'down' ? b.string - a.string : a.string - b.string,
      );
    } else if (e.direction !== undefined || e.spread !== undefined)
      fail(p, 'direction/spread somente em strum.');
    if (
      e.type === 'rest' &&
      ['notes', 'chord', 'string', 'fret', 'finger'].some((k) => e[k] !== undefined)
    )
      fail(p, 'pausa não contém notas.');
    const seen = new Set();
    ns.forEach((n, j) => {
      if (e.type !== 'note') object(n, `${p}.notes[${j}]`, ['string', 'fret', 'finger']);
      integer(n.string, 1, 6, `${p}.string`);
      integer(n.fret, 0, 24 - data.capo, `${p}.fret`);
      if (n.finger !== undefined && !['p', 'i', 'm', 'a'].includes(n.finger))
        fail(p, 'dedo inválido.');
      if (seen.has(n.string)) fail(p, 'uma nota por corda em cada evento.');
      seen.add(n.string);
      const offset =
        e.type === 'strum' && ns.length > 1 ? Math.round((j * e.spread) / (ns.length - 1)) : 0;
      notes.push({
        string: 6 - n.string,
        fret: n.fret,
        finger: n.finger,
        tick: e.tick + offset,
        end: event.end,
        velocity: e.velocity ?? 0.7,
        event: i,
      });
    });
    events.push(event);
  });
  if (!notes.length) fail('events', 'a música precisa conter ao menos uma nota.');
  if (notes.length > 30000) fail('events', 'limite de 30000 notas expandidas.');
  notes.sort((a, b) => a.tick - b.tick || a.string - b.string);
  const ends = Array(6).fill(-1);
  for (const n of notes) {
    if (n.tick < ends[n.string])
      fail(
        `events[${n.event}]`,
        'notas sobrepostas na mesma corda. Encerre a nota anterior antes do próximo ataque.',
      );
    ends[n.string] = n.end;
  }
  const score = { ...data, events: events.sort((a, b) => a.tick - b.tick), notes };
  if (createTimeMap(score).seconds(data.duration) > 7200) fail('duration', 'limite de duas horas.');
  return score;
}

export function createTimeMap(score, speed = 1, sectionSpeeds = {}, selection = null) {
  if (score.version === 2) return createV2TimeMap(score, speed, sectionSpeeds, selection);
  const cuts = [
    ...new Set([
      0,
      score.duration,
      ...score.tempos.map((t) => t.tick),
      ...score.sections.flatMap((s) => [s.start, s.end]),
      ...(selection ? [selection.start, selection.end] : []),
    ]),
  ].sort((a, b) => a - b);
  let seconds = 0;
  const spans = cuts.slice(0, -1).map((start, i) => {
    const bpm = score.tempos.filter((t) => t.tick <= start).at(-1).bpm;
    const section = score.sections.findIndex((s) => s.start <= start && s.end > start);
    const local =
      selection && start >= selection.start && start < selection.end
        ? selection.speed
        : (sectionSpeeds[section] ?? 1);
    const rate = 60 / (score.ticksPerQuarter * bpm * speed * local);
    const span = { start, end: cuts[i + 1], seconds, rate, bpm };
    seconds += (span.end - start) * rate;
    return span;
  });
  return {
    duration: seconds,
    seconds(tick) {
      const s = spans.find((s) => tick < s.end) || spans.at(-1);
      return s.seconds + (Math.min(score.duration, Math.max(0, tick)) - s.start) * s.rate;
    },
    tick(time) {
      const s = spans.find((s, i) => !spans[i + 1] || time < spans[i + 1].seconds) || spans.at(-1);
      return Math.min(score.duration, Math.max(0, s.start + (time - s.seconds) / s.rate));
    },
  };
}
export function noteName(midi) {
  return (
    ['C', 'C♯', 'D', 'D♯', 'E', 'F', 'F♯', 'G', 'G♯', 'A', 'A♯', 'B'][midi % 12] +
    (Math.floor(midi / 12) - 1)
  );
}
