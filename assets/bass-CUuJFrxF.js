import { t as e } from './rolldown-runtime-DK3Fl9T5.js';
import { t } from './music-B3Lp4KF_.js';
import { o as n, u as r } from './notes-B0u1JHH8.js';
var i = e({
  BASS_ROOT_MAX_FRET: () => 4,
  bassChordFrets: () => o,
  bassFinger: () => l,
  bassGuideDisplay: () => u,
  bassGuidePosition: () => c,
  bassRootDisplay: () => d,
  bassRootNote: () => a,
});
function a(e, i = t) {
  let a = r(e),
    o = Number.isNaN(a) ? 4 : a;
  for (let e = 0; e < i.length; e++) {
    let t = n(o - i[e]);
    if (t <= 4) return { string: e, fret: t };
  }
  return { string: 0, fret: n(o - i[0]) };
}
function o(e, n = t) {
  let r = n.length,
    i = a(e, n),
    o = Array(r).fill(null);
  o[i.string] = i.fret;
  let s = n[i.string] + i.fret,
    c = [7, 12],
    l = i.string + 1;
  for (let e of c) {
    if (l >= r) break;
    let t = s + e - n[l];
    if (t < 0 || t > i.fret + 3) break;
    ((o[l] = t), l++);
  }
  return o;
}
var s = 5;
function c(e, n, r = t, i = 0, a = 15) {
  let o = null,
    c = !1,
    l = 1 / 0;
  for (let t = 0; t < r.length; t++) {
    let u = e - r[t] - i;
    if (u < 0 || u > a) continue;
    let d = u <= s,
      f = d ? Math.abs(u - n) : u;
    (!o || (d && !c) || (d === c && f < l)) && ((o = { string: t, fret: u }), (c = d), (l = f));
  }
  return o;
}
function l(e) {
  return e <= 0 ? null : e <= 4 ? e : ((e - 5) % 4) + 1;
}
function u(e, n, r = t) {
  let i = Array(r.length).fill(0);
  return ((i[e] = n), { frets: i, fingers: i.map((t, n) => (n === e ? l(t) : null)) });
}
function d(e, n = t) {
  let r = a(e, n),
    i = Array(n.length).fill(0);
  return (
    (i[r.string] = r.fret),
    { frets: i, fingers: i.map((e, t) => (t === r.string && e > 0 ? 1 : null)) }
  );
}
export { c as n, i as r, o as t };
