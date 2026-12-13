import { noteName } from './score.js';
export function mountExtendedFretboard(container) {
  const root = document.createElement('div');
  root.className = 'score-extended';
  root.hidden = true;
  container.append(root);
  const ns = 'http://www.w3.org/2000/svg';
  let instrument = null,
    lastKey = null;
  const node = (tag, attrs, text) => {
    const e = document.createElementNS(ns, tag);
    for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, String(v));
    if (text !== undefined) e.textContent = text;
    return e;
  };
  function frame(notes = []) {
    if (!instrument) return;
    const key = notes.map((n) => `${n.string}:${n.fret}:${n.leftFinger ?? ''}`).join(',');
    if (key === lastKey) return;
    lastKey = key;
    const count = instrument.tuning.length,
      frets = Math.max(24, instrument.frets - instrument.capo),
      step = 740 / frets,
      height = 45 + count * 23,
      svg = node('svg', {
        viewBox: `0 0 880 ${height}`,
        role: 'img',
        'aria-label': `Braço de ${count} cordas. Numeração da aguda à grave.`,
      });
    for (let fret = 0; fret <= frets; fret++) {
      const x = 90 + fret * step;
      svg.append(node('line', { x1: x, x2: x, y1: 26, y2: height - 12, stroke: '#c6d0df' }));
      if (fret < frets)
        svg.append(
          node('text', { x: x + 13, y: 17, 'text-anchor': 'middle', fill: '#334b69' }, fret + 1),
        );
    }
    for (let string = 1; string <= count; string++) {
      const y = 35 + (string - 1) * 23;
      svg.append(
        node('line', { x1: 68, x2: 850, y1: y, y2: y, stroke: '#75869b' }),
        node(
          'text',
          { x: 4, y: y + 4, fill: '#334b69' },
          `${string}ª ${noteName(instrument.tuning[count - string] + instrument.capo).replace(/-?\d+$/, '')}`,
        ),
      );
    }
    for (const n of notes) {
      const string = count - n.string,
        x = n.fret === 0 ? 77 : 90 + (n.fret - 0.5) * step,
        y = 35 + (string - 1) * 23;
      svg.append(
        node('circle', { cx: x, cy: y, r: 9, fill: '#1765c1' }),
        node('text', { x, y: y + 4, 'text-anchor': 'middle', fill: '#fff' }, n.fret),
      );
    }
    root.replaceChildren(svg);
  }
  return {
    load(value) {
      instrument = value;
      lastKey = null;
      root.hidden =
        !value || (value.tuning.length === 6 && value.type !== 'bass') || !value.tuning.length;
      if (!root.hidden) frame();
    },
    frame(notes) {
      if (!root.hidden) frame(notes);
    },
    destroy() {
      root.remove();
    },
  };
}
