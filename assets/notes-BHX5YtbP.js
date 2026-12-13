function e(e, t, n, r) {
  return (e[n] ?? 40) + t + r;
}
function t(e, t) {
  return 2 ** ((e - t) / 12);
}
function n(e) {
  return 440 * 2 ** ((e - 69) / 12);
}
function r(e) {
  return 10 ** (e / 20);
}
function i(e, t, n) {
  let r = -1,
    i = 1 / 0;
  for (let a = 0; a < e.length; a++) {
    let o = e[a];
    if (!o.available) continue;
    let s = Math.abs(o.midi - t),
      c = n !== void 0 && o.string === n ? 0 : s === 0 ? 6 : 2,
      l = s * 4 + c + (o.midi >= t ? 0 : 1);
    l < i && ((i = l), (r = a));
  }
  return r;
}
function a(e, t) {
  return t >= e.velLo && (t < e.velHi || (e.velHi >= 1 && t >= 1));
}
function o(e, t) {
  let n = t < 0 ? 0 : t > 1 ? 1 : t,
    r = -1,
    i = 1 / 0;
  for (let t = 0; t < e.length; t++) {
    let o = e[t];
    if (!o.available) continue;
    if (a(o, n)) return t;
    let s = n < o.velLo ? o.velLo - n : n - o.velHi;
    s < i && ((i = s), (r = t));
  }
  return r;
}
function s(e, t, r) {
  let i = Math.min(1, (e < 0 ? 0 : e > 1 ? 1 : e) / Math.max(0.05, Math.min(1, t))),
    a = 1200,
    o = a * (18e3 / a) ** i;
  return Math.min(2e4, Math.max(o, n(r) * 4));
}
var c = { acoustic: 3, nylon: 1, electric: 6 },
  l = 57;
function u(e, t = `acoustic`) {
  let n = (l - e) / 17,
    i = n < 0 ? 0 : n > 1 ? 1 : n;
  return r(c[t] * i);
}
var d = 2.5,
  f = { acoustic: 24, nylon: 24, electric: 20, bass: 18 };
function p(e, t) {
  let n = e < 0 ? 0 : e > 1 ? 1 : e;
  return r(-t * (1 - n));
}
var m = 0.5;
function h(e, t) {
  let n = t - e - 2;
  return n <= 0 ? 1 : r(Math.min(3, n * m));
}
var g = { 0.25: 2.5, 0.5: 2, 0.75: 1, 1: 0 };
function _(e) {
  return r(g[e] ?? 0);
}
var v = { soft: 0.2, medium: 0.57, hard: 0.87 };
function y(e, t) {
  return t.picked
    ? e >= 0.75
      ? v.medium
      : v.soft
    : t.strings > 1
      ? t.gapMs <= 7
        ? v.hard
        : v.medium
      : t.swipe && e >= 0.85
        ? v.hard
        : v.medium;
}
var b = 0.55,
  x = 0.76,
  S = [`tele-neck`, `tele-bridge`],
  C = 0.69;
function w(e) {
  let t = Math.max(0, Math.min(1, e)),
    { soft: n, hard: r } = T;
  return t < r ? (t / r) * n : n + ((t - r) / (1 - r)) * (C - n);
}
var T = { soft: 0.4, hard: 0.75 };
function E(e) {
  let t = Math.max(0, Math.min(1, e));
  return t <= 0.55
    ? (t / b) * T.soft
    : t < 0.76
      ? T.soft + ((t - b) / 0.20999999999999996) * (T.hard - T.soft)
      : T.hard + ((t - x) / 0.24) * (1 - T.hard);
}
export {
  p as _,
  _ as a,
  w as c,
  n as d,
  e as f,
  s as g,
  i as h,
  y as i,
  E as l,
  o as m,
  S as n,
  r as o,
  t as p,
  f as r,
  h as s,
  d as t,
  u,
};
