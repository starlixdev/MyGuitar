// Session preferences are shared by the keyboard, falling notes and score audio.
// Pitch splitting is a configurable practice aid, never inferred fingering.
export const PIANO_TYPES = [
  { id: 'grand', name: 'Piano de cauda', description: 'Salamander · amostras acústicas' },
  { id: 'soft', name: 'Cauda suave', description: 'Salamander · ataque e brilho suavizados' },
  { id: 'electric', name: 'Elétrico FM', description: 'Síntese FM · som elétrico' },
];
const sessions = new WeakMap();
export function createPianoPreferences() {
  let value = { type: 'grand', hand: 'all', method: 'split', split: 60, assignments: {} };
  return {
    state: () => structuredClone(value),
    type: () => value.type,
    configure(next) {
      if ('type' in next && !PIANO_TYPES.some((t) => t.id === next.type))
        throw Error('Tipo de piano inválido.');
      if ('hand' in next && !['all', 'left', 'right'].includes(next.hand))
        throw Error('Mão inválida.');
      if ('method' in next && !['split', 'tracks'].includes(next.method))
        throw Error('Divisão inválida.');
      if ('split' in next && (!Number.isInteger(next.split) || next.split < 22 || next.split > 108))
        throw Error('Nota de divisão inválida.');
      if (
        next.assignments &&
        Object.values(next.assignments).some(
          (v) => !['auto', 'left', 'right', 'both', 'none'].includes(v),
        )
      )
        throw Error('Atribuição inválida.');
      value = { ...value, ...next, assignments: { ...(next.assignments ?? value.assignments) } };
      return this.state();
    },
    accepts(note, score) {
      if (value.hand === 'all') return true;
      const track = score?.tracks?.find((t) => t.id === note.trackId);
      const assigned = value.assignments[note.trackId];
      const explicit = assigned && assigned !== 'auto' ? assigned : note.hand || track?.hand;
      const hand =
        explicit ||
        (value.method === 'split' ? (note.pitch < value.split ? 'left' : 'right') : 'none');
      return hand === value.hand || hand === 'both';
    },
  };
}
export function getPianoPreferences(engine) {
  if (!sessions.has(engine)) sessions.set(engine, createPianoPreferences());
  return sessions.get(engine);
}
