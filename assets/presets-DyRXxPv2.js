import { t as e } from './rolldown-runtime-DK3Fl9T5.js';
import { a as t } from './signals-CSqnLZAQ.js';
import { t as n } from './msg-Dfvzj6n2.js';
import { m as r, r as i } from './audio-CMaXBdLq.js';
import { n as a } from './music-B3Lp4KF_.js';
import { i as o } from './early-F-7VY4IS.js';
import './preact-DQLwzdTU.js';
import { v as s } from './main-BBPtJzU8.js';
import './i18n-S-B_ADX3.js';
function c(e) {
  return {
    key: e.musicalKey.value,
    bpm: e.bpm.value,
    capo: e.capo.value,
    tuning: e.tuning.value,
    drums: e.drumStyle.value,
    bass: e.bassPattern.value,
    heldTops: e.heldTops.value,
    guitar: e.bandGuitar.value,
  };
}
function l(e, t) {
  ((e.musicalKey.value = t.key),
    (e.bpm.value = t.bpm),
    (e.capo.value = t.capo),
    (e.tuning.value = t.tuning),
    (e.drumStyle.value = t.drums),
    (e.bassPattern.value = t.bass),
    (e.heldTops.value = t.heldTops),
    (e.bandGuitar.value = t.guitar));
}
function u(e) {
  let t = e.sessionDefaults.value;
  return t !== null && JSON.stringify(c(e)) !== JSON.stringify(t);
}
function d(e) {
  return e.progression.value === null
    ? o(`Free play`)
    : e.sessionSong.value?.id === e.progression.value
      ? e.sessionSong.value.name
      : o(`Song`);
}
function f(e) {
  t(() => {
    ((e.recordBandRequested.value = !1),
      (e.recordRequested.value = !1),
      (e.replayRequested.value = null),
      (e.originalReplayRequested.value = null),
      (e.playRequested.value = !1),
      (e.holdLoop.value = !1));
  });
}
var p = new WeakMap();
function m(e, t, n) {
  p.set(e, { from: p.get(e)?.from ?? t, to: g(e), song: n });
}
function h(e, n) {
  if (e.instrument.peek() !== `bass`) {
    n();
    return;
  }
  t(() => {
    ((e.instrument.value = e.bandInstrument.peek()), n());
    let t = e.instrument.peek();
    (t !== `bass` && (e.bandInstrument.value = t), (e.instrument.value = `bass`));
  });
}
var g = (e) => ({
    instrument: e.instrument.peek(),
    fx: e.fx.peek(),
    preset: e.soundPreset.peek(),
    sets: e.sampleSets.peek(),
  }),
  _ = (e, t) =>
    e.instrument === t.instrument &&
    JSON.stringify(e.fx) === JSON.stringify(t.fx) &&
    r(`electric`, e.sets) === r(`electric`, t.sets);
function v(e) {
  h(e, () => y(e));
}
function y(e) {
  let t = p.get(e);
  if ((p.delete(e), !t)) return;
  let n = e.sampleSets.peek(),
    i = r(`electric`, n) === r(`electric`, t.to.sets);
  if (e.instrument.peek() === t.to.instrument && i) {
    ((e.instrument.value = t.from.instrument),
      (e.fx.value = t.from.fx),
      (e.soundPreset.value = t.from.preset),
      (e.sampleSets.value = t.from.sets));
    return;
  }
  if (e.fx.peek().rig) {
    let { rig: t, ...n } = e.fx.peek();
    e.fx.value = n;
  }
  if (i && r(`electric`, n) !== r(`electric`, t.from.sets)) {
    let { electric: r, ...i } = n;
    e.sampleSets.value =
      t.from.sets.electric === void 0 ? i : { ...i, electric: t.from.sets.electric };
  }
}
var b = new WeakMap(),
  x = new WeakMap();
function S(e, t, n, r, i, a = !1) {
  let o = x.get(e) === !0;
  (x.delete(e),
    t
      ? ((!e.bandOn.peek() || o) && x.set(e, !0), (e.bandOn.value = !0))
      : o && e.bandOn.peek() && (e.bandOn.value = !1),
    a !== null && w(e, a),
    T(e, `keysVolume`, n),
    T(e, `bassVolume`, r),
    T(e, `drumVolume`, i));
}
var C = new WeakMap();
function w(e, t) {
  let n = C.get(e);
  if (t) {
    let t = e.keysPatch.peek();
    (n === void 0 && t !== null && C.set(e, t), (e.keysPatch.value = null));
    return;
  }
  n !== void 0 && (C.delete(e), e.keysPatch.peek() === null && (e.keysPatch.value = n));
}
function T(e, t, n) {
  let r = b.get(e) ?? {};
  b.set(e, r);
  let i = r[t];
  (i && n === void 0 && (e[t].peek() === i.set && (e[t].value = i.was), delete r[t]),
    n !== void 0 && (i ? (i.set = n) : (r[t] = { was: e[t].peek(), set: n }), (e[t].value = n)));
}
function E(e) {
  (f(e),
    t(() => {
      (v(e),
        S(e, !1, void 0, void 0),
        (e.progression.value = null),
        (e.sessionSong.value = null),
        (e.sessionDefaults.value = null),
        (e.songVibrato.value = null),
        (e.mobileSongChords.value = []),
        l(e, {
          key: `G`,
          bpm: 90,
          capo: 0,
          tuning: a,
          drums: null,
          bass: null,
          heldTops: !1,
          guitar: !0,
        }),
        (e.metronome.value = !1),
        (e.sessionNotice.value = null));
    }));
}
var D = e({
    SOUND_PRESETS: () => j,
    applyPreset: () => J,
    bandGuitarFx: () => K,
    defaultSound: () => B,
    isDefaultSound: () => U,
    isHouseSound: () => z,
    presetMatching: () => R,
    resetSound: () => W,
    songElectricFx: () => G,
    songSound: () => V,
    songSoundOn: () => H,
    switchInstrument: () => L,
    withSongTone: () => q,
  }),
  O = (e, t, n, r, i = 0.8) => ({ drive: e, eq: t, reverb: n, delay: r, master: i }),
  k = (e = 0.3, t = 0.55, n = 0.7) => ({ type: `off`, gain: e, tone: t, level: n }),
  A = { mix: 0, timeMs: 350, feedback: 0.25 },
  j = [
    {
      id: `clean-electric`,
      name: n(`Clean Electric`),
      instrument: `electric`,
      fx: O(
        k(0.3, 0.6),
        { low: 0, mid: 0, high: 1 },
        { mix: 0.18, type: `room` },
        { mix: 0.1, timeMs: 350, feedback: 0.25 },
      ),
    },
    {
      id: `crunch`,
      name: n(`Crunch`),
      instrument: `electric`,
      fx: O(
        { type: `overdrive`, gain: 0.2, tone: 0.45, level: 0.65 },
        { low: 2, mid: 1, high: 0 },
        { mix: 0.12, type: `room` },
        A,
      ),
    },
    {
      id: `classic-rock`,
      name: n(`Classic Rock`),
      instrument: `electric`,
      fx: O(
        { type: `overdrive`, gain: 0.35, tone: 0.45, level: 0.53 },
        { low: 3, mid: 2, high: 0 },
        { mix: 0.15, type: `room` },
        { mix: 0.08, timeMs: 300, feedback: 0.2 },
      ),
    },
    {
      id: `metal`,
      name: n(`Metal`),
      instrument: `electric`,
      fx: O(
        { type: `distortion`, gain: 0.05, tone: 0.45, level: 1 },
        { low: 5, mid: -2, high: 1 },
        { mix: 0.08, type: `room` },
        A,
      ),
    },
    {
      id: `lead`,
      name: n(`Lead`),
      instrument: `electric`,
      fx: O(
        { type: `overdrive`, gain: 0.7, tone: 0.55, level: 0.35 },
        { low: 1, mid: 4, high: 1 },
        { mix: 0.25, type: `hall` },
        { mix: 0.25, timeMs: 420, feedback: 0.35 },
      ),
    },
    {
      id: `ambient`,
      name: n(`Ambient`),
      instrument: `electric`,
      fx: O(
        k(0.3, 0.7),
        { low: -2, mid: 0, high: 3 },
        { mix: 0.4, type: `hall` },
        { mix: 0.3, timeMs: 520, feedback: 0.45 },
      ),
    },
    {
      id: `bass-fingerstyle`,
      name: n(`Fingerstyle Clean`),
      instrument: `bass`,
      fx: O(k(0.3, 0.5), { low: 2, mid: 0, high: -1 }, { mix: 0.05, type: `room` }, A),
    },
    {
      id: `bass-warm`,
      name: n(`Warm Round`),
      instrument: `bass`,
      fx: O(k(0.3, 0.4), { low: 4, mid: -2, high: -4 }, { mix: 0.06, type: `room` }, A),
    },
    {
      id: `bass-punchy`,
      name: n(`Punchy Pick`),
      instrument: `bass`,
      fx: O(k(0.3, 0.6), { low: 1, mid: 3, high: 4 }, { mix: 0.05, type: `room` }, A),
    },
    {
      id: `bass-deep-dub`,
      name: n(`Deep Dub`),
      instrument: `bass`,
      fx: O(k(0.3, 0.35), { low: 6, mid: -2, high: -6 }, { mix: 0.1, type: `room` }, A, 0.75),
    },
  ],
  M = { nylon: O(k(), { low: 0, mid: 0, high: 2 }, { mix: 0.3, type: `hall` }, A) },
  N = { electric: `clean-electric` },
  P = (e) => j.find((t) => t.id === N[e]),
  F = (e) => P(e)?.fx ?? M[e] ?? i;
function I(e, t) {
  let n = e.drive.type === `off` && t.drive.type === `off`;
  return (
    e.master === t.master &&
    (e.rig ?? null) === (t.rig ?? null) &&
    e.drive.type === t.drive.type &&
    (n ||
      (e.drive.gain === t.drive.gain &&
        e.drive.tone === t.drive.tone &&
        e.drive.level === t.drive.level)) &&
    e.eq.low === t.eq.low &&
    e.eq.mid === t.eq.mid &&
    e.eq.high === t.eq.high &&
    e.reverb.mix === t.reverb.mix &&
    e.reverb.type === t.reverb.type &&
    e.delay.mix === t.delay.mix &&
    e.delay.timeMs === t.delay.timeMs &&
    e.delay.feedback === t.delay.feedback
  );
}
function L(e, n) {
  let r = e.instrument.peek() !== n;
  (t(() => {
    let t = e.instrument.peek(),
      r = e.fx.peek(),
      a = I(r, i) || I(r, F(t));
    ((e.instrument.value = n),
      a && (e.fx.value = F(n)),
      (e.soundPreset.value = a ? (P(n)?.id ?? null) : null));
  }),
    r && s(`instrument`));
}
function R(e, t) {
  return j.find((n) => n.instrument === e && I(n.fx, t))?.id ?? null;
}
function z(e) {
  return I(e.fx.value, F(e.instrument.value));
}
function B(e) {
  let t = e.instrument.value,
    n = e.sessionSong.value,
    r = n && n.id === e.progression.value ? n.song : void 0;
  if (r?.instrument === t) {
    let e = j.find((e) => e.id === r.preset && e.instrument === t);
    return { fx: q(e?.fx ?? F(t), r), preset: e?.id ?? P(t)?.id ?? null, song: !0 };
  }
  return { fx: F(t), preset: P(t)?.id ?? null, song: !1 };
}
function V(e) {
  let t = B(e);
  if (!t.song) return null;
  let n = j.find((n) => n.id === t.preset && n.instrument === e.instrument.value);
  return n && I(n.fx, t.fx) ? null : t.fx;
}
function H(e) {
  let t = V(e);
  return t !== null && I(e.fx.value, t);
}
function U(e) {
  return I(e.fx.value, B(e).fx);
}
function W(e) {
  let n = B(e),
    r = g(e);
  t(() => {
    ((e.fx.value = n.fx),
      (e.soundPreset.value = n.preset),
      n.song && m(e, r, e.progression.peek()));
  });
}
function G(e) {
  let t = j.find((t) => t.id === e.preset && t.instrument === `electric`);
  return t ? q(t.fx, e) : null;
}
function K(e, t) {
  return (e === `electric` ? G(t) : null) ?? q(F(e), { pan: t.pan });
}
function q(e, t) {
  let n = e;
  return (
    t.amp && (n = { ...n, drive: { ...n.drive, ...t.amp } }),
    t.eq && (n = { ...n, eq: { ...n.eq, ...t.eq } }),
    t.delay && (n = { ...n, delay: { ...t.delay } }),
    t.reverb && (n = { ...n, reverb: { ...t.reverb } }),
    t.rig && (n = { ...n, rig: t.rig }),
    t.pan && (n = { ...n, pan: t.pan }),
    n
  );
}
function J(e, n) {
  t(() => {
    ((e.instrument.value = n.instrument), (e.fx.value = n.fx), (e.soundPreset.value = n.id));
  });
}
export {
  S as C,
  f as D,
  g as E,
  c as S,
  m as T,
  h as _,
  U as a,
  u as b,
  D as c,
  V as d,
  H as f,
  E as g,
  l as h,
  B as i,
  W as l,
  q as m,
  J as n,
  z as o,
  L as p,
  K as r,
  R as s,
  j as t,
  G as u,
  v,
  p as w,
  d as x,
  _ as y,
};
