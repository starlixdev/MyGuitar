// Simultaneous attacks share a column. Strums are written as vertical chords;
// individual attack times remain unchanged for audio, seeking and highlighting.
export function indexTablature(score) {
  const events = new Map(score.events.map((event) => [event.id, event]));
  function build(stackStrums) {
    const notes = new Map(),
      cells = new Set();
    let collision = false;
    for (const note of score.notes) {
      const event = events.get(note.event);
      const tick = stackStrums && event?.type === 'strum' ? event.tick : note.tick;
      const cell = `${tick}:${note.string}`;
      if (cells.has(cell)) collision = true;
      cells.add(cell);
      if (!notes.has(tick)) notes.set(tick, []);
      notes.get(tick).push({ ...note, displayTick: tick });
    }
    return { notes, collision };
  }
  let grouped = build(true);
  // Preserve all attacks if unusual interleaved voices would share a cell.
  if (grouped.collision) grouped = build(false);
  const eventIndex = new Map();
  for (const event of score.events) {
    if (!eventIndex.has(event.tick)) eventIndex.set(event.tick, []);
    eventIndex.get(event.tick).push(event);
  }
  return {
    notes: grouped.notes,
    events: eventIndex,
    columns: [...new Set([...grouped.notes.keys(), ...eventIndex.keys()])].sort((a, b) => a - b),
  };
}
