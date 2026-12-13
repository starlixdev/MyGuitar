// Event-based note following. It assesses MIDI pitches/onsets, never timing,
// duration, fingering, dynamics, or acoustic audio.
export function createWaitSequence(
  score,
  { position = 0, start = 0, end = score.duration, loop = false, accepts = () => true } = {},
) {
  const byTick = new Map();
  for (const note of score.notes) {
    if (note.tick < start || note.tick >= end || !accepts(note)) continue;
    if (!byTick.has(note.tick)) byTick.set(note.tick, new Set());
    byTick.get(note.tick).add(note.pitch);
  }
  const groups = [...byTick]
    .sort(([a], [b]) => a - b)
    .map(([tick, pitches]) => ({ tick, pitches: [...pitches].sort((a, b) => a - b) }));
  let at = groups.findIndex((group) => group.tick >= position - 1e-7);
  if (at < 0) at = groups.length;
  const held = new Map(),
    hits = new Set();
  const state = () => ({
    done: at >= groups.length,
    empty: !groups.length,
    tick: groups[at]?.tick ?? end,
    expected: [...(groups[at]?.pitches || [])],
    missing: (groups[at]?.pitches || []).filter((pitch) => !hits.has(pitch)),
  });
  return {
    state,
    press(owner, pitch) {
      if (held.has(owner) || !groups[at]) return { ...state(), advanced: false };
      held.set(owner, pitch);
      const target = groups[at];
      if (!target.pitches.includes(pitch))
        return { ...state(), advanced: false, wrongPitch: pitch };
      hits.add(pitch);
      if (!target.pitches.every((note) => hits.has(note))) return { ...state(), advanced: false };
      at++;
      if (at === groups.length && loop) at = 0;
      hits.clear(); // A repeated pitch needs a fresh Note On in the next group.
      return { ...state(), advanced: true };
    },
    release(owner) {
      const pitch = held.get(owner);
      held.delete(owner);
      if (![...held.values()].includes(pitch)) hits.delete(pitch);
      return state();
    },
    resetHeld() {
      held.clear();
      hits.clear();
    },
  };
}
