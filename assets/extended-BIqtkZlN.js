import { a as e, l as t } from './chordSymbol-BUnYjfCz.js';
var n = { '7sus4': `7sus4`, 9: `9`, m9: `m9`, maj9: `maj9`, madd9: `m(add9)`, mmaj7: `m(maj7)` };
function r(r, i, a) {
  let o = r + n[i],
    s = t(o);
  if (!s) return null;
  let c = e(s, a ? { tuning: a } : {}),
    l = Math.max(
      0,
      c.frets.findIndex((e) => e !== null),
    );
  return {
    id: o,
    name: o,
    root: r,
    quality: c.quality,
    frets: c.frets,
    fingers: c.fingers,
    rootString: l,
    ...(c.barre ? { barre: c.barre } : {}),
  };
}
export { r as extendedShape };
