// Edição local: Motor de acompanhamento: bateria, kits de amostras e agendamento de ritmo.
// Caminhos originais preservados. Consulte docs/ARQUITETURA.md antes de renomear módulos.
import { n as e, r as t, t as n } from './signals-CSqnLZAQ.js';
import { i as r, m as i, o as a } from './audio-CMaXBdLq.js';
import { n as o, t as s } from './music-B3Lp4KF_.js';
import { o as c } from './notes-BHX5YtbP.js';
import {
  A as l,
  B as u,
  H as d,
  I as f,
  O as p,
  P as m,
  T as h,
  U as g,
  X as _,
  _t as v,
  a as y,
  at as b,
  b as x,
  c as S,
  ct as C,
  dt as w,
  et as T,
  f as E,
  g as D,
  gt as O,
  h as ee,
  ht as k,
  i as A,
  it as te,
  k as j,
  lt as ne,
  m as M,
  nt as re,
  ot as ie,
  p as ae,
  pt as N,
  q as oe,
  r as se,
  rt as ce,
  s as le,
  st as ue,
  t as P,
  tt as de,
} from './catalog-CrWjazFb.js';
import { d as fe, i as pe, t as me } from './notes-B0u1JHH8.js';
import { f as he } from './levels-D14XIcuv.js';
import {
  I as ge,
  It as _e,
  L as ve,
  Wt as ye,
  Yt as F,
  j as be,
  nn as xe,
  u as Se,
  z as Ce,
} from './main-BBPtJzU8.js';
import { a as we, n as Te } from './manifest-VfK8zZdS.js';
import { r as Ee, u as De } from './presets-DyRXxPv2.js';
import { n as Oe } from './onset-D5ua4l1M.js';
import { n as I, r as L, t as ke } from './timing-vFlwY-Gk.js';
import { i as Ae } from './song-session-CYsYccO8.js';
import { t as R } from './barStarts-CM_K1JDT.js';
import { i as je, n as z, r as Me } from './progression-pvLVE0Eh.js';
import { n as Ne, t as Pe } from './bass-CUuJFrxF.js';
import { a as Fe, i as Ie, n as Le, r as Re, t as ze } from './strum-DgzWIC8p.js';
import {
  _ as Be,
  a as Ve,
  b as He,
  c as Ue,
  d as We,
  f as Ge,
  g as Ke,
  h as qe,
  i as Je,
  l as Ye,
  m as Xe,
  n as Ze,
  o as Qe,
  p as B,
  r as $e,
  s as et,
  t as V,
  u as tt,
  v as nt,
  y as rt,
} from './bass-NOeVxJKt.js';
import { n as it } from './meter-Dap1HIOi.js';
import { a as at, i as ot, n as st, o as ct, r as lt } from './keys-D60SPRbl.js';
import {
  a as H,
  c as ut,
  d as dt,
  f as ft,
  h as pt,
  i as mt,
  l as U,
  m as W,
  n as G,
  o as ht,
  p as gt,
  r as _t,
  s as vt,
  t as K,
  u as yt,
} from './runtime-Btfl_0XY.js';
function bt(e, t, n, r) {
  let i = t ?? `acoustic`,
    a = n ?? `acoustic`,
    o = e || a === `electric` ? i : a;
  return o === `electric` ? `electric` : r === `nylon` ? `nylon` : o === `bass` ? `acoustic` : o;
}
function xt(e) {
  let t = e >>> 0;
  return () => {
    t = (t + 1831565813) >>> 0;
    let e = t;
    return (
      (e = Math.imul(e ^ (e >>> 15), e | 1)),
      (e ^= e + Math.imul(e ^ (e >>> 7), e | 61)),
      ((e ^ (e >>> 14)) >>> 0) / 4294967296
    );
  };
}
var St = {
    kick: {
      len: 0.45,
      tone: { f0: 140, f1: 48, sweep: 0.035, decay: 0.16, level: 1 },
      noise: { decay: 0.006, level: 0.25, hp: 800 },
    },
    snare: {
      len: 0.3,
      tone: { f0: 230, f1: 180, sweep: 0.02, decay: 0.06, level: 0.5 },
      noise: { decay: 0.09, level: 0.8, hp: 1200 },
    },
    rim: {
      len: 0.08,
      tone: { f0: 1700, f1: 1600, sweep: 0.01, decay: 0.012, level: 0.6 },
      noise: { decay: 0.008, level: 0.5, hp: 2e3 },
    },
    hatClosed: {
      len: 0.09,
      noise: { decay: 0.018, level: 0.35, hp: 7e3 },
      metal: { decay: 0.02, level: 0.2 },
    },
    hatPedal: {
      len: 0.07,
      noise: { decay: 0.012, level: 0.22, hp: 6e3 },
      metal: { decay: 0.012, level: 0.12 },
    },
    hatOpen: {
      len: 0.6,
      noise: { decay: 0.22, level: 0.3, hp: 6500 },
      metal: { decay: 0.25, level: 0.2 },
    },
    ride: {
      len: 1.2,
      noise: { decay: 0.5, level: 0.12, hp: 5e3 },
      metal: { decay: 0.6, level: 0.22 },
    },
    crash: {
      len: 2,
      noise: { decay: 0.8, level: 0.45, hp: 3500 },
      metal: { decay: 0.6, level: 0.15 },
    },
    tomHigh: {
      len: 0.5,
      tone: { f0: 230, f1: 170, sweep: 0.12, decay: 0.2, level: 0.8 },
      noise: { decay: 0.01, level: 0.2, hp: 1e3 },
    },
    tomLow: {
      len: 0.6,
      tone: { f0: 150, f1: 105, sweep: 0.15, decay: 0.26, level: 0.85 },
      noise: { decay: 0.01, level: 0.2, hp: 800 },
    },
    shaker: { len: 0.12, noise: { decay: 0.03, level: 0.28, hp: 5e3, attack: 0.012 } },
    cajonBass: {
      len: 0.4,
      tone: { f0: 110, f1: 70, sweep: 0.03, decay: 0.12, level: 0.95 },
      noise: { decay: 0.02, level: 0.25, hp: 200, lp: 1500 },
    },
    cajonSlap: {
      len: 0.25,
      tone: { f0: 420, f1: 380, sweep: 0.01, decay: 0.04, level: 0.35 },
      noise: { decay: 0.05, level: 0.75, hp: 900, lp: 6e3 },
    },
    click: { len: 0.04, tone: { f0: 1500, f1: 1500, sweep: 0.01, decay: 0.008, level: 0.55 } },
    clickAccent: { len: 0.05, tone: { f0: 2500, f1: 2500, sweep: 0.01, decay: 0.01, level: 0.75 } },
  },
  Ct = [205.3, 304.4, 369.6, 522.7, 540, 800];
function wt(e, t, n = 1) {
  let r = St[e],
    i = Math.max(1, Math.round(r.len * t)),
    a = new Float32Array(i),
    o = xt(n * 7919 + e.length),
    s = 1 / t;
  if (r.tone) {
    let e = r.tone,
      t = 0,
      n = 1 + (o() - 0.5) * 0.02;
    for (let r = 0; r < i; r++) {
      let i = r * s,
        o = (e.f1 + (e.f0 - e.f1) * Math.exp(-i / e.sweep)) * n;
      ((t += 2 * Math.PI * o * s), (a[r] += Math.sin(t) * e.level * Math.exp(-i / e.decay)));
    }
  }
  if (r.noise) {
    let e = r.noise,
      n = Math.exp((-2 * Math.PI * e.hp) / t),
      c = e.lp ? Math.exp((-2 * Math.PI * e.lp) / t) : 0,
      l = 0,
      u = 0,
      d = 0;
    for (let t = 0; t < i; t++) {
      let r = t * s,
        i = o() * 2 - 1;
      ((u = n * (u + i - l)), (l = i), (d = e.lp ? d + (1 - c) * (u - d) : u));
      let f = Math.exp(-r / e.decay) * (e.attack ? Math.min(1, r / e.attack) : 1);
      a[t] += d * e.level * f;
    }
  }
  if (r.metal) {
    let e = r.metal,
      n = Math.exp((-2 * Math.PI * 6e3) / t),
      c = 0,
      l = 0,
      u = 1.9 + o() * 0.1;
    for (let t = 0; t < i; t++) {
      let r = t * s,
        i = 0;
      for (let e of Ct) i += Math.sin(2 * Math.PI * e * u * 4 * r) > 0 ? 1 : -1;
      ((i /= Ct.length),
        (l = n * (l + i - c)),
        (c = i),
        (a[t] += l * e.level * Math.exp(-r / e.decay)));
    }
  }
  let c = Math.min(i, Math.round(0.005 * t));
  for (let e = 0; e < c; e++) a[i - 1 - e] *= e / c;
  for (let e = 0; e < i; e++) {
    let t = a[e];
    t > 1 ? (a[e] = 1) : t < -1 && (a[e] = -1);
  }
  return a;
}
var Tt = 0.1;
function Et(e, t, n) {
  let r = Math.max(1, Math.round(t * 0.0025)),
    i = Math.min(e.length, n + Math.round(t * 0.3)),
    a = [];
  for (let t = n; t + r <= i; t += r) {
    let n = 0;
    for (let i = t; i < t + r; i++) n += e[i] * e[i];
    a.push(n);
  }
  if (!a.length) return n;
  let o = 0;
  for (let e = 1; e < a.length; e++) a[e] > a[o] && (o = e);
  let s = o;
  for (; s > 0 && a[s - 1] > 0.25 * a[o];) s--;
  return n + Math.max(0, s - 1) * r;
}
var Dt = { rock: 7.6, cajon: { shaker: 10 } },
  Ot = 0.55,
  q = typeof location < `u` ? new URLSearchParams(location.search).get(`drumtreble`) : null,
  kt =
    q === `old`
      ? 0
      : q !== null && Number.isFinite(Number(q)) && q !== ``
        ? Math.max(-12, Math.min(12, Number(q)))
        : 5,
  At = 3200,
  jt = 0.5,
  Mt = {
    hatPedal: [{ voice: `hatClosed`, db: -8 }],
    hatOpen: [{ voice: `hatClosed`, db: 0 }],
    ride: [{ voice: `hatClosed`, db: 0 }],
    crash: [{ voice: `hatOpen`, db: 0 }],
    rim: [{ voice: `snare`, db: -10 }],
    shaker: [{ voice: `hatClosed`, db: -8 }],
    tomLow: [{ voice: `tomHigh`, db: 0 }],
    cajonBass: [{ voice: `kick`, db: 0 }],
    cajonSlap: [{ voice: `snare`, db: 0 }],
  },
  Nt = 0.9;
function Pt(e) {
  let t = new Map(),
    n = (e, n) => {
      let r = t.get(e);
      (r || t.set(e, (r = new Set())), r.add(n));
    };
  for (let t of e.style.bars) for (let e of t) for (let t of e) n(t.voice, t.velocity);
  if (e.fills && e.style.fill) for (let t of e.style.fill) for (let e of t) n(e.voice, e.velocity);
  for (let t of e.pickup?.drums ?? []) n(t.voice, t.velocity);
  return (e.crash && n(`crash`, Nt), t);
}
function Ft(e, t) {
  let n = new Map();
  for (let [r, i] of t) {
    let t = e.voices[r] ? r : Mt[r]?.find((t) => e.voices[t.voice])?.voice;
    t && n.set(t, [...(n.get(t) ?? []), ...i]);
  }
  return n;
}
function It(e, t, n) {
  let r = Math.max(0.05, n);
  return e >= t ? Math.min(1, e / r) ** 0.6 : (Math.max(0, e) / r) ** 1.3;
}
function Lt(e, t) {
  let n = null,
    r = 1 / 0;
  for (let i = 0; i < e.length; i++) {
    let a = e[i];
    if (a.takes.length === 0) continue;
    let o = i === e.length - 1;
    if (t >= a.velLo && (t < a.velHi || (o && t <= a.velHi))) return a;
    let s = t < a.velLo ? a.velLo - t : t - a.velHi;
    s < r && ((r = s), (n = a));
  }
  return n;
}
function Rt(e) {
  let t = new Set();
  for (let n of [...A, ...ae])
    if (n.kit === e) {
      for (let e of Object.keys(n.tracks)) t.add(e);
      for (let e of Object.keys(n.fill ?? {})) t.add(e);
      e === `rock` && n.fill && t.add(`crash`);
    }
  return t;
}
function zt(e) {
  return `/MyGuitar/samples/drums/${e === `rock` ? `naked` : e}/`;
}
var Bt = class e {
  ctx;
  out;
  kits = new Map();
  manifests = new Map();
  selectedTakes = new Map();
  playingRock;
  previousRock;
  synth = {};
  synthRes = {};
  codec;
  drumGain;
  shelf = null;
  run = null;
  runDrums = null;
  openHat = null;
  openHatAt = 0;
  seed = 1;
  destroyed = !1;
  failures = 0;
  constructor(e, t, n = {}) {
    ((this.ctx = e),
      (this.out = t),
      (this.codec = we((e) => {
        try {
          return document.createElement(`audio`).canPlayType(e);
        } catch {
          return ``;
        }
      })),
      (this.drumGain = e.createGain()),
      (this.drumGain.gain.value = 0.8 * Ot));
    let r = n.trebleDb ?? kt;
    if (r !== 0) {
      let n = e.createBiquadFilter();
      ((n.type = `highshelf`),
        (n.frequency.value = At),
        (n.Q.value = 0.7),
        (n.gain.value = r),
        this.drumGain.connect(n),
        n.connect(t),
        (this.shelf = n));
    } else this.drumGain.connect(t);
  }
  kitStats(e) {
    let t = this.kits.get(e);
    if (!t || t.files === void 0) return null;
    let n = 0;
    for (let e of Object.values(t.bank)) for (let t of e ?? []) n += t.takes.length;
    return { status: t.status, files: t.files, decoded: n };
  }
  setVolume(e) {
    let t = Math.max(0, Math.min(1, e)) * Ot;
    this.drumGain.gain.setTargetAtTime(t, this.ctx.currentTime, 0.03);
  }
  kitReady(e) {
    let t = this.kits.get(e)?.status;
    return t === `ready` || t === `failed`;
  }
  loadKit(e, t, n, r = !1) {
    let i = e === `rock` ? n : void 0,
      a = this.kits.get(e);
    if (
      a &&
      a.part?.style === i?.style &&
      a.part?.fills === i?.fills &&
      a.part?.pickup === i?.pickup &&
      a.part?.crash === i?.crash
    )
      return (r && this.useForBar(i ? a : void 0), a.ready);
    let o = {
      status: `loading`,
      bank: {},
      ready: Promise.resolve(),
      part: i,
      hits: i && Pt(i),
      cache: {},
    };
    return (
      this.kits.set(e, o),
      r && this.useForBar(i ? o : void 0),
      (o.ready = this.load(e, o, t).catch((t) => {
        this.kits.get(e) !== o ||
          this.destroyed ||
          ((o.status = `failed`),
          this.failures++ < 3 &&
            console.warn(`[rhythm] drum kit "${e}" unavailable, using synthesized drums:`, t),
          this.prepareSynth(Rt(e)));
      })),
      o.ready
    );
  }
  useForBar(e) {
    this.playingRock !== e &&
      ((this.previousRock = e?.status === `loading` ? this.playingRock : void 0),
      (this.playingRock = e));
  }
  releaseSelectedRock(e = !1) {
    (e || this.useForBar(void 0),
      this.kits.get(`rock`)?.part && this.kits.delete(`rock`),
      this.selectedTakes.clear());
  }
  async readManifest(e) {
    let t = await fetch(zt(e) + `manifest.json`, { cache: `no-cache` });
    if (!t.ok) throw Error(`manifest HTTP ${t.status}`);
    let n = await t.json();
    if (!n || typeof n.voices != `object`) throw Error(`bad manifest`);
    return n;
  }
  async load(t, n, r) {
    let i = this.manifests.get(t);
    i || this.manifests.set(t, (i = this.readManifest(t)));
    let a = await i.catch((e) => {
        throw (this.manifests.get(t) === i && this.manifests.delete(t), e);
      }),
      o = () => !this.destroyed && this.kits.get(t) === n;
    if (!o()) return;
    let s = n.hits && Ft(a, n.hits),
      l = [],
      u = [],
      d = new Set(r ? e.styleVoices(r) : []);
    for (let [e, t] of Object.entries(a.voices)) {
      if (!t || !Array.isArray(t.layers)) continue;
      let r = s?.get(e);
      if (s && !r) continue;
      let i = t.layers
        .filter(
          (e) => !r || r.some((t) => t >= e.velLo && (t < e.velHi || (t === 1 && e.velHi === 1))),
        )
        .map((e) => ({
          velLo: e.velLo,
          velHi: e.velHi,
          gain: c(e.gainDb ?? 0),
          takes: [],
          rr: 0,
          src: e,
        }))
        .sort((e, t) => e.velLo - t.velLo)
        .map(
          ({ src: t, ...n }) => (
            t.files.forEach((r, i) => {
              ((s ? i === 0 : Te(t.tier, i) === 1 || (i === 0 && d.has(e))) ? l : u).push({
                layer: n,
                file: r,
                voice: e,
              });
            }),
            n
          ),
        );
      n.bank[e] = i;
    }
    if (((n.files = l.length + u.length), s)) {
      let e = new Set([...l, ...u].map((e) => e.file));
      for (let t of this.selectedTakes.keys()) e.has(t) || this.selectedTakes.delete(t);
    }
    let f = (e) =>
        (e === `opus` ? a.codecs?.opus?.primingSamples : a.codecs?.aac?.primingSamples) ?? 0,
      p = async (e) => {
        let n = await this.decode(t, a, e.file);
        if (!n) return null;
        let r = n.buffer.getChannelData(0),
          i = a.sampleRate || n.buffer.sampleRate,
          o = Math.round((f(n.codec) * n.buffer.sampleRate) / i),
          s = Oe(r, n.buffer.sampleRate, { hintSamples: o });
        return e.voice === `shaker`
          ? {
              buffer: n.buffer,
              offset: Et(r, n.buffer.sampleRate, s) / n.buffer.sampleRate,
              length: Tt,
            }
          : { buffer: n.buffer, offset: s / n.buffer.sampleRate };
      },
      m = async (e) => {
        if (!o()) return;
        let t = s && this.selectedTakes.get(e.file);
        t || ((t = p(e)), s && this.selectedTakes.set(e.file, t));
        let r = await t;
        if (!r) {
          this.selectedTakes.get(e.file) === t && this.selectedTakes.delete(e.file);
          return;
        }
        o() && (e.layer.takes.push(r), (n.cache = {}));
      };
    (await Vt(l, 6, m),
      o() &&
        (this.fillGaps(t, d.size ? d : void 0),
        (n.status = `ready`),
        n === this.playingRock && (this.previousRock = void 0),
        Vt(u, 3, m)));
  }
  fillGaps(e, t = Rt(e)) {
    let n = this.kits.get(e),
      r = new Set();
    for (let e of n?.hits?.keys() ?? t) (!n || !this.resolveKit(n, e)) && r.add(e);
    this.prepareSynth(r);
  }
  static styleVoices(e) {
    let t = x(e);
    return t ? [...Object.keys(t.tracks), ...Object.keys(t.fill ?? {})] : [];
  }
  async decode(e, t, n) {
    let r = async (r) => {
      let i = r === `opus` ? (t.codecs?.opus?.ext ?? `.ogg`) : (t.codecs?.aac?.ext ?? `.m4a`),
        a = await fetch(zt(e) + n + i);
      if (!a.ok) throw Error(`HTTP ${a.status}`);
      return { buffer: await this.ctx.decodeAudioData(await a.arrayBuffer()), codec: r };
    };
    try {
      return await r(this.codec);
    } catch (e) {
      if (this.codec === `opus`)
        try {
          let e = await r(`aac`);
          return ((this.codec = `aac`), e);
        } catch {}
      return (
        this.failures++ < 3 && console.warn(`[rhythm] could not load drum sample ${n}:`, e),
        null
      );
    }
  }
  prepareSynth(e) {
    let t = this.ctx.sampleRate,
      n = new Set(e);
    (n.add(`click`), n.add(`clickAccent`));
    for (let e of n) {
      if (this.synth[e]) continue;
      let n = [];
      for (let r = 1; r <= 2; r++) {
        let i = wt(e, t, r),
          a = this.ctx.createBuffer(1, i.length, t);
        (a.getChannelData(0).set(i), n.push({ buffer: a, offset: 0 }));
      }
      ((this.synth[e] = [{ velLo: 0, velHi: 1, gain: 1, takes: n, rr: 0 }]),
        (this.synthRes[e] = { layers: this.synth[e], db: 0 }));
    }
  }
  resolveKit(e, t) {
    let n = e.cache[t];
    if (n !== void 0) return n;
    let r = null,
      i = e.bank[t];
    if (i && i.some((e) => e.takes.length > 0)) r = { layers: i, db: 0 };
    else
      for (let n of Mt[t] ?? []) {
        let t = e.bank[n.voice];
        if (t && t.some((e) => e.takes.length > 0)) {
          r = { layers: t, db: n.db };
          break;
        }
      }
    return ((e.cache[t] = r), r);
  }
  startRun() {
    this.stopRun(0);
    let e = this.ctx.createGain();
    e.connect(this.out);
    let t = this.ctx.createGain();
    (t.connect(this.drumGain), (this.run = e), (this.runDrums = t), (this.openHat = null));
  }
  stopRun(e = 0.015) {
    this.useForBar(void 0);
    let t = this.run,
      n = this.runDrums;
    if (((this.run = null), (this.runDrums = null), (this.openHat = null), !t || !n)) return;
    let r = this.ctx.currentTime;
    for (let i of [t, n])
      (i.gain.cancelScheduledValues(r),
        i.gain.setValueAtTime(i.gain.value, r),
        i.gain.setTargetAtTime(0, r, Math.max(0.001, e)));
    setTimeout(
      () => {
        (t.disconnect(), n.disconnect());
      },
      250 + e * 5e3,
    );
  }
  hit(e, t, n, r, i = 0) {
    let a = t === `click` || t === `clickAccent`,
      o = a ? this.run : this.runDrums;
    if (!o) return;
    let s = null,
      l = 0;
    if (!a) {
      let n = (e === `rock` && this.playingRock) || this.kits.get(e);
      if (
        n &&
        n.status !== `failed` &&
        ((s = this.resolveKit(n, t)),
        !s &&
          n === this.playingRock &&
          this.previousRock &&
          (s = this.resolveKit(this.previousRock, t)),
        s)
      ) {
        let n = Dt[e];
        l = typeof n == `number` ? n : (n[t] ?? 0);
      }
    }
    if (!s && ((s = this.synthRes[t] ?? null), !s)) return;
    let u = Lt(s.layers, n);
    if (!u) return;
    let d = u.takes[u.rr++ % u.takes.length];
    this.seed = (Math.imul(this.seed, 1103515245) + 12345) & 2147483647;
    let f = a ? 1 : 1 + (this.seed / 2147483647 - 0.5) * 0.08,
      p = u.gain * It(n, u.velLo, u.velHi) * c(s.db + l + i) * f * (a ? jt : 1),
      m = this.ctx.createBufferSource();
    m.buffer = d.buffer;
    let h = this.ctx.createGain();
    ((h.gain.value = p), m.connect(h), h.connect(o));
    let g = Math.max(r, this.ctx.currentTime);
    (m.start(g, d.offset),
      d.length &&
        (h.gain.setValueAtTime(0, g),
        h.gain.linearRampToValueAtTime(p, g + 0.002),
        h.gain.setValueAtTime(p, g + d.length),
        h.gain.setTargetAtTime(0, g + d.length, 0.012),
        m.stop(g + d.length + 0.1)),
      t === `hatOpen`
        ? ((this.openHat = h), (this.openHatAt = g))
        : (t === `hatClosed` || t === `hatPedal`) &&
          this.openHat &&
          g > this.openHatAt &&
          (this.openHat.gain.setTargetAtTime(0, g, 0.012), (this.openHat = null)));
  }
  destroy() {
    ((this.destroyed = !0),
      this.kits.clear(),
      this.selectedTakes.clear(),
      this.manifests.clear(),
      this.stopRun(0.005));
    try {
      (this.drumGain.disconnect(), this.shelf?.disconnect());
    } catch {}
  }
};
async function Vt(e, t, n) {
  let r = 0;
  await Promise.all(
    Array.from({ length: Math.min(t, e.length) }, async () => {
      for (; r < e.length;) {
        let t = e[r++];
        try {
          await n(t);
        } catch {}
      }
    }),
  );
}
var Ht = 0.077,
  Ut = [-9, 0, 8],
  Wt = 3,
  Gt = 0.075,
  Kt = 0.035,
  qt = 0.08,
  Jt = 4.8,
  Yt = 5,
  Xt = 1700,
  Zt = 4200,
  Qt = 110,
  $t = 2.4,
  en = 0.36,
  tn = 0.24,
  nn = [0, 1, 0.3, 0.12, 0.06, 0.03, 0.015],
  rn = 0.025,
  an = 0.06,
  on = 2,
  sn = 7,
  cn = 0.05,
  ln = 1.13,
  un = 0.6,
  dn = 0.1,
  fn = 0.04,
  pn = 12,
  mn = 0.08,
  hn = 0.25,
  gn = 0.5,
  _n = 0.06,
  vn = 0.012,
  yn = 9e3,
  bn = 0.28,
  xn = typeof location < `u` && new URLSearchParams(location.search).get(`flute`) === `strings`,
  Sn = class e {
    ctx;
    static chordAttackTc;
    level;
    input;
    vib;
    vibDepth;
    nodes = [];
    lfos = [];
    run = null;
    voices = [];
    seed = 1;
    recorderIn;
    recorderRun = null;
    recorderWave = null;
    noise = null;
    constructor(e, t) {
      this.ctx = e;
      let n = e;
      ((this.level = n.createGain()),
        (this.level.gain.value = 0),
        this.level.connect(t),
        (this.input = n.createGain()),
        (this.input.gain.value = 1));
      let r = n.createBiquadFilter();
      ((r.type = `highpass`), (r.frequency.value = Qt), (r.Q.value = 0.5));
      let i = n.createBiquadFilter();
      ((i.type = `lowpass`), (i.frequency.value = Xt), (i.Q.value = 0.6));
      let a = n.createBiquadFilter();
      ((a.type = `lowpass`), (a.frequency.value = Zt), (a.Q.value = 0.5));
      let o = n.createBiquadFilter();
      ((o.type = `peaking`),
        (o.frequency.value = 260),
        (o.Q.value = 0.8),
        (o.gain.value = 2),
        this.input.connect(r).connect(i).connect(a).connect(o),
        this.nodes.push(this.input, r, i, a, o));
      let s = n.createGain();
      ((s.gain.value = 0.7), o.connect(s).connect(this.level), this.nodes.push(s));
      for (let [e, t, r] of [
        [0.013, 0.31, -0.7],
        [0.019, 0.44, 0.7],
      ]) {
        let i = n.createDelay(0.05);
        i.delayTime.value = e;
        let a = n.createOscillator();
        a.frequency.value = t;
        let s = n.createGain();
        ((s.gain.value = 0.0022), a.connect(s).connect(i.delayTime));
        let c = n.createGain();
        c.gain.value = 0.45;
        let l = n.createStereoPanner();
        ((l.pan.value = r),
          o.connect(i).connect(c).connect(l).connect(this.level),
          a.start(),
          this.lfos.push(a),
          this.nodes.push(i, s, c, l));
      }
      let c = n.createConvolver();
      c.buffer = Cn(n);
      let l = n.createGain();
      ((l.gain.value = tn),
        o.connect(l).connect(c).connect(this.level),
        this.nodes.push(c, l),
        (this.recorderIn = n.createGain()));
      let u = n.createBiquadFilter();
      ((u.type = `highpass`), (u.frequency.value = Qt), (u.Q.value = 0.5));
      let d = n.createBiquadFilter();
      ((d.type = `lowpass`),
        (d.frequency.value = yn),
        (d.Q.value = 0.5),
        this.recorderIn.connect(u).connect(d).connect(this.level));
      let f = n.createGain();
      ((f.gain.value = bn),
        d.connect(f).connect(c),
        this.nodes.push(this.recorderIn, u, d, f),
        (this.vib = n.createOscillator()),
        (this.vib.frequency.value = Jt),
        (this.vibDepth = n.createGain()),
        (this.vibDepth.gain.value = Yt),
        this.vib.connect(this.vibDepth),
        this.vib.start());
    }
    setVolume(e) {
      let t = Math.max(0, Math.min(1, e)) * Ht;
      this.level.gain.setTargetAtTime(t, this.ctx.currentTime, 0.03);
    }
    play(t, n, r = 1, i, a = `strings`) {
      let o = a === `recorder` && !xn ? `recorder` : `strings`,
        s = this.ensureRun(o),
        c = new Set();
      for (let e of this.voices)
        e.off === 1 / 0 &&
          (o === `strings` && t.includes(e.midi) && !c.has(e.midi) && e.scale === r && e.kind === o
            ? c.add(e.midi)
            : e.kind === `recorder`
              ? this.release(e, n - _n, vn)
              : this.release(e, n, Kt));
      this.voices = this.voices.filter(
        (e) => e.off === 1 / 0 || e.off + Kt * 8 > this.ctx.currentTime,
      );
      let l = r / Math.sqrt(Math.max(3, t.length));
      for (let a of t) {
        if (c.has(a)) continue;
        let u =
          o === `recorder`
            ? this.startRecorder(s, a, n, l * ln, i ?? an, t.length)
            : this.start(s, a, n, l, i ?? e.chordAttackTc ?? Gt);
        ((u.scale = r), this.voices.push(u));
      }
    }
    releaseAll(e = this.ctx.currentTime) {
      for (let t of this.voices) t.off === 1 / 0 && this.release(t, e, Kt * 2);
    }
    release(e, t, n) {
      let r = Math.max(t, this.ctx.currentTime);
      ((e.off = r), e.gain.gain.setTargetAtTime(0, r, n));
      for (let t of e.oscs) t.stop(r + n * 8);
    }
    stop() {
      let e = [this.run, this.recorderRun];
      ((this.run = null), (this.recorderRun = null));
      let t = this.ctx.currentTime;
      for (let e of this.voices)
        for (let n of e.oscs)
          try {
            n.stop(t + qt * 8);
          } catch {}
      this.voices = [];
      for (let n of e)
        n &&
          (n.gain.cancelScheduledValues(t),
          n.gain.setValueAtTime(n.gain.value, t),
          n.gain.setTargetAtTime(0, t, qt),
          setTimeout(() => n.disconnect(), 740));
    }
    destroy() {
      this.stop();
      for (let e of [...this.lfos, this.vib]) e.stop();
      for (let e of [...this.nodes, this.vibDepth, this.level]) e.disconnect();
    }
    ensureRun(e = `strings`) {
      return e === `recorder`
        ? (this.recorderRun ||
            ((this.recorderRun = this.ctx.createGain()), this.recorderRun.connect(this.recorderIn)),
          this.recorderRun)
        : (this.run || ((this.run = this.ctx.createGain()), this.run.connect(this.input)),
          this.run);
    }
    startRecorder(e, t, n, r, i, a) {
      let o = this.ctx,
        s = Math.max(n, o.currentTime),
        c = 440 * 2 ** ((t - 69) / 12),
        l = o.createGain();
      (l.gain.setValueAtTime(0, s),
        l.gain.linearRampToValueAtTime(r * 0.7, s + rn),
        l.gain.setTargetAtTime(r, s + rn, i));
      let u = o.createGain();
      u.gain.value = 1;
      let d = o.createGain();
      (d.gain.setValueAtTime(0, s),
        d.gain.setValueAtTime(0, s + hn),
        d.gain.linearRampToValueAtTime(mn, s + hn + gn),
        this.vib.connect(d).connect(u.gain),
        l.connect(u).connect(e));
      let f = o.createBiquadFilter();
      if (
        ((f.type = `lowpass`),
        (f.Q.value = 0.4),
        f.frequency.setValueAtTime(Math.min(16e3, c * on), s),
        f.frequency.setTargetAtTime(Math.min(16e3, c * sn), s, cn),
        f.connect(l),
        !this.recorderWave)
      ) {
        let e = new Float32Array(nn.length);
        this.recorderWave = o.createPeriodicWave(e, Float32Array.from(nn));
      }
      let p = o.createOscillator();
      (p.setPeriodicWave(this.recorderWave),
        (p.frequency.value = c),
        (p.detune.value = (this.rand() - 0.5) * 6));
      let m = o.createGain();
      (m.gain.setValueAtTime(0, s),
        m.gain.setValueAtTime(0, s + hn),
        m.gain.linearRampToValueAtTime(pn, s + hn + gn),
        this.vib.connect(m).connect(p.detune),
        p.connect(f),
        p.start(s));
      let h = o.createBufferSource();
      ((h.buffer = this.noiseBuffer()), (h.loop = !0));
      let g = o.createBiquadFilter();
      ((g.type = `bandpass`),
        (g.frequency.value = Math.min(9e3, Math.max(1800, c * 4))),
        (g.Q.value = 0.6));
      let _ = o.createGain(),
        v = 1 / Math.sqrt(Math.max(1, a));
      return (
        _.gain.setValueAtTime(0, s),
        _.gain.linearRampToValueAtTime(un, s + 0.01),
        _.gain.setTargetAtTime(dn * v, s + 0.01, fn),
        h.connect(g).connect(_).connect(l),
        h.start(s, this.rand() * 0.9),
        (p.onended = () => {
          for (let e of [p, f, m, d, u]) e.disconnect();
        }),
        (h.onended = () => {
          (h.disconnect(), g.disconnect(), _.disconnect());
        }),
        { midi: t, scale: 1, gain: l, oscs: [p, h], off: 1 / 0, kind: `recorder` }
      );
    }
    noiseBuffer() {
      if (!this.noise) {
        let e = this.ctx.sampleRate;
        this.noise = this.ctx.createBuffer(1, e, e);
        let t = this.noise.getChannelData(0),
          n = 11;
        for (let e = 0; e < t.length; e++)
          ((n = (n * 1664525 + 1013904223) >>> 0), (t[e] = n / 2147483648 - 1));
      }
      return this.noise;
    }
    start(e, t, n, r, i = Gt) {
      let a = this.ctx,
        o = Math.max(n, a.currentTime),
        s = a.createGain();
      (s.gain.setValueAtTime(0, o), s.gain.setTargetAtTime(r, o, i), s.connect(e));
      let c = 440 * 2 ** ((t - 69) / 12),
        l = [];
      for (let e of Ut) {
        let t = a.createOscillator();
        ((t.type = `sawtooth`),
          (t.frequency.value = c),
          (t.detune.value = e + (this.rand() - 0.5) * 2 * Wt),
          this.vibDepth.connect(t.detune),
          t.connect(s),
          t.start(o + this.rand() * 0.012),
          (t.onended = () => {
            (t.disconnect(), this.vibDepth.disconnect(t.detune));
          }),
          l.push(t));
      }
      return { midi: t, scale: 1, gain: s, oscs: l, off: 1 / 0, kind: `strings` };
    }
    rand() {
      return ((this.seed = (this.seed * 1103515245 + 12345) >>> 0), this.seed / 4294967296);
    }
  };
function Cn(e) {
  let t = e.sampleRate,
    n = e.createBuffer(2, Math.round($t * t), t);
  return (wn([n.getChannelData(0), n.getChannelData(1)], t), n);
}
function wn(e, t) {
  let n = Math.round($t * t),
    r = Math.round(0.018 * t),
    i = Math.exp((-2 * Math.PI * 8e3) / t),
    a = Math.exp((2 * Math.PI * 6500) / ($t * t * t)),
    o = Math.exp(-1 / (en * t)),
    s = 7;
  for (let t of e) {
    let e = 0,
      c = i,
      l = 0.5,
      u = Math.min(n, t.length);
    for (let n = r; n < u; n++)
      ((s = (s * 1664525 + 1013904223) >>> 0),
        (e = c * e + (1 - c) * (s / 2147483648 - 1)),
        (t[n] = e * l),
        (c *= a),
        (l *= o));
  }
}
function Tn(e) {
  if (!e || e.length !== 1 || e[0] < 0) return null;
  let { string: t, fret: n } = O(e[0]);
  return n < 0 ? null : { string: t, name: `${6 - t}:${n}` };
}
function En(e, t, n = !0) {
  let r = Tn(t),
    i = r && e.ringOn?.tokens.includes(r.name) && (n || !e.ringOn.firstOfBar) ? r : null,
    a = e.stop;
  return {
    stop: {
      overlapSec: a?.overlapSec ?? 0.04,
      tc: a?.tc ?? 0.03,
      ...(a ? { floorDb: a.floorDb ?? -1 / 0 } : {}),
      ...(i ? { keep: [i.string] } : {}),
    },
    lift: i && e.ringOn ? { string: i.string, db: e.ringOn.db } : null,
  };
}
var Dn = 0.1,
  On = 0.06,
  kn = 8,
  An = 6,
  jn = 8,
  Mn = [null, null, null, null, null, null],
  Nn = 0.08,
  Pn = 1,
  Fn = 1.25,
  J = 0.05,
  Y = [0, 1, 2, 3, 4, 5],
  In = 10 ** (4.5 / 20);
function Ln(e, t, n, r = t.length - 1) {
  let i = null;
  for (let a = Math.min(r, t.length - 1); a >= 0; a--) {
    let r = e - t[a];
    if (!(r < n || r > 22)) {
      if (r <= n + 5) return { string: a, fret: r };
      (!i || r < i.fret) && (i = { string: a, fret: r });
    }
  }
  return i;
}
var Rn = 40,
  zn = typeof location < `u` && new URLSearchParams(location.search).get(`shapes`) === `1`,
  Bn = (() => {
    let e = typeof location < `u` ? new URLSearchParams(location.search).get(`liftup`) : null,
      t = e === null || e.trim() === `` ? NaN : Number(e);
    return Number.isFinite(t) && t >= 0.1 && t <= 1 ? t : 0.7;
  })(),
  Vn =
    (() => {
      let e = typeof location < `u` ? new URLSearchParams(location.search).get(`liftupmax`) : null,
        t = e === null || e.trim() === `` ? NaN : Number(e);
      return Number.isFinite(t) && t >= 50 && t <= 600 ? t : 250;
    })() / 1e3,
  Hn = (() => {
    let e = typeof location < `u` ? new URLSearchParams(location.search).get(`liftleave`) : null,
      t = e === null || e.trim() === `` ? NaN : Number(e);
    return Number.isFinite(t) && t >= 0.1 && t <= 0.9 ? t : 0.7;
  })(),
  Un = 0.35,
  Wn = 0.01,
  Gn =
    (() => {
      let e = typeof location < `u` ? new URLSearchParams(location.search).get(`liftlead`) : null,
        t = e === null || e.trim() === `` ? NaN : Number(e);
      return Number.isFinite(t) && t >= 20 && t <= 200 ? t : 80;
    })() / 1e3,
  Kn = Math.min(0.045, Gn),
  qn =
    (() => {
      let e = typeof location < `u` ? new URLSearchParams(location.search).get(`liftland`) : null,
        t = e === null || e.trim() === `` ? NaN : Number(e);
      return Number.isFinite(t) && t >= 0 && t <= 200 ? t : 50;
    })() / 1e3,
  Jn = [0],
  Yn = 0.12,
  Xn = 0.03,
  Zn = 0.03,
  Qn = 1;
function $n(e) {
  let t = e.findIndex((e) => e.length > 0);
  return t < 0 ? 0.5 : Math.max(0.5, 1 - t / e.length);
}
var er = 1,
  tr = 0.03,
  nr = 8e3,
  rr = 0.3;
async function ir(e, t) {
  let n;
  (await Promise.race([e, new Promise((e) => (n = setTimeout(e, t)))]), clearTimeout(n));
}
var ar = 0.8,
  or = { accent: `even`, gapMs: 10, maxSpreadMs: 30 },
  sr = 0.004,
  X = 0.04,
  cr = 0.04,
  lr = 300,
  ur = 0.07,
  dr = 0.012,
  fr = 0.015,
  pr = (() => {
    let e = v(`flick`, 0, 4);
    return e
      ? { semis: e, ms: v(`flickms`, 5, 200) ?? 30, leadSec: (v(`flicklead`, 0, 100) ?? 10) / 1e3 }
      : null;
  })(),
  mr = 0.05,
  hr = 0.045,
  gr = 0.08,
  _r = 0.012,
  vr = 6,
  yr = 0.667,
  br = 0.2;
function xr(e) {
  let t = 0;
  for (let n of e) n >= 0 && (t |= 1 << (n % 16));
  return Y.filter((e) => !(t & (1 << e)));
}
var Sr = (e) => e.some((e) => e >= 0 || e === -3 || e === -4 || e === -1 || e === -2);
function Cr(e, t = !1) {
  if (t) return null;
  for (let t of e) {
    if (Sr(t.tokens)) return t.tokens;
    if (t.lift || t.tokens.includes(-5)) return null;
  }
  return null;
}
function wr(e, t) {
  return e.every((e) => {
    if (e < 0) return !0;
    let { string: n, fret: r } = O(e);
    return r < 0 || t[n] === r;
  });
}
var Tr = (e, t) => ((e % t) + t) % t,
  Z = [0, 1, 2, 3, 4, 5].map((e) =>
    [0, 1, 2, 3, 4, 5].map((t) => [0, 1, 2, 3, 4, 5].filter((n) => n >= e && n <= t)),
  ),
  Er = 64,
  Dr = 2,
  Or = 1,
  kr = 1.5,
  Ar = 0.2,
  jr = 0.3,
  Mr = 0.015,
  Nr = class {
    engine;
    store;
    pickVersion;
    ctx = null;
    drums = null;
    clock;
    laneBar;
    laneDrums;
    laneClick;
    laneGuitar;
    strokeScale = 1;
    laneBass;
    laneKeys;
    lanePos;
    laneLead;
    leadUsed = !1;
    lanePartner;
    partner = null;
    partnerBar = 0;
    partnerPickup = !1;
    partnerChords = [];
    partnerChord = null;
    partnerDowns = 0;
    partnerSpan = -1;
    partnerUsed = !1;
    partnerPlan = Re();
    partnerCtx = {
      stroke: T.Rest,
      prev: T.Rest,
      step: 0,
      stepsPerBeat: 2,
      beats: 4,
      bpm: 90,
      bar: 0,
      feel: { accent: `backbeat` },
      frets: [],
      root: 0,
      altBass: 2,
      rand: 0.5,
    };
    partnerSounds = new Map();
    bandSlots = [];
    slotSounds = new WeakMap();
    tempoRatio = 1;
    partnerLead = {
      strum: (e) => {
        this.playerLeads()
          ? this.engine.strum({ ...e, gain: (e.gain ?? 1) * Pn })
          : this.engine.leadStrum?.({ ...e, gain: (e.gain ?? 1) * Pn });
      },
      damp: (e, t, n, r) => {
        this.playerLeads()
          ? this.engine.damp(e ?? Y, t ?? J, n ?? 0, r)
          : this.engine.leadDamp?.(e ?? Y, t ?? J, n ?? 0);
      },
      slideTo: (e, t) => {
        this.playerLeads() ? this.engine.slideTo?.(e, t) : this.engine.leadSlideTo?.(e, t);
      },
      bendAt: (e, t, n, r, i) => {
        this.playerLeads()
          ? this.engine.bendAt?.(e, t, n, r, i)
          : this.engine.leadBendAt?.(e, t, n, r, i);
      },
      vibratoAt: (e, t, n) => {
        this.playerLeads()
          ? this.engine.vibratoAt?.(e, t, n)
          : this.engine.leadVibratoAt?.(e, t, n);
      },
      pluck: (e, t, n) => {
        let r = (n.level ?? 1) * Pn;
        this.playerLeads()
          ? this.engine.pluck(e, t, { ...n, level: r })
          : this.engine.leadPluck?.(e, t, { ...n, level: r });
      },
    };
    partnerLeadStrummer = {
      strum: (e) => this.engine.leadStrum?.({ ...e, gain: (e.gain ?? 1) * Pn }),
      chuck: (e) => this.engine.leadChuck?.(e, An),
      damp: (e, t, n) => this.engine.leadDamp?.(e ?? Y, t ?? J, n ?? 0),
    };
    playerLeads() {
      return this.store.leadPlayer.peek() && this.store.instrument.peek() !== `bass`;
    }
    bandWaiting = !1;
    partnerShift = null;
    pausedShift = null;
    handoff = null;
    styles = new Map();
    guitars = new Map();
    capturedGuitars = new Map();
    capturedDrums = new Map();
    capturedBasses = new Map();
    drum(e) {
      return this.capturedDrums.get(e) ?? this.styles.get(e);
    }
    bassById(e) {
      return this.capturedBasses.get(e) ?? this.basses.get(e);
    }
    style = null;
    kit = `rock`;
    drumBar = null;
    swingAt = -1;
    swingKindsOf = new WeakMap();
    crashOnOne = !1;
    prevFill = !1;
    drumPickup = null;
    pickupBasses = new Map();
    guitar = null;
    guitarBar0 = 0;
    chord = null;
    grip = yt();
    gripKey = ``;
    gripShown = null;
    later = [];
    laterAt = [];
    downSpan = -1;
    downHash = -1;
    downCount = 0;
    pickHash = -1;
    hand = [null, null, null, null, null, null];
    techFret = [null, null, null, null, null, null];
    techSingle = [!1, !1, !1, !1, !1, !1];
    partnerHand = [null, null, null, null, null, null];
    handShapes = new Map();
    handSteps = [];
    nextSteps = [];
    nextFirstTo = 16;
    gripHand = { bar: NaN, k: -1, chord: null, guitar: null, shape: null };
    nextChord = null;
    bass = null;
    basses = new Map();
    bassUsed = !1;
    bassPc = 0;
    bassRPc = 0;
    bassThird = 4;
    bassFifth = 7;
    bassSeventh = 10;
    bassSixth = 9;
    prevBassRoot = 0;
    lastBassPc = -1;
    pad = null;
    keysAt = -1;
    keysNotes = null;
    guideFret = 0;
    lastShape = null;
    heldBox = !1;
    clearHeldBox(e, t = !1) {
      ((this.heldBox || t) && this.engine.shapeAt?.(-1, [], [], e, e), (this.heldBox = !1));
    }
    toldShape = null;
    lastShapeCapo = -1;
    lastShapeOffset = 0;
    offsetTuning = null;
    offsetValue = 0;
    counting = !1;
    hadCountIn = !1;
    countBar = -1;
    leadBar = NaN;
    leadIn = !1;
    leadChord = null;
    leftPickup = !1;
    startDelay = Yn;
    versionTop = 0;
    autoNextId = null;
    pausedSong = !1;
    compound = !1;
    recent = Array.from({ length: vr }, () => ({
      t: -1,
      g: null,
      i: 0,
      step: 0,
      bar: 0,
      beats: 4,
      hash: 0,
      mask: 0,
      end: 0,
    }));
    recentAt = 0;
    freeHash = 0;
    refretSeen = 0;
    seenFrets = [];
    stepMap = null;
    songBars = [];
    startsCache = [];
    startsBeats = -1;
    reissuing = null;
    struckMask = 0;
    struckEnd = 0;
    onlyStrings = 0;
    chuckDir = `down`;
    strokeStrings = null;
    pickEngine = {
      strum: (e) => {
        if (this.onlyStrings) {
          let t = (e.strings ?? [0, 1, 2, 3, 4, 5]).filter((e) => this.onlyStrings & (1 << e));
          if (!t.length) return;
          e = { ...e, strings: t };
        }
        e.fretMute && (e = { ...e, direction: this.chuckDir });
        let t = e.strings;
        if (t) for (let e = 0; e < t.length; e++) this.struckMask |= 1 << t[e];
        t && t.length > 1 && !this.onlyStrings && (this.strokeStrings = t);
        let n = e.when ?? 0;
        (n > this.struckEnd && (this.struckEnd = n), this.guitarEngine().strum(e));
      },
      chuck: (e) => {
        this.onlyStrings ||
          this.guitarEngine().chuck({
            ...e,
            direction: this.chuckDir,
            ...(this.strokeStrings ? { strings: this.strokeStrings } : {}),
          });
      },
      damp: (e, t, n, r, i) => {
        this.onlyStrings || this.guitarEngine().damp(e, t, n, r, i);
      },
      slideTo: (e, t) => {
        this.onlyStrings || this.guitarEngine().slideTo?.(e, t);
      },
      bendAt: (e, t, n, r, i) => {
        this.onlyStrings || this.guitarEngine().bendAt?.(e, t, n, r, i);
      },
      vibratoAt: (e, t, n) => {
        this.onlyStrings || this.guitarEngine().vibratoAt?.(e, t, n);
      },
      pluck: (e, t, n) => {
        this.onlyStrings || this.guitarEngine().pluck?.(e, t, n);
      },
    };
    bandOn = !1;
    lastInstrument;
    appliedLine = null;
    lineBefore = null;
    guitarUntil = 0;
    leadStruckUntil = 0;
    pressStart = !1;
    liftUntil = 0;
    plan = Re();
    strokeCtx = {
      stroke: T.Rest,
      prev: T.Rest,
      step: 0,
      stepsPerBeat: 2,
      beats: 4,
      bpm: 90,
      bar: 0,
      feel: { accent: `backbeat` },
      frets: [],
      root: 0,
      altBass: 2,
      rand: 0.5,
    };
    rngState = 625341585;
    wander = 0;
    running = !1;
    hold = !1;
    songGroup = null;
    songId = null;
    gen = 0;
    worker = null;
    fallbackTimer = null;
    unsubs = [];
    queue = [];
    flushBound = () => this.flush();
    tickBound = () => this.tick();
    clockWatch = new _e();
    wallSec = () => performance.now() / 1e3;
    stats = { ticks: 0, totalMs: 0, maxMs: 0, skipped: 0, hist: [0, 0, 0, 0, 0, 0] };
    constructor(
      r,
      i,
      a = (e) => {
        i.progression.value = e.id;
      },
    ) {
      ((this.engine = r), (this.store = i), (this.pickVersion = a));
      for (let e of [...A, ...ae]) this.styles.set(e.id, ne(e));
      for (let e of D) this.guitars.set(`strum:` + e.id, N(e));
      for (let e of le)
        this.guitars.set(`pick:` + e.id, w(e, (e.technique ?? `fingers`) === `fingers`, `beat`));
      for (let e of M) this.guitars.set(`pick:` + e.id, w(e, !1, `song`, S[e.id]));
      for (let e of ee) this.guitars.set(`strum:` + e.id, N(e));
      for (let e of y) this.guitars.set(`strum:` + e.id, N(e));
      this.syncUserGuitars();
      for (let e = 0; e < Er; e++)
        this.queue.push({
          kind: 0,
          at: 0,
          bar: 0,
          beat: 0,
          step: 0,
          stepsPerBar: 0,
          chord: null,
          index: -1,
          transport: `stopped`,
          when: 0,
          string: 0,
          fret: 0,
          midi: 0,
          until: 0,
        });
      ((this.clock = new ke((e) => this.onBar(e))),
        (this.laneBar = L((e, t) => this.fireBar(e, t))),
        (this.laneDrums = L((e, t) => this.fireDrums(e, t))),
        (this.laneClick = L((e, t) => this.fireClick(e, t))),
        (this.laneGuitar = L((e, t) => this.fireGuitar(e, t))),
        (this.laneBass = L((e, t) => this.fireBass(e, t))));
      for (let e of se) this.basses.set(e.id, B(e));
      for (let e of E) this.basses.set(e.id, B(e));
      ((this.laneKeys = L((e, t) => this.fireKeys(e, t))),
        (this.lanePos = L((e, t) => this.firePos(e, t))),
        (this.laneLead = L((e, t) => this.fireLead(e, t))),
        (this.lanePartner = L((e, t) => this.firePartner(e, t))),
        this.clock.lanes.push(
          this.laneBar,
          this.laneDrums,
          this.laneClick,
          this.laneGuitar,
          this.laneBass,
          this.laneKeys,
          this.laneLead,
          this.lanePartner,
          this.lanePos,
        ));
      let o = () => {
        this.running &&
          this.ctx &&
          this.laneGuitar.ahead > 0 &&
          this.checkChordChange(this.ctx.currentTime);
      };
      ((r.onRefret = o),
        this.unsubs.push(() => {
          r.onRefret === o && (r.onRefret = null);
        }));
      let s = i;
      ((this.lastInstrument = s.instrument.peek()),
        this.unsubs.push(
          s.playRequested.subscribe((e) => {
            (e && this.hold && this.stop(), e ? this.start() : this.hold || this.stop(!0));
          }),
          s.holdLoop.subscribe((e) => {
            e && !s.playRequested.peek() && !this.running
              ? this.start(!0)
              : !e && this.hold && this.stop();
          }),
          s.bpm.subscribe((e) => {
            this.running &&
              ((this.tempoRatio = this.tempoRatioAt(this.clock.bar, this.counting)),
              this.clock.setBpm(I(e * this.tempoRatio)),
              this.publishBeat());
          }),
          s.drumVolume.subscribe((e) => this.drums?.setVolume(e)),
          t(() => {
            let e = s.bandOn.value,
              t = this.drum(s.drumStyle.value ?? ``),
              r = s.fills.value,
              i = P[s.progression.value ?? ``];
            n(() => {
              (!e || t?.src.kit !== `rock`) && this.drums?.releaseSelectedRock(this.running);
              let n = e && t ? this.ensureDrums(!0) : null;
              (n && t && this.loadDrumStyle(n, t, !1, r, i), this.retuneClick());
            });
          }),
          s.autoPattern.subscribe(() => this.retuneGuitar()),
          s.instrument.subscribe((e) => this.onInstrument(e)),
          s.bandGuitar.subscribe((e) => {
            e || ((this.octaveMix = 0), this.engine.setOctave?.(0, 0), this.octaveCleared());
          }),
          t(() => {
            s.octavePedal.value = s.instrument.value === `electric` && d(m(s.progression.value));
          }),
          s.progression.subscribe((e) => {
            let t = Fr(e);
            (t !== this.octaveSong && (s.octaveMix.value = 1), (this.octaveSong = t));
          }),
          s.octaveMix.subscribe(() => this.octaveTo(this.octaveSection, 0)),
          s.resumeBar.subscribe((e) => {
            e !== this.pauseBar && this.positionSound();
          }),
          s.progression.subscribe(() => queueMicrotask(() => this.positionSound())),
          s.instrument.subscribe(() => this.positionSound()),
          s.leadPlayer.subscribe(() => this.syncBand()),
          s.instrument.subscribe((e) => this.partnerSwap(e)),
          t(() => {
            let e = m(s.progression.value),
              t = m(e?.song?.partner),
              n = s.instrument.value === `bass`;
            s.bandSongGuitar.value =
              e?.song && t?.song && !s.leadPlayer.value
                ? bt(n, e.song.instrument, t.song.instrument, s.strumGuitar.value)
                : null;
          }),
          ge((e, t) => this.tileSwap(e, t)),
          ve((e) => this.takePart(e)),
          s.leadOn.subscribe((e) => {
            !e && this.leadUsed && this.engine.stopLead?.();
          }),
          s.bassPattern.subscribe((e) => {
            (e !== this.appliedLine && (this.appliedLine = null), this.syncBass());
          }),
          s.keysPatch.subscribe(() => this.syncKeys()),
          s.bandOn.subscribe(() => {
            (this.syncBass(), this.syncKeys(), this.retuneClick());
          }),
          s.keysVolume.subscribe((e) => this.pad?.setVolume(e)),
          s.metronome.subscribe(() => this.retuneClick()),
          s.metronomeEighths.subscribe(() => this.retuneClick()),
          s.seekBar.subscribe((e) => {
            e !== null &&
              (this.seek(e),
              queueMicrotask(() => {
                s.seekBar.peek() === e && (s.seekBar.value = null);
              }));
          }),
          s.leadLift.subscribe((e) => {
            e !== null &&
              queueMicrotask(() => {
                (s.leadLift.peek() === e && (s.leadLift.value = null), this.leadLift(e));
              });
          }),
          s.progression.subscribe((e) => {
            let t = Fr(e),
              n = this.songId;
            ((this.songId = e),
              !this.running && n !== e && (this.plainSound(), this.resetHandBends()));
            let r = m(n),
              i = m(e),
              a = this.running && t !== null && t === this.songGroup && n !== e,
              o = e !== null && e === this.autoNextId,
              c =
                a &&
                !o &&
                !this.counting &&
                !this.hold &&
                !!i &&
                r?.song?.partner === e &&
                (this.partner?.prog.id === e ||
                  (this.bandWaiting && this.partnerPart(r)?.prog.id === e)) &&
                i.bars.length > 0,
              l = 0;
            (c
              ? (l = this.partnerTrade(r, i))
              : o
                ? (this.autoNextId = null)
                : a && !_(r, i)
                  ? queueMicrotask(() => {
                      s.progression.peek() === e && (s.seekBar.value = 0);
                    })
                  : a &&
                      i &&
                      r &&
                      i.bars.length > 0 &&
                      i.bars.length !== r.bars.length &&
                      !this.counting &&
                      !this.hold
                    ? ((this.clock.bar = i.bars.length - 1),
                      (this.hadCountIn = !1),
                      (this.versionTop = i.bars.length))
                    : a && (this.versionTop = this.clock.bar),
              t !== this.songGroup &&
                ((s.resumeBar.value = 0),
                (this.strokeStrings = null),
                (this.pausedSong = !1),
                s.songCountIn.peek() && (s.songCountIn.value = !1)),
              (this.songGroup = t),
              o || (s.chordLead.value = !1),
              this.publishSongChords());
            let u = s.position.peek();
            if (this.running && this.stepMap && u && u.bar >= 0 && u.stepsPerBar > 0) {
              let e = this.stepAt(u.bar + l + u.step / u.stepsPerBar);
              e >= 0 && s.songStepNow.peek() !== e && (s.songStepNow.value = e);
            }
            (this.syncLeadWant(),
              this.retuneGuitar(),
              this.syncBand(),
              c && this.partnerHandover(),
              a && this.slotsHandover());
          }),
          s.musicalKey.subscribe(() => this.publishSongChords()),
          s.heldTops.subscribe(() => this.publishSongChords()),
          s.tuning.subscribe(() => this.publishSongChords()),
          s.chordLevel.subscribe(() => this.publishSongChords()),
          s.powerChords.subscribe(() => this.publishSongChords()),
          e(() => s.instrument.value === `electric` && s.fx.value.drive.type !== `off`).subscribe(
            () => this.publishSongChords(),
          ),
          j(() => {
            (this.syncUserGuitars(), this.publishSongChords());
          }),
          p(() => {
            if (
              (this.capturedGuitars.clear(),
              this.capturedDrums.clear(),
              this.capturedBasses.clear(),
              f)
            ) {
              for (let e of f.strums) this.capturedGuitars.set(`strum:` + e.id, N(e));
              for (let e of f.picks) {
                let t = le.some((t) => t.id === e.id);
                this.capturedGuitars.set(
                  `pick:` + e.id,
                  w(e, t && (e.technique ?? `fingers`) === `fingers`, t ? `beat` : `song`, S[e.id]),
                );
              }
              for (let e of f.drums) this.capturedDrums.set(e.id, ne(e));
              for (let e of f.basses) this.capturedBasses.set(e.id, B(e));
            }
          }),
        ));
    }
    onInstrument(e) {
      let t = this.lastInstrument;
      this.lastInstrument = e;
      let n = this.store;
      if (e !== t) {
        if (
          ((this.octaveMix = 0),
          this.engine.setOctave?.(0, 0),
          this.octaveCleared(),
          e === `electric` &&
            this.running &&
            this.guitar?.kind === `pick` &&
            this.guitar.sections?.some((e) => (e.octave ?? 0) > 0) &&
            this.engine.prepareOctave?.(),
          e === `bass`)
        ) {
          let e = u(m(n.progression.peek()));
          e &&
            ((this.lineBefore = n.bassPattern.peek()),
            (n.bassPattern.value = e),
            (this.appliedLine = e));
        } else
          t === `bass` &&
            this.appliedLine !== null &&
            n.bassPattern.peek() === this.appliedLine &&
            ((this.appliedLine = null), (n.bassPattern.value = this.lineBefore));
      }
      (this.syncBand(), this.dropPartner());
    }
    dropPartner() {
      let e = this.partner;
      this.running &&
        e &&
        this.partnerPart(m(this.store.progression.peek()))?.prog !== e.prog &&
        ((this.partner = null),
        (this.partnerChord = null),
        this.partnerHand.fill(null),
        W(this.partnerHand),
        (this.lanePartner.steps = 0),
        (this.lanePartner.cursor = 0),
        e.electric ? this.engine.leadDamp?.(Y, J, 0) : this.engine.band.stop(J));
    }
    guitarEngine() {
      return this.bandOn ? this.engine.band : this.engine;
    }
    syncBand() {
      let e = this.store,
        t = m(e.progression.peek()),
        n =
          !!this.engine.band &&
          !this.hold &&
          (e.instrument.peek() === `bass` ||
            (e.leadPlayer.peek() && !!(t?.song?.lead || t?.song?.partner))) &&
          t !== void 0;
      if ((n && this.engine.band.preload(), n === this.bandOn)) return;
      let r = n && e.leadPlayer.peek();
      if (
        (this.running && !r && this.cutGuitar(),
        (this.bandOn = n),
        this.running && this.positionTo(this.grip.neck.position ?? void 0, 0),
        r && this.running)
      ) {
        let t = e.activeChord.peek();
        t && this.engine.band.holdChord(t.frets, { ring: !0, placed: !0 });
        let n = this.partner?.guitar.kind === `pick` ? this.partnerHandShape(0) : null;
        n && this.show(2, this.ctx?.currentTime ?? 0, n, `playing`, this.stepAt(this.clock.bar));
      }
    }
    syncUserGuitars() {
      for (let e of [...this.guitars.keys()])
        (e.startsWith(`strum:user:`) || e.startsWith(`pick:user:`)) && this.guitars.delete(e);
      let { strums: e, picks: t, basses: n, drums: r } = oe();
      for (let e of [...this.basses.keys()]) e.startsWith(`user:`) && this.basses.delete(e);
      for (let e of [...this.styles.keys()]) e.startsWith(`user:`) && this.styles.delete(e);
      for (let e of n) this.basses.set(e.id, B(e));
      for (let e of r) this.styles.set(e.id, ne(e));
      for (let t of e)
        try {
          this.guitars.set(`strum:` + t.id, N(t));
        } catch {}
      for (let e of t)
        try {
          this.guitars.set(`pick:` + e.id, w(e, !1, `song`));
        } catch {}
    }
    publishSongChords() {
      let e = this.store,
        t = m(e.progression.peek()),
        n = t?.song ? Me(t.bars, e.musicalKey.peek(), e.heldTops.peek(), t.song.voicings) : null;
      Q(e.songChords.peek(), n) || (e.songChords.value = n);
      let r = t?.song?.pattern ?? null;
      t && e.sessionSong.peek() !== t && (e.sessionSong.value = t);
      let i = e.songPattern.peek();
      (r?.kind !== i?.kind || r?.id !== i?.id) && (e.songPattern.value = r);
      let a = t ? je(t.bars, e.musicalKey.peek(), e.heldTops.peek(), t.song?.voicings) : null,
        o = a ? a.steps : null;
      ((this.stepMap = t?.song ? a : null),
        (this.songBars = t?.song ? t.bars : []),
        (this.startsBeats = -1));
      let s = this.stepMap ? this.stepMap.steps : null;
      Q(e.songSteps.peek(), s) || (e.songSteps.value = s);
      let c = this.stepMap?.at,
        l =
          s && c && t
            ? s.map((e, n) => {
                for (let r = 0; r < c.length; r++) {
                  let i = c[r].indexOf(n);
                  if (i >= 0) return this.handShapeAt(t, r, i) ?? e;
                }
                return e;
              })
            : null;
      (Q(e.songHands.peek(), l) || (e.songHands.value = l),
        Q(
          e.chordSequence.peek(),
          o,
          (e, t) => e === t || (e.name === t.name && e.frets.join() === t.frets.join()),
        ) || (e.chordSequence.value = o));
    }
    async start(e = !1) {
      let t = this.store.leadPressStart.peek();
      if (
        (t && (this.store.leadPressStart.value = !1),
        this.running || this.store.transport.peek() === `loading`)
      )
        return;
      this.pressStart = t;
      let n = !e && K(this.store) ? G(this.engine, this.store) : null;
      if (n) {
        if ((n.prepare(), n.waiting.peek())) {
          this.store.playRequested.value = !1;
          return;
        }
        if (n.chart.peek()?.error) {
          this.store.playRequested.value = !1;
          return;
        }
        n.complete.peek() && n.reset(!1);
      }
      let r = ++this.gen,
        i = this.store;
      ((this.hold = e), this.syncBand(), (i.transport.value = `loading`));
      try {
        let t = this.engine.context(),
          a = this.engine.auxBus();
        if (!t || !a) throw Error(`no audio context`);
        this.ctx = t;
        let o = this.ensureDrums();
        if (!o) throw Error(`no audio context`);
        o.prepareSynth([]);
        let s = e ? void 0 : this.drum((n?.guided ? mt(i) : this.bandDrums()) ?? ``);
        n?.guided && this.engine.preloadAccompaniment?.();
        let c = [],
          l = e
            ? null
            : this.resolveGuitar(this.guitarRefFor(m(i.progression.peek()), i.resumeBar.peek()));
        if (
          i.instrument.peek() === `electric` &&
          l?.kind === `pick` &&
          l.sections?.some((e) => (e.octave ?? 0) > 0)
        ) {
          let e = this.engine.prepareOctave?.();
          e && c.push(e);
        }
        ((this.prevFill = !1), s && c.push(this.loadDrumStyle(o, s)));
        let u = e ? null : this.partnerPart(m(i.progression.peek()));
        (u?.electric
          ? this.engine.preloadLead?.(this.partnerSound(u.prog))
          : u && this.engine.band.preload(),
          e || this.preloadBandSlots(m(i.progression.peek())));
        let d = !1,
          f = !e && i.instrument.peek() === `electric` && !!this.engine.ampSettled;
        f && c.push(this.engine.ampSettled().then((e) => (d = e)));
        let p =
            F &&
            !e &&
            i.instrument.peek() === `electric` &&
            l?.kind === `pick` &&
            !!l.sections?.some((e) => e.record) &&
            !!this.engine.recordSoundReady,
          h = p && !!this.engine.recordSoundPending?.();
        p && c.push(this.engine.recordSoundReady());
        let g = (!!s && !o.kitReady(s.src.kit)) || (f && !!this.engine.ampPending?.()) || h;
        if (
          (c.length && (await ir(Promise.all(c), nr)),
          s && o.fillGaps(s.src.kit, Bt.styleVoices(s.src.id)),
          r !== this.gen)
        )
          return;
        (this.startTicker(),
          o.startRun(),
          (this.prevFill = !1),
          (this.chord = null),
          (this.later = []),
          (this.laterAt = []),
          (this.downSpan = -1),
          (this.pickHash = -1),
          this.letGoHands(),
          (this.gripKey = ``),
          (this.gripShown = null),
          (this.prevBassRoot = 0),
          (this.lastBassPc = -1),
          (this.keysAt = -1),
          (this.keysNotes = null),
          !e && this.bandKeys() && this.ensurePad());
        for (let e of this.recent) e.t = -1;
        ((this.freeHash = $(this.engine.currentFrets())),
          (this.seenFrets = [...this.engine.currentFrets()]));
        let _ =
            i.recordRequested.peek() ||
            i.replayRequested.peek() !== null ||
            i.originalReplayRequested.peek() !== null ||
            i.recorderState.peek() !== `idle`,
          v = e || _ || i.progression.peek() === null ? 0 : i.resumeBar.peek();
        i.songCue.value = this.stepAt(v);
        let y = i.skipCountIn.peek();
        y && (i.skipCountIn.value = !1);
        let b = !e && !_ && i.progression.peek() !== null,
          x = this.pausedSong && b,
          S = b && i.songCountIn.peek();
        (b && i.songCountIn.peek() && (i.songCountIn.value = !1),
          (this.pausedSong = !1),
          (this.hadCountIn = !e && !_ && !y && !x && (n !== null || (S && i.countIn.peek()))),
          (this.countBar = this.hadCountIn ? v - 1 : -1));
        let C =
            !e && !_ && n === null && v === 0
              ? this.resolveGuitar(this.guitarRefFor(m(i.progression.peek()), v))
              : null,
          w = C?.kind === `pick` && !!C.pickup?.length;
        ((this.leadBar = w ? v - 1 : NaN), (this.startDelay = e ? Xn : Yn));
        let T = t.currentTime + this.startDelay,
          E = i.leadStruck.peek();
        E !== null && (i.leadStruck.value = null);
        let D = E === null ? 1 / 0 : t.currentTime - E;
        ((this.leadStruckUntil = b && D < (g || d ? Zn : Qn) ? T + 11.25 / I(i.bpm.peek()) : 0),
          (this.versionTop = Math.floor(v)));
        let O = this.pausedShift,
          ee = m(i.progression.peek())?.song?.bandFrom ?? 1;
        ((this.partnerShift =
          x && O?.prog === i.progression.peek() && v > 0 && v >= ee - 1 ? O.shift : null),
          (this.pausedShift = null),
          (this.handoff = null));
        let k = this.hadCountIn ? v - 1 : w ? v - $n(C.pickup) : v;
        if (
          ((this.tempoRatio = this.tempoRatioAt(Math.floor(k), this.hadCountIn || w)),
          this.clock.start(T, I(i.bpm.peek() * this.tempoRatio), k),
          this.clockWatch.reset(),
          n?.bind(this.clock, v, this.hadCountIn),
          (this.running = !0),
          this.publishBeat(),
          (i.transport.value = this.hadCountIn ? `countIn` : `playing`),
          !this.hadCountIn && v % 1 > 0)
        ) {
          let e = this.partAt16((v % 1) * this.clock.barBeats * 4),
            t = this.chordOfPart(e);
          (t && this.show(2, T, this.handShape(t, this.partStart(e)), `playing`, this.stepAt(v)),
            this.firePos((v % 1) * this.lanePos.steps, T));
        }
        this.tick();
      } catch (e) {
        if ((console.warn(`[rhythm] could not start:`, e), r !== this.gen)) return;
        (this.halt(), (i.playRequested.value = !1));
      }
    }
    async startSettled(e, t) {
      let n = () => {
        let e = this.store.loadProgress.peek();
        return !!e.complete || !!e.unavailable;
      };
      for (; !n() && performance.now() < t && e === this.gen;)
        await new Promise((e) => setTimeout(e, 100));
      (await new Promise((e) =>
        typeof requestIdleCallback == `function`
          ? requestIdleCallback(() => e(), { timeout: 1e3 })
          : e(),
      ),
        await new Promise((e) => setTimeout(e, rr * 1e3)));
    }
    seek(e) {
      let t = this.store;
      if (
        K(t) ||
        t.progression.peek() === null ||
        t.recorderState.peek() !== `idle` ||
        t.recordRequested.peek() ||
        !Number.isFinite(e)
      )
        return;
      let n = Math.max(0, e);
      if (!this.running || this.hold) {
        (this.clearHeldBox(this.ctx?.currentTime ?? 0),
          (t.resumeBar.value = n),
          (this.pausedSong = !0),
          this.syncLeadWant());
        return;
      }
      let r = t.chordLead.peek();
      (this.stop(),
        (t.chordLead.value = r),
        (t.resumeBar.value = n),
        (t.skipCountIn.value = !0),
        this.start());
    }
    stop(e = !1) {
      this.gen++;
      let t = this.store;
      ((t.skipCountIn.value = !1),
        (t.chordLead.value = !1),
        this.hadCountIn &&
          t.transport.peek() === `countIn` &&
          t.progression.peek() !== null &&
          !K(t) &&
          (t.songCountIn.value = !0));
      let n = t.position.peek(),
        r =
          this.running &&
          !this.hold &&
          !!n &&
          n.bar >= 0 &&
          t.progression.peek() !== null &&
          t.recorderState.peek() === `idle`;
      (r &&
        ((t.resumeBar.value = n.bar + (n.stepsPerBar > 0 ? n.step / n.stepsPerBar : 0)),
        (this.pausedSong = !0),
        (this.pausedShift = { prog: t.progression.peek(), shift: this.partnerShift })),
        K(t) &&
          ((t.resumeBar.value = G(this.engine, t).pause()),
          (this.pausedSong = t.resumeBar.peek() > 0),
          this.engine.damp(void 0, X)),
        (this.hold = !1),
        (this.running || t.transport.peek() !== `stopped`) &&
          (this.halt(r),
          e &&
            (this.engine.damp(void 0, cr, void 0, void 0, -1 / 0),
            this.bandOn && this.engine.band.stop(cr),
            this.engine.cutTails?.()),
          this.syncLeadWant()));
    }
    syncLeadWant() {
      let e = this.store;
      if (this.running) return;
      let t = e.resumeBar.peek(),
        n = this.chordAtBar(t);
      (e.leadWant.peek() !== n && (e.leadWant.value = n),
        (e.songCue.value = this.stepAt(t)),
        (e.songCueSoon.value = -1));
    }
    stepAt(e) {
      let t = this.stepMap,
        n = m(this.store.progression.peek());
      if (!t || !n || !Number.isFinite(e) || n.bars.length === 0) return -1;
      let r = Math.max(0, Math.floor(e + 1e-9)),
        i = r % n.bars.length,
        a = t.at[i];
      if (!a?.length) return -1;
      if (a.length < 2) return a[0];
      let o = this.clock.barBeats,
        s = this.startsOf(i, o),
        c = (e - r) * o * 4,
        l = 0;
      for (let e = 1; e < a.length; e++) c >= (s[e] ?? 1 / 0) - 1e-6 && (l = e);
      return a[l];
    }
    ensureDrums(e = !1) {
      if (this.drums) return this.drums;
      if (e && !this.store.started.peek()) return null;
      let t = this.engine.context(),
        n = this.engine.auxBus();
      return !t || !n
        ? null
        : ((this.drums = new Bt(t, n)),
          this.drums.setVolume(this.store.drumVolume.peek()),
          this.drums);
    }
    loadDrumStyle(
      e,
      t,
      n = !1,
      r = this.store.fills.peek(),
      i = P[this.store.progression.peek() ?? ``],
    ) {
      let a = r && !!t.fill && t.fillEvery > 0;
      return e.loadKit(
        t.src.kit,
        t.src.id,
        { style: t, fills: a, pickup: i, crash: a || !!i?.crash || this.prevFill },
        n,
      );
    }
    startsOf(e, t) {
      return (
        t !== this.startsBeats &&
          ((this.startsBeats = t), (this.startsCache = this.songBars.map((e) => R(e, t)))),
        this.startsCache[e] ?? Jn
      );
    }
    updateCue(e) {
      let t = this.stepMap,
        n = this.store,
        r = this.clock,
        i = t ? t.at.length : 0;
      if (!t || i === 0 || this.counting) return;
      let a = r.barBeats,
        o = 60 / r.tempo.bpm,
        s = r.bar + (r.tempo.timeToBeat(e) - r.barStart) / a;
      if (!(s >= 0)) return;
      if (this.lead()) {
        let e = this.leadChange();
        e && !this.leadHolds(e.chord) && s > e.pos - 1e-6 && (s = e.pos - 1e-6);
      }
      let c = this.changesAround(s),
        l = a * o,
        u = Math.max(Dr * o, Or),
        d = (this.cueFirstPos - s) * l,
        f = Math.min(kr * o, 0.5 * (this.cueFirstPos - this.cueSegStart) * l),
        p = c.first >= 0 && d <= f,
        m = p ? c.first : this.stepAt(s),
        h = -1;
      (p
        ? c.second >= 0 && (this.cueSecondPos - s) * l <= u && (h = c.second)
        : c.first >= 0 && d <= u && (h = c.first),
        n.songCue.peek() !== m && (n.songCue.value = m),
        n.songCueSoon.peek() !== h && (n.songCueSoon.value = h));
    }
    cueSegStart = 0;
    cueFirstPos = 0;
    cueSecondPos = 0;
    cueScan = { first: -1, second: -1 };
    changesAround(e) {
      let t = this.stepMap,
        n = t.at.length,
        r = this.clock.barBeats,
        i = this.cueScan;
      ((i.first = -1), (i.second = -1));
      let a = Math.floor(e + 1e-9);
      this.cueSegStart = Math.max(0, a - 4);
      let o = -2;
      scan: for (let s = Math.max(0, a - 4); s < a + 8; s++) {
        let a = s % n,
          c = t.at[a];
        for (let t = 0; t < c.length; t++) {
          let n = c[t];
          if (n === o) continue;
          o = n;
          let l = s + (this.startsOf(a, r)[t] ?? 0) / (r * 4);
          if (l <= e + 1e-9) this.cueSegStart = l;
          else if (i.first < 0) ((i.first = n), (this.cueFirstPos = l));
          else {
            ((i.second = n), (this.cueSecondPos = l));
            break scan;
          }
        }
      }
      return i;
    }
    leadPlays(e, t) {
      if (this.leadHolds(e)) return !0;
      let n = this.leadChange();
      if (!n || !this.leadHolds(n.chord)) return !1;
      let r = 60 / this.clock.tempo.bpm;
      this.changesAround(n.pos - 1e-6);
      let i = Math.min(kr * r, 0.5 * (n.pos - this.cueSegStart) * this.clock.barBeats * r);
      return t >= n.at - i - 0.001;
    }
    leadHolds(e) {
      return Se(this.store.leadHeld.peek(), e);
    }
    chordAtBar(e) {
      let t = this.store,
        n = m(t.progression.peek());
      if (!n || !Number.isFinite(e)) return null;
      let r = Math.max(0, Math.floor(e)),
        i = t.musicalKey.peek(),
        a = t.heldTops.peek(),
        o = n.song?.barVoicings?.[r % n.bars.length] ?? n.song?.voicings,
        s = z(n.bars, r, i, a, 0, o) ?? null,
        c = this.clock.barBeats,
        l = R(n.bars[r % n.bars.length], c),
        u = (e - r) * c * 4,
        d = 0;
      for (let e = 1; e < l.length; e++) u >= l[e] && (d = e);
      return (d > 0 ? z(n.bars, r, i, a, d, o) : null) ?? s;
    }
    heardTime() {
      let e = this.ctx,
        t = e.currentTime,
        n = e.getOutputTimestamp?.();
      if (n?.contextTime && n.performanceTime) {
        let e = n.contextTime + (performance.now() - n.performanceTime) / 1e3;
        if (e <= t + 0.01 && e > t - er) return e;
      }
      return t - Math.min(er, (e.outputLatency || 0) + (e.baseLatency || 0));
    }
    leadChange() {
      let e = this.clock;
      for (let t = 0; t < this.later.length; t++) {
        let n = e.barStart + this.laterAt[t] / 4,
          r = e.tempo.beatToTime(n);
        if (e.scheduledUntil <= r + 1e-6)
          return {
            at: r,
            beat: n,
            chord: this.later[t],
            pos: e.bar + this.laterAt[t] / (e.barBeats * 4),
          };
      }
      return this.nextChord
        ? {
            at: e.barEndTime(),
            beat: e.barStart + e.barBeats,
            chord: this.nextChord,
            pos: e.bar + 1,
          }
        : null;
    }
    leadLift(e) {
      let t = this.store,
        n = !this.running && t.transport.peek() === `loading` && this.pressStart;
      (this.running || n) &&
        this.lead() &&
        t.playRequested.peek() &&
        ((t.playRequested.value = !1),
        (t.chordLead.value = !0),
        e >= 0 && (t.resumeBar.value = e),
        this.syncLeadWant());
    }
    leadWait(e) {
      let t = this.store;
      ((t.playRequested.value = !1),
        (t.chordLead.value = !0),
        (t.resumeBar.value = e.pos),
        (t.leadWant.value = e.chord),
        (t.songCue.value = this.stepAt(e.pos)),
        (t.songCueSoon.value = -1));
    }
    driveOffset = 0;
    levelOffsetDb = 0;
    shownGen = { drive: 0, record: 0, octave: 0 };
    whenHeard(e, t, n) {
      let r = ++this.shownGen[e],
        i = () => {
          r === this.shownGen[e] && n();
        },
        a = this.ctx && t > 0 ? (t - this.ctx.currentTime) * 1e3 : 0;
      a > 1 ? setTimeout(i, a) : i();
    }
    leadAt(e) {
      return e > 0 ? Math.max(this.ctx?.currentTime ?? 0, e - On) : e;
    }
    octaveCleared() {
      ((this.octaveSection = 0),
        (this.octaveLit = !1),
        (this.octaveHeard = 0),
        this.shownGen.octave++,
        (this.store.songOctave.value = !1));
    }
    octaveMix = 0;
    octaveSection = 0;
    octaveLit = !1;
    octaveHeard = 0;
    pauseBar = -1;
    octaveSong = null;
    octaveTo(e, t) {
      let n = this.store.instrument.peek() === `electric` && !!this.engine.octaveReady?.();
      this.octaveSection = e;
      let r = n && e > 0;
      r !== this.octaveLit &&
        ((this.octaveLit = r),
        this.whenHeard(`octave`, t, () => {
          ((this.store.songOctave.value = r), (this.octaveHeard = r ? e : 0));
        }));
      let i = n ? e * ye(this.store.octaveMix.peek()) : 0;
      i !== this.octaveMix && ((this.octaveMix = i), this.engine.setOctave?.(i, t));
    }
    recordOn = !1;
    recordTo(e, t) {
      if (e === this.recordOn) return;
      ((this.recordOn = e), this.engine.setRecordSound?.(e, this.leadAt(t)));
      let n = F && xe(m(this.store.progression.peek())?.song?.rig, e) ? e : !1;
      this.whenHeard(`record`, t, () => {
        this.store.songRecord.value = n;
      });
    }
    driveTo(e, t, n = 0) {
      (e !== this.driveOffset || n !== this.levelOffsetDb) &&
        ((this.driveOffset = e),
        (this.levelOffsetDb = n),
        this.engine.setDriveOffset?.(e, this.leadAt(t), n),
        this.whenHeard(`drive`, t, () => {
          this.store.songDrive.value = e;
        }));
    }
    sectionSound(e, t, n, r, i) {
      this.sectionDrive(n, m(this.store.progression.peek())?.song?.rig, i);
      let a =
        n?.pan !== void 0 &&
        !this.bandOn &&
        !this.bandWaiting &&
        !this.store.leadPlayer.peek() &&
        !!this.partnerPart(m(this.store.progression.peek()));
      if (
        (this.panTo(a ? n.pan : null, i),
        this.vibratoTo(n?.vibrato),
        this.positionTo(n?.position, i),
        F && e.sections && this.engine.recordAhead)
      ) {
        let a = r % t.length,
          o = n?.record ?? !1,
          s = e.sections.find((e) => e.from > a && (e.record ?? !1) !== o),
          c = s ? void 0 : e.sections.find((e) => (e.record ?? !1) !== o),
          l = s ?? c,
          u = s ? s.from - a : c ? t.length - a + c.from : 0;
        l &&
          u &&
          this.engine.recordAhead(
            l.record ?? !1,
            i + (u * 60) / this.clock.tempo.bpm / e.stepsPerBeat,
          );
      }
    }
    sectionDrive(e, t, n) {
      let r = F && e?.recordDrive !== void 0 && !!xe(t, e.record);
      (this.driveTo((r ? e.recordDrive : e?.drive) ?? 0, n, e?.levelDb ?? 0),
        this.recordTo(e?.record ?? !1, n));
    }
    panOf = null;
    panTo(e, t) {
      e !== this.panOf && ((this.panOf = e), this.engine.setSectionPan?.(e, this.leadAt(t)));
    }
    vibratoOf = null;
    positionOf = null;
    positionTo(e, t) {
      let n = e ?? null;
      this.grip.neck.position = n;
      let r = this.bandOn ? null : n;
      r !== this.positionOf && ((this.positionOf = r), this.engine.handPositionAt?.(r, t));
    }
    vibratoTo(e) {
      let t = e ?? null;
      t !== this.vibratoOf && ((this.vibratoOf = t), this.engine.setAutoVibratoTiming?.(t));
    }
    stopSound = null;
    plainSoundSoon() {
      (this.stopSound !== null && clearTimeout(this.stopSound),
        (this.stopSound = setTimeout(() => {
          ((this.stopSound = null),
            !this.running &&
              (this.pausedSong && this.store.progression.peek() !== null
                ? this.store.resumeBar.peek() === this.pauseBar
                  ? (this.panTo(null, 0), (this.octaveLit = !1), this.octaveTo(this.octaveHeard, 0))
                  : this.positionSound()
                : this.plainSound()));
        }, lr)));
    }
    plainSound() {
      (this.driveTo(0, 0), this.recordTo(!1, 0), this.panTo(null, 0), this.octaveTo(0, 0));
    }
    positionSound() {
      let e = this.store;
      if (this.running || K(e)) return;
      let t = m(e.progression.peek());
      if (!t?.song) return;
      let n = Math.max(0, e.resumeBar.peek()),
        r = Math.floor(n + 1e-9),
        i = this.resolveGuitar(this.guitarRefFor(t, r)),
        a;
      if (i?.kind === `pick` && i.sections?.length && i.steps.length) {
        let e = Math.floor((n - this.patternBar0(t, r)) * i.beatsPerBar * i.stepsPerBeat + 1e-9);
        a = i.sections.findLast(
          (t) => t.from <= ((e % i.steps.length) + i.steps.length) % i.steps.length,
        );
      }
      (this.sectionDrive(a, t.song.rig, 0), this.panTo(null, 0));
      let o = e.instrument.peek() === `electric` && e.bandGuitar.peek() ? (a?.octave ?? 0) : 0;
      (o > 0 &&
        !this.engine.octaveReady?.() &&
        this.engine.context() &&
        this.engine.prepareOctave?.()?.then?.((e) => {
          e && this.engine.octaveReady?.() && this.positionSound();
        }),
        this.octaveTo(o, 0));
    }
    letGoHands() {
      (this.hand.fill(null),
        this.techFret.fill(null),
        this.partnerHand.fill(null),
        this.resetHandBends());
    }
    resetHandBends() {
      (W(this.hand), W(this.techFret), W(this.partnerHand));
    }
    halt(e = !1) {
      this.running = !1;
      let t = this.ctx?.currentTime ?? 0;
      (this.toldShape && e
        ? (this.engine.shapeAt?.(-1, [], [], t, t, !0), (this.heldBox = !0))
        : this.clearHeldBox(t, !!this.toldShape),
        (this.toldShape = null),
        this.resetHandBends(),
        this.plainSoundSoon(),
        this.vibratoTo(void 0),
        this.positionTo(void 0, 0),
        this.engine.setSongTake?.(null),
        (this.octaveMix = 0),
        this.engine.setOctave?.(0, 0),
        (this.octaveSection = 0),
        (this.pauseBar = this.store.resumeBar.peek()),
        this.stopTicker(),
        this.drums?.stopRun(0.015),
        this.cutGuitar(),
        this.bassUsed && this.engine.stopAccompaniment?.(),
        (this.bassUsed = !1),
        this.engine.stopLead?.(),
        (this.leadUsed = !1),
        this.partnerUsed && this.engine.band.stop(J),
        (this.partnerUsed = !1),
        this.stopBandSlots(),
        (this.partner = null),
        (this.partnerChord = null),
        (this.handoff = null),
        (this.partnerShift = null),
        (this.bandWaiting = !1),
        this.pad?.stop(),
        (this.keysAt = -1));
      for (let e of this.queue) ((e.kind = 0), (e.chord = null));
      ((this.store.transport.value = `stopped`),
        (this.store.position.value = null),
        (this.store.beatClock.value = null),
        (this.store.songCue.value = -1),
        (this.store.songCueSoon.value = -1),
        (this.store.songStepNow.value = -1),
        (this.store.bassGuide.value = null));
    }
    cutGuitar() {
      let e = this.ctx?.currentTime ?? 1 / 0,
        t = this.guitarUntil > e;
      ((t || this.liftUntil > e) &&
        (this.bandOn
          ? this.engine.band.stop(X)
          : (t && this.engine.damp(void 0, X), this.engine.cancelAhead?.(X))),
        (this.guitarUntil = 0),
        (this.liftUntil = 0),
        (this.strokeStrings = null));
    }
    startTicker() {
      if (!this.worker && !this.fallbackTimer)
        try {
          let e = new Worker(new URL(`/MyGuitar/assets/tick.worker-B6FvPfQ-.js`, `` + import.meta.url), {
            type: `module`,
          });
          ((e.onmessage = this.tickBound),
            (e.onerror = (t) => {
              (console.warn(`[rhythm] tick worker failed, using a main-thread timer:`, t.message),
                e.terminate(),
                this.worker === e && (this.worker = null),
                this.running && (this.fallbackTimer = setInterval(this.tickBound, 25)));
            }),
            (this.worker = e));
        } catch {
          this.worker = null;
        }
      this.worker
        ? this.worker.postMessage({ cmd: `start`, ms: 25 })
        : (this.fallbackTimer ||= setInterval(this.tickBound, 25));
    }
    stopTicker() {
      (this.worker?.postMessage({ cmd: `stop` }),
        this.fallbackTimer && clearInterval(this.fallbackTimer),
        (this.fallbackTimer = null));
    }
    tick() {
      let e = this.ctx;
      if (!this.running || !e) return;
      let t = performance.now(),
        n = e.currentTime,
        r = this.clockWatch.push(this.wallSec(), n);
      if (r === `race`) {
        this.engine.restartOutput?.(`song, ${this.clockWatch.seen}`);
        return;
      }
      (r === `steady` &&
        (this.clock.tempo.hold(this.clock.tempo.timeToBeat(this.clock.scheduledUntil), n + Yn),
        (this.clock.scheduledUntil = n),
        this.publishBeat()),
        this.clock.keepStart(n - tr, n + this.startDelay) && this.publishBeat());
      let i = this.clock.skipped;
      (this.laneGuitar.ahead > 0 && this.checkChordChange(n),
        this.chord === null && this.laneKeys.steps > 0 && this.fireKeys(-1, n));
      let a = K(this.store) ? G(this.engine, this.store) : null;
      if ((a?.advance(n, n + Dn), !this.running)) return;
      let o = a?.scheduleHorizon(n + 0.1) ?? n + 0.1,
        s = this.lead() && !this.counting,
        c = this.stepMap || s ? this.heardTime() : 0;
      if ((this.stepMap && this.updateCue(c), s)) {
        let e = this.leadChange();
        if (e && !Se(this.store.leadHeld.peek(), e.chord)) {
          if (n >= e.at + Ar + Math.min(jr, Math.max(0, n - c))) return this.leadWait(e);
          e.at < o && (o = e.at);
        } else
          e &&
            e.at < n + 0.005 &&
            this.clock.scheduledUntil <= e.at + 1e-6 &&
            this.clock.tempo.hold(e.beat, n + Mr);
      }
      this.clock.advance(o, n - tr, n);
      let l = performance.now() - t,
        u = this.stats;
      (u.ticks++,
        (u.totalMs += l),
        l > u.maxMs && (u.maxMs = l),
        (u.skipped += this.clock.skipped - i),
        u.hist[l < 0.1 ? 0 : l < 0.25 ? 1 : l < 0.5 ? 2 : l < 1 ? 3 : l < 2 ? 4 : 5]++);
    }
    resolveGuitar(e) {
      if (!e) return null;
      let t = e.kind + `:` + e.id;
      return this.capturedGuitars.get(t) ?? this.guitars.get(t) ?? null;
    }
    followsSong(e) {
      return !!e?.song?.barPatterns?.length;
    }
    guitarRefFor(e, t) {
      if (e?.song) {
        let n = e.song.barPatterns;
        return n?.length
          ? n[t % n.length] === void 0
            ? e.song.pattern
            : n[t % n.length]
          : e.song.pattern;
      }
      return n(() => it(this.store, this.hold));
    }
    versionEnd(e) {
      let t = this.store;
      if (this.hold || (this.hadCountIn && e === this.countBar) || e <= this.versionTop) return e;
      let n = m(t.progression.peek()),
        r = n?.song?.next ? m(n.song.next) : void 0;
      if (
        !n ||
        !r ||
        r === n ||
        n.bars.length === 0 ||
        e % n.bars.length !== 0 ||
        t.recorderState.peek() !== `idle` ||
        t.recordRequested.peek() ||
        K(t)
      )
        return e;
      ((this.clock.bar = 0), (this.versionTop = 0), (this.hadCountIn = !1));
      let i = n.song,
        a = r.song,
        o = { bpm: t.bpm.peek(), capo: t.capo.peek(), lead: t.chordLead.peek() };
      return (
        (this.autoNextId = r.id),
        this.engine.soundSwitchAt?.(this.clock.tempo.beatToTime(this.clock.barStart)),
        this.pickVersion(r),
        o.bpm !== i.bpm && (t.bpm.value = I(Math.round((o.bpm * a.bpm) / i.bpm))),
        o.capo !== (i.capo ?? 0) &&
          (t.capo.value = Math.max(0, (a.capo ?? 0) + o.capo - (i.capo ?? 0))),
        o.lead && (t.chordLead.value = !0),
        this.clock.bar
      );
    }
    preloadNext(e) {
      let t = this.hold ? void 0 : m(this.store.progression.peek()),
        n = this.store.instrument.peek(),
        r = l(t, n);
      for (let e of r)
        this.engine.preloadSampleSet?.(
          e.instrument,
          e.guitar ?? i(e.instrument, this.store.sampleSets.peek()),
        );
      let a = Ce.peek();
      (a.length !== r.length ||
        r.some((e, t) => e.instrument !== a[t].instrument || e.guitar !== a[t].guitar)) &&
        (Ce.value = r);
      let o = t?.song?.next ? m(t.song.next)?.song : void 0;
      t &&
        o?.guitar &&
        o.instrument &&
        t.bars.length !== 0 &&
        o.instrument === this.store.instrument.peek() &&
        (t.bars.length - (e % t.bars.length) > kn ||
          this.engine.preloadSampleSet?.(o.instrument, o.guitar));
    }
    patternBar0(e, t) {
      let n = e?.song?.barPatternStart;
      if (!n?.length || !this.followsSong(e)) return 0;
      let r = t % n.length;
      return t - r + (n[r] ?? r);
    }
    onBar(e) {
      let t = this.store,
        n = K(t) ? G(this.engine, t).chart.peek() : null;
      if (n && e >= n.bars.length) {
        for (let e of this.clock.lanes) e.steps = 0;
        return;
      }
      ((e = this.versionEnd(e)), this.preloadNext(e));
      let r = e === this.leadBar,
        i = (this.hadCountIn && e === this.countBar) || r;
      ((this.counting = i),
        (this.leadIn = r),
        this.barTempo(e),
        (this.bandWaiting = this.bandWaitsAt(e)));
      let a = K(t) && G(this.engine, t).guided,
        o = this.hold ? null : (this.drum((a ? mt(t) : this.bandDrums()) ?? ``) ?? null);
      ((this.style = o),
        o
          ? ((this.kit = o.src.kit), this.drums && this.loadDrumStyle(this.drums, o, !0))
          : (!t.bandOn.peek() || !t.drumStyle.peek()) && this.drums?.releaseSelectedRock());
      let s = i || this.hold ? void 0 : m(t.progression.peek()),
        c = i ? null : this.guitarRefFor(s, e),
        l = this.resolveGuitar(c);
      l &&
        this.hold &&
        (!t.strumLoop.peek() || t.holdOnce.peek()) &&
        e >= Math.ceil(l.steps.length / (l.stepsPerBeat * l.beatsPerBar)) &&
        (l = null);
      let u = this.leadChord;
      if (((this.leadChord = null), (this.leftPickup = !1), r)) {
        let n = m(t.progression.peek()),
          r = this.resolveGuitar(this.guitarRefFor(n, e + 1));
        if (((l = r?.kind === `pick` && r.pickup?.length ? r : null), l && n)) {
          let r = n.song?.barVoicings?.[(e + 1) % n.bars.length] ?? n.song?.voicings,
            i = z(n.bars, e + 1, t.musicalKey.peek(), t.heldTops.peek(), 0, r);
          ((this.leadChord = i && l.pickup ? this.pickupHand(i, l.pickup, l.neck === `played`) : i),
            this.leadChord?.shown &&
              this.show(
                2,
                Math.max(
                  this.ctx?.currentTime ?? 0,
                  this.clock.tempo.beatToTime(this.clock.barStart),
                ),
                this.leadChord,
                `playing`,
                t.songStepNow.peek(),
              ));
        }
      }
      ((this.guitar = l), (this.guitarBar0 = this.patternBar0(s, e)));
      let d = i || this.hold ? null : (this.bassById((a ? _t() : this.bandBass()) ?? ``) ?? null);
      this.bass = d;
      let f = i && !o ? this.resolveGuitar(this.guitarRefFor(m(t.progression.peek()), e + 1)) : l,
        p = o ? o.beats : f ? f.beatsPerBar : d ? d.beatsPerBar : 4;
      if (
        ((this.clock.barBeats = p),
        (this.compound = o
          ? o.src.meter.unit === 8
          : !!f && f.stepsPerBeat === 3 && f.beatsPerBar === 2),
        s)
      ) {
        let n = t.musicalKey.peek(),
          r = t.heldTops.peek(),
          i = s.song?.barVoicings?.[e % s.bars.length] ?? s.song?.voicings;
        this.chord = z(s.bars, e, n, r, 0, i) ?? this.chord;
        let a = R(s.bars[e % s.bars.length], p);
        ((this.later = []), (this.laterAt = []));
        let o = this.chord;
        for (let t = 1; t < a.length; t++) {
          let c = z(s.bars, e, n, r, t, i);
          c && c !== o && (this.later.push(c), this.laterAt.push(a[t]), (o = c));
        }
        let c = s.song?.barVoicings?.[(e + 1) % s.bars.length] ?? s.song?.voicings;
        ((this.nextChord = z(s.bars, e + 1, n, r, 0, c) ?? this.chord),
          (this.nextFirstTo = R(s.bars[(e + 1) % s.bars.length], p)[1] ?? p * 4));
      } else ((this.chord = null), (this.later = []), (this.laterAt = []), (this.nextChord = null));
      ((this.laneBar.spb = this.later.length ? 4 : 1),
        (this.laneBar.steps = this.later.length ? p * 4 : 1));
      let h = this.wander * 0.8 + (this.rand() - 0.5) * 0.003;
      this.wander = h > sr ? sr : h < -0.004 ? -0.004 : h;
      let g = this.laneDrums;
      if (o && !i) {
        let n = o.fill !== null && ie(e, o.fillEvery, t.fills.peek());
        ((this.drumBar = n ? o.fill : o.bars[e % o.bars.length]),
          (this.crashOnOne = this.prevFill),
          (this.prevFill = n),
          (g.spb = o.stepsPerBeat),
          (g.steps = p * g.spb),
          (g.swing = o.swing));
      } else ((this.drumBar = null), (this.prevFill = !1), (this.crashOnOne = !1), (g.steps = 0));
      if (
        ((this.drumPickup = null),
        this.bandPickupBar(e, p),
        this.setClickLane(p, 0),
        this.setGuitarLane(l, p, 0),
        this.setBassLane(this.bass, p, 0),
        this.setKeysLane(p, 0),
        this.setLeadLane(p),
        this.setPartnerLane(s, e, p),
        this.setBandSlots(s, e, p),
        u?.shown && this.chord && !r)
      ) {
        let e = this.handShape(this.chord, 0).shown ?? this.chord.frets;
        this.leftPickup = e.length !== u.shown.length || e.some((e, t) => e !== u.shown[t]);
      }
      this.publishBeat();
    }
    publishBeat() {
      let e = this.store;
      if (!(
        this.running &&
        (this.style !== null ||
          this.laneClick.steps > 0 ||
          this.guitar !== null ||
          this.bass !== null)
      )) {
        e.beatClock.peek() !== null && (e.beatClock.value = null);
        return;
      }
      let t = this.clock.tempo,
        n = Math.max(
          this.clock.barStart,
          Math.ceil(t.timeToBeat(this.clock.scheduledUntil) - 1e-9),
        ),
        r = this.style,
        i =
          !!r &&
          !this.counting &&
          (r.swing > 0 || (r.stepsPerBeat === 3 && r.src.meter.unit === 4));
      e.beatClock.value = {
        at: t.beatToTime(n),
        secPerBeat: t.secPerBeat(n),
        sub: i ? 1 : this.compound ? 3 : 2,
      };
    }
    setSwing(e) {
      let t = this.style;
      if (((e.swing = 0), (e.swingPair = 0), t && !this.counting && e.spb % 2 == 0)) {
        if (t.stepsPerBeat === 3) {
          if (t.src.meter.unit !== 4) return;
          ((e.swing = yr), (e.swingPair = 1));
          return;
        }
        t.swing <= 0 || ((e.swing = t.swing), (e.swingPair = 2 / t.stepsPerBeat));
      }
    }
    setClickLane(e, t) {
      let n = this.store,
        r = this.laneClick,
        i =
          (this.counting && this.hadCountIn) ||
          (n.metronome.peek() && !this.hold && this.bandDrums() === null);
      ((r.spb = i && n.metronomeEighths.peek() ? (this.compound ? 3 : 2) : 1),
        this.setSwing(r),
        (r.steps = i ? e * r.spb : 0),
        (r.cursor = Math.min(r.steps, t * r.spb)));
    }
    retuneClick() {
      this.running &&
        !this.counting &&
        (this.setClickLane(this.clock.barBeats, this.clock.nextBeatInBar()), this.publishBeat());
    }
    setBassLane(e, t, n) {
      let r = this.laneBass;
      if (!e) {
        r.steps = 0;
        return;
      }
      ((r.spb = e.stepsPerBeat),
        this.setSwing(r),
        (r.steps = t * r.spb),
        (r.cursor = Math.min(r.steps, n * r.spb)));
    }
    bandDrums() {
      return this.store.bandOn.peek() && !this.bandWaiting ? this.store.drumStyle.peek() : null;
    }
    bandBass() {
      let e = this.store;
      return e.instrument.peek() === `bass` || (e.bandOn.peek() && !this.bandWaiting)
        ? e.bassPattern.peek()
        : null;
    }
    bandKeys() {
      return this.store.bandOn.peek() && !this.bandWaiting ? this.store.keysPatch.peek() : null;
    }
    bandPickupAt(e) {
      if (this.hold || K(this.store) || !this.store.bandOn.peek()) return null;
      let t = m(this.store.progression.peek()),
        n = t ? P[t.id] : void 0;
      if (!n) return null;
      if (n.where === `lead-in`) return this.leadIn ? n : null;
      let r = t?.song?.bandFrom ?? 1;
      return this.bandWaiting && this.partnerShift === null && r >= 2 && e === r - 2 ? n : null;
    }
    bandPickupBar(e, t) {
      let n = this.store,
        r = n.progression.peek();
      r &&
        P[r]?.bass &&
        (this.bandWaiting || this.leadIn) &&
        n.bassPattern.peek() !== null &&
        this.engine.preloadAccompaniment?.();
      let i = this.bandPickupAt(e);
      if (!i || !r) return;
      if (i.bass && n.bassPattern.peek() !== null && n.instrument.peek() !== `bass`) {
        let e = this.pickupBasses.get(r);
        (e ||
          ((e = {
            id: `${r}:band-pickup`,
            stepsPerBeat: 4,
            beatsPerBar: 4,
            bars: 1,
            steps: i.bass.map(Xe),
            riff: !0,
          }),
          this.pickupBasses.set(r, e)),
          (this.bass = e));
      }
      let a = n.drumStyle.peek(),
        o = a ? (this.drum(a) ?? null) : null;
      if (i.drums && o) {
        ((this.kit = o.src.kit),
          this.drums && this.loadDrumStyle(this.drums, o, !0),
          (this.drumPickup = i.drums));
        let e = this.laneDrums;
        ((e.spb = 4),
          (e.steps = t * 4),
          (e.swing = 0),
          (e.swingPair = 0),
          (this.prevFill = !!i.crash));
      }
    }
    bandWaitsAt(e) {
      if (this.counting || this.hold) return !1;
      let t = m(this.store.progression.peek())?.song?.bandFrom ?? 1;
      return t > 1 && e < t - 1;
    }
    syncBass() {
      let e = this.bandBass(),
        t = e ? (this.bassById(e) ?? null) : null;
      (t && this.engine.preloadAccompaniment?.(),
        this.running &&
          !this.counting &&
          t !== this.bass &&
          ((this.bass = t), this.setBassLane(t, this.clock.barBeats, this.clock.nextBeatInBar())));
    }
    syncKeys() {
      this.running &&
        !this.hold &&
        (this.bandKeys() ? this.ensurePad() : this.pad?.releaseAll(),
        (this.keysAt = -1),
        !this.counting && this.setKeysLane(this.clock.barBeats, this.clock.nextBeatInBar()));
    }
    setKeysLane(e, t) {
      let n = this.laneKeys,
        r = !!this.bandKeys() && !this.counting && !this.hold && this.pad !== null;
      (!r && this.keysAt !== -1 && (this.pad?.releaseAll(), (this.keysAt = -1)),
        (n.spb = 4),
        (n.swing = 0),
        (n.swingPair = 0),
        (n.steps = r ? e * 4 : 0),
        (n.cursor = Math.min(n.steps, t * 4)));
    }
    ensurePad() {
      if (this.pad || !this.ctx) return;
      let e = this.engine.auxBus();
      e && ((this.pad = new Sn(this.ctx, e)), this.pad.setVolume(this.store.keysVolume.peek()));
    }
    fireKeys(e, t) {
      let n = this.pad;
      if (!n) return;
      let r = this.store,
        i = this.counting ? void 0 : m(r.progression.peek())?.song,
        a = g(i?.strings?.part);
      if (a) {
        this.fireStrings(
          n,
          a,
          e,
          t,
          r.capo.peek() - (i?.capo ?? 0) + (a.absolute ? 0 : this.shapeOffset()),
        );
        return;
      }
      let o = i?.strings?.fromBar ?? 1,
        c = this.songBars.length,
        l = e < 0 ? 0 : e / (this.clock.barBeats * 4);
      if (o > 1 && c > 0 && (((this.clock.bar % c) + c) % c) + l < o - 1) {
        this.keysAt !== -1 && (n.releaseAll(), (this.keysAt = -1));
        return;
      }
      let u = this.chordAt(e, 4),
        d = r.capo.peek(),
        f = u;
      if (!f) {
        let e = r.activeChord.peek();
        e && this.sameFrets(e.frets, this.engine.currentFrets()) && (f = e);
      }
      let p, h, _;
      if (f) {
        let e = this.shapeOffset();
        ((p = Be(f, d + e)), (h = Ke(f, d, e)), (_ = at(f, p)));
      } else {
        let e = r.instrument.peek() === `bass`,
          t = this.engine.currentFrets();
        if (!t.some((e) => e !== null && e > 0)) return;
        let n = st(t, e ? s : r.tuning.peek(), e ? 0 : d);
        if (n.low < 0 || ot(n.mask) > 4) return;
        ((p = n.low), (h = n.low), (_ = n.mask));
      }
      let v = lt(p, h, _);
      if (v === this.keysAt) return;
      this.keysAt = v;
      let y = ct(p, h, _, this.keysNotes);
      (y.length && (this.keysNotes = y), n.play(y, t));
    }
    fireStrings(e, t, n, r, i) {
      if (n < 0) return;
      let a = t.steps.length,
        o = this.clock.barBeats * 4,
        s = ((((this.clock.bar - (t.absolute ? 0 : this.guitarBar0)) * o + n) % a) + a) % a,
        c = t.steps[s];
      if (c === null && this.keysAt === -1)
        for (let e = 1; e < a && c === null; e++) c = t.steps[(s - e + a) % a] ?? null;
      if (c != null) {
        if (((this.keysAt = -2), !c.length)) {
          e.releaseAll();
          return;
        }
        e.play(
          i ? c.map((e) => e + i) : c,
          r,
          t.levels?.[Math.floor(s / o)] ?? 1,
          t.attack,
          t.voice,
        );
      }
    }
    leadPart() {
      if (
        !this.store.leadOn.peek() ||
        !this.store.bandOn.peek() ||
        this.bandWaiting ||
        this.counting ||
        this.hold
      )
        return;
      let e = m(this.store.progression.peek())?.song?.lead;
      if (!(e?.untilBar !== void 0 && this.clock.bar >= e.untilBar)) return h(e?.part);
    }
    leadSounds = new Map();
    leadSoundSet = !1;
    leadSoundOf(e) {
      let t = this.leadSounds.get(e);
      return (t || this.leadSounds.set(e, (t = { set: e, fx: a })), t);
    }
    setLeadLane(e) {
      let t = this.laneLead,
        n = this.leadPart(),
        r = n ? m(this.store.progression.peek())?.song?.lead?.guitar : void 0;
      if ((n && this.engine.preloadLead?.(r ? this.leadSoundOf(r) : void 0), n)) {
        let t = Math.max(1, Math.round(n.steps.length / (e * 4))),
          r = ((this.clock.bar % t) + t) % t,
          i = this.store.leadDrive.peek() > 0 ? this.store.leadDrive.peek() : (n.drive?.[r] ?? 0);
        (this.engine.setLeadDrive?.(
          i > 0 ? { type: `overdrive`, gain: i, tone: 0.55, level: 0.7 } : null,
          n.levels?.[r] ?? 1,
        ),
          (this.leadSoundSet = !0));
      } else this.leadSoundSet &&= (this.engine.setLeadDrive?.(null, 1), !1);
      ((t.spb = 4), (t.swing = 0), (t.swingPair = 0), (t.steps = n ? e * 4 : 0), (t.cursor = 0));
    }
    fireLead(e, t) {
      let n = this.leadPart();
      if (!n) return;
      let r = n.steps.length,
        i = (((this.clock.bar * this.clock.barBeats * 4 + e) % r) + r) % r,
        a = n.steps[i];
      if (!a?.length) return;
      let s = this.store,
        c = s.instrument.peek() === `bass`,
        l = n.topString?.[Math.floor(i / (this.clock.barBeats * 4))],
        u = Ln(a[0], c ? o : s.tuning.peek(), c ? 0 : s.capo.peek(), l ?? void 0);
      if (!u) return;
      let d = 1;
      for (; d < Math.min(r, jn) && !n.steps[(i + d) % r]?.length;) d++;
      let f = 60 / this.clock.tempo.bpm / 4,
        p = n.velocity ?? 0.75,
        m = t + d * f - 0.01,
        h = Mn;
      (h.fill(null), (h[u.string] = u.fret));
      let g = {
        direction: `down`,
        strings: H[u.string],
        gapMs: 0,
        velocity: p,
        when: t,
        frets: h,
        humanize: !0,
        velocitySd: ht,
        picked: !0,
        song: !0,
        plucked: !0,
        gain: In,
      };
      if (s.leadPlayer.peek() && !c) {
        (this.engine.strum(g), this.engine.damp([u.string], Nn, m));
        return;
      }
      (this.engine.leadStrum?.(g), this.engine.leadDamp?.([u.string], Nn, m), (this.leadUsed = !0));
    }
    newBandSlot(e) {
      let t = {
        index: e,
        lane: L((e, n) => this.fireBandSlot(t, e, n)),
        part: null,
        bar: 0,
        chords: [],
        chord: null,
        downs: 0,
        span: -1,
        hand: [null, null, null, null, null, null],
        plan: Re(),
        ctx: {
          stroke: T.Rest,
          prev: T.Rest,
          step: 0,
          stepsPerBeat: 2,
          beats: 4,
          bpm: 90,
          bar: 0,
          feel: { accent: `backbeat` },
          frets: [],
          root: 0,
          altBass: 2,
          rand: 0.5,
        },
        voice: null,
        soundOf: null,
        used: !1,
        drive: 0,
      };
      return (this.clock.lanes.push(t.lane), t);
    }
    tempoRatioAt(e, t) {
      let n = this.hold ? void 0 : m(this.store.progression.peek())?.song,
        r = n?.barBpm,
        i = r?.length ?? 0,
        a = t ? e + 1 : e;
      return n && i > 0 && n.bpm > 0 && a >= 0 ? (r[a % i] ?? n.bpm) / n.bpm : 1;
    }
    barTempo(e) {
      let t = this.tempoRatioAt(e, this.counting);
      t !== this.tempoRatio &&
        ((this.tempoRatio = t), this.clock.setBpmAtBar(I(this.store.bpm.peek() * t)));
    }
    slotSound(e) {
      let t = this.slotSounds.get(e);
      if (!t) {
        let n = e.song,
          r = n.instrument === `electric` || n.instrument === `nylon` ? n.instrument : `acoustic`,
          i = n.guitar ? this.partNotes(e) : void 0;
        ((t = {
          instrument: r,
          ...(n.guitar ? { set: n.guitar } : {}),
          ...(i ? { notes: i } : {}),
          fx: Ee(r, n),
        }),
          this.slotSounds.set(e, t));
      }
      return t;
    }
    partNotes(e) {
      let t = e.song,
        n = t.tuning ?? o,
        r = t.capo ?? 0,
        i = new Set();
      for (let e of [t.pattern, ...(t.barPatterns ?? [])]) {
        if (!e) continue;
        let t = this.resolveGuitar(e);
        if (!t || t.kind !== `pick`) return;
        for (let e of [t.steps, ...(t.byChord?.values() ?? [])])
          for (let t of e)
            for (let e of t) {
              if (e === -3 || e === -4 || e === -5) continue;
              if (e < 16) return;
              let { string: t, fret: a, slideFrom: o } = O(e),
                s = n[t];
              if (s === void 0) return;
              (i.add(s + r + a), o >= 0 && !ue(e) && i.add(s + r + o));
            }
      }
      return i.size ? [...i].sort((e, t) => e - t) : void 0;
    }
    preloadBandSlots(e) {
      let t = e?.song?.partners,
        n = this.store;
      t?.length &&
        this.engine.bandGuitar &&
        n.bandOn.peek() &&
        n.bandPartner.peek() &&
        t.forEach((e, t) => {
          let n = m(e);
          if (!n?.song) return;
          for (; this.bandSlots.length <= t;)
            this.bandSlots.push(this.newBandSlot(this.bandSlots.length));
          let r = this.bandSlots[t],
            i = (r.voice ??= this.engine.bandGuitar(t));
          r.soundOf !== n &&
            (i.setSound(this.slotSound(n)),
            (r.soundOf = n),
            (r.chord = null),
            r.hand.fill(null),
            W(r.hand));
        });
    }
    setBandSlots(e, t, n) {
      let r = this.store,
        i = (this.counting || this.hold ? void 0 : e?.song?.partners) ?? [],
        a =
          i.length > 0 &&
          r.bandOn.peek() &&
          r.bandPartner.peek() &&
          !this.bandWaiting &&
          !!this.engine.bandGuitar;
      for (; this.bandSlots.length < i.length;)
        this.bandSlots.push(this.newBandSlot(this.bandSlots.length));
      let s = r.bandGuitarsOff.peek();
      for (let c of this.bandSlots) {
        let l = c.lane,
          u = i[c.index],
          d = a && u !== void 0 && !s.includes(u) ? m(u) : void 0,
          f = d?.song,
          p = d && f && t >= 0 ? this.resolveGuitar(this.guitarRefFor(d, t)) : null,
          h = d && p && p.beatsPerBar === n ? { prog: d, guitar: p } : null;
        if (!h) {
          (c.part &&
            c.used &&
            c.voice?.damp(Y, J, this.clock.tempo.beatToTime(this.clock.barStart)),
            (c.part = null),
            (c.chord = null),
            (l.steps = 0));
          continue;
        }
        let g = (c.voice ??= this.engine.bandGuitar(c.index));
        (c.soundOf !== d &&
          (g.setSound(this.slotSound(d)),
          (c.soundOf = d),
          (c.chord = null),
          c.hand.fill(null),
          W(c.hand)),
          g.setTuning(f.tuning ?? o),
          g.setCapo(Math.max(0, (f.capo ?? 0) + r.capo.peek() - (e?.song?.capo ?? 0))),
          g.setVolume(f.level ?? 1),
          (c.part = h),
          (c.bar = t - this.patternBar0(d, t)),
          (l.spb = p.stepsPerBeat),
          (l.swing = 0),
          (l.swingPair = 0),
          this.setSwing(l),
          (l.steps = n * l.spb),
          (l.cursor = 0),
          (c.chords.length = 0));
        let _ = d.bars.length,
          v = f.barVoicings?.[t % _] ?? f.voicings,
          y = R(d.bars[t % _], n);
        for (let e = 0; e < y.length; e++) {
          let n = z(d.bars, t, f.key, f.heldTops, e, v);
          n && c.chords.push({ chord: n, at: y[e] });
        }
      }
    }
    fireBandSlot(e, t, n) {
      let r = e.part,
        i = e.voice;
      if (!r || !i || !this.running) return;
      let a = r.guitar,
        o = (t * 4) / a.stepsPerBeat,
        s = null;
      for (let t of e.chords) t.at <= o && (s = t.chord);
      if (!s) return;
      let c = e.bar * e.lane.steps + t;
      a.kind === `strum` ? this.slotStrum(e, i, a, c, t, n, s) : this.slotPick(e, i, a, c, n, s);
    }
    slotStrum(e, t, n, r, i, a, o) {
      let s = n.steps.length,
        c = ((r % s) + s) % s,
        l = n.steps[c];
      if (l === T.Rest && !n.feel.ghosts) return;
      let u = this.clock.barBeats,
        d = e.ctx;
      ((d.stroke = l),
        (d.prev = n.steps[(c + s - 1) % s]),
        (d.steps = n.steps),
        (d.step = c),
        (d.stepsPerBeat = n.stepsPerBeat),
        (d.beats = u),
        (d.bar = e.bar),
        (d.bpm = this.clock.tempo.bpm),
        (d.feel = n.feel),
        (d.frets = o.frets),
        (d.root = o.rootString),
        (d.altBass = ce(o.rootString, o.frets)),
        (d.rand = this.rand()),
        (d.wanderSec = this.wander),
        (d.full = !0));
      let f = l === T.Down || l === T.LightDown;
      if (f && n.feel.bassDowns === `second`) d.full = Le(n.steps, c, u * n.stepsPerBeat) !== 1;
      else if (f && n.feel.bassAlternate !== !1) {
        let t = e.bar * 2 + +((i * 4) / n.stepsPerBeat >= u * 2);
        ((t !== e.span || o !== e.chord) && (e.downs = 0),
          (e.span = t),
          (d.full = e.downs % 2 == 0),
          e.downs++);
      }
      let p = e.plan;
      if ((Ie(p, d), p.action === 0)) return;
      let m = a + p.offsetSec;
      if (((e.used = !0), p.action === 2)) {
        t.chuck({ direction: p.direction, velocity: p.velocity, when: m, clean: n.feel.clean });
        return;
      }
      let h = p.single >= 0 ? H[p.single] : Z[p.lo][p.hi];
      if (o !== e.chord) {
        let n = h[0],
          r = h[h.length - 1],
          i = Y.filter((e) => e < n || e > r);
        (i.length && t.damp(i, J, m), (e.chord = o));
      }
      if (
        (t.strum({
          direction: p.direction,
          velocity: p.velocity,
          gapMs: p.gapMs,
          strings: h,
          when: m,
          frets: o.frets,
          palmMute: p.palmMute,
          humanize: !n.feel.clean,
          clean: n.feel.clean,
        }),
        p.single >= 0 &&
          p.followSec > 0 &&
          t.strum({
            direction: `down`,
            velocity: p.followVelocity,
            gapMs: p.gapMs,
            strings: Z[p.lo][p.hi],
            when: m + p.followSec,
            frets: o.frets,
            palmMute: p.palmMute,
          }),
        p.chokeSec > 0)
      ) {
        let e = a + p.chokeSec;
        (t.damp(Z[p.chokeLo][5], ze, e),
          p.chokeLo > 0 && t.damp(Z[0][p.chokeLo - 1], p.chokeBassTc, e));
      }
    }
    slotPick(e, t, n, r, i, a) {
      let o = n.byChord?.get(a.name) || n.steps,
        s = o.length,
        c = ((r % s) + s) % s,
        l = o[c],
        u = null;
      if (n.sections) for (let e of n.sections) e.from <= c && (u = e);
      let d = u?.drive ?? 0;
      if (
        (d !== e.drive && ((e.drive = d), t.setDriveOffset?.(d, this.leadAt(i), u?.levelDb ?? 0)),
        n.lifts?.get(o)?.has(c))
      ) {
        let n = xr(l);
        n.length && t.damp(n, fr, i, !0);
        for (let t of n) e.hand[t] = null;
      }
      let f = n.techs?.get(o)?.[c],
        p = f?.length
          ? pt(f, 60 / this.clock.tempo.bpm / n.stepsPerBeat, 60 / this.clock.tempo.bpm)
          : void 0;
      if ((p?.length && dt(t, p, e.hand, i), l.length === 0)) return;
      let m = a === e.chord;
      e.chord = a;
      let h = u?.separate
        ? u.separateOverlapSec !== void 0 || u.separateTc !== void 0
          ? { overlapSec: u.separateOverlapSec ?? 0.04, tc: u.separateTc ?? 0.03 }
          : !0
        : !1;
      (ft(
        t,
        l,
        a.frets,
        a.rootString,
        i,
        !0,
        m,
        n.technique,
        n.avoidBass,
        e.hand,
        n.levels.get(o)?.[c],
        void 0,
        h,
        n.mutes.get(o)?.[c],
        void 0,
        !1,
        `down`,
        p,
      ),
        (e.used = !0));
    }
    stopBandSlots() {
      for (let e of this.bandSlots)
        ((e.used || e.soundOf) && e.voice?.stop(J),
          e.drive !== 0 && e.voice?.setDriveOffset?.(0, 0),
          (e.drive = 0),
          (e.used = !1),
          (e.part = null),
          (e.chord = null),
          (e.soundOf = null),
          (e.lane.steps = 0),
          e.hand.fill(null),
          W(e.hand));
    }
    slotsHandover() {
      if (!this.running || this.counting || this.hold || !this.bandSlots.length) return;
      let e = this.clock.tempo.beatToTime(this.clock.barStart),
        t = m(this.store.progression.peek()),
        n = t?.song?.partners ?? [];
      for (let t of this.bandSlots)
        t.part &&
          t.used &&
          m(n[t.index]) !== t.soundOf &&
          t.voice?.damp(Y, J, Math.max(e, this.engine.context()?.currentTime ?? e));
      this.setBandSlots(t, this.clock.bar, this.clock.barBeats);
      for (let e of this.bandSlots) this.clock.skipScheduled(e.lane);
    }
    partnerPart(e) {
      let t = this.store,
        n = e?.song?.partner;
      if (!n || !t.bandOn.peek() || !t.bandPartner.peek()) return null;
      let r = m(n),
        i = this.resolveGuitar(r?.song?.pattern ?? null);
      if (!r?.song || !i) return null;
      let a = r.song.instrument === `electric`;
      return (t.leadPlayer.peek() && !a) || (!a && t.instrument.peek() === `bass`)
        ? null
        : { prog: r, guitar: i, electric: a };
    }
    partnerSwap(e) {
      let t = this.store;
      if (t.leadPlayer.peek()) return;
      let n = this.tileGuitar;
      ((this.tileGuitar = void 0),
        this.partnerFor(e) &&
          queueMicrotask(() => {
            let r = this.partnerFor(e);
            t.instrument.peek() === e && r && this.pickVersion(r, n ? { guitar: n } : void 0);
          }));
    }
    tileGuitar;
    tileSwap(e, t) {
      if (this.store.instrument.peek() === `bass`) return ((this.tileGuitar = t), !1);
      let n = this.partnerFor(e, t);
      if (!n) return !1;
      let a = t && n.song?.guitar && r.parse(n.song.guitar).guitar === t;
      this.pickVersion(n, a ? void 0 : { guitar: t });
      let o = this.store;
      if (t && o.instrument.peek() === `electric`) {
        let e = o.sampleSets.peek(),
          s = a ? n.song.guitar : r.id(t, r.parse(i(`electric`, e)).pickup);
        i(`electric`, e) !== s && (o.sampleSets.value = { ...e, electric: s });
      }
      return !0;
    }
    takePart(e) {
      let t = this.store,
        n = m(e),
        r = m(t.progression.peek());
      if (
        !n?.song ||
        !r?.song?.partners?.includes(e) ||
        t.recorderState.peek() !== `idle` ||
        t.recordRequested.peek()
      )
        return !1;
      this.pickVersion(n);
      let a = n.song.guitar;
      if (a && n.song.instrument === `electric` && t.instrument.peek() === `electric`) {
        let e = t.sampleSets.peek();
        i(`electric`, e) !== a && (t.sampleSets.value = { ...e, electric: a });
      }
      return !0;
    }
    partnerFor(e, t) {
      let n = this.store,
        i = m(n.progression.peek());
      if (!i?.song) return null;
      let a = i.song.instrument ?? `acoustic`;
      if (
        (e === a && !(e === `electric` && t)) ||
        n.recorderState.peek() !== `idle` ||
        n.recordRequested.peek()
      )
        return null;
      let o = [];
      for (let t of [...(e === a ? [] : [i.song.partner]), ...(i.song.partners ?? [])]) {
        let n = m(t);
        n?.song && e === (n.song.instrument ?? `acoustic`) && o.push(n);
      }
      if (e === `electric` && t) {
        let n = (e) => (e.song.guitar ? r.parse(e.song.guitar).guitar : null),
          s = o.find((e) => n(e) === t);
        return e === a ? (s && n(i) !== null && n(i) !== t ? s : null) : (s ?? o[0] ?? null);
      }
      return o[0] ?? null;
    }
    partnerTrade(e, t) {
      if (this.partner?.prog.id !== t.id || this.partnerPickup) return 0;
      let n = t.bars.length,
        r = ((-this.shiftOf(e) % n) + n) % n;
      return (
        (this.clock.bar += r),
        (this.partnerShift = r),
        (this.versionTop = this.clock.bar),
        r
      );
    }
    partnerHandover() {
      if (!this.running || this.counting || this.hold) return;
      let e = m(this.store.progression.peek()),
        t = this.partner;
      (this.guitar &&
        (this.setGuitarLane(this.guitar, this.clock.barBeats, 0),
        this.clock.skipScheduled(this.laneGuitar),
        this.clock.skipScheduled(this.lanePos)),
        this.setPartnerLane(e, this.clock.bar, this.clock.barBeats),
        this.clock.skipScheduled(this.lanePartner),
        (this.handoff = t ? (t.electric ? `lead` : `band`) : null));
    }
    shiftOf(e) {
      return this.partnerShift ?? (e?.song?.partnerOnClock ? 0 : (e?.song?.bandFrom ?? 1) - 1);
    }
    endHandoff(e) {
      let t = this.handoff;
      ((this.handoff = null),
        t === `lead`
          ? this.engine.leadDamp?.(Y, J, e)
          : t === `band` && this.engine.band.damp(Y, J, e));
    }
    partnerSound(e) {
      if (!this.partnerSounds.has(e.id)) {
        let t = e.song,
          n = De(t);
        this.partnerSounds.set(e.id, n ? { set: t.guitar ?? `tele-bridge`, fx: n } : void 0);
      }
      return this.partnerSounds.get(e.id);
    }
    setPartnerLane(e, t, n) {
      let r = this.lanePartner,
        i = this.counting || this.hold ? null : this.partnerPart(e);
      i?.electric
        ? this.engine.preloadLead?.(this.partnerSound(i.prog))
        : i && this.engine.band.preload();
      let a = !!i && this.partnerPickupAt(e, t),
        o = i && (!this.bandWaiting || a) && i.guitar.beatsPerBar === n ? i : null;
      if (
        (!o && this.partner?.electric && (this.partnerLetGo = !0),
        o?.prog !== this.partner?.prog &&
          ((this.partnerChord = null), this.partnerHand.fill(null), W(this.partnerHand)),
        (this.partner = o),
        (this.partnerPickup = a),
        (r.spb = o ? o.guitar.stepsPerBeat : 4),
        (r.swing = 0),
        (r.swingPair = 0),
        o && this.setSwing(r),
        (r.steps = o ? n * r.spb : 0),
        (r.cursor = 0),
        (this.partnerChords.length = 0),
        !o)
      )
        return;
      let s = o.prog,
        c = s.song,
        l = s.bars.length,
        u = t - this.shiftOf(e);
      this.partnerBar = u;
      let d = c.barVoicings?.[((u % l) + l) % l] ?? c.voicings,
        f = R(s.bars[((u % l) + l) % l], n);
      for (let e = 0; e < f.length; e++) {
        let t = z(s.bars, u < 0 ? ((u % l) + l) % l : u, c.key, c.heldTops, e, d);
        t && this.partnerChords.push({ chord: t, at: f[e] });
      }
    }
    partnerPickupAt(e, t) {
      if (!this.bandWaiting || this.partnerShift !== null) return !1;
      let n = e?.song?.bandFrom ?? 1;
      if (n < 2 || t !== n - 2) return !1;
      let r = m(e?.song?.partner)?.song?.pattern,
        i = r ? this.resolveGuitar(r) : null;
      return i?.kind === `pick` && !!i.pickup?.length;
    }
    firePartner(e, t) {
      let n = this.partner;
      if (!n || !this.running) return;
      let r = n.guitar,
        i = (e * 4) / r.stepsPerBeat,
        a = null;
      for (let e of this.partnerChords) e.at <= i && (a = e.chord);
      if (!a) return;
      let o = this.partnerBar * this.lanePartner.steps + e;
      r.kind === `strum` ? this.partnerStrum(r, o, e, t, a) : this.partnerPick(r, o, t, a);
    }
    partnerStrum(e, t, n, r, i) {
      let a = e.steps.length,
        o = ((t % a) + a) % a,
        s = e.steps[o];
      if (s === T.Rest && !e.feel.ghosts) return;
      let c = this.clock.barBeats,
        l = this.partnerCtx;
      ((l.stroke = s),
        (l.prev = e.steps[(o + a - 1) % a]),
        (l.steps = e.steps),
        (l.step = o),
        (l.stepsPerBeat = e.stepsPerBeat),
        (l.beats = c),
        (l.bar = this.partnerBar),
        (l.bpm = this.clock.tempo.bpm),
        (l.feel = e.feel),
        (l.frets = i.frets),
        (l.root = i.rootString),
        (l.altBass = ce(i.rootString, i.frets)),
        (l.rand = this.rand()),
        (l.wanderSec = this.wander),
        (l.full = !0));
      let u = s === T.Down || s === T.LightDown;
      if (u && e.feel.bassDowns === `second`) l.full = Le(e.steps, o, c * e.stepsPerBeat) !== 1;
      else if (u && e.feel.bassAlternate !== !1) {
        let t = this.partnerBar * 2 + +((n * 4) / e.stepsPerBeat >= c * 2);
        ((t !== this.partnerSpan || i !== this.partnerChord) && (this.partnerDowns = 0),
          (this.partnerSpan = t),
          (l.full = this.partnerDowns % 2 == 0),
          this.partnerDowns++);
      }
      let d = this.partnerPlan;
      if ((Ie(d, l), d.action === 0)) return;
      let f = !!this.partner?.electric,
        p = f ? this.partnerLeadStrummer : this.engine.band,
        m = r + d.offsetSec;
      if (d.action === 2) {
        (p.chuck({ direction: d.direction, velocity: d.velocity, when: m, clean: e.feel.clean }),
          (this.partnerUsed = !0));
        return;
      }
      let h = d.single >= 0 ? H[d.single] : Z[d.lo][d.hi];
      if (i !== this.partnerChord) {
        let e = h[0],
          t = h[h.length - 1],
          n = Y.filter((n) => n < e || n > t);
        (n.length && p.damp(n, J, m), (this.partnerChord = i));
      }
      let g = f ? 1 : Fn;
      if (
        (p.strum({
          direction: d.direction,
          velocity: d.velocity,
          gapMs: d.gapMs,
          strings: h,
          when: m,
          frets: i.frets,
          palmMute: d.palmMute,
          humanize: !e.feel.clean,
          clean: e.feel.clean,
          gain: g,
        }),
        d.single >= 0 &&
          d.followSec > 0 &&
          p.strum({
            direction: `down`,
            velocity: d.followVelocity,
            gapMs: d.gapMs,
            strings: Z[d.lo][d.hi],
            when: m + d.followSec,
            frets: i.frets,
            palmMute: d.palmMute,
            gain: g,
          }),
        d.chokeSec > 0)
      ) {
        let e = r + d.chokeSec;
        (p.damp(Z[d.chokeLo][5], ze, e),
          d.chokeLo > 0 && p.damp(Z[0][d.chokeLo - 1], d.chokeBassTc, e));
      }
      this.partnerUsed = !0;
    }
    partnerPick(e, t, n, r) {
      let i = (this.partnerPickup && e.pickup) || e.byChord?.get(r.name) || e.steps,
        a = i.length,
        o = ((t % a) + a) % a,
        s = i[o];
      if (e.lifts?.get(i)?.has(o)) {
        let e = xr(s);
        e.length && this.partnerLead.damp?.(e, fr, n, !0);
        for (let t of e) this.partnerHand[t] = null;
      }
      let c = e.techs?.get(i)?.[o],
        l = c?.length
          ? pt(c, 60 / this.clock.tempo.bpm / e.stepsPerBeat, 60 / this.clock.tempo.bpm)
          : void 0;
      if ((l?.length && dt(this.partnerLead, l, this.partnerHand, n), s.length === 0)) return;
      let u = r === this.partnerChord;
      this.partnerChord = r;
      let d = null;
      if (e.sections) for (let t of e.sections) t.from <= o && (d = t);
      let f = d?.separate
        ? d.separateOverlapSec !== void 0 || d.separateTc !== void 0
          ? { overlapSec: d.separateOverlapSec ?? 0.04, tc: d.separateTc ?? 0.03 }
          : !0
        : !1;
      (ft(
        this.partnerLead,
        s,
        r.frets,
        r.rootString,
        n,
        !0,
        u,
        e.technique,
        e.avoidBass,
        this.partnerHand,
        e.levels.get(i)?.[o],
        void 0,
        f,
        e.mutes.get(i)?.[o],
        void 0,
        !1,
        `down`,
        l,
      ),
        (this.leadUsed = !0));
    }
    shapeBass(e, t, n) {
      (e !== this.lastShape || t !== this.lastShapeCapo || n !== this.lastShapeOffset) &&
        ((this.lastShape = e),
        (this.lastShapeCapo = t),
        (this.lastShapeOffset = n),
        (this.bassPc = Be(e, t + n)),
        (this.bassRPc = Ke(e, t, n)),
        (this.bassThird = He(e.quality)),
        (this.bassFifth = et(e.quality)),
        (this.bassSeventh = qe(e.quality)),
        (this.bassSixth = rt(e.quality)));
    }
    shapeOffset() {
      let e = this.store;
      if (e.instrument.peek() === `bass` && !this.bandOn) return 0;
      let t = e.tuning.peek();
      if (t !== this.offsetTuning) {
        let e = he(t);
        ((this.offsetTuning = t), (this.offsetValue = nt(e.offset, e.retuned)));
      }
      return this.offsetValue;
    }
    bassChord(e) {
      let t = this.store,
        n = t.capo.peek();
      if (e) return (this.shapeBass(e, n, this.shapeOffset()), !0);
      let r = this.engine.currentFrets(),
        i = t.activeChord.peek();
      if (i && this.sameFrets(i.frets, r)) return (this.shapeBass(i, n, this.shapeOffset()), !0);
      let a = t.instrument.peek() === `bass`,
        o = a ? s : t.tuning.peek(),
        c = a ? 0 : n,
        l = Ye(r, o, c);
      if (l < 0) return !1;
      ((this.lastShape = null),
        (this.bassPc = l),
        (this.bassRPc = l),
        (this.bassThird = tt(r, o, c, l)));
      let u = Ue(r, o, c, l);
      return (
        (this.bassFifth = u >> 4),
        (this.bassSeventh = u & 15),
        (this.bassSixth = this.bassThird === 3 ? 8 : 9),
        !0
      );
    }
    sameFrets(e, t) {
      let n = Math.max(e.length, t.length);
      for (let r = 0; r < n; r++) if ((e[r] ?? null) !== (t[r] ?? null)) return !1;
      return !0;
    }
    bassLow() {
      if (this.store.instrument.peek() === `bass`) return 28;
      let e = this.store.tuning.peek()[0] ?? Rn;
      return 28 + Math.min(0, e - Rn);
    }
    fireBass(e, t) {
      let n = this.bass;
      if (!n || n.steps.length === 0) return;
      let r = this.guitar;
      if (
        r?.kind === `pick` &&
        this.store.instrument.peek() === `electric` &&
        this.store.bandGuitar.peek() &&
        !K(this.store) &&
        this.engine.octaveReady?.()
      ) {
        let t =
            (((((this.clock.bar - this.guitarBar0) * r.beatsPerBar + e / n.stepsPerBeat) *
              r.stepsPerBeat) %
              r.steps.length) +
              r.steps.length) %
            r.steps.length,
          i = r.sections?.findLast((e) => e.from <= t);
        if (i?.octaveReplacesBass && (i.octave ?? 0) > 0 && this.store.octaveMix.peek() > 0) return;
      }
      let i = this.laneBass.steps,
        a = n.steps.length,
        o = ((((this.clock.bar % n.bars) + n.bars) % n.bars) * i + e) % a,
        c = this.partAt16((e * 4) / n.stepsPerBeat),
        l = this.leadIn ? this.leadChord : this.chordOfPart(c),
        u = (l && n.byChord?.get(l.name)) ?? n.steps,
        d = u[o];
      if (d.kind === V.Rest || (!this.bassChord(l) && d.midi === void 0)) return;
      let f = this.bassRPc !== this.lastBassPc && !n.riff;
      if (d.kind === V.Hold && !f) return;
      let p = n.riff ? Je(this.bassPc) : Ge(this.bassRPc, this.prevBassRoot);
      ((this.prevBassRoot = p), (this.lastBassPc = this.bassRPc));
      let h = n.riff ? p : p - ((this.bassRPc - this.bassPc + 12) % 12),
        g = p;
      if (d.kind === V.Note && d.degree !== `R` && !f)
        g = h + Qe(d.degree, this.bassThird, this.bassFifth, this.bassSeventh, this.bassSixth);
      else if (d.kind === V.Approach || d.kind === V.LeadIn) {
        let e = c < this.later.length ? this.later[c] : this.nextChord,
          t = e
            ? n.riff
              ? Be(e, this.store.capo.peek() + this.shapeOffset())
              : this.shapeNextPc(e)
            : -1,
          r = e ? Ge(t, p) : p;
        g = d.kind === V.Approach ? Ze(r) : We(r, h, this.bassThird, this.bassFifth);
      }
      if (
        (d.low && g - 12 >= this.bassLow() && (g -= 12), d.high && (g += 12), d.midi !== void 0)
      ) {
        let e = m(this.store.progression.peek())?.song;
        for (g = d.midi + (e ? this.store.capo.peek() - (e.capo ?? 0) : 0); g < this.bassLow();)
          g += 12;
      }
      let _ = 60 / this.clock.tempo.bpm / n.stepsPerBeat,
        v = d.kind === V.Ghost,
        y = $e(u, o, i, _, n.stepsPerBeat, n.tieAcrossBars);
      this.bassUsed = !0;
      let b = !v && this.store.instrument.peek() === `bass` ? Ne(g, this.guideFret, s) : null;
      if (
        (this.engine.accompany?.({
          midi: g,
          velocity: v ? 0.5 : Ve(o, n.stepsPerBeat, u, i),
          when: t,
          durationSec: y,
          ghost: v,
          ...(b ? { string: b.string, fret: b.fret } : {}),
        }),
        b)
      ) {
        this.guideFret = b.fret;
        let e = this.slot(t);
        ((e.kind = 4),
          (e.string = b.string),
          (e.fret = b.fret),
          (e.midi = g),
          (e.until = this.epochOf(t + y)),
          this.arm(e.at));
      }
    }
    shapeNextPc(e) {
      return Ke(e, this.store.capo.peek(), this.shapeOffset());
    }
    lead() {
      return !this.hold && this.store.progression.peek() !== null && this.store.chordLead.peek();
    }
    changeAhead(e, t, n) {
      let r = t.stepsPerBeat,
        i = Math.max(1, Math.ceil(r / 2)),
        a = this.laneGuitar.steps;
      for (let o = 1; o <= i; o++) {
        let i = e + o,
          s = i >= a ? this.nextChord : this.chordAt(i, r);
        if (!s || $(s.frets) === $(n.frets)) continue;
        let c = n.frets,
          l = s.frets,
          u = null,
          d = ((this.clock.bar - this.guitarBar0) * a + e) % t.steps.length,
          f = me && pe(c),
          p = (o * 60) / this.clock.tempo.bpm / r <= Vn + 1e-6;
        return (
          t.kind === `strum` &&
            p &&
            (t.steps[d] === T.Up || t.steps[d] === T.LightUp) &&
            (u = c.map((e, t) =>
              e === l[t]
                ? e
                : typeof e == `number`
                  ? !f && t <= 1 && l[t] !== 0
                    ? e
                    : f && l[t] !== 0
                      ? null
                      : 0
                  : null,
            )),
          { steps: o, from: c, to: l, liftedUp: u, barre: f }
        );
      }
      return null;
    }
    chordAt(e, t) {
      return this.chordOfPart(this.partAt16((e * 4) / t));
    }
    gripChord(e, t) {
      let n = this.partAt16((t * 4) / e.stepsPerBeat),
        r = this.chordOfPart(n);
      if (!r || e.kind !== `pick` || !Pr.has(e.id) || this.playerLeads()) return r;
      let i = this.gripHand;
      return (
        (i.bar !== this.clock.bar || i.k !== n || i.chord !== r || i.guitar !== e) &&
          ((i.bar = this.clock.bar),
          (i.k = n),
          (i.chord = r),
          (i.guitar = e),
          (i.shape = this.handShape(r, this.partStart(n)))),
        i.shape
      );
    }
    partAt16(e) {
      let t = 0;
      for (let n = 0; n < this.laterAt.length; n++) e >= this.laterAt[n] - 1e-6 && (t = n + 1);
      return t;
    }
    chordOfPart(e) {
      return e === 0 ? this.chord : (this.later[e - 1] ?? this.chord);
    }
    partStart(e) {
      return e === 0 ? 0 : (this.laterAt[e - 1] ?? 0);
    }
    setGuitarLane(e, t, n) {
      e?.kind === `pick` && e.sections?.some((e) => (e.octave ?? 0) > 0)
        ? this.store.instrument.peek() === `electric` &&
          !this.engine.octaveReady?.() &&
          this.engine.prepareOctave?.()
        : this.octaveTo(0, 0);
      let r = this.style,
        i = this.laneGuitar,
        a = this.lanePos;
      e
        ? ((i.spb = e.stepsPerBeat),
          this.setSwing(i),
          (i.steps = t * i.spb),
          (i.cursor = Math.min(i.steps, n * i.spb)),
          (i.ahead = this.chord === null ? hr : 0))
        : ((i.steps = 0), (i.ahead = 0));
      let o = e ? i : r && !this.counting ? this.laneDrums : null;
      ((a.spb = o ? o.spb : 1),
        (a.swing = o ? o.swing : 0),
        (a.swingPair = o ? o.swingPair : 0),
        (a.steps = t * a.spb),
        (a.cursor = Math.min(a.steps, n * a.spb)));
    }
    retuneGuitar() {
      if (!this.running || this.counting) return;
      let e = this.hold ? void 0 : m(this.store.progression.peek()),
        t = this.guitarRefFor(e, this.clock.bar),
        n = this.resolveGuitar(t);
      n !== this.guitar &&
        ((this.guitar = n),
        (this.guitarBar0 = this.patternBar0(e, this.clock.bar)),
        this.setGuitarLane(n, this.clock.barBeats, this.clock.nextBeatInBar()));
    }
    partnerLetGo = !1;
    fireBar(e, t) {
      e === 0 && this.partnerLetGo && ((this.partnerLetGo = !1), this.engine.leadDamp?.(Y, J, t));
      let n = e === 0 ? 0 : this.laterAt.indexOf(e) + 1;
      if (e > 0 && n === 0) return;
      e === 0 &&
        this.hadCountIn &&
        this.clock.bar === this.countBar + 1 &&
        this.show(3, t, null, `playing`);
      let r = this.chordOfPart(n);
      if (
        r &&
        (this.show(
          2,
          t,
          this.handShape(r, e),
          `playing`,
          this.stepAt(this.clock.bar + e / (this.clock.barBeats * 4)),
        ),
        !this.guitar && this.store.bandGuitar.peek() && !K(this.store))
      ) {
        let e = this.lead();
        if (e && (t < this.leadStruckUntil || !this.leadPlays(r, t))) return;
        let n = e ? this.engine.currentFrets() : r.frets,
          i = e ? this.userRoot(n) : r.rootString;
        this.guitarUntil = t;
        let a = Fe(or, 6 - i, 60 / this.clock.tempo.bpm);
        this.guitarEngine().strum({
          strings: Z[i][5],
          direction: `down`,
          velocity: ar,
          gapMs: a,
          when: t,
          frets: e ? void 0 : n,
        });
      }
    }
    ringsInChord(e, t, n, r, i, a, o, s, c) {
      if (i === r.pickup) return !1;
      if (i !== r.steps) return !0;
      let l = r.lifts?.get(i),
        u = !1;
      for (let e = o; e < s && !u; e++) u = !!l?.has(Tr((t - n) * a + e, i.length));
      let d = Cr(this.stepsBack(e, t, n, r, a, o), u);
      return !!d && wr(d, c.frets);
    }
    *stepsBack(e, t, n, r, i, a) {
      let o = r.lifts?.get(r.steps),
        s = (e) => {
          let a = Tr((t - n) * i + e, r.steps.length);
          return { tokens: r.steps[a], lift: !!o?.has(a) };
        };
      for (let e = a - 1; e >= 0; e--) yield s(e);
      if (t <= 0) return;
      if (t > n) {
        for (let e = -1; e >= a - i; e--) yield s(e);
        return;
      }
      let c = e ? this.resolveGuitar(this.guitarRefFor(e, t - 1)) : null;
      if (!c || c.kind !== `pick` || !c.steps.length) return;
      let l = c.stepsPerBeat * c.beatsPerBar,
        u = this.patternBar0(e, t - 1),
        d = c.lifts?.get(c.steps);
      for (let e = 1; e <= Math.round(l * (1 - a / i)); e++) {
        let n = Tr((t - 1 - u) * l + l - e, c.steps.length);
        yield { tokens: c.steps[n], lift: !!d?.has(n) };
      }
    }
    handShape(e, t) {
      if (this.playerLeads() && this.partner?.guitar.kind === `pick`)
        return this.partnerHandShape(t) ?? e;
      let n = this.guitar;
      if (!n || n.kind !== `pick` || (!this.hold && !this.store.bandGuitar.peek())) return e;
      let r = n.byChord?.get(e.name) ?? n.steps,
        i = this.laneGuitar.steps;
      if (!i || !r.length) return e;
      let a = this.partAt16(t),
        o = (e) => Math.ceil((e * n.stepsPerBeat) / 4),
        s = a === 0 ? 0 : o(this.laterAt[a - 1]),
        c = a < this.later.length ? o(this.laterAt[a]) : i,
        l = this.handSteps;
      l.length = 0;
      for (let e = s; e < c; e++) {
        let t = ((this.clock.bar - this.guitarBar0) * i + e) % n.steps.length;
        l.push(r[t % r.length]);
      }
      let u = { reach: null, low: [] },
        d = U(l, e.frets, e.rootString, e.fingers, u, s === 0 && c === i, n.neck === `played`);
      if (
        !d ||
        (u.none &&
          this.ringsInChord(
            m(this.store.progression.peek() ?? void 0),
            this.clock.bar,
            this.guitarBar0,
            n,
            r,
            i,
            s,
            c,
            e,
          ))
      )
        return e;
      let f = (this.clock.bar + 1 - this.guitarBar0) * i,
        p =
          c === i
            ? this.reachInto(
                u.reach,
                e,
                this.nextChord,
                o(this.nextFirstTo),
                i,
                (e) => r[((f + e) % n.steps.length) % r.length],
              )
            : u.reach,
        h = ut(e.barre, d, u.low),
        g =
          e.id +
          `|` +
          e.frets.join(`,`) +
          `|` +
          d.join(`,`) +
          `|` +
          (p ?? ``) +
          `|` +
          (h ? h.from + `-` + h.to : ``),
        _ = this.handShapes.get(g);
      return (
        _ || ((_ = { ...e, shown: d, shownBarre: h, reach: p }), this.handShapes.set(g, _)),
        _
      );
    }
    reachInto(e, t, n, r, i, a) {
      if (!e || e[0] !== e[1] || !n || n.id !== t.id || n.frets.some((e, n) => e !== t.frets[n]))
        return e;
      let o = this.nextSteps;
      o.length = 0;
      for (let e = 0; e < r; e++) o.push(a(e));
      let s = { reach: null, low: [] };
      return (
        U(
          o,
          t.frets,
          t.rootString,
          t.fingers,
          s,
          r === i,
          this.guitar?.kind === `pick` && this.guitar.neck === `played`,
        ),
        gt(e, s.reach)
      );
    }
    handShapeAt(e, t, n) {
      let r = this.store,
        i = e.song?.barVoicings?.[t % e.bars.length] ?? e.song?.voicings,
        a = (n) => z(e.bars, t, r.musicalKey.peek(), r.heldTops.peek(), n, i),
        o = a(n),
        s = this.resolveGuitar(this.guitarRefFor(e, t));
      if (!o || !s || s.kind !== `pick`) return o;
      let c = s.stepsPerBeat * s.beatsPerBar,
        l = s.byChord?.get(o.name) ?? s.steps;
      if (!l.length) return o;
      let u = R(e.bars[t % e.bars.length], s.beatsPerBar),
        d = (e) => Math.ceil((e * s.stepsPerBeat) / 4),
        f = c;
      for (let e = n + 1; e < u.length; e++) {
        let t = a(e);
        if (t && t !== o) {
          f = d(u[e]);
          break;
        }
      }
      let p = n === 0 ? 0 : d(u[n] ?? 0),
        m = this.patternBar0(e, t),
        h = [],
        g = s.steps.length;
      for (let e = p; e < f; e++) h.push(l[(((((t - m) * c + e) % g) + g) % g) % l.length]);
      let _ = { reach: null, low: [] },
        v = U(h, o.frets, o.rootString, o.fingers, _, p === 0 && f === c, s.neck === `played`);
      if (!v || (_.none && this.ringsInChord(e, t, m, s, l, c, p, f, o))) return o;
      let y = ut(o.barre, v, _.low),
        b =
          o.id +
          `|` +
          o.frets.join(`,`) +
          `|` +
          v.join(`,`) +
          `|` +
          (_.reach ?? ``) +
          `|` +
          (y ? y.from + `-` + y.to : ``),
        x = this.handShapes.get(b);
      return (
        x || ((x = { ...o, shown: v, shownBarre: y, reach: _.reach }), this.handShapes.set(b, x)),
        x
      );
    }
    pickupHand(e, t, n = !1) {
      let r = { reach: null, low: [] },
        i = U(t, e.frets, e.rootString, e.fingers, r, !0, n);
      if (!i) return e;
      let a = ut(e.barre, i, r.low),
        o =
          `pickup|` +
          e.id +
          `|` +
          e.frets.join(`,`) +
          `|` +
          i.join(`,`) +
          `|` +
          (r.reach ?? ``) +
          `|` +
          (a ? a.from + `-` + a.to : ``),
        s = this.handShapes.get(o);
      return (
        s || ((s = { ...e, shown: i, shownBarre: a, reach: r.reach }), this.handShapes.set(o, s)),
        s
      );
    }
    partnerHandShape(e) {
      let t = this.partner?.guitar,
        n = this.lanePartner.steps;
      if (!t || t.kind !== `pick` || !n || !this.partnerChords.length) return null;
      let r = 0;
      for (let t = 0; t < this.partnerChords.length; t++) this.partnerChords[t].at <= e && (r = t);
      let i = this.partnerChords[r].chord,
        a = (this.partnerPickup && t.pickup) || t.byChord?.get(i.name) || t.steps;
      if (!a.length) return i;
      let o = (e) => Math.ceil((e * t.stepsPerBeat) / 4),
        s = o(this.partnerChords[r].at),
        c = r + 1 < this.partnerChords.length ? o(this.partnerChords[r + 1].at) : n,
        l = this.handSteps;
      l.length = 0;
      let u = a.length;
      for (let e = s; e < c; e++) l.push(a[(((this.partnerBar * n + e) % u) + u) % u]);
      let d = { reach: null, low: [] },
        f = U(l, i.frets, i.rootString, i.fingers, d, s === 0 && c === n, t.neck === `played`);
      if (!f || (d.none && this.ringsInChord(void 0, this.partnerBar, 0, t, a, n, s, c, i)))
        return i;
      let p = ut(i.barre, f, d.low),
        m =
          `partner|` +
          i.id +
          `|` +
          i.frets.join(`,`) +
          `|` +
          f.join(`,`) +
          `|` +
          (d.reach ?? ``) +
          `|` +
          (p ? p.from + `-` + p.to : ``),
        h = this.handShapes.get(m);
      return (
        h || ((h = { ...i, shown: f, shownBarre: p, reach: d.reach }), this.handShapes.set(m, h)),
        h
      );
    }
    fireDrums(e, t) {
      let n = this.drums,
        r = this.drumPickup;
      if (r && n) {
        let i = 60 / this.clock.tempo.bpm / this.laneDrums.spb;
        for (let a of r)
          Math.floor(a.at) === e && n.hit(this.kit, a.voice, a.velocity, t + (a.at - e) * i);
        return;
      }
      let i = this.drumBar?.[e];
      if (i && n) {
        e === 0 && this.crashOnOne && n.hit(this.kit, `crash`, Nt, t);
        for (let e = 0; e < i.length; e++) {
          let r = i[e];
          n.hit(this.kit, r.voice, r.velocity, t, r.db);
        }
      }
    }
    fireClick(e, t) {
      e % this.laneClick.spb === 0
        ? this.drums?.hit(this.kit, e === 0 ? `clickAccent` : `click`, 1, t)
        : this.drums?.hit(this.kit, `click`, br, t);
    }
    fireGuitar(e, t) {
      if (K(this.store)) return;
      let n = this.guitar;
      if (!n || n.steps.length === 0 || (!this.hold && !this.store.bandGuitar.peek())) return;
      let r = this.clock.bar,
        i = this.leadIn ? e : ((r - this.guitarBar0) * this.laneGuitar.steps + e) % n.steps.length,
        a = this.lead();
      if (a && (t < this.leadStruckUntil || !this.leadPlays(this.chordAt(e, n.stepsPerBeat), t)))
        return;
      let o = a ? null : this.leadIn ? this.leadChord : this.gripChord(n, e),
        s = n.kind === `pick` && n.neck === `played`,
        c = o && !this.leadIn && !s && this.engine.liftOff ? this.changeAhead(e, n, o) : null;
      (c?.liftedUp && (o = { ...o, frets: c.liftedUp }),
        (this.struckMask = 0),
        (this.struckEnd = t),
        (this.strokeScale = c?.liftedUp ? Bn : 1));
      let l = this.playGuitar(n, i, e, t, o, r, this.clock.barBeats);
      ((this.strokeScale = 1),
        this.handoff && this.struckMask !== 0 && this.endHandoff(t),
        c?.liftedUp &&
          c.barre &&
          this.guitarEngine().chuck({ direction: `up`, velocity: Un, when: t }));
      let u = c ? t - this.clock.stepTime(this.laneGuitar, e) : 0,
        d = (t) => this.clock.stepTime(this.laneGuitar, e + t) + u;
      if (c?.liftedUp && qn > 0) {
        let e = d(c.steps),
          n = Math.min(qn, (e - t) * 0.5),
          r = c.liftedUp.flatMap((e, t) =>
            e === 0 && c.from[t] !== 0 && c.to[t] !== 0 ? [t] : [],
          );
        r.length && (this.guitarEngine().damp(r, Wn, e - n), this.liftAt(e - n));
      }
      let f =
        n.kind === `strum` &&
        (n.steps[(i + 1) % n.steps.length] === T.Up ||
          n.steps[(i + 1) % n.steps.length] === T.LightUp);
      if (c && !c.liftedUp && c.steps === 1 && !f) {
        let e = d(1) - t,
          r =
            n.kind === `strum` && (n.steps[i] === T.Up || n.steps[i] === T.LightUp)
              ? e * (1 - Hn)
              : Math.min(Gn, Math.max(Kn, e * 0.4), e * 0.6);
        (this.guitarEngine().liftAhead?.(c.from, c.to, t + e - r), this.liftAt(t + e - r));
      }
      if (!o && this.struckMask !== 0) {
        let a = this.recent[this.recentAt];
        ((this.recentAt = (this.recentAt + 1) % vr),
          (a.t = t),
          (a.g = n),
          (a.i = i),
          (a.step = e),
          (a.bar = r),
          (a.beats = this.clock.barBeats),
          (a.hash = l),
          (a.mask = this.struckMask),
          (a.end = this.struckEnd));
      }
    }
    liftAt(e) {
      let t = e + mr;
      t > this.liftUntil && (this.liftUntil = t);
    }
    checkChordChange(e) {
      let t = this.engine.currentFrets(),
        n = $(t);
      if (n === this.freeHash) return;
      this.freeHash = n;
      let r = this.seenFrets;
      this.seenFrets = [...t];
      let i = this.bandOn ? void 0 : this.engine.refretted,
        a = i && i.n !== this.refretSeen && $(i.frets) === n ? i.at : 1 / 0,
        o = 0;
      (t.forEach((e, t) => {
        typeof e == `number` && typeof r[t] != `number` && (o |= 1 << t);
      }),
        i && (this.refretSeen = i.n));
      let s = null,
        c = !1;
      for (let r of this.recent)
        r.t < 0 ||
          r.hash === n ||
          !r.g ||
          (r.t > e
            ? ((c = !0),
              r.t > a
                ? o
                  ? this.reissue(r, r.t, e, t, n, o)
                  : (r.hash = n)
                : this.reissue(r, r.t, e, t, n))
            : e - r.t <= gr && (!s || r.t > s.t) && (s = r));
      if (s && !c) {
        let c = i && s.t <= a && s.end > a ? (i.moved ?? 0) : 0;
        if (s.t > a) o ? this.reissue(s, e, e, t, n, o) : (s.hash = n);
        else if (c) {
          let i = o;
          for (let e = 0; e < 6; e++)
            !(c & (1 << e)) && typeof t[e] == `number` && t[e] !== r[e] && (i |= 1 << e);
          i ? this.reissue(s, e, e, t, n, i) : (s.hash = n);
        } else this.reissue(s, e, e, t, n);
      }
    }
    reissue(e, t, n, r, i, a = 0) {
      let o = e.mask,
        s = e.end;
      ((this.struckMask = 0),
        (this.struckEnd = t),
        (this.reissuing = [...r]),
        (this.onlyStrings = a));
      try {
        this.playGuitar(e.g, e.i, e.step, t, null, e.bar, e.beats);
      } finally {
        ((this.reissuing = null), (this.onlyStrings = 0));
      }
      if (a) {
        ((e.hash = i), (e.mask = o | this.struckMask), (e.end = Math.max(s, this.struckEnd)));
        return;
      }
      let c = o & ~this.struckMask;
      if (c !== 0 && s >= n) {
        let e = this.guitarEngine();
        for (let t = 0; t < 6; t++) c & (1 << t) && e.damp(H[t], _r, s + 0.002);
      }
      ((e.hash = i), (e.mask = this.struckMask), (e.end = this.struckEnd));
    }
    pickSwing(e, t, n, r) {
      if (this.bandOn || r.length === 0) return;
      let i = 60 / this.clock.tempo.bpm / e.stepsPerBeat;
      (Math.abs(n - this.swingAt) > i * 0.5 && this.announceSwing(e, t, n, r, i),
        !(e.kind === `pick` && e.restingHand && (t + 1) % r.length === 0) &&
          this.announceSwing(e, t + 1, n + i, r, i));
    }
    announceSwing(e, t, n, r, i) {
      let a = r.length,
        o = r[t % a];
      this.swingAt = n;
      let s = e.kind === `pick` && !!e.hits;
      if (s || b(r, t, e.stepsPerBeat, e.beatsPerBar)) {
        let r =
          o === T.Down || o === T.LightDown
            ? `down`
            : o === T.Up || o === T.LightUp
              ? `up`
              : s && o !== T.Rest
                ? te(t % a, e.stepsPerBeat)
                : null;
        r &&
          this.engine.swing({
            direction: r,
            when: n + this.wander,
            durationMs: i * 1e3,
            touch: !0,
            single: !0,
          });
        return;
      }
      let c = Math.round(
          (e.kind === `pick` && e.restBeats !== void 0 ? e.restBeats : 2) * e.stepsPerBeat,
        ),
        l = (t) => (e.kind === `pick` && e.restingHand ? null : de(r, t, e.stepsPerBeat, c)),
        u =
          o === T.Rest
            ? l(t % a)
            : o === T.Down || o === T.LightDown
              ? `down`
              : o === T.Up || o === T.LightUp
                ? `up`
                : te(t % a, e.stepsPerBeat);
      if (!u) return;
      let d = (e) => r[e] !== T.Rest || !!l(e),
        f = 1;
      for (; f < a && !d((t - f + a * 2) % a);) f++;
      let p = 1;
      for (; p < a && !d((t + p) % a);) p++;
      let m = c;
      (f > m && (f = 1),
        p > m && (p = 1),
        this.engine.swing({
          direction: u,
          when: n + this.wander,
          durationMs: i * 1e3,
          touch: o !== T.Rest,
          ...((f > 1 || p > 1) && !(e.kind === `pick` && e.restingHand)
            ? { beforeMs: f * i * 1e3, afterMs: p * i * 1e3 }
            : {}),
        }));
    }
    swingKinds(e, t) {
      if (e.kind !== `pick`) return null;
      let n = this.swingKindsOf.get(t);
      if (n === void 0) {
        let r = e.byChord ? [e.steps, ...e.byChord.values()] : [e.steps];
        ((n = k(t, r, e.sections)), this.swingKindsOf.set(t, n));
      }
      return n;
    }
    playGuitar(e, t, n, r, i, a, o) {
      let s = this.guitarEngine(),
        c = this.onlyStrings,
        l = (e) => {
          if (((e = { ...e, song: !0 }), c)) {
            let t = (e.strings ?? Z[0][5]).filter((e) => c & (1 << e));
            if (!t.length) return;
            e = { ...e, strings: t };
          }
          s.strum(e);
        },
        u = this.reissuing,
        d = i ? i.frets : (u ?? s.currentFrets()),
        f = $(d);
      if (e.kind === `strum`) {
        (this.driveTo(0, r),
          this.recordTo(!1, r),
          this.vibratoTo(void 0),
          this.positionTo(void 0, r),
          this.panTo(null, r),
          this.engine.setSongTake?.(null),
          this.octaveTo(0, r));
        let p = e.steps[t];
        if (p === T.Rest && !e.feel.ghosts) return (this.pickSwing(e, t, r, e.steps), f);
        r > this.guitarUntil && (this.guitarUntil = r);
        let m = i ? i.rootString : this.userRoot(d),
          h = this.strokeCtx;
        if (
          ((h.stroke = p),
          (h.prev = e.steps[(t + e.steps.length - 1) % e.steps.length]),
          (h.steps = e.steps),
          (h.step = t),
          (h.stepsPerBeat = e.stepsPerBeat),
          (h.beats = o),
          (h.bar = a),
          (h.bpm = this.clock.tempo.bpm),
          (h.feel = e.feel),
          (h.frets = d),
          (h.root = m),
          (h.altBass = ce(m, d)),
          (h.rand = this.rand()),
          (h.wanderSec = this.wander),
          (h.full = !0),
          (p === T.Down || p === T.LightDown) && e.feel.bassDowns === `second`)
        )
          h.full = Le(e.steps, t, o * e.stepsPerBeat) !== 1;
        else if ((p === T.Down || p === T.LightDown) && e.feel.bassAlternate !== !1) {
          let t = a * 2 + +((n * 4) / e.stepsPerBeat >= o * 2);
          ((t !== this.downSpan || f !== this.downHash) && (this.downCount = 0),
            (this.downSpan = t),
            (this.downHash = f),
            (h.full = this.downCount % 2 == 0),
            this.downCount++);
        }
        let g = this.plan;
        Ie(g, h);
        let _ = r + g.offsetSec;
        if ((this.pickSwing(e, t, r, e.steps), g.action === 2))
          c ||
            s.chuck({ direction: g.direction, velocity: g.velocity, when: _, clean: e.feel.clean });
        else if (g.action === 1) {
          let t = g.single >= 0 ? H[g.single] : Z[g.lo][g.hi],
            n = g.palmMute,
            a = i ? i.frets : (u ?? void 0),
            o = h.altBass;
          if (e.feel.boom && (d[o] === null || d[o] === void 0) && (g.single === o || a)) {
            let e = [...d];
            ((e[o] = re(o, d)), (a = e));
          }
          l({
            direction: g.direction,
            velocity: g.velocity,
            gapMs: g.gapMs,
            strings: t,
            when: _,
            frets: a,
            palmMute: n,
            humanize: !e.feel.clean,
            clean: e.feel.clean,
            ...(this.strokeScale === 1 ? {} : { gain: this.strokeScale }),
          });
          for (let e = t[0]; e <= t[t.length - 1]; e++) this.struckMask |= 1 << e;
          let f = _ + ((t.length - 1) * g.gapMs) / 1e3;
          if ((f > this.struckEnd && (this.struckEnd = f), g.single >= 0 && g.followSec > 0)) {
            let e = _ + g.followSec;
            l({
              direction: `down`,
              velocity: g.followVelocity,
              gapMs: g.gapMs,
              strings: Z[g.lo][g.hi],
              when: e,
              frets: a,
              palmMute: n,
            });
            for (let e = g.lo; e <= g.hi; e++) this.struckMask |= 1 << e;
            e > this.guitarUntil && (this.guitarUntil = e);
            let t = e + ((g.hi - g.lo) * g.gapMs) / 1e3;
            t > this.struckEnd && (this.struckEnd = t);
          }
          if (g.chokeSec > 0 && !c) {
            let e = r + g.chokeSec;
            (s.damp(Z[g.chokeLo][5], ze, e),
              g.chokeLo > 0 && s.damp(Z[0][g.chokeLo - 1], g.chokeBassTc, e),
              e > this.guitarUntil && (this.guitarUntil = e));
          }
        }
        return f;
      }
      let p = !i && e.byChord && this.lead() ? this.store.leadHeld.peek() : null,
        h = i ?? (p && this.sameFrets(p.frets, d) ? p : null),
        g =
          (this.leadIn && e.kind === `pick` && e.pickup) ||
          (h && e.byChord?.get(h.name)) ||
          e.steps,
        _ = g[t % g.length],
        v = e.sections?.findLast((e) => e.from <= t % g.length);
      this.octaveTo(v?.octave ?? 0, r);
      let y = this.swingKinds(e, g);
      (y && this.pickSwing(e, t, r, y),
        v?.stop &&
          t % g.length === v.from &&
          (s.damp(void 0, dr, Math.max(0, r - ur), void 0, -1 / 0),
          _.length === 0 && this.sectionSound(e, g, v, t, r)));
      let b = 0;
      if (e.kind === `pick` && e.lifts?.get(g)?.has(t % g.length)) {
        let e = xr(_);
        if (pr)
          for (let t of e)
            this.hand[t] !== null &&
              this.guitarEngine().bendAt?.(t, pr.semis, pr.ms, r - pr.leadSec);
        e.length && this.pickEngine.damp?.(e.length < 6 ? e : void 0, fr, r, !0);
        for (let t of e) ((this.hand[t] = null), (this.techFret[t] = null), (b |= 1 << t));
      }
      let x = e.kind === `pick` ? e.techs?.get(g)?.[t % g.length] : void 0,
        S = x?.length
          ? pt(x, 60 / this.clock.tempo.bpm / e.stepsPerBeat, 60 / this.clock.tempo.bpm)
          : void 0,
        C = !!i && Pr.has(e.id);
      S?.length && dt(this.pickEngine, S, C ? this.hand : this.techFret, r);
      for (let e of _) {
        if (e < 0) continue;
        let { string: t, fret: n } = O(e);
        ((this.techFret[t] = n >= 0 ? n : (d[t] ?? null)), (this.techSingle[t] = _.length === 1));
      }
      if (_.length === 0) return f;
      r > this.guitarUntil && (this.guitarUntil = r);
      let w = i ? i.rootString : this.userRoot(d),
        E = f === this.pickHash && !this.leftPickup;
      ((this.leftPickup = !1), (this.pickHash = f));
      let D = i && Pr.has(e.id) ? this.hand : void 0;
      D || (this.hand.fill(null), W(this.hand));
      let ee = e.levels.get(g)?.[t % g.length],
        k;
      if (D && i) {
        let e = i.shown ?? i.frets,
          t = `${i.id}|${i.frets.join(`,`)}|${e.join(`,`)}|${i.reach ?? ``}`;
        if (t !== this.gripKey) {
          let n = this.gripShown,
            r = (e, t) =>
              (e ?? []).length === (t ?? []).length &&
              (e ?? []).every((e, n) => e === (t ?? [])[n]),
            a = !!n && r(n.shown ?? n.frets, e) && r(n.fingers, i.fingers);
          (vt(this.grip, e, i.frets, i.fingers, i.reach ?? null, a),
            (this.gripKey = t),
            (this.gripShown = i));
        }
        k = this.grip;
        for (let e = 0; e < 6; e++) b & (1 << e) && (k.shape[e] ?? 0) > 0 && (k.letGo |= 1 << e);
      }
      (this.sectionSound(e, g, v, t, r),
        v?.separate,
        Math.round((v?.separateOverlapSec ?? 0.04) * 1e3),
        v?.drive,
        (this.chuckDir = te(t % g.length, e.stepsPerBeat)));
      let A = v?.separate
          ? v.separateOverlapSec !== void 0 || v.separateTc !== void 0
            ? { overlapSec: v.separateOverlapSec ?? 0.04, tc: v.separateTc ?? 0.03 }
            : !0
          : !1,
        j =
          F && v?.record && v.separate
            ? xe(m(this.store.progression.peek())?.song?.rig, v.record)
            : void 0;
      if (j) {
        let n = En(
          j,
          t > 0 ? g[(t - 1) % g.length] : void 0,
          (t - 1) % (e.stepsPerBeat * e.beatsPerBar) == 0,
        );
        A = n.stop;
        let i = j.notes?.cents;
        (this.engine.setRecordCents?.(i?.length ? i[t % i.length] : 0),
          n.lift && this.engine.liftString?.(n.lift.string, n.lift.db, r));
        let a = D ? null : Tn(_);
        if (a) {
          let e = [0, 1, 2, 3, 4, 5].filter((e) => e !== a.string && !n.stop.keep?.includes(e));
          this.pickEngine.damp?.(e, n.stop.tc, r + n.stop.overlapSec, void 0, n.stop.floorDb);
        }
      }
      if (!D && !j && A !== !1) {
        let e = Tn(_),
          t = typeof A == `object` ? A : { overlapSec: 0.04, tc: 0.03 };
        if (e)
          for (let n = 0; n < 6; n++)
            n !== e.string &&
              this.techFret[n] !== null &&
              this.techSingle[n] &&
              (this.pickEngine.damp?.([n], t.tc, r + t.overlapSec), (this.techFret[n] = null));
      }
      this.engine.setSongTake?.(v?.take ?? null);
      let ne = g === e.steps ? (e.noteFingers?.[t % g.length] ?? null) : null,
        M = !1;
      if (g === e.steps && e.shapes && (zn || m(this.store.progression.peek())?.song?.handShapes)) {
        let n = t % g.length,
          i = e.shapes.find((e) => e.from === n) ?? e.shapes.find((e) => e.from < n && n < e.to);
        if (i && (i.from === n || i !== this.toldShape)) {
          this.toldShape = i;
          let t = 60 / this.clock.tempo.bpm / e.stepsPerBeat,
            a = i.notes.map((e) => ({ s: e.s, f: e.f, k: e.k, when: r + (e.step - n) * t }));
          (this.engine.shapeAt?.(i.index, i.places, a, r, r + (i.to - n) * t), (M = !0));
        } else M = !!i;
      }
      return (
        M ? (this.heldBox = !1) : this.heldBox && this.clearHeldBox(r),
        ft(
          this.pickEngine,
          _,
          d,
          w,
          r,
          !!i || !!u,
          E,
          e.technique,
          e.avoidBass,
          D,
          ee,
          k,
          A,
          e.mutes.get(g)?.[t % g.length],
          v?.chuckVelocity,
          !1,
          this.chuckDir,
          S,
          this.techFret,
          ne,
        ),
        f
      );
    }
    rand() {
      let e = this.rngState;
      return (
        (e ^= e << 13),
        (e ^= e >>> 17),
        (e ^= e << 5),
        (this.rngState = e),
        (e >>> 0) / 4294967296
      );
    }
    userRoot(e) {
      let t = (this.lead() ? this.store.leadHeld.peek() : null) ?? this.store.activeChord.peek();
      return t && this.sameFrets(t.frets, e) ? t.rootString : C(e);
    }
    firePos(e, t) {
      let n = this.slot(t);
      ((n.kind = 1),
        (n.bar = this.counting ? -1 : this.clock.bar),
        (n.step = e),
        (n.beat = Math.floor(e / this.lanePos.spb)),
        (n.stepsPerBar = this.lanePos.steps),
        (n.when = t),
        this.arm(n.at));
    }
    epochOf(e) {
      let t = this.ctx,
        n = t.outputLatency || t.baseLatency || 0;
      return performance.timeOrigin + performance.now() + (e - t.currentTime + n) * 1e3;
    }
    slot(e) {
      let t = null;
      for (let e = 0; e < Er; e++) {
        let n = this.queue[e];
        if (n.kind === 0) {
          t = n;
          break;
        }
        (!t || n.at < t.at) && (t = n);
      }
      return ((t.at = this.epochOf(e)), (t.chord = null), (t.index = -1), t);
    }
    show(e, t, n, r, i = -1) {
      let a = this.slot(t);
      ((a.index = i), (a.kind = e), (a.chord = n), (a.transport = r), this.arm(a.at));
    }
    arm(e) {
      setTimeout(this.flushBound, Math.max(0, e - (performance.timeOrigin + performance.now())));
    }
    flush() {
      let e = performance.timeOrigin + performance.now() + 2,
        t = null,
        n = null,
        r = null,
        i = null;
      for (let a = 0; a < Er; a++) {
        let o = this.queue[a];
        o.kind === 0 ||
          o.at > e ||
          (o.kind === 1
            ? (!t || o.at >= t.at) && (t = o)
            : o.kind === 2
              ? (!n || o.at >= n.at) && (n = o)
              : o.kind === 4
                ? (!i || o.at >= i.at) && (i = o)
                : (!r || o.at >= r.at) && (r = o));
      }
      let a = this.store;
      (r && (a.transport.value = r.transport),
        n && a.songStepNow.peek() !== n.index && (a.songStepNow.value = n.index),
        n && n.chord && this.lead()
          ? (be(n.chord, n.at), a.leadWant.peek() !== n.chord && (a.leadWant.value = n.chord))
          : n &&
            n.chord &&
            (be(n.chord, n.at),
            this.bandOn
              ? (this.engine.band.holdChord(n.chord.frets, { ring: !0, placed: !0 }),
                a.leadPlayer.peek() ||
                  this.engine.holdChord(
                    Pe(fe(n.chord.bass ?? n.chord.root, a.capo.peek() + this.shapeOffset())),
                    { ring: !0, placed: !0 },
                  ))
              : this.engine.holdChord(
                  n.chord.frets,
                  this.store.bandGuitar.peek() ? { ring: !0, placed: !0 } : { placed: !0 },
                ),
            a.activeChord.peek() !== n.chord && (a.activeChord.value = n.chord)),
        i &&
          (a.bassGuide.value = {
            string: i.string,
            fret: i.fret,
            midi: i.midi,
            at: i.at,
            until: i.until,
          }),
        t &&
          (a.position.value = {
            bar: t.bar,
            beat: t.beat,
            step: t.step,
            stepsPerBar: t.stepsPerBar,
            at: t.at,
            when: t.when,
          }));
      for (let t = 0; t < Er; t++) {
        let n = this.queue[t];
        n.kind !== 0 && n.at <= e && ((n.kind = 0), (n.chord = null));
      }
    }
    destroy() {
      (this.gen++, (this.running || this.store.transport.peek() !== `stopped`) && this.halt());
      for (let e of this.unsubs.splice(0)) e();
      ((this.store.bandSongGuitar.value = null),
        this.worker?.terminate(),
        (this.worker = null),
        this.drums?.destroy(),
        (this.drums = null),
        this.pad?.destroy(),
        (this.pad = null));
    }
  },
  Pr = new Set(M.map((e) => e.id));
function Fr(e) {
  return e === null ? null : (m(e)?.song?.group ?? e);
}
function Q(e, t, n = (e, t) => e === t) {
  return e === null || t === null
    ? e === t
    : e.length === t.length && e.every((e, r) => n(e, t[r]));
}
function $(e) {
  let t = 7;
  for (let n = 0; n < e.length; n++) {
    let r = e[n];
    t = (t * 31 + (r ?? 29)) | 0;
  }
  return t;
}
var Ir = (e) => {
  let t = new Nr(e.engine, e.store, (t, n) => Ae(e.store, t, n));
  return { destroy: () => t.destroy() };
};
export { Ir as mountRhythm };
