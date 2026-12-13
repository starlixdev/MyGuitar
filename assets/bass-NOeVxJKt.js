import { c as e, o as t, u as n } from './notes-B0u1JHH8.js';
var r = (function (e) {
    return (
      (e[(e.Rest = 0)] = `Rest`),
      (e[(e.Hold = 1)] = `Hold`),
      (e[(e.Note = 2)] = `Note`),
      (e[(e.Ghost = 3)] = `Ghost`),
      (e[(e.Approach = 4)] = `Approach`),
      (e[(e.LeadIn = 5)] = `LeadIn`),
      e
    );
  })({}),
  i = new Set([`R`, `2`, `b3`, `3`, `4`, `b5`, `5`, `b6`, `6`, `M6`, `b7`, `7`, `8`]);
function a(t) {
  let n = t.trim(),
    r = n.endsWith(`'`),
    a = r ? n.slice(0, -1) : n,
    o = /^([A-G][#b]?)(-?\d)$/.exec(a);
  if (o) {
    let t = e(o[1], Number(o[2]));
    if (Number.isFinite(t))
      return { kind: 2, degree: `R`, staccato: r, low: !1, high: !1, midi: t };
  }
  let s = a.endsWith(`,`),
    c = a.endsWith(`^`),
    l = s || c ? a.slice(0, -1) : a,
    u = !s && !c;
  if (l === `-` && !r && u) return { kind: 0, degree: `R`, staccato: !1, low: !1, high: !1 };
  if (l === `~` && !r && u) return { kind: 1, degree: `R`, staccato: !1, low: !1, high: !1 };
  if (l === `g` && u) return { kind: 3, degree: `R`, staccato: !0, low: !1, high: !1 };
  if (l === `A` && !s) return { kind: 4, degree: `R`, staccato: r, low: !1, high: c };
  if (l === `L` && u) return { kind: 5, degree: `R`, staccato: r, low: !1, high: !1 };
  if (i.has(l)) return { kind: 2, degree: l, staccato: r, low: s, high: c };
  throw Error(`bad bass token "${t}"`);
}
function o(e) {
  let t = e.steps.map(a),
    n;
  if (e.byChord) {
    n = new Map();
    for (let [r, i] of Object.entries(e.byChord)) {
      if (i.length !== t.length)
        throw Error(`bass pattern ${e.id}: ${r} has ${i.length} steps, not ${t.length}`);
      n.set(r, i.map(a));
    }
  }
  return {
    id: e.id,
    stepsPerBeat: e.stepsPerBeat,
    beatsPerBar: e.beatsPerBar,
    bars: e.bars ?? 1,
    steps: t,
    riff: e.riff === !0,
    ...(n ? { byChord: n } : {}),
    ...(e.tieAcrossBars && { tieAcrossBars: !0 }),
  };
}
function s(e) {
  return 28 + t(e - 4);
}
function c(e, t) {
  let n = s(e);
  if (!(t > 0)) return n;
  let r = n + 12;
  return r > 43 ? n : Math.abs(r - t) < Math.abs(n - t) ? r : n;
}
function l(e) {
  switch (e) {
    case `min`:
    case `m7`:
    case `dim`:
    case `dim7`:
    case `m7b5`:
    case `mMaj7`:
      return 3;
    case `sus4`:
      return 5;
    case `sus2`:
      return 2;
    case `5`:
      return 7;
    default:
      return 4;
  }
}
function u(e) {
  let t = e;
  return t === `dim` || t === `dim7` || t === `m7b5` ? 6 : t === `aug` || t === `aug7` ? 8 : 7;
}
function d(e) {
  let t = e;
  return t === `maj7` || t === `maj9` || t === `mMaj7` ? 11 : t === `dim7` ? 9 : 10;
}
function f(e) {
  let t = e;
  return t === `min` || t === `m7` || t === `m9` || t === `m11` || t === `mMaj7` ? 8 : 9;
}
function p(e, t, n = 7, r = 10, i = 9) {
  switch (e) {
    case `R`:
      return 0;
    case `2`:
      return 2;
    case `b3`:
      return 3;
    case `3`:
      return t;
    case `4`:
      return 5;
    case `b5`:
      return 6;
    case `5`:
      return n;
    case `b6`:
      return 8;
    case `6`:
      return i;
    case `M6`:
      return 9;
    case `b7`:
      return r;
    case `7`:
      return 11;
    case `8`:
      return 12;
  }
}
function m(e) {
  return e - 1 >= 28 ? e - 1 : e + 1;
}
function h(e, n, r, i) {
  if (t(e - n) === 0) return n - 5 >= 28 ? n - 5 : n + i;
  let a = (e) => {
    let a = t(e - n);
    return a === 0 || a === r || a === i;
  };
  if (e - 1 >= 28 && a(e - 1)) return e - 1;
  if (e - 2 >= 28 && a(e - 2)) return e - 2;
  let o = n + i,
    s = o - 12;
  return s >= 28 && Math.abs(s - e) < Math.abs(o - e) ? s : o;
}
function g(e, r) {
  let i = n(e.root);
  return Number.isNaN(i) ? 0 : t(i + r);
}
function _(e, t) {
  return t.length ? 0 : e;
}
function v(e, r, i = 0) {
  let a = e.bass ?? e.root,
    o = n(a);
  return Number.isNaN(o) ? g(e, r + i) : t(o + r + i);
}
function y(e, n, r) {
  let i = Math.min(e.length, n.length);
  for (let a = 0; a < i; a++) {
    let i = e[a];
    if (i != null) return t(n[a] + r + i);
  }
  return -1;
}
function b(e, n, r, i) {
  let a = !1,
    o = Math.min(e.length, n.length);
  for (let s = 0; s < o; s++) {
    let o = e[s];
    if (o == null) continue;
    let c = t(n[s] + r + o - i);
    if (c === 4) return 4;
    c === 3 && (a = !0);
  }
  return a ? 3 : 4;
}
function x(e, n, r, i) {
  let a = 0,
    o = Math.min(e.length, n.length);
  for (let s = 0; s < o; s++) {
    let o = e[s];
    o != null && (a |= 1 << t(n[s] + r + o - i));
  }
  let s = a & 128 ? 7 : a & 64 ? 6 : a & 256 && !(a & 512) ? 8 : 7,
    c = a & 2048 && !(a & 1024) ? 11 : 10;
  return s * 16 + c;
}
function S(e, t, n, r, i = 0, a = !1) {
  let o = e.length,
    s = e[t % o];
  if (s.kind === 3) return Math.min(0.08, r * 0.5);
  let c = (Math.floor(t / n) + 1) * n,
    l = 1,
    u = t + 1,
    d = a ? t + o - (t % o) : c;
  for (; u < d && e[u % o].kind === 1; u++) l++;
  if (s.staccato) return l > 1 ? r * 0.5 * l : r * 0.45;
  if (i > 0 && u < c && e[u % o].kind === 0) {
    let t = 0;
    for (; u + t < c && e[(u + t) % o].kind === 0;) t++;
    u + t < c && t < i && (l += t);
  }
  return l * r * 0.97;
}
function C(e, t, n, r = 0) {
  let i = w;
  return e === 0 || (r > 0 && e % r === 0)
    ? i.downbeat
    : e % t === 0 || (n && n.length > 0 && n[(e + 1) % n.length].kind === 1)
      ? i.beat
      : i.offbeat;
}
var w = { downbeat: 0.72, beat: 0.66, offbeat: 0.58 };
export {
  g as _,
  C as a,
  l as b,
  x as c,
  h as d,
  c as f,
  v as g,
  d as h,
  s as i,
  y as l,
  a as m,
  m as n,
  p as o,
  o as p,
  S as r,
  u as s,
  r as t,
  b as u,
  _ as v,
  f as y,
};
