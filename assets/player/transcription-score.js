export function transcriptionScore({ notes, bpm, start, end, name, model }) {
  const ppq = 960,
    scale = (bpm * ppq) / 60,
    duration = Math.max(1, Math.ceil((end - start) * scale)),
    bar = ppq * 4;
  const events = notes
    .filter((n) => n.durationSeconds > 0)
    .map((n, i) => ({
      id: `detected-${i + 1}`,
      type: 'note',
      tick: Math.max(0, Math.round(n.startTimeSeconds * scale)),
      duration: Math.max(1, Math.round(n.durationSeconds * scale)),
      pitch: n.pitchMidi,
      velocity: Math.max(0.01, Math.min(1, n.amplitude ?? 0.65)),
      confidence: Math.max(0, Math.min(1, n.amplitude ?? 0)),
      reviewed: false,
    }))
    .filter((n) => n.tick < duration);
  for (const n of events) n.duration = Math.min(n.duration, duration - n.tick);
  const measures = [];
  for (let tick = 0; tick < duration; tick += bar)
    measures.push({
      id: `m${measures.length + 1}`,
      start: tick,
      duration: Math.min(bar, duration - tick),
      meter: [4, 4],
      ...(duration - tick < bar ? { free: true } : {}),
    });
  return {
    format: 'myguitar-score',
    version: 2,
    title: `Rascunho · ${name}`.slice(0, 160),
    ticksPerQuarter: ppq,
    duration,
    instruments: [
      {
        id: 'guitar',
        name: 'Violão · posições sugeridas',
        type: 'acoustic',
        tuning: [40, 45, 50, 55, 59, 64],
        capo: 0,
      },
    ],
    tracks: [
      {
        id: 'detected',
        name: 'Notas detectadas · conferir',
        instrumentId: 'guitar',
        voices: [{ id: 'v1', events }],
      },
    ],
    tempos: [{ tick: 0, bpm }],
    measures,
    provenance: { model, source: name, sourceStart: start, sourceEnd: end, verified: false },
    review: [
      {
        severity: 'review',
        message:
          'Detecção automática sem separação de fontes. A amplitude não é probabilidade calibrada de acerto. BPM e compasso foram escolhidos para organizar o rascunho; não foram reconhecidos. Cordas são sugestões, não observações.',
      },
    ],
  };
}
