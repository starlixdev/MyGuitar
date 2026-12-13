import { createV2TimeMap } from '../player/time-v2.js';
// Piano performance data keeps pitches and key/pedal timing independent of strings/frets.
export const PIANO_MIN = 21;
export const PIANO_MAX = 108;
const fail = (path, message) => {
  throw Error(path + ': ' + message);
};
const finite = (value, min, max, path, integer = false) => {
  if (
    !Number.isFinite(value) ||
    value < min ||
    value > max ||
    (integer && !Number.isInteger(value))
  )
    fail(path, 'valor inválido');
  return value;
};
const object = (value, path) => {
  if (!value || typeof value !== 'object' || Array.isArray(value)) fail(path, 'objeto obrigatório');
  return value;
};
const list = (value, path, maximum) => {
  if (!Array.isArray(value) || value.length > maximum)
    fail(path, 'lista até ' + maximum + ' itens');
  return value;
};
const text = (value, path, fallback) => {
  if (value === undefined && fallback !== undefined) return fallback;
  if (typeof value !== 'string' || !value.trim() || value.length > 180)
    fail(path, 'texto obrigatório, até 180 caracteres');
  return value;
};
export function parsePianoScore(source) {
  if (typeof source === 'string' && new TextEncoder().encode(source).length > 64_000_000)
    fail('Arquivo', 'limite de 64 MB para a performance de piano');
  let doc;
  try {
    doc =
      typeof source === 'string'
        ? JSON.parse(source.replace(/^\uFEFF/, ''))
        : structuredClone(source);
  } catch {
    fail('JSON', 'não foi possível ler a música de piano');
  }
  if (!doc || doc.format !== 'myguitar-piano' || doc.version !== 1)
    fail('format/version', 'use myguitar-piano versão 1');
  doc.kind = 'piano';
  doc.title = text(doc.title, 'title');
  doc.ppq = finite(doc.ppq ?? doc.ticksPerQuarter, 1, 32767, 'ppq', true);
  doc.ticksPerQuarter = doc.ppq;
  doc.duration = finite(doc.duration, 1, Number.MAX_SAFE_INTEGER, 'duration', true);
  if (!Array.isArray(doc.tracks) || !doc.tracks.length || doc.tracks.length > 256)
    fail('tracks', 'informe de 1 a 256 pistas');
  const tracks = new Set();
  doc.tracks.forEach((track, index) => {
    track.id = text(track.id, 'tracks[' + index + '].id');
    if (tracks.has(track.id)) fail('tracks', 'identidade repetida');
    tracks.add(track.id);
    track.name = text(track.name, 'track.name', 'Pista ' + (index + 1));
    track.volume ??= 1;
    track.pan ??= 0;
    track.muted ??= false;
    track.solo ??= false;
    finite(track.volume, 0, 1, 'track.volume');
    finite(track.pan, -1, 1, 'track.pan');
  });
  if (!Array.isArray(doc.notes) || !doc.notes.length || doc.notes.length > 60000)
    fail('notes', 'informe de 1 a 60.000 notas');
  const ids = new Set();
  doc.notes.forEach((note, index) => {
    const path = 'notes[' + index + ']';
    note.id = text(note.id, path + '.id');
    if (ids.has(note.id)) fail(path + '.id', 'identidade repetida');
    ids.add(note.id);
    if (!tracks.has(note.trackId)) fail(path + '.trackId', 'pista inexistente');
    finite(note.pitch, 0, 127, path + '.pitch', true);
    finite(note.channel ?? 0, 0, 15, path + '.channel', true);
    note.channel ??= 0;
    finite(note.tick, 0, doc.duration, path + '.tick', true);
    note.keyEnd ??= note.end;
    finite(note.keyEnd, note.tick, doc.duration, path + '.keyEnd', true);
    finite(note.end, note.keyEnd, doc.duration, path + '.end', true);
    finite(note.velocity, 0, 1, path + '.velocity');
    note.duration = note.end - note.tick;
    note.keyDuration = note.keyEnd - note.tick;
  });
  doc.notes.sort((a, b) => a.tick - b.tick || a.pitch - b.pitch);
  if (!Array.isArray(doc.tempos) || !doc.tempos.length || doc.tempos.length > 10000)
    fail('tempos', 'mapa de andamento obrigatório, até 10.000 mudanças');
  doc.tempos.forEach((tempo, index) => {
    finite(tempo.tick, 0, doc.duration, 'tempo.tick', true);
    finite(tempo.bpm, 0.01, 60_000_000, 'tempo.bpm');
    if (tempo.endTick !== undefined) {
      finite(tempo.endTick, tempo.tick + 1, doc.duration, 'tempo.endTick', true);
      finite(tempo.endBpm, 0.01, 60_000_000, 'tempo.endBpm');
      if (doc.tempos[index + 1] && tempo.endTick > doc.tempos[index + 1].tick)
        fail('tempo.endTick', 'rampa não pode sobrepor a mudança seguinte');
    } else if (tempo.endBpm !== undefined) fail('tempo.endBpm', 'informe endTick');
    if ((!index && tempo.tick !== 0) || (index && tempo.tick <= doc.tempos[index - 1].tick))
      fail('tempos', 'comece em zero e ordene sem posições repetidas');
  });
  doc.meters ??= [{ tick: 0, meter: [4, 4] }];
  if (!Array.isArray(doc.meters) || !doc.meters.length || doc.meters.length > 10000)
    fail('meters', 'mapa de compassos inválido');
  doc.meters.forEach((entry, index) => {
    finite(entry.tick, 0, doc.duration, 'meter.tick', true);
    if ((!index && entry.tick !== 0) || (index && entry.tick <= doc.meters[index - 1].tick))
      fail('meters', 'comece em zero e ordene sem repetições');
    if (!Array.isArray(entry.meter) || entry.meter.length !== 2) fail('meter', 'fórmula inválida');
    finite(entry.meter[0], 1, 255, 'meter.numerator', true);
    if (![1, 2, 4, 8, 16, 32, 64, 128].includes(entry.meter[1]))
      fail('meter.denominator', 'denominador inválido');
  });
  doc.meter = [...doc.meters[0].meter];
  doc.tuning = [];
  doc.capo = 0;
  doc.events = [];
  doc.percussion = [];
  doc.sections ??= [];
  if (!Array.isArray(doc.sections) || doc.sections.length > 500) fail('sections', 'lista inválida');
  doc.sections.forEach((section) => {
    text(section.name, 'section.name');
    finite(section.start, 0, doc.duration, 'section.start', true);
    finite(section.end, section.start + 1, doc.duration, 'section.end', true);
  });
  doc.swing ??= [];
  list(doc.swing, 'swing', 10000).forEach((entry, index) => {
    object(entry, 'swing[' + index + ']');
    finite(entry.tick, 0, doc.duration - 1, 'swing.tick', true);
    finite(entry.unit, 2, doc.ppq * 8, 'swing.unit', true);
    finite(entry.ratio, 0.5, 0.8, 'swing.ratio');
    if (index && entry.tick <= doc.swing[index - 1].tick) fail('swing', 'ordene sem duplicatas');
  });
  doc.fermatas ??= [];
  list(doc.fermatas, 'fermatas', 10000).forEach((entry, index) => {
    object(entry, 'fermatas[' + index + ']');
    finite(entry.tick, 1, doc.duration, 'fermata.tick', true);
    finite(entry.extraTicks, 1, doc.ppq * 32, 'fermata.extraTicks', true);
  });
  doc.issues ??= [];
  list(doc.issues, 'issues', 4096).forEach((issue, index) => {
    object(issue, 'issues[' + index + ']');
    if (typeof issue.message !== 'string' || !issue.message.trim() || issue.message.length > 2000)
      fail('issues[' + index + '].message', 'texto obrigatório, até 2000 caracteres');
  });
  doc.controls ??= [];
  if (!Array.isArray(doc.controls) || doc.controls.length > 100000)
    fail('controls', 'limite de 100.000 eventos de controle');
  doc.controls.forEach((control) => {
    finite(control.tick, 0, doc.duration, 'control.tick', true);
    finite(control.channel, 0, 15, 'control.channel', true);
    finite(control.controller, 0, 127, 'control.controller', true);
    finite(control.value, 0, 127, 'control.value', true);
  });
  doc.range = {
    min: Math.min(...doc.notes.map((n) => n.pitch)),
    max: Math.max(...doc.notes.map((n) => n.pitch)),
  };
  const clock = createV2TimeMap({ ...doc, version: 2 });
  if (!Number.isFinite(clock.duration) || clock.duration > 8 * 3600)
    fail('duration', 'execução inválida ou acima de oito horas');
  doc.measures = pianoMeasures(doc);
  return doc;
}
const find = (items, value, field) => {
  let lo = 0,
    hi = items.length;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (items[mid][field] <= value) lo = mid + 1;
    else hi = mid;
  }
  return Math.max(0, lo - 1);
};
export function createPianoTimeMap(score, speed = 1) {
  if (!Number.isFinite(speed) || speed <= 0) fail('speed', 'velocidade positiva obrigatória');
  const ppq = score.ppq ?? score.ticksPerQuarter;
  const spans = [];
  let elapsed = 0;
  for (let index = 0; index < score.tempos.length; index++) {
    const tempo = score.tempos[index],
      end = score.tempos[index + 1]?.tick ?? score.duration;
    const secondsPerTick = 60 / (tempo.bpm * ppq * speed);
    spans.push({ tick: tempo.tick, end, seconds: elapsed, secondsPerTick, bpm: tempo.bpm });
    elapsed += Math.max(0, end - tempo.tick) * secondsPerTick;
  }
  const seconds = (tick) => {
    const value = Math.max(0, Math.min(score.duration, tick));
    const span = spans[find(spans, value, 'tick')];
    return span.seconds + (value - span.tick) * span.secondsPerTick;
  };
  const tick = (seconds) => {
    const value = Math.max(0, Math.min(elapsed, seconds));
    const span = spans[find(spans, value, 'seconds')];
    return Math.min(score.duration, span.tick + (value - span.seconds) / span.secondsPerTick);
  };
  return {
    seconds,
    tick,
    duration: elapsed,
    bpm: (value) => spans[find(spans, value, 'tick')].bpm,
    spans,
  };
}

export function pianoMeasures(score) {
  const result = [];
  let cursor = 0,
    index = 0;
  while (cursor < score.duration) {
    while (index + 1 < score.meters.length && score.meters[index + 1].tick <= cursor) index++;
    const meter = score.meters[index].meter;
    const length = (score.ticksPerQuarter * 4 * meter[0]) / meter[1];
    const duration = Math.min(
      length,
      score.duration - cursor,
      (score.meters[index + 1]?.tick ?? score.duration) - cursor,
    );
    if (duration <= 0 || result.length >= 100000)
      fail('measures', 'mapa de compassos excede o limite');
    result.push({
      id: 'piano-bar-' + result.length,
      start: cursor,
      duration,
      meter: [...meter],
      groups: [meter[0]],
      sourceIndex: result.length,
      sourceStart: cursor,
      pass: 1,
      visit: result.length,
      ...(duration !== length ? { free: true } : {}),
    });
    cursor += duration;
  }
  return result;
}
export function toPianoTransportScore(score) {
  return {
    ...score,
    kind: 'piano',
    version: 2,
    swing: score.swing ?? [],
    fermatas: score.fermatas ?? [],
    percussion: [],
    tuning: [],
    capo: 0,
    instruments: [{ id: 'piano', name: 'Piano', type: 'piano', tuning: [], capo: 0 }],
    tracks: score.tracks.map((track) => ({
      ...track,
      instrumentId: 'piano',
      volume: track.volume ?? 1,
      pan: track.pan ?? 0,
      muted: track.muted ?? false,
      solo: track.solo ?? false,
    })),
    notes: score.notes.map((note) => ({
      ...note,
      eventId: note.id,
      type: 'note',
      instrumentId: 'piano',
      voiceId: 'piano',
      sourceTick: note.tick,
    })),
    measures: score.measures ?? pianoMeasures(score),
    sections: score.sections ?? [],
  };
}
