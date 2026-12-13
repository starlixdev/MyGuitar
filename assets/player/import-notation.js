// alphaTab notation model adapter. It does NOT call the legacy quantizing converter.
export function notationToDocument(score, { name = 'Partitura importada', enums = {} } = {}) {
  const ppq = 960,
    issues = [],
    measures = [],
    tempos = [],
    swing = [],
    sections = [],
    instruments = [],
    tracks = [];
  let cursor = 0,
    total = 0;
  const report = (severity, message, extra = {}) => issues.push({ severity, message, ...extra });
  const names = (enumeration, values) =>
    [...(values || [])].map((value) => enumeration?.[value] || String(value));
  const markers = new Map();
  for (const [index, master] of score.masterBars.entries()) {
    const duration = Math.max(1, Math.round(master.calculateDuration())),
      meter = [master.timeSignatureNumerator, master.timeSignatureDenominator];
    const measure = {
      id: `m${index + 1}`,
      start: cursor,
      duration,
      meter,
      ...(meter[1] === 8 && [6, 9, 12].includes(meter[0])
        ? { groups: Array(meter[0] / 3).fill(3) }
        : {}),
      ...(master.isAnacrusis ? { pickup: true } : {}),
      ...(master.isFreeTime ? { free: true } : {}),
      ...(master.isRepeatStart ? { repeatStart: true } : {}),
      ...(master.repeatCount > 1 ? { repeatEnd: master.repeatCount } : {}),
    };
    if (master.alternateEndings)
      measure.ending = Array.from({ length: 8 }, (_, i) => i + 1).filter(
        (pass) => master.alternateEndings & (1 << (pass - 1)),
      );
    const directions = names(enums.Direction, master.directions);
    for (const direction of directions)
      if (direction.startsWith('Target')) markers.set(direction, measure.id);
    measure._directions = directions;
    const section = master.section?.text?.trim() || master.section?.marker?.trim();
    if (section) {
      if (sections.length) sections.at(-1).end = cursor;
      sections.push({ name: section.slice(0, 80), start: cursor, end: 0 });
    }
    for (const automation of master.tempoAutomations || []) {
      const tick = cursor + Math.round((automation.ratioPosition || 0) * duration),
        bpm = automation.value;
      if (bpm >= 20 && bpm <= 300 && tick < cursor + duration)
        tempos.push({ tick, bpm, ...(automation.isLinear ? { _linear: true } : {}) });
      else report('unsupported', `Andamento ${bpm} fora do intervalo 20–300 BPM.`, { tick });
    }
    const feel = enums.TripletFeel?.[master.tripletFeel] || '';
    if (feel && feel !== 'NoTripletFeel' && feel !== 'None') {
      if (/Scottish/i.test(feel))
        report(
          'unsupported',
          `Feel ${feel} usa curto–longo e requer revisão; não foi convertido em swing longo–curto.`,
          { tick: cursor },
        );
      else if (/Triplet8th|Dotted8th/i.test(feel))
        swing.push({
          tick: cursor,
          unit: ppq,
          ratio: /Dotted/.test(feel) ? 0.75 : /Scottish/.test(feel) ? 0.5 : 2 / 3,
        });
      else if (/Triplet16th/.test(feel)) swing.push({ tick: cursor, unit: ppq / 2, ratio: 2 / 3 });
      else report('unsupported', `Feel ${feel} precisa de revisão rítmica.`, { tick: cursor });
    } else if (swing.length) swing.push({ tick: cursor, unit: ppq, ratio: 0.5 });
    if (master.fermata?.size)
      for (const [offset, fermata] of master.fermata)
        report(
          'review',
          `Fermata da partitura (length=${fermata.length}) sem duração absoluta: defina a sustentação extra no editor.`,
          { tick: cursor + offset },
        );
    measures.push(measure);
    cursor += duration;
  }
  if (!measures.length) throw Error('Partitura sem compassos.');
  if (sections.length) sections.at(-1).end = cursor;
  for (const measure of measures) {
    for (const direction of measure._directions) {
      if (direction === 'TargetFine') measure.fine = 'afterJump';
      else if (direction.startsWith('Target')) measure.marker = direction;
      else {
        let target = null,
          condition = 'always';
        if (direction.startsWith('JumpDaCapo')) target = measures[0].id;
        else if (direction.startsWith('JumpDalSegnoSegno'))
          target = markers.get('TargetSegnoSegno');
        else if (direction.startsWith('JumpDalSegno')) target = markers.get('TargetSegno');
        else if (direction === 'JumpDaCoda') {
          target = markers.get('TargetCoda');
          condition = 'afterJump';
        } else if (direction === 'JumpDaDoubleCoda') {
          target = markers.get('TargetDoubleCoda');
          condition = 'afterJump';
        }
        if (target) {
          const al = direction.endsWith('AlFine')
            ? 'fine'
            : direction.endsWith('AlDoubleCoda')
              ? 'doubleCoda'
              : direction.endsWith('AlCoda')
                ? 'coda'
                : 'none';
          measure.jump = {
            target,
            condition,
            times: 1,
            ...(condition === 'afterJump'
              ? { requires: direction === 'JumpDaDoubleCoda' ? 'doubleCoda' : 'coda' }
              : { al }),
          };
        } else
          report('unsupported', `Navegação ${direction} não encontrou destino.`, {
            tick: measure.start,
          });
      }
    }
    delete measure._directions;
  }
  if (!tempos.length || tempos[0].tick !== 0) tempos.unshift({ tick: 0, bpm: score.tempo || 120 });
  tempos.sort((a, b) => a.tick - b.tick);
  const uniqueTempos = [...new Map(tempos.map((t) => [t.tick, t])).values()];
  uniqueTempos.forEach((tempo, index) => {
    if (tempo._linear && index) {
      const previous = uniqueTempos[index - 1];
      previous.endTick = tempo.tick;
      previous.endBpm = tempo.bpm;
    }
    delete tempo._linear;
  });
  for (const [trackIndex, track] of score.tracks.entries())
    for (const [staffIndex, staff] of track.staves.entries()) {
      const id = `t${trackIndex + 1}s${staffIndex + 1}`,
        program = track.playbackInfo?.program ?? 25,
        percussion = track.isPercussion || staff.isPercussion;
      const transposition = staff.transpositionPitch || 0;
      const type = percussion
        ? 'percussion'
        : program >= 32 && program <= 39
          ? 'bass'
          : program === 24
            ? 'nylon'
            : program >= 26 && program <= 31
              ? 'electric'
              : 'acoustic';
      const explicit = staff.tuning?.length > 0;
      const tuning = percussion
        ? []
        : explicit
          ? [...staff.tuning].reverse().map((p) => p - transposition)
          : type === 'bass'
            ? [28, 33, 38, 43]
            : [40, 45, 50, 55, 59, 64];
      const title =
        (track.name || `Pista ${trackIndex + 1}`) +
        (track.staves.length > 1 ? ` · pauta ${staffIndex + 1}` : '');
      instruments.push({
        id: `i${id}`,
        name: title,
        type,
        tuning,
        capo: staff.capo || 0,
        frets: 36,
      });
      if (!explicit && !percussion)
        report(
          'adaptation',
          `${title}: alturas sem cordas; posições serão sugeridas. A composição pode exigir adaptação.`,
          { trackId: id },
        );
      const voices = new Map(),
        byRaw = new Map(),
        pairs = [];
      for (const [barIndex, bar] of staff.bars.entries()) {
        const measure = measures[barIndex];
        if (!measure) continue;
        for (const [voiceIndex, voice] of bar.voices.entries()) {
          const voiceId = `v${voiceIndex + 1}`;
          if (!voices.has(voiceId))
            voices.set(voiceId, { id: voiceId, name: `Voz ${voiceIndex + 1}`, events: [] });
          const destination = voices.get(voiceId).events;
          for (const beat of voice.beats) {
            const tick = measure.start + Math.max(0, Math.round(beat.playbackStart)),
              duration = Math.max(1, Math.min(cursor - tick, Math.round(beat.playbackDuration)));
            if (tick >= cursor) continue;
            if (beat.isRest || beat.isEmpty) {
              destination.push({ id: `r${id}-${beat.id}`, type: 'rest', tick, duration });
              continue;
            }
            if (beat.golpe)
              destination.push({
                id: `golpe${id}-${beat.id}`,
                type: 'percussion',
                tick,
                duration: Math.min(duration, ppq / 4),
                stroke: beat.golpe === 1 ? 'thumb' : 'body',
                muteStrings: [],
                velocity: 0.7,
              });
            if (beat.whammyBarPoints?.length)
              report('unsupported', 'Alavanca/whammy não convertida; revise a curva de altura.', {
                trackId: id,
                tick,
              });
            for (const raw of beat.notes) {
              if (++total > 30000) throw Error('Partitura acima de 30.000 notas.');
              const eventId = `n${id}-${raw.id}`;
              if (percussion) {
                const pitch = raw.realValue,
                  stroke = [35, 36].includes(pitch)
                    ? 'kick'
                    : [38, 40].includes(pitch)
                      ? 'snare'
                      : [42, 44, 46].includes(pitch)
                        ? 'hat'
                        : null;
                if (stroke)
                  destination.push({
                    id: eventId,
                    type: 'percussion',
                    tick,
                    duration,
                    stroke,
                    muteStrings: [],
                    velocity: 0.7,
                  });
                else
                  report('unsupported', `Percussão ${pitch} não possui timbre correspondente.`, {
                    trackId: id,
                    eventId,
                    tick,
                  });
                continue;
              }
              const techniques = {},
                event = {
                  id: eventId,
                  type: 'note',
                  tick,
                  duration: Math.max(1, Math.round(duration * (raw.durationPercent || 1))),
                  velocity: Math.max(0.01, Math.min(1, (beat.dynamics ?? raw.dynamics ?? 5) / 8)),
                  techniques,
                };
              if (explicit && raw.isStringed) {
                event.string = tuning.length + 1 - raw.string;
                event.fret = raw.fret;
              }
              if (raw.hasBend && raw.bendPoints?.length) {
                techniques.bend = [
                  ...new Map(
                    raw.bendPoints.map((point) => {
                      const offset = Math.round((point.offset / 60) * event.duration);
                      return [offset, { offset, semitones: point.value / 2 }];
                    }),
                  ).values(),
                ].sort((a, b) => a.offset - b.offset);
                if (techniques.bend[0].offset !== 0)
                  techniques.bend.unshift({ offset: 0, semitones: 0 });
              }
              if (raw.harmonicType) {
                const partial = Math.round(2 ** (raw.harmonicPitch / 12));
                if (event.string && partial >= 2 && partial <= 8)
                  techniques.harmonic = {
                    kind: raw.harmonicType === 1 ? 'natural' : 'artificial',
                    partial,
                    touchFret: raw.harmonicValue,
                  };
                else
                  report(
                    'unsupported',
                    'Harmônico sem posição ou parcial suportado: a altura será preservada como nota para revisão.',
                    { trackId: id, eventId, tick },
                  );
              }
              if (beat.chord?.name) event.label = beat.chord.name.slice(0, 160);
              if (beat.lyrics?.length)
                report(
                  'unsupported',
                  'Texto/letra associado à nota não foi incorporado ao modelo musical.',
                  { trackId: id, eventId, tick },
                );
              if (raw.leftHandFinger >= 0 && raw.leftHandFinger <= 4)
                event.leftFinger = raw.leftHandFinger;
              if (raw.rightHandFinger >= 0 && raw.rightHandFinger <= 4)
                event.finger = ['p', 'i', 'm', 'a', 'c'][raw.rightHandFinger];
              if (raw.isPalmMute || beat.isPalmMute) techniques.palmMute = true;
              if (raw.isDead) techniques.dead = true;
              if (raw.isLetRing || beat.isLetRing) techniques.letRing = true;
              if (raw.isLeftHandTapped) techniques.tap = true;
              const vibrato = raw.vibrato || beat.vibrato;
              if (vibrato) {
                techniques.vibrato = { rate: 5.5, depth: vibrato === 2 ? 60 : 25, delay: 0 };
                report(
                  'review',
                  'Vibrato qualitativo convertido em 5,5 Hz e profundidade sugerida; compare a execução original.',
                  { trackId: id, eventId, tick },
                );
              }
              if (raw.isStaccato) {
                event.duration = Math.max(1, Math.round(event.duration * 0.5));
                if (techniques.bend)
                  techniques.bend = [
                    ...new Map(
                      techniques.bend.map((p) => [
                        Math.min(p.offset, event.duration),
                        { ...p, offset: Math.min(p.offset, event.duration) },
                      ]),
                    ).values(),
                  ];
              }
              event.pitch = raw.realValue + (techniques.bend?.[0].semitones || 0);
              if (techniques.harmonic) {
                const base =
                  techniques.harmonic.kind === 'natural'
                    ? tuning[tuning.length - event.string] + (staff.capo || 0)
                    : tuning[tuning.length - event.string] + (staff.capo || 0) + event.fret;
                event.pitch =
                  base +
                  12 * Math.log2(techniques.harmonic.partial) +
                  (techniques.bend?.[0].semitones || 0);
              }
              for (const property of ['isTrill', 'ornament', 'tremoloPicking', 'slideInType'])
                if (raw[property])
                  report(
                    'unsupported',
                    `Indicação ${property} requer revisão; não foi inventada uma execução.`,
                    { trackId: id, eventId, tick },
                  );
              if (beat.graceType)
                report(
                  'review',
                  'Nota de ornamento/grace importada no tempo fornecido pelo leitor; confira duração e entrada.',
                  { trackId: id, eventId, tick },
                );
              byRaw.set(raw, event);
              pairs.push([raw, event]);
              destination.push(event);
            }
          }
        }
      }
      for (const [raw, event] of pairs) {
        const origin = raw.isTieDestination
          ? byRaw.get(raw.tieOrigin)
          : raw.isHammerPullDestination
            ? byRaw.get(raw.hammerPullOrigin)
            : byRaw.get(raw.slideOrigin);
        if (origin && origin.tick < event.tick) {
          origin.duration = event.tick - origin.tick;
          if (raw.isTieDestination) event.techniques.tieFrom = origin.id;
          else if (raw.isHammerPullDestination)
            event.techniques.legato = {
              from: origin.id,
              kind: raw.isLeftHandTapped
                ? 'tapping'
                : event.fret >= origin.fret
                  ? 'hammer-on'
                  : 'pull-off',
            };
          else if (raw.slideOrigin) {
            const slideTicks = Math.max(1, Math.min(origin.duration, ppq / 8));
            origin.techniques.slide = {
              toFret: event.fret,
              offset: origin.duration - slideTicks,
              duration: slideTicks,
            };
            report(
              'review',
              'A partitura define o destino do slide, mas não sua curva temporal exata. Duração sugerida: 1/8 de semínima; ajuste comparando a referência.',
              { trackId: id, eventId: origin.id, tick: origin.tick },
            );
            if (enums.SlideOutType?.[raw.slideOrigin.slideOutType] === 'Legato')
              event.techniques.legato = { from: origin.id, kind: 'slide' };
          }
        } else if (raw.isTieDestination || raw.isHammerPullDestination || raw.slideOrigin)
          report(
            'unsupported',
            'Conexão sem origem na mesma pauta; preservada como ataque independente.',
            { trackId: id, eventId: event.id, tick: event.tick },
          );
      }
      const all = [...voices.values()]
        .flatMap((v) => v.events)
        .filter((e) => e.type === 'note')
        .sort((a, b) => a.tick - b.tick);
      for (const note of all)
        if (note.techniques.letRing) {
          const next = all.find((n) => n.string === note.string && n.tick > note.tick);
          note.duration = (next?.tick ?? cursor) - note.tick;
        }
      // String collisions are reported as edits to duration, never silently lost notes.
      const active = new Map();
      for (const note of all) {
        const previous = active.get(note.string);
        if (
          note.string !== undefined &&
          previous &&
          previous.tick + previous.duration > note.tick
        ) {
          if (previous.tick === note.tick) {
            delete note.string;
            delete note.fret;
            report(
              'adaptation',
              'Duas vozes atacam a mesma corda simultaneamente. A segunda posição será sugerida em outra corda.',
              { trackId: id, eventId: note.id, tick: note.tick },
            );
            continue;
          }
          previous.duration = note.tick - previous.tick;
          if (previous.techniques.bend)
            previous.techniques.bend = previous.techniques.bend.filter(
              (p) => p.offset <= previous.duration,
            );
          if (
            previous.techniques.slide &&
            previous.techniques.slide.offset + previous.techniques.slide.duration >
              previous.duration
          ) {
            delete previous.techniques.slide;
            report(
              'unsupported',
              'Slide interrompido por outra nota na mesma corda; revise a conexão.',
              { trackId: id, eventId: previous.id, tick: previous.tick },
            );
          }
          report('review', 'Sustentação encerrada na próxima nota da mesma corda.', {
            trackId: id,
            eventId: previous.id,
            tick: previous.tick,
          });
        }
        active.set(note.string, note);
      }
      if ([...voices.values()].some((v) => v.events.length))
        tracks.push({
          id,
          name: title,
          instrumentId: `i${id}`,
          role: type === 'bass' ? 'bass' : percussion ? 'percussion' : 'other',
          volume: Math.max(0, Math.min(1, (track.playbackInfo?.volume ?? 12) / 16)),
          pan: Math.max(-1, Math.min(1, ((track.playbackInfo?.balance ?? 8) - 8) / 8)),
          muted: !!track.playbackInfo?.isMute,
          solo: !!track.playbackInfo?.isSolo,
          voices: [...voices.values()],
        });
    }
  if (tracks.length > 16)
    throw Error('Partitura acima de 16 pistas/pautas. Selecione as partes no editor de origem.');
  report(
    'review',
    'Dinâmica em níveis é convertida em intensidade. Crescendos, efeitos de amplificador, timbres externos, rasgueados e articulações não enumeradas pelo adaptador não têm equivalência exata; compare com a partitura original.',
  );
  const document = {
    format: 'myguitar-score',
    version: 2,
    title: score.title?.trim() || name,
    artist: score.artist?.trim() || undefined,
    ticksPerQuarter: ppq,
    duration: cursor,
    instruments,
    tracks,
    tempos: uniqueTempos,
    measures,
    sections,
    swing,
    review: issues,
    provenance: {
      reader: 'alphaTab 1.9.0',
      notice:
        'Importação do modelo notado, sem o conversor antigo de passos. Técnicas sem representação exata permanecem no relatório.',
    },
  };
  if (document.artist === undefined) delete document.artist;
  return { document, issues };
}
