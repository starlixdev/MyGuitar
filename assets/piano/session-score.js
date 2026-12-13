import { parseScore, createTimeMap } from '../player/score.js';
import { parsePianoScore } from './score.js';

// The piano document is independent of MyGuitar's string/fret score format.
export function readSessionScore(source) {
  let value;
  try {
    value = typeof source === 'string' ? JSON.parse(source.replace(/^\uFEFF/, '')) : source;
  } catch {
    return parseScore(source);
  }
  return value?.format === 'myguitar-piano' ? parsePianoScore(value) : parseScore(source);
}

export function pianoTransportScore(score) {
  return {
    ...score,
    version: 2,
    swing: score.swing || [],
    fermatas: score.fermatas || [],
    percussion: [],
    measures: score.measures.map((m, i) => ({
      ...m,
      sourceIndex: m.sourceIndex ?? i,
      pass: m.pass ?? 1,
      groups: m.groups || [m.meter[0]],
    })),
  };
}

export function sessionTimeMap(score, ...options) {
  return createTimeMap(score.kind === 'piano' ? pianoTransportScore(score) : score, ...options);
}

// Explicit audition only. Never mutates or replaces the source arrangement.
export function instrumentToPiano(score) {
  const tracks =
    score.version === 2
      ? score.tracks.filter((t) => score.notes.some((n) => n.trackId === t.id))
      : [{ id: 'guitar', name: 'Notas do violão', volume: 1, pan: 0 }];
  const notes = score.notes.map((n, i) => ({
    id: `piano-${i}`,
    pitch: n.pitch ?? score.tuning[n.string] + score.capo + n.fret,
    tick: n.tick,
    keyEnd: n.end,
    end: n.end,
    velocity: n.velocity ?? 0.8,
    trackId: n.trackId || 'guitar',
    channel: 0,
  }));
  const base = parsePianoScore({
    format: 'myguitar-piano',
    version: 1,
    kind: 'piano',
    title: `${score.title.slice(0, 148)} · versão de escuta no piano`,
    ppq: score.ticksPerQuarter,
    ticksPerQuarter: score.ticksPerQuarter,
    duration: score.duration,
    tempos: score.tempos,
    meter: score.meter,
    meters:
      score.version === 2
        ? score.measures
            .filter((m, i, all) => !i || m.meter.join('/') !== all[i - 1].meter.join('/'))
            .map((m) => ({ tick: m.start, meter: m.meter }))
        : [{ tick: 0, meter: score.meter }],
    tracks: tracks.map((t) => ({ ...t, channels: [0] })),
    notes,
    sections: score.sections,
    controls: [],
    ...(score.version === 2 ? { swing: score.swing, fermatas: score.fermatas } : {}),
  });
  if (score.version === 2) {
    base.measures = structuredClone(score.measures);
    base.swing = structuredClone(score.swing);
    base.fermatas = structuredClone(score.fermatas);
  }
  base.issues.push({
    severity: 'review',
    message:
      'Escuta das alturas no piano. Técnicas, timbres e articulações do arquivo original não constituem um arranjo fiel de piano. O arquivo original foi preservado.',
  });
  return base;
}
