import { n as e } from './music-B3Lp4KF_.js';
import { o as t, u as n } from './notes-B0u1JHH8.js';
import { p as r } from './levels-D14XIcuv.js';
import { m as i } from './keys-BmcoUeIG.js';
import { r as a } from './chordSymbol-BUnYjfCz.js';
import { a as o, n as s, r as c } from './chords-DJx-6loC.js';
import { f as l, h as u, l as d, u as f } from './finder-CzAQflP5.js';
function p(e) {
  let t = new URLSearchParams(location.search),
    r = l(t.get(`chord`) ?? ``);
  if (!r) return !1;
  let p = f(t.get(`frets`)) ?? u(r)[0].frets,
    h = a[r.kind],
    g = d(r),
    _ = n(r.root),
    v = g ? o(g).key : h === `min` || h === `m7` ? c[_] : s[_],
    y = e.chordLayout.peek() === `letters`;
  if ((y || (e.musicalKey.value = v), g && !y)) {
    let t = i(v).find((e) => e.code === `Key${o(g).pad}`);
    if (t && t.chord.frets.join() === p.join()) return ((e.activeChord.value = t.chord), !0);
  }
  return ((e.activeChord.value = m(r.name, r.root, h, p, r.bass)), !0);
}
function m(i, a, o, s, c) {
  let l = r(s),
    u = n(c ?? a),
    d = s.map((n, r) => (n === null ? null : t(e[r] + n))),
    f = d.findIndex((e) => e === u),
    p =
      f >= 0
        ? f
        : Math.max(
            0,
            d.findIndex((e) => e !== null),
          );
  return {
    id: i,
    name: i,
    root: a,
    quality: o,
    frets: s,
    fingers: l?.fingers ?? s.map(() => null),
    rootString: p,
    ...(l?.barre ? { barre: l.barre } : {}),
    ...(c && n(c) !== n(a) ? { bass: c } : {}),
  };
}
export { p as applyChordUrl };
