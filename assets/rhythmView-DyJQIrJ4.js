import { t as e } from './barStarts-CM_K1JDT.js';
function t(e, t) {
  return !e || t <= 0 || e.bar < 0 ? -1 : ((e.step % t) + t) % t;
}
function n(e, t, n = 0) {
  return !e || t <= 0 || e.bar < 0 || e.bar < n
    ? -1
    : ((((e.bar - n) * e.stepsPerBar + e.step) % t) + t) % t;
}
function r(e, n) {
  let r = n.steps.length;
  if (!e || r <= 0 || e.bar < 0 || n.beatsPerBar <= 0) return -1;
  let i = n.stepsPerBeat * n.beatsPerBar,
    a = e.stepsPerBar / n.beatsPerBar,
    o;
  if (a === n.stepsPerBeat) o = t(e, i);
  else {
    let t = a > 0 ? (e.step % a) / a : 0;
    o = e.beat * n.stepsPerBeat + Math.floor(t * n.stepsPerBeat);
  }
  let s = Math.max(1, Math.floor(r / i));
  return ((((e.bar % s) * i + o) % r) + r) % r;
}
var i = (e) => (e === `-` ? `-` : e.replace(/'/g, ``));
function a(e) {
  let t = e.stepsPerBeat * e.beatsPerBar,
    n = Math.max(1, Math.floor(e.steps.length / t)),
    r = [],
    a = [],
    o = [];
  for (let s = 0; s < n; s++) {
    let n = e.steps.slice(s * t, (s + 1) * t).map(i),
      c = n.join(` `),
      l = a.indexOf(c);
    (l < 0 && ((l = a.length), a.push(c), r.push(n)), o.push(l));
  }
  return { rows: r, rowOf: o };
}
var o = (e) =>
  e
    .trim()
    .split(/\s+/)
    .map((e) => e.replace(/@\d+$/, ``));
function s(t, n, r = 4) {
  if (t.length === 0) return null;
  let i = (n ? Math.max(0, n.bar) : 0) % t.length,
    a = o(t[i]),
    s = e(t[i], r),
    c = n && n.stepsPerBar > 0 ? (n.step * r * 4) / n.stepsPerBar : 0,
    l = 0;
  if (n) for (let e = 1; e < a.length; e++) c >= (s[e] ?? 1 / 0) && (l = e);
  let u = l + 1 < a.length ? a[l + 1] : o(t[(i + 1) % t.length])[0];
  return { current: a[l], next: u, barIndex: i };
}
var c = (e) => [...e];
export { s as a, n as i, a as n, c as o, r, i as t };
