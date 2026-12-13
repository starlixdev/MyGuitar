import { tempoAt } from './score-v2.js';
const cache = new WeakMap();
export function tempoBounds(score, start = 0, end = score.duration) {
  const ticks = new Set([start, Math.max(start, end - 1e-7)]);
  for (const tempo of score.tempos)
    for (const tick of [tempo.tick, tempo.endTick])
      if (tick > start && tick < end) {
        ticks.add(tick);
        ticks.add(tick - 1e-7);
      }
  const values = [...ticks].map((tick) => tempoAt(score.tempos, tick));
  return [Math.min(...values), Math.max(...values)];
}
export function measuresOf(score) {
  if (!score) return [];
  if (cache.has(score)) return cache.get(score);
  const length = (score.ticksPerQuarter * 4 * score.meter[0]) / score.meter[1];
  const measures =
    score.version === 2 || score.kind === 'piano'
      ? score.measures
      : Array.from({ length: Math.ceil(score.duration / length) }, (_, i) => ({
          start: i * length,
          duration: Math.min(length, score.duration - i * length),
          meter: score.meter,
          sourceIndex: i,
        }));
  cache.set(score, measures);
  return measures;
}
export function measureIndex(score, tick) {
  const measures = measuresOf(score);
  let lo = 0,
    hi = measures.length;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (measures[mid].start <= tick) lo = mid + 1;
    else hi = mid;
  }
  return Math.max(0, lo - 1);
}
export function musicalPosition(score, tick) {
  const measures = measuresOf(score);
  if (!measures.length) return '';
  const index = measureIndex(score, Math.min(tick, score.duration - 1)),
    m = measures[index];
  const beat = 1 + (tick - m.start) / ((score.ticksPerQuarter * 4) / m.meter[1]);
  return `Compasso ${index + 1} / tempo ${Number(beat.toFixed(3)).toLocaleString('pt-BR')}${m.pass > 1 ? ` (volta ${m.pass})` : ''}`;
}
export function passageLabel(score, start, end) {
  if (start === 0 && end === score.duration) return 'Música inteira';
  const ms = measuresOf(score),
    a = measureIndex(score, start),
    b = measureIndex(score, Math.max(start, end - 1e-7));
  if (start === ms[a].start && end === ms[b].start + ms[b].duration)
    return a === b ? `Compasso ${a + 1}` : `Compassos ${a + 1}–${b + 1}`;
  return `${musicalPosition(score, start)} → ${musicalPosition(score, end)}`;
}
export function mediaClock(seconds) {
  const value = Math.max(0, Number.isFinite(seconds) ? seconds : 0),
    minutes = Math.floor(value / 60);
  return `${String(minutes).padStart(2, '0')}:${(value - minutes * 60).toFixed(2).padStart(5, '0').replace('.', ',')}`;
}
