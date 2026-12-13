// Musical string numbers are high -> low; tuning arrays are low -> high.
export function possiblePositions(pitch, instrument) {
  const { tuning, capo = 0, frets = 24 } = instrument;
  return tuning.flatMap((open, index) => {
    const exact = pitch - open - capo,
      fret = Math.round(exact);
    return Math.abs(exact - fret) < 0.001 && fret >= 0 && fret <= frets - capo
      ? [{ string: tuning.length - index, fret }]
      : [];
  });
}
export function resolvePositions(events, instrument, { maxStretch = 5 } = {}) {
  const notes = events
    .filter((e) => e.type === 'note')
    .sort((a, b) => a.tick - b.tick || b.pitch - a.pitch);
  const issues = [];
  let active = [],
    previous = 0;
  for (let index = 0; index < notes.length;) {
    const tick = notes[index].tick,
      group = [];
    while (index < notes.length && notes[index].tick === tick) group.push(notes[index++]);
    active = active.filter((n) => n.tick + n.duration > tick);
    const occupied = new Set(active.map((n) => n.string));
    const fixed = group.filter((n) => n.string !== undefined);
    for (const n of fixed) occupied.add(n.string);
    const unresolved = group.filter((n) => n.string === undefined);
    let best = null,
      visited = 0;
    function search(i, chosen, used, cost) {
      if (++visited > 10000) return;
      if (best && cost >= best.cost) return;
      if (i === unresolved.length) {
        best = { chosen: [...chosen], cost };
        return;
      }
      const note = unresolved[i];
      const candidates = possiblePositions(
        note.pitch - (note.techniques?.bend?.[0]?.semitones || 0),
        instrument,
      ).filter((p) => !used.has(p.string));
      for (const p of candidates) {
        const held = [...active, ...fixed, ...chosen].filter((n) => n.fret > 0).map((n) => n.fret);
        const span = held.length
          ? Math.max(p.fret || held[0], ...held) - Math.min(p.fret || held[0], ...held)
          : 0;
        if (span > maxStretch) continue;
        const nextCost = cost + Math.abs((p.fret || previous) - previous) + p.fret * 0.08;
        const nextUsed = new Set(used);
        nextUsed.add(p.string);
        search(i + 1, [...chosen, { ...p }], nextUsed, nextCost);
      }
      // Keep playable notes when an imported chord also contains an impossible pitch.
      search(i + 1, [...chosen, null], used, cost + 10000);
    }
    if (unresolved.length <= 12) search(0, [], occupied, 0);
    if (!best && unresolved.length) {
      for (const note of unresolved) {
        note.unplayable = true;
        issues.push({
          severity: 'adaptation',
          eventId: note.id,
          tick,
          message:
            'Não há posição simultânea disponível sem interromper uma nota sustentada. Corrija a digitação ou adapte a composição.',
        });
      }
    } else
      unresolved.forEach((note, i) => {
        if (!best.chosen[i]) {
          note.unplayable = true;
          issues.push({
            severity: 'adaptation',
            eventId: note.id,
            tick,
            message:
              'Altura sem posição disponível neste ataque. A nota permanece no documento para correção.',
          });
          return;
        }
        Object.assign(note, best.chosen[i]);
        delete note.unplayable;
        note.positionSuggested = true;
        issues.push({
          severity: 'review',
          eventId: note.id,
          tick,
          message:
            'Posição sugerida a partir da altura; corda e dedo da gravação não foram identificados.',
        });
      });
    const fretted = [...active, ...group].filter((n) => !n.unplayable && n.fret > 0);
    if (fretted.length) {
      previous = fretted.reduce((sum, n) => sum + n.fret, 0) / fretted.length;
      if (
        Math.max(...fretted.map((n) => n.fret)) - Math.min(...fretted.map((n) => n.fret)) >
        maxStretch
      )
        issues.push({
          severity: 'adaptation',
          tick,
          message: `Abertura acima de ${maxStretch} casas. Revise o alcance físico e as sustentações.`,
        });
    }
    active.push(...group.filter((n) => !n.unplayable));
  }
  return { events, issues };
}
