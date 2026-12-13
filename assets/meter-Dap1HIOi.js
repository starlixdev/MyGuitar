import { t as e } from './rolldown-runtime-DK3Fl9T5.js';
import {
  C as t,
  D as n,
  F as r,
  G as i,
  P as a,
  _ as o,
  b as s,
  o as c,
  s as l,
  u,
  x as d,
  z as f,
} from './catalog-CrWjazFb.js';
import { $ as p, tt as m } from './main-BBPtJzU8.js';
import { u as h } from './i18n-S-B_ADX3.js';
var g = e({
  bpmAcross: () => x,
  currentMeter: () => D,
  freePlayPattern: () => b,
  matchDrumsToPattern: () => T,
  matchPatternToDrums: () => E,
  patternForDrums: () => y,
  patternMeter: () => _,
});
function _(e) {
  return e.stepsPerBeat === 3 && e.beatsPerBar === 2 ? `6/8` : `${e.beatsPerBar}/4`;
}
var v = (e) => (e === `strum` ? [...u, ...c, ...o] : l);
function y(e, n) {
  let i = t(n);
  if (!n || !i || d(e, i)) return n;
  let a = v(n.kind),
    o = (t) => (t && d(e, t) ? t : void 0),
    s = r(e.meter),
    c = (t) => t.beatsPerBar % s === 0 && (t.stepsPerBeat === 3) == (e.stepsPerBeat === 3),
    l =
      (e.suggests ?? []).map((e) => o(a.find((t) => t.id === e))).find(Boolean) ??
      a.find((t) => d(e, t)) ??
      (c(i) ? i : a.find(c));
  return l ? { kind: n.kind, id: l.id } : n;
}
function b(e, t = !1) {
  if (e.patternByHand.value) return null;
  if (!m(e, t)) return e.autoPattern.value;
  let n = s(e.drumStyle.value);
  return n ? y(n, p) : p;
}
function x(e, t, n, r) {
  return !e || (e === `6/8`) == (t === `6/8`)
    ? n
    : r
      ? r.defaultBpm
      : Math.round(t === `6/8` ? (n * 2) / 3 : (n * 3) / 2);
}
function S(e) {
  return !!a(e.progression.peek())?.song;
}
function C(e, t) {
  return t === e.bpm.peek() ? `` : ((e.bpm.value = t), `, ${t} BPM`);
}
function w(e, t) {
  let n = e.bpm.peek();
  return t === `6/8 in 3`
    ? h(`Tempo {bpm} BPM: this {meter} counts three beats a bar.`, { bpm: n, meter: `6/8` })
    : h(
        t === `6/8` || t === `12/8`
          ? `Tempo {bpm} BPM: {meter} counts dotted quarters.`
          : `Tempo {bpm} BPM: {meter} counts quarter notes.`,
        { bpm: n, meter: t },
      );
}
function T(e, r, i) {
  let a = t(r);
  if (!a || S(e)) return null;
  let o = _(a),
    c = e.drumStyle.peek(),
    l = n(a, c),
    u = s(l);
  if (l !== c && u) {
    e.drumStyle.value = u.id;
    let t = C(e, x(i, o, e.bpm.peek(), u)),
      n = h(u.name);
    return t
      ? h(`Drums switched to {style} to match {meter}, {bpm} BPM.`, {
          style: n,
          meter: o,
          bpm: e.bpm.peek(),
        })
      : h(`Drums switched to {style} to match {meter}.`, { style: n, meter: o });
  }
  return c === null && C(e, x(i, o, e.bpm.peek())) ? w(e, o) : null;
}
function E(e, n, r) {
  let a = s(n);
  if (!a || S(e)) return null;
  let o = i(a),
    c = f(a),
    l = C(e, x(r, o, e.bpm.peek(), a)),
    u = e.autoPattern.peek(),
    d = y(a, u),
    p = t(d);
  if (d && p && (d.kind !== u?.kind || d.id !== u.id)) {
    e.autoPattern.value = d;
    let t = h(p.name).split(` · `)[0];
    return l
      ? h(`Guitar pattern switched to {pattern} to match {meter}, {bpm} BPM.`, {
          pattern: t,
          meter: c,
          bpm: e.bpm.peek(),
        })
      : h(`Guitar pattern switched to {pattern} to match {meter}.`, { pattern: t, meter: c });
  }
  return l ? w(e, o) : null;
}
function D(e) {
  let n = s(e.drumStyle.peek());
  if (n) return i(n);
  let r = t(e.autoPattern.peek());
  return r ? _(r) : null;
}
export { g as a, E as i, b as n, T as r, D as t };
