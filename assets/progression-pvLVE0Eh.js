import { l as e } from './notes-B0u1JHH8.js';
import { t } from './levels-D14XIcuv.js';
import { S as n, b as r, m as i } from './keys-BmcoUeIG.js';
import { W as a } from './main-BBPtJzU8.js';
function o(t) {
  let n = r(t);
  return n.minor ? e(n.tonic + 3, n.preferFlats) : e(n.tonic + 9, n.preferFlats) + `m`;
}
function s(e, t, n = !1) {
  return i(t, n).find((t) => t.degree === e)?.chord ?? null;
}
function c(e, t, n = !1) {
  return s(e, t, n) ?? s(e, o(t), n);
}
var l = (e) =>
  e
    .trim()
    .split(/\s+/)
    .map((e) => e.replace(/@\d+$/, ``));
function u(e, t) {
  let n = e.flatMap(l);
  if (n.every((e) => s(e, t))) return t;
  let r = o(t);
  return n.every((e) => s(e, r)) ? r : t;
}
var d = new WeakMap();
function f(e, t, n = !1, r) {
  let i = [],
    a = new Set();
  for (let o = 0; o < e.length; o++)
    for (let s = 0; s < l(e[o]).length; s++) {
      let c = _(e, o, t, n, s, r);
      c && !a.has(c.name) && (a.add(c.name), i.push(c));
    }
  return i;
}
function p(e, t, n = !1, r) {
  let i = [],
    a = [];
  for (let o = 0; o < e.length; o++) {
    let s = l(e[o]).length,
      c = [];
    for (let a = 0; a < s; a++) {
      let s = _(e, o, t, n, a, r);
      (s && i[i.length - 1]?.name !== s.name && i.push(s), c.push(Math.max(0, i.length - 1)));
    }
    a.push(c);
  }
  if (i.length > 1 && i[0].name === i[i.length - 1].name) {
    let e = i.length - 1;
    i.pop();
    for (let t of a) for (let n = 0; n < t.length; n++) t[n] === e && (t[n] = 0);
  }
  return { steps: i, at: a };
}
var m = new WeakMap();
function h(e, t) {
  let n = m.get(t);
  if (!n) {
    let r = t.frets.findIndex((e) => e !== null),
      { fingers: i, barre: o } = a(t, g(t.frets));
    m.set(
      t,
      (n = {
        id: `${e}-song`,
        name: e,
        root: t.root,
        quality: t.quality,
        frets: t.frets,
        rootString: r,
        ...(i ? { fingers: i } : {}),
        ...(o ? { barre: o } : {}),
        ...(t.bass ? { bass: t.bass } : {}),
        ...(t.light?.length ? { light: t.light } : {}),
      }),
    );
  }
  return n;
}
function g(e) {
  let t = e.filter((e) => e !== null && e > 0);
  if (t.length < 5) return;
  let n = Math.min(...t),
    r = e.map((e, t) => (e === n ? t : -1)).filter((e) => e >= 0);
  if (r.length < 2) return;
  let i = r[0],
    a = r[r.length - 1];
  for (let t = i; t <= a; t++) if (e[t] === null || e[t] < n) return;
  if (!(t.length - r.length > 3)) return { fret: n, from: i, to: a };
}
function _(e, r, i, a = !1, o = 0, f) {
  if (e.length === 0 || r < 0) return null;
  let p = d.get(e);
  p || d.set(e, (p = new Map()));
  let m = p.get(i);
  m === void 0 && p.set(i, (m = u(e, i)));
  let g = l(e[r % e.length]),
    _ = g[o] ?? g[0],
    v = f?.[_];
  if (v) {
    let e = h(_, v);
    return n().level === `easy` ? t(e) : e;
  }
  return s(_, m, a) ?? c(_, i, a);
}
export { p as i, _ as n, f as r, l as t };
