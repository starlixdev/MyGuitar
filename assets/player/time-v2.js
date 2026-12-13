import { tempoAt } from './score-v2.js';
const clamp = (x, lo, hi) => Math.max(lo, Math.min(hi, x));
const search = (array, value, get) => {
  let lo = 0,
    hi = array.length;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (get(array[mid]) <= value) lo = mid + 1;
    else hi = mid;
  }
  return Math.max(0, lo - 1);
};
export function createV2TimeMap(score, speed = 1, sectionSpeeds = {}, selection = null) {
  const ppq = score.ticksPerQuarter,
    cuts = new Set([0, score.duration]);
  for (const tempo of score.tempos) {
    cuts.add(tempo.tick);
    if (tempo.endTick !== undefined) cuts.add(tempo.endTick);
  }
  for (const section of score.sections) {
    cuts.add(section.start);
    cuts.add(section.end);
  }
  for (const f of score.fermatas) cuts.add(f.tick);
  if (selection) {
    cuts.add(selection.start);
    cuts.add(selection.end);
  }
  for (let index = 0; index < score.swing.length; index++) {
    const swing = score.swing[index],
      end = score.swing[index + 1]?.tick ?? score.duration;
    cuts.add(swing.tick);
    for (let tick = swing.tick + swing.unit / 2; tick < end; tick += swing.unit / 2) {
      cuts.add(tick);
      if (cuts.size > 250000) throw Error('Mapa rítmico excede o limite de subdivisões.');
    }
  }
  const ordered = [...cuts].filter((t) => t >= 0 && t <= score.duration).sort((a, b) => a - b),
    spans = [];
  let elapsed = 0;
  for (let i = 0; i < ordered.length - 1; i++) {
    const start = ordered[i],
      end = ordered[i + 1];
    const section = score.sections.findIndex((s) => s.start <= start && s.end > start);
    const local =
      selection && start >= selection.start && start < selection.end
        ? selection.speed
        : (sectionSpeeds[section] ?? 1);
    const swing =
      score.swing.length && score.swing[0].tick <= start
        ? score.swing[search(score.swing, start, (s) => s.tick)]
        : null;
    const swingRate = swing
      ? (start - swing.tick) % swing.unit < swing.unit / 2
        ? 2 * swing.ratio
        : 2 * (1 - swing.ratio)
      : 1;
    const bpm = tempoAt(score.tempos, start),
      last = tempoAt(score.tempos, end - 1e-8),
      slope = (last - bpm) / (end - start),
      factor = (60 * swingRate) / (ppq * speed * local);
    const integrate = (delta) =>
      Math.abs(slope) < 1e-10
        ? (delta * factor) / bpm
        : (factor / slope) * Math.log((bpm + slope * delta) / bpm);
    const hold = score.fermatas
      .filter((f) => f.tick === start)
      .reduce((sum, f) => sum + (f.extraTicks * 60) / (ppq * bpm * speed * local), 0);
    if (hold) {
      spans.push({ start, end: start, seconds: elapsed, finish: elapsed + hold, hold: true });
      elapsed += hold;
    }
    const duration = integrate(end - start);
    spans.push({
      start,
      end,
      seconds: elapsed,
      finish: elapsed + duration,
      bpm,
      slope,
      factor,
      hold: false,
    });
    elapsed += duration;
  }
  const lastHold = score.fermatas
    .filter((f) => f.tick === score.duration)
    .reduce(
      (sum, f) => sum + (f.extraTicks * 60) / (ppq * tempoAt(score.tempos, score.duration) * speed),
      0,
    );
  if (lastHold) {
    spans.push({
      start: score.duration,
      end: score.duration,
      seconds: elapsed,
      finish: elapsed + lastHold,
      hold: true,
    });
    elapsed += lastHold;
  }
  const intervals = spans.filter((s) => !s.hold);
  return {
    duration: elapsed,
    seconds(tick) {
      tick = clamp(tick, 0, score.duration);
      if (tick === score.duration) return elapsed;
      const span = intervals[search(intervals, tick, (s) => s.start)],
        delta = tick - span.start;
      return (
        span.seconds +
        (Math.abs(span.slope) < 1e-10
          ? (delta * span.factor) / span.bpm
          : (span.factor / span.slope) * Math.log((span.bpm + span.slope * delta) / span.bpm))
      );
    },
    tick(seconds) {
      seconds = clamp(seconds, 0, elapsed);
      if (seconds === elapsed) return score.duration;
      const span = spans[search(spans, seconds, (s) => s.seconds)];
      if (span.hold) return Math.max(0, span.start - 1e-7);
      const dt = seconds - span.seconds;
      const delta =
        Math.abs(span.slope) < 1e-10
          ? (dt * span.bpm) / span.factor
          : (span.bpm * (Math.exp((dt * span.slope) / span.factor) - 1)) / span.slope;
      return clamp(span.start + delta, span.start, span.end);
    },
  };
}
export function meterAt(score, tick) {
  if (score.version !== 2 && score.kind !== 'piano') {
    const unit = (score.ticksPerQuarter * 4) / score.meter[1],
      length = unit * score.meter[0];
    return {
      start: Math.floor(tick / length) * length,
      duration: length,
      meter: score.meter,
      groups: [score.meter[0]],
      sourceIndex: Math.floor(tick / length),
    };
  }
  return score.measures[search(score.measures, Math.min(tick, score.duration - 1), (m) => m.start)];
}
export function clickGrid(score, start, end) {
  const measures =
    score.version === 2
      ? score.measures
      : Array.from(
          {
            length: Math.ceil(
              score.duration / ((score.ticksPerQuarter * 4 * score.meter[0]) / score.meter[1]),
            ),
          },
          (_, i) => ({
            start: (i * score.ticksPerQuarter * 4 * score.meter[0]) / score.meter[1],
            duration: (score.ticksPerQuarter * 4 * score.meter[0]) / score.meter[1],
            meter: score.meter,
            groups: [score.meter[0]],
          }),
        );
  const clicks = [];
  for (const measure of measures) {
    if (measure.start >= end || measure.start + measure.duration <= start) continue;
    const unit = (score.ticksPerQuarter * 4) / measure.meter[1],
      accents = new Set([0]);
    let count = 0;
    for (const group of measure.groups || [measure.meter[0]]) {
      accents.add(count);
      count += group;
    }
    for (let beat = 0; beat * unit < measure.duration; beat++) {
      const tick = measure.start + beat * unit;
      if (tick >= start && tick < end)
        clicks.push({ tick, accent: accents.has(beat), measureId: measure.id });
    }
  }
  return clicks;
}
