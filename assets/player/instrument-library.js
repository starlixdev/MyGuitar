import { resolveInstrumentScore } from './instrument-selection.js';

export const INSTRUMENT_SLOTS = [
  'acoustic',
  'nylon',
  'electric-single',
  'electric-humbucker',
  'bass',
  'piano',
];
export function instrumentSlot(selection = {}) {
  if (selection.type === 'electric')
    return String(selection.variant || '').startsWith('lp')
      ? 'electric-humbucker'
      : 'electric-single';
  return INSTRUMENT_SLOTS.includes(selection.type) ? selection.type : 'acoustic';
}
export const slotSelection = (slot) =>
  slot.startsWith('electric-')
    ? { type: 'electric', variant: slot === 'electric-humbucker' ? 'lp-neck' : 'tele-neck' }
    : { type: slot };

// Only explicit imports occupy a slot. Compatible borrowing never claims it,
// changes another import, or writes a converted score over the original file.
export function createInstrumentLibrary({ parse }) {
  const entries = new Map(),
    snapshots = new Map(),
    suppressed = new Set();
  let revision = 0;
  function compatible(entry, target) {
    const key = instrumentSlot(target);
    if (!entry.compatibility.has(key))
      entry.compatibility.set(key, resolveInstrumentScore(entry.score, target).available);
    return entry.compatibility.get(key);
  }
  function make(text, score, id) {
    return {
      text: typeof text === 'string' ? text : JSON.stringify(text),
      score,
      id,
      compatibility: new Map(),
    };
  }
  return {
    own: (target) => entries.get(instrumentSlot(target)) || null,
    choose(target, preferred = null) {
      const slot = instrumentSlot(target),
        own = entries.get(slot);
      if (own) return compatible(own, target) ? own : null;
      if (suppressed.has(slot)) return null;
      if (preferred && [...entries.values()].includes(preferred) && compatible(preferred, target))
        return preferred;
      return [...entries.values()].reverse().find((entry) => compatible(entry, target)) || null;
    },
    import(text, score, target) {
      let slot = instrumentSlot(target);
      const candidate = make(text, score, 'pending');
      if (!compatible(candidate, target)) {
        // An import made while viewing another family can fill its natural,
        // empty destination, but never silently replace an existing import.
        slot = (
          score.kind === 'piano'
            ? ['piano']
            : ['bass', 'acoustic', 'nylon', 'electric-single', 'electric-humbucker', 'piano']
        ).find((key) => !entries.has(key) && compatible(candidate, slotSelection(key)));
        if (!slot) return null;
      }
      const entry = make(text, score, `${slot}:${++revision}`);
      entries.delete(slot); // Reinserting keeps fallback priority in import order.
      entries.set(slot, entry);
      suppressed.delete(slot);
      snapshots.delete(slot);
      return { slot, entry };
    },
    capture(target, entry, value) {
      if (entry)
        snapshots.set(instrumentSlot(target), { entryId: entry.id, ...structuredClone(value) });
    },
    snapshot(target, entry) {
      const saved = snapshots.get(instrumentSlot(target));
      return saved?.entryId === entry?.id ? structuredClone(saved) : null;
    },
    clear(target) {
      const slot = instrumentSlot(target);
      entries.delete(slot);
      snapshots.delete(slot);
      suppressed.add(slot);
    },
    export() {
      return {
        version: 1,
        revision,
        entries: Object.fromEntries(
          [...entries].map(([slot, e]) => [slot, { text: e.text, id: e.id }]),
        ),
        snapshots: Object.fromEntries(snapshots),
        suppressed: [...suppressed],
      };
    },
    restore(value) {
      if (value?.version !== 1 || !value.entries || typeof value.entries !== 'object') return false;
      for (const slot of INSTRUMENT_SLOTS) {
        const saved = value.entries[slot];
        if (typeof saved?.text !== 'string') continue;
        try {
          entries.set(slot, make(saved.text, parse(saved.text), saved.id || `${slot}:restored`));
        } catch {
          /* A bad slot cannot hide other valid imports. */
        }
      }
      revision = Number.isSafeInteger(value.revision) ? value.revision : 0;
      for (const slot of INSTRUMENT_SLOTS) {
        if (value.snapshots?.[slot]) snapshots.set(slot, value.snapshots[slot]);
        if (value.suppressed?.includes(slot)) suppressed.add(slot);
      }
      return true;
    },
  };
}
