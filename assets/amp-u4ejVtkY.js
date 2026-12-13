import './audio-CMaXBdLq.js';
import { o as e } from './notes-BHX5YtbP.js';
import { $ as t, Q as n, Z as r } from './catalog-CrWjazFb.js';
import { t as i } from './hold-CZC4kSUp.js';
import {
  Qt as a,
  Yt as o,
  an as s,
  en as c,
  in as l,
  ln as u,
  on as d,
  rn as f,
  sn as p,
  tn as m,
} from './main-BBPtJzU8.js';
var h = 4097,
  g = {
    overdrive: {
      preHpHz: 150,
      humpHz: 800,
      humpDb: 7,
      driveLo: 3,
      driveHi: 60,
      interLpHz: 7e3,
      makeup: 0.25,
      levelSlopeDb: 8,
    },
    distortion: {
      preHpHz: 110,
      humpHz: 900,
      humpDb: 4,
      driveLo: 12,
      driveHi: 300,
      interLpHz: 6e3,
      makeup: 0.135,
      levelSlopeDb: 0,
    },
    fuzz: {
      preHpHz: 70,
      humpHz: 1e3,
      humpDb: 0,
      driveLo: 30,
      driveHi: 600,
      interLpHz: 4500,
      makeup: 0.12,
      levelSlopeDb: 0,
    },
  },
  _ = 0.6;
function v(e, t) {
  let n = g[e],
    r = Math.min(1, Math.max(-1, t));
  return n.driveLo * (n.driveHi / n.driveLo) ** +r;
}
function y(e, t) {
  let n = v(e, t);
  return { pre1: n ** +_ / 3, pre2: n ** 0.4 / 3 };
}
function b(e, t, n) {
  if (t === 2 && e !== `distortion`) return Math.tanh(n);
  switch (e) {
    case `overdrive`:
      return Math.tanh(n + 0.3) - Math.tanh(0.3);
    case `distortion`:
      return Math.tanh(n);
    case `fuzz`:
      return n >= 0 ? 1 - Math.exp(-1.5 * n) : -0.75 * (1 - Math.exp(2 * n));
  }
}
function x(e, t, n = h) {
  let r = new Float32Array(n),
    i = 0;
  for (let a = 0; a < n; a++) {
    let o = b(e, t, ((a / (n - 1)) * 2 - 1) * 3);
    ((r[a] = o), (i = Math.max(i, Math.abs(o))));
  }
  for (let e = 0; e < n; e++) r[e] = r[e] / i;
  return r;
}
function S(e, t) {
  let n = g[e],
    r = Math.min(1, Math.max(-1, t)),
    i = r < 0 ? -r * (20 * Math.log10(n.driveHi / n.driveLo) - n.levelSlopeDb) : 0;
  return n.makeup * 10 ** ((-n.levelSlopeDb * (r - 0.5) + i) / 20);
}
function C(e, t) {
  if (t <= e[0][0]) return e[0][1];
  for (let n = 1; n < e.length; n++) {
    let [r, i] = e[n - 1],
      [a, o] = e[n];
    if (t <= a) return i + ((o - i) * (t - r)) / (a - r);
  }
  return e[e.length - 1][1];
}
var w = -0.6,
  T = 0.2;
function ee(e, t) {
  return e === `distortion` || t >= 0.2
    ? t
    : t >= 0
      ? w + (t / T) * 0.8
      : Math.max(-1, w + t * 0.4);
}
var te = [
  [0, 3.8],
  [0.1, 3.2],
  [0.15, 3.3],
  [T, 0],
];
function ne(e, t) {
  return e === `distortion` || t >= 0.2 ? 1 : 10 ** (C(te, Math.max(0, t)) / 20);
}
var re = [
    [-1, -0.93],
    [-0.8, -0.4425],
    [-0.6, -0.015],
    [-0.4, 0.3025],
    [-0.2, 0.48],
    [0, 0.6],
    [0.2, 0.76],
    [0.3, 0.845],
    [0.4, 0.93],
    [0.5, 1],
  ],
  ie = [
    [-1, 1.6],
    [-0.8, 1.6],
    [-0.6, 1.8],
    [-0.4, -1.6],
    [-0.2, -2.5],
    [0, -3.6],
    [0.2, -0.6],
    [0.3, 0.1],
    [0.4, 1.1],
    [0.5, 2.3],
    [0.6, 3.3],
    [0.7, 4.3],
    [1, 7],
  ];
function E(e) {
  return { gain: C(re, e), levelDb: C(ie, e) };
}
function D(e) {
  return (Math.min(1, Math.max(0, e)) - 0.5) * 16;
}
function ae(e, t, n = 0.5) {
  return e === `off` ? 1 : v(e, t) ** +-n;
}
function oe(e = 4097) {
  let t = new Float32Array(e),
    n = 10 ** (-68 / 20) * 400,
    r = 10 ** (-58 / 20) * 400;
  for (let i = 0; i < e; i++) {
    let a = (i / (e - 1)) * 2 - 1,
      o = Math.min(1, Math.max(0, (a - n) / (r - n)));
    t[i] = o * o * (3 - 2 * o);
  }
  return t;
}
function O(e = 4097) {
  let t = new Float32Array(e);
  for (let n = 0; n < e; n++) t[n] = Math.abs((n / (e - 1)) * 2 - 1);
  return t;
}
function se(e, t) {
  let n = 20 * Math.log10(v(e, t));
  return Math.max(0, Math.min(1, (45 - n) / 25));
}
var k = {
    preHpHz: 90,
    humpHz: 800,
    humpDb: 2.5,
    interLpHz: 8500,
    bodyHz: 380,
    bodyDb: 3,
    hollowHz: 750,
    hollowDb: -4,
    presenceHz: 3300,
    presenceDb: 8.5,
    outputDb: 0,
  },
  ce = { ...k, bodyDb: 2, hollowDb: -3, presenceHz: 2400, presenceDb: 12, outputDb: -2 };
function le(e) {
  let t = e === 1 ? 0.45 : -0.1,
    n = new Float32Array(h),
    r = 0;
  for (let e = 0; e < n.length; e++) {
    let i = ((2 * e) / (n.length - 1) - 1) * 3,
      a = Math.tanh(i + t) - Math.tanh(t);
    ((n[e] = a), (r = Math.max(r, Math.abs(a))));
  }
  for (let e = 0; e < n.length; e++) n[e] = n[e] / r;
  return n;
}
function ue(e) {
  let t = v(`overdrive`, e) * 1.8;
  return { pre1: t ** 0.48 / 3, pre2: t ** 0.52 / 3 };
}
var A = {
    ...k,
    bodyDb: 3,
    hollowDb: -4,
    presenceHz: 3300,
    presenceDb: 8.5,
    outputDb: 1,
    driveScale: 1.1,
    firstShare: 0.6,
    bias1: 0.15,
    bias2: 0.09,
    envelopeKnee: 0.02,
    envelopePower: 0.33,
    envelopeHz: 40,
  },
  j = { ...A, outputDb: -0.5, driveScale: 1.35, envelopePower: 0.18 };
function de(e) {
  let t = Math.max(-1, Math.min(1, e)),
    { gain: n } = E(t),
    { levelDb: r } = E(Math.min(0.5, t));
  return { gain: n, levelDb: r, extraDriveDb: Math.max(0, t - 0.45) * 18 };
}
function M(e = A) {
  let t = new Float32Array(h);
  for (let n = 0; n < t.length; n++) {
    let r = Math.max(0, (2 * n) / (t.length - 1) - 1) / 8;
    t[n] = (1 + (r / e.envelopeKnee) ** 2) ** -e.envelopePower;
  }
  return t;
}
var N = [
  [20, -40],
  [45, -18],
  [65, -8],
  [85, -1],
  [105, 3],
  [130, 1.5],
  [200, 0],
  [300, -1],
  [450, -2.5],
  [700, -1],
  [1e3, 0],
  [1400, 1],
  [1900, 2],
  [2500, 2],
  [3200, 1.5],
  [3800, -1.5],
  [4400, -1],
  [5e3, 0],
  [5800, -4],
  [6800, -4],
  [8e3, -2.5],
  [1e4, -12],
  [13e3, -36],
  [24e3, -70],
];
function fe(e, t = A) {
  let n = e === 1 ? t.bias1 : t.bias2,
    r = new Float32Array(h),
    i = 0;
  for (let e = 0; e < r.length; e++) {
    let t = ((2 * e) / (r.length - 1) - 1) * 3;
    ((r[e] = Math.tanh(t + n) - Math.tanh(n)), (i = Math.max(i, Math.abs(r[e]))));
  }
  for (let e = 0; e < r.length; e++) r[e] = r[e] / i;
  return r;
}
function pe(e, t = A, n = 0) {
  let r = v(`overdrive`, e) * t.driveScale * 10 ** (n / 20);
  return { pre1: r ** t.firstShare / 3, pre2: r ** (1 - t.firstShare) / 3 };
}
var P = {
    ...j,
    driveScale: 0.9,
    outputDb: 0.65,
    bias1: 0,
    bias2: 0,
    power1: 4,
    power2: 4,
    even1: 0.06,
    even2: 0.12,
    evenWidth: 0.65,
    evenWidth2: 0,
    evenHigh1: 0,
    evenHighWidth: 0.8,
    presenceDb: 14,
    prePresenceDb: 12,
  },
  F = { ...P, presenceDb: 15.25, outputDb: 0.45 },
  I = {
    ...F,
    power2: 5.5,
    prePresenceDb: 14,
    presenceDb: 16,
    outputDb: 0.9,
    envelopeSlowHz: 16,
    envelopeSlowShare: 0.8,
    envelopeSlowDelayMs: 8,
    postEnvelopeHz: 100,
    postEnvelopeKnee: 0.04,
    postEnvelopeMaxDb: 1.2,
    attackMaxDb: 0,
    attackKnee: 0.012,
  },
  L = {
    ...I,
    even1: -0.04,
    evenHigh1: 0.22,
    evenWidth2: 0.45,
    envelopeKnee: 0.032,
    envelopePower: 0.43,
    attackMaxDb: 2,
    attackKnee: 0.006,
    outputDb: 1.25,
  },
  R = {
    ...L,
    driveScale: 1.03,
    envelopePower: 0.2,
    attackMaxDb: 0.2,
    postEnvelopeMaxDb: 0.1,
    prePresenceDb: 14.2,
    presenceDb: 18.1,
    outputDb: -0.25,
    cabBassDb: 1.2,
    cabBodyDb: 2.2,
    cabEdgeDb: -1.5,
    cabAirDb: 3.4,
    cabDepthDb: 20,
    cabFocusDb: 1.4,
    densityThreshold: 1.7,
    densityMakeupDb: 0.35,
  };
function me(e) {
  if (!(e > 0)) return null;
  let t = new Float32Array(8193);
  for (let n = 0; n < t.length; n++) {
    let r = ((2 * n) / (t.length - 1) - 1) * 8;
    t[n] = r / (1 + (r / e) ** 4) ** 0.25 / 8;
  }
  return t;
}
function z(e = R) {
  if (
    e.cabBassDb === 0 &&
    e.cabBodyDb === 0 &&
    e.cabEdgeDb === 0 &&
    e.cabAirDb === 0 &&
    e.cabDepthDb === 0 &&
    e.cabFocusDb === 0
  )
    return N;
  let t = [
      [20, 0],
      [30, 0.35],
      [45, 1.2],
      [65, 0.4],
      [85, 0.2],
      [105, 0],
    ],
    n = [
      ...new Set([
        ...N.map((e) => e[0]),
        ...(e.cabDepthDb ? [30] : []),
        ...(e.cabFocusDb ? [2200, 2700] : []),
        350,
        500,
        560,
        630,
        2800,
        3150,
        3500,
        6300,
        7200,
        9e3,
      ]),
    ].sort((e, t) => e - t),
    r = (e, t, n) => Math.exp(-0.5 * (Math.log2(e / t) / n) ** 2);
  return n.map((n) => {
    let i = N.findIndex((e) => e[0] >= n),
      [a, o] = N[i],
      [s, c] = N[Math.max(0, i - 1)],
      l = a === s ? o : c + ((o - c) * Math.log(n / s)) / Math.log(a / s),
      u = t.findIndex((e) => e[0] >= n),
      [d, f] = t[u < 0 ? t.length - 1 : u],
      [p, m] = t[Math.max(0, u - 1)],
      h = u < 0 ? 0 : d === p ? f : m + ((f - m) * Math.log(n / p)) / Math.log(d / p);
    return [
      n,
      l +
        e.cabBassDb * r(n, 110, 0.6) +
        e.cabBodyDb * r(n, 500, 0.3) +
        e.cabEdgeDb * r(n, 3150, 0.15) +
        e.cabAirDb * r(n, 7200, 0.45) +
        e.cabDepthDb * h +
        e.cabFocusDb * r(n, 2500, 0.18),
    ];
  });
}
function B(e = I) {
  return H(e.postEnvelopeMaxDb, e.postEnvelopeKnee);
}
function V(e = L) {
  return H(e.attackMaxDb, e.attackKnee);
}
function H(e, t) {
  let n = new Float32Array(h),
    r = 1 - 10 ** (-e / 20);
  for (let e = 0; e < n.length; e++) {
    let i = Math.max(0, (2 * e) / (n.length - 1) - 1) / 8 / t;
    n[e] = 1 - (r * i * i) / (1 + i * i);
  }
  return n;
}
function he(e, t = P) {
  let n = e === 1 ? t.bias1 : t.bias2,
    r = e === 1 ? t.power1 : t.power2,
    i = e === 1 ? t.even1 : t.even2,
    a = (e === 2 ? t.evenWidth2 : 0) || t.evenWidth,
    o = e === 1 ? t.evenHigh1 : 0,
    s = (e) =>
      e / (1 + Math.abs(e) ** r) ** (1 / r) +
      i * (1 - Math.exp(-((e / a) ** 2))) +
      o * (1 - Math.exp(-((e / t.evenHighWidth) ** 4))),
    c = s(n),
    l = new Float32Array(h),
    u = 0;
  for (let e = 0; e < l.length; e++)
    ((l[e] = s(((2 * e) / (l.length - 1) - 1) * 3 + n) - c), (u = Math.max(u, Math.abs(l[e]))));
  for (let e = 0; e < l.length; e++) l[e] = l[e] / u;
  return l;
}
var U = {
  ...R,
  bloomHz: 4e3,
  bloomMaxDb: 3,
  bloomMinMix: -0.3,
  bloomKnee: 0.05,
  bloomDetectorHz: 100,
  bloomMix: 1,
  bloomAttackScale: 4,
  bloomAttackFastHz: 60,
  bloomAttackSlowHz: 12,
};
function ge(e = U) {
  let t = new Float32Array(8193),
    n = Math.max(0.001, e.bloomKnee);
  for (let r = 0; r < t.length; r++) {
    let i = Math.max(0, (2 * r) / (t.length - 1) - 1);
    t[r] = e.bloomMinMix + (1 - e.bloomMinMix) / (1 + (i / n) ** 2);
  }
  return t;
}
var W = {
  ...Object.freeze({
    ...U,
    preHpHz: 70,
    interLpHz: 6e3,
    cabBassDb: 0.2,
    densityThreshold: 1.55,
    outputDb: 0,
  }),
  interLpHz: 7500,
  densityThreshold: 1.62,
};
function _e(e, t, n, r = 90) {
  if (e >= 0.2) return { envelopeScale: 1, presenceHz: t, presenceDb: n, preHpHz: r };
  let i = Math.max(-1, e),
    a = Math.max(0, Math.min(1, (0.2 - i) / 0.8)),
    o = a * a * (3 - 2 * a),
    s = Math.max(0, Math.min(1, (i + 0.6) / 0.2));
  return {
    envelopeScale: i >= -0.4 ? 1 : 0.2 + 0.8 * s * s * (3 - 2 * s),
    preHpHz: r * (140 / r) ** o,
    presenceHz: t * (5200 / t) ** o,
    presenceDb: n + (-12 - n) * o,
  };
}
var G = 1e-8,
  ve = class {
    param;
    initial;
    segments = [];
    constructor(e) {
      ((this.param = e), (this.initial = e.value));
    }
    valueAt(e) {
      let t = this.initial;
      for (let n of this.segments) {
        if (e < n.start) break;
        if (e >= n.end) t = n.to;
        else
          return (
            Math.max(G, n.from) *
            (Math.max(G, n.to) / Math.max(G, n.from)) ** +((e - n.start) / (n.end - n.start))
          );
      }
      return t;
    }
    set(e, t, n, r, a) {
      for (; this.segments.length && this.segments[0].end <= a;)
        this.initial = this.segments.shift().to;
      let o = t <= a ? this.param.value : this.valueAt(t),
        s = this.segments.some((e) => e.start < t && e.end > t);
      this.segments = this.segments
        .filter((e) => e.start < t)
        .map((e) => (e.end > t ? { ...e, end: t, to: o } : e));
      let c = t + n,
        l = c + r;
      (i(this.param, t),
        s &&
          t > a &&
          typeof this.param.cancelAndHoldAtTime != `function` &&
          this.param.exponentialRampToValueAtTime(Math.max(G, o), t),
        this.param.setValueAtTime(o, t),
        this.param.setValueAtTime(Math.max(G, o), c),
        this.param.exponentialRampToValueAtTime(Math.max(G, e), l),
        e === 0 && this.param.setValueAtTime(0, l),
        this.segments.push({ start: c, end: l, from: o, to: e }));
    }
    cancel(e) {
      let t = this.param.value;
      (i(this.param, e), this.param.setValueAtTime(t, e), (this.initial = t), (this.segments = []));
    }
  },
  ye = class {
    enable;
    mix;
    constructor(e, t, n, r) {
      let i = U;
      this.enable = p(e, 0);
      let a = p(e, 0);
      (s(t, l(e, `highshelf`, i.bloomHz, 0, i.bloomMaxDb), a),
        s(t, p(e, -1), a),
        s(a, this.enable, n));
      let o = e.createWaveShaper();
      ((o.curve = O()),
        (o.oversample = `none`),
        (this.mix = e.createWaveShaper()),
        (this.mix.curve = ge(i)),
        (this.mix.oversample = `none`),
        s(
          t,
          l(e, `highpass`, i.bloomHz, -6.0206),
          o,
          l(e, `lowpass`, i.bloomDetectorHz, -6.0206),
          p(e, 8),
          this.mix,
        ));
      let c = e.createWaveShaper();
      ((c.curve = Float32Array.from({ length: 8193 }, (e, t) => Math.max(0, (2 * t) / 8192 - 1))),
        (c.oversample = `none`),
        s(r, l(e, `lowpass`, i.bloomAttackFastHz, -6.0206), c),
        s(r, l(e, `lowpass`, i.bloomAttackSlowHz, -6.0206), p(e, -1), c),
        s(c, p(e, i.bloomAttackScale), this.mix),
        this.mix.connect(a.gain));
    }
    setEnabled(e, t) {
      this.enable.gain.setValueAtTime(e ? U.bloomMix : 0, t);
    }
  },
  K = -6,
  be = typeof location < `u` && new URLSearchParams(location.search).get(`rig`) === `off`,
  xe = typeof location > `u` || new URLSearchParams(location.search).get(`top`) !== `old`,
  Se = (typeof location < `u` && Number(new URLSearchParams(location.search).get(`inter`))) || 0,
  Ce = 1.5,
  q = [-5.33, 2.32];
function J(e, t) {
  let n = e.createConvolver();
  n.normalize = !1;
  let r = e.createBuffer(1, t.length, e.sampleRate);
  return (r.copyToChannel(t, 0), (n.buffer = r), n);
}
function Y(e, t, n) {
  let r = e.createWaveShaper();
  return ((r.curve = t), (r.oversample = n), r);
}
var X = 0.02,
  we = 9.5,
  Z = 0.006,
  Te = 3,
  Q = { stage1: `4x`, stage2: `4x`, gate: !0 },
  Ee = { presenceDb: 2, brightDb: 2, speakerHz: 6e3, makeupDb: 0.5 },
  De = typeof location < `u` && new URLSearchParams(location.search).get(`odmatch`) === `old`,
  Oe = u(null);
function ke(e) {
  let t = e === `british-chord-texture`,
    n = t || e === `british-singing-bloom`,
    r = n || e === `british-singing-edge`,
    i = r || e === `british-singing-refined`,
    a = i || e === `british-singing-dynamic`,
    o = a || e === `british-singing` || e === `british-singing-open`,
    s = t ? W : n ? U : r ? R : i ? L : I,
    c = a ? s : e === `british-singing-open` ? F : P,
    l = o || e === `british-drive`,
    u = l || e === `british-measured`,
    d = o ? c : l ? j : A;
  return {
    id: e,
    texture: t,
    bloom: n,
    edge: r,
    refined: i,
    dynamic: a,
    singing: o,
    singingProfile: c,
    recoveryProfile: s,
    driven: l,
    measured: u,
    measuredProfile: d,
    british: u || e === `british` || e === `british-open`,
    profile: u ? d : e === `british-open` ? ce : k,
  };
}
var $ = { none: 0, '2x': 0.0027, '4x': 0.004 },
  Ae = class {
    ctx;
    input;
    output;
    clean;
    drive;
    preHp;
    hump;
    pre1;
    stage1;
    interLp;
    pre2;
    stage2;
    tone;
    level;
    britishEq = [];
    genCab;
    top;
    originalCab;
    canMeasure;
    bloom;
    density;
    densityOn = !1;
    lazy = new Map();
    memo(e, t) {
      return (this.lazy.has(e) || this.lazy.set(e, t()), this.lazy.get(e));
    }
    get measuredCab() {
      let e = this.builtin,
        t = e.texture ? `texture` : e.bloom ? `bloom` : e.edge ? `edge` : `base`;
      return (t === `edge` || t === `base`) && !this.canMeasure
        ? null
        : this.memo(`cab:${t}`, () => {
            let e = t === `texture` ? z(W) : t === `bloom` ? z(U) : t === `edge` ? z() : N,
              r = this.ctx.createBuffer(1, 2048, this.ctx.sampleRate);
            return (r.copyToChannel(n(this.ctx.sampleRate, 2048, e), 0), r);
          });
    }
    get densityCurve() {
      if (!this.density) return null;
      let e = this.builtin.texture ? W : this.builtin.bloom ? U : R,
        t = this.builtin.texture ? `texture` : this.builtin.bloom ? `bloom` : `edge`;
      return this.memo(`density:${t}`, () => me(e.densityThreshold));
    }
    measuredEnvScale;
    measuredEnvFilter;
    measuredEnvControl;
    dynamicEnvScale;
    recovery = null;
    attack = null;
    singingPrePresence;
    curves = new Map();
    voiced = null;
    builtin = ke(Oe);
    voicedBuiltin = null;
    current = { type: `off`, gain: 0.5, tone: 0.5, level: 0.7 };
    guitarTone;
    post = [];
    labInterstage = [];
    labCabinet = [];
    rig;
    rec;
    recCurves = new Map();
    recSounds = new Map();
    recOn = null;
    recWarm = null;
    phaserLoad = null;
    fuzzLoad = null;
    labPedalOut;
    swapTimer = null;
    first = !0;
    offset = 0;
    levelOffset = 1;
    namIn;
    cabIn;
    cabOut;
    squeakIn;
    nam = null;
    labReady = Promise.resolve();
    namReady = Promise.resolve();
    namLoad = null;
    src;
    genGate = null;
    noneGate = null;
    realGates = new Map();
    constructor(e) {
      ((this.ctx = e),
        (this.input = p(e, 1)),
        (this.output = p(e, 1)),
        (this.guitarTone = l(e, `allpass`, 2e4, 0.7)),
        (this.labPedalOut = this.input),
        this.labPedalOut !== this.input && this.input.connect(this.labPedalOut),
        this.labPedalOut.connect(this.guitarTone));
      let i = this.guitarTone;
      ((this.src = i), (this.clean = p(e, 1)));
      let a = Ee,
        c = l(e, `highpass`, 75, -3);
      ((this.squeakIn = p(e, 1)),
        this.squeakIn.connect(c),
        s(
          i,
          this.clean,
          c,
          l(e, `peaking`, 250, 0.8, -3.5),
          l(e, `peaking`, 3e3, 0.7, a.presenceDb),
          l(e, `highshelf`, 3500, 0, a.brightDb),
          ...(a.speakerHz > 0
            ? [l(e, `lowpass`, a.speakerHz, q[0]), l(e, `lowpass`, a.speakerHz, q[1])]
            : [l(e, `lowpass`, 12e3, -3)]),
          p(e, 10 ** (a.makeupDb / 20)),
          this.output,
        ),
        (this.drive = p(e, 0)));
      let u = this.builtin,
        d = u.measured,
        f = u.dynamic,
        m = d ? p(e, 0) : null;
      ((this.measuredEnvScale = d ? p(e, 0) : null),
        (this.measuredEnvFilter = d ? l(e, `lowpass`, u.measuredProfile.envelopeHz, -3) : null),
        (this.measuredEnvControl = d ? Y(e, M(u.measuredProfile), `none`) : null),
        (this.dynamicEnvScale = f ? p(e, 0) : null));
      let h = f ? p(e, 0) : null,
        g = u.refined ? p(e, 0) : null,
        _ = null;
      if (m && this.measuredEnvScale) {
        let t = this.measuredEnvControl,
          n = Y(e, O(), `none`);
        if (
          ((_ = n),
          this.drive.connect(n),
          s(n, this.measuredEnvFilter, this.measuredEnvScale, t),
          h && this.dynamicEnvScale)
        ) {
          let t = u.recoveryProfile,
            r = Math.max(0, Math.min(1, t.envelopeSlowShare)),
            i = l(e, `lowpass`, t.postEnvelopeHz, -3),
            a = l(e, `lowpass`, t.envelopeSlowHz, -3),
            o = p(e, 1 - r),
            c = p(e, r);
          s(n, i, o, this.dynamicEnvScale);
          let d = e.createDelay(0.05);
          ((d.delayTime.value = t.envelopeSlowDelayMs / 1e3), s(n, a, d, c, this.dynamicEnvScale));
          let f = Y(e, B(t), `none`);
          if (
            ((this.recovery = { fast: i, slow: a, fastGain: o, slowGain: c, delay: d, control: f }),
            this.dynamicEnvScale.connect(f),
            f.connect(h.gain),
            g)
          ) {
            let n = p(e, 0);
            (i.connect(n), s(this.measuredEnvFilter, p(e, -1), n));
            let r = Y(e, V(t), `none`);
            (n.connect(r), r.connect(g.gain), (this.attack = { scale: n, control: r }));
          }
        }
        t.connect(m.gain);
      }
      ((this.rec = o ? { boost1: p(e, 1), boost2: p(e, 1), dry: p(e, 1), out: p(e, 1) } : null),
        (this.preHp = l(e, `highpass`, 150, -3)),
        (this.hump = l(e, `peaking`, 800, 0.8, 0)),
        (this.pre1 = p(e, 1)),
        (this.stage1 = Y(e, null, Q.stage1)));
      let v = l(e, `highpass`, 40, -3);
      ((this.interLp = l(e, `lowpass`, 6e3, -3)),
        (this.singingPrePresence = u.singing
          ? l(e, `highshelf`, u.singingProfile.presenceHz, 0, 0)
          : null),
        (this.pre2 = p(e, 1)),
        (this.stage2 = Y(e, null, Q.stage2)));
      let y = l(e, `highpass`, 20, -3);
      ((this.tone = l(e, `highshelf`, 2e3, 0, 0)),
        (this.level = p(e, 0.2)),
        u.british &&
          this.britishEq.push(
            l(e, `peaking`, u.profile.bodyHz, 0.8, 0),
            l(e, `peaking`, u.profile.hollowHz, 0.8, 0),
            l(e, `highshelf`, u.profile.presenceHz, 0, 0),
          ),
        (this.cabIn = p(e, 1)),
        (this.cabOut = p(e, 1)));
      let b = J(e, n(e.sampleRate));
      if (
        ((this.genCab = b),
        (this.originalCab = b.buffer),
        (this.canMeasure = d),
        (this.density = u.edge
          ? { pre: p(e, 1), shaper: Y(e, null, `none`), post: p(e, 1) }
          : null),
        (this.bloom =
          u.bloom && this.density && _
            ? new ye(e, this.density.shaper, this.density.post, _)
            : null),
        xe)
      ) {
        let n = J(e, t(e.sampleRate, 1024, r)),
          i = e.createBuffer(1, 1, e.sampleRate);
        ((i.getChannelData(0)[0] = 1), (this.top = { node: n, on: n.buffer, pass: i }));
      } else this.top = null;
      let x = [
          this.cabIn,
          ...(this.genGate ? [this.genGate] : []),
          b,
          p(e, 10 ** (Ce / 20)),
          ...(this.density ? [this.density.pre, this.density.shaper, this.density.post] : []),
          ...(this.top ? [this.top.node] : []),
          this.cabOut,
        ],
        S = p(e, +!Q.gate);
      for (let t = 0; t < 6; t++) this.post.push(l(e, `peaking`, 1e3, 1, 0));
      s(
        i,
        this.drive,
        this.preHp,
        this.hump,
        ...(m ? [m] : []),
        this.pre1,
        ...(this.rec ? [this.rec.boost1] : []),
        this.stage1,
        v,
        this.interLp,
        ...this.labInterstage,
        ...(this.singingPrePresence ? [this.singingPrePresence] : []),
        this.pre2,
        ...(this.rec ? [this.rec.boost2] : []),
        this.stage2,
        ...(h ? [h] : []),
        ...(g ? [g] : []),
        y,
        ...this.britishEq,
        this.tone,
        this.level,
        ...x,
        ...this.labCabinet,
        ...this.post,
        ...(this.rec ? [this.rec.dry, this.rec.out] : []),
        S,
        this.output,
      );
      let C = [Y(e, O(), `none`), l(e, `lowpass`, 100, -3), p(e, 400), Y(e, oe(), `none`)];
      (Q.gate && (s(this.input, ...C), C[C.length - 1].connect(S.gain)), (this.namIn = p(e, 0)));
    }
    namWanted(e) {
      return !1;
    }
    get settled() {
      return this.ready.then(() => this.namWanted(this.current));
    }
    get ready() {
      return this.labReady.then(() => this.namReady);
    }
    async labChanged() {}
    async loadNam() {}
    namLevels(e, t) {
      if (e.type === `off`) return;
      let { stage: n, mod: r, level: i } = this.nam,
        a = { dist: r.DEFAULT_DIST, od: r.DEFAULT_OD, inDb: 0 },
        o = r.modelFor(e.type, a),
        s = r.namKnob(e.type, e.gain) + this.offset;
      (this.set(n.input.gain, r.namTrim(o, e.type, s, a), t),
        this.set(
          i.gain,
          Math.max(0, Math.min(1, e.level)) *
            r.namMakeup(o, e.type, s) *
            r.namKnobLevel(e.type, e.gain) *
            this.levelOffset,
          t,
        ));
    }
    applyNam(e) {
      (this.swapTimer !== null && (clearTimeout(this.swapTimer), (this.swapTimer = null)),
        this.useMeasuredCab(!1),
        this.top &&
          this.top.node.buffer !== this.top.pass &&
          (this.top.node.buffer = this.top.pass));
      let { stage: t, mod: n, tone: r, level: i, toCab: a, pastCab: o, direct: s } = this.nam,
        c = { dist: n.DEFAULT_DIST, od: n.DEFAULT_OD, inDb: 0 },
        l = this.ctx.currentTime;
      if (
        ((this.current = { ...e }),
        this.set(this.drive.gain, 0, l, Z),
        e.type,
        this.set(s.gain, 0, l, Z),
        e.type === `off`)
      ) {
        ((this.namReady = Promise.resolve()),
          t.rest(),
          this.set(this.clean.gain, 1, l, Z),
          this.set(this.namIn.gain, 0, l, Z),
          (this.first = !1));
        return;
      }
      let u = n.modelFor(e.type, c);
      this.namReady = t.use(u);
      let d = n.NAM_MODELS[u].fullRig;
      (this.namLevels(e, l),
        this.set(r.gain, D(e.tone), l),
        this.set(a.gain, +!d, l, Z),
        this.set(o.gain, +!!d, l, Z),
        this.set(this.clean.gain, 0, l, Z),
        this.set(this.namIn.gain, 1, l, Z),
        (this.first = !1));
    }
    curve(e, t) {
      let n = this.builtin,
        r = `${n.id}:${e}:${t}`,
        i = this.curves.get(r);
      return (
        i ||
          ((i =
            n.british && e === `overdrive`
              ? n.singing
                ? he(t, n.singingProfile)
                : n.measured
                  ? fe(t, n.measuredProfile)
                  : le(t)
              : x(e, t)),
          this.curves.set(r, i)),
        i
      );
    }
    set(e, t, n, r = X) {
      this.first
        ? (e.value = t)
        : (this.dropAhead && e.cancelScheduledValues(n), e.setTargetAtTime(t, n, r));
    }
    dropAhead = !1;
    gainRamps = new Map();
    rampGain(e, t, n, r, i) {
      if (this.first) {
        e.value = t;
        return;
      }
      let a = this.gainRamps.get(e);
      (a || ((a = new ve(e)), this.gainRamps.set(e, a)), a.set(t, n, r, i, this.ctx.currentTime));
    }
    clearGainRamps() {
      if (this.gainRamps.size) {
        let e = [
          this.tone.gain,
          this.measuredEnvScale?.gain,
          this.preHp.frequency,
          this.britishEq[2]?.frequency,
          this.britishEq[2]?.gain,
        ];
        for (let t of e) t && i(t, this.ctx.currentTime);
      }
      for (let e of this.gainRamps.values()) e.cancel(this.ctx.currentTime);
      this.gainRamps.clear();
    }
    useMeasuredCab(e) {
      e || this.clearGainRamps();
      let t = (e && this.measuredCab) || this.originalCab;
      this.genCab.buffer !== t && (this.genCab.buffer = t);
      let n = e && this.builtin.edge ? this.densityCurve : null,
        r = e && this.builtin.edge && !!n;
      (this.bloom?.setEnabled(r && this.builtin.bloom, this.ctx.currentTime),
        this.density &&
          (r !== this.densityOn || this.voicedBuiltin !== this.builtin.id) &&
          ((this.densityOn = r),
          (this.density.shaper.curve = r ? n : null),
          (this.density.shaper.oversample = r ? `2x` : `none`),
          r ||
            (this.density.pre.gain.setValueAtTime(1, this.ctx.currentTime),
            this.density.post.gain.setValueAtTime(1, this.ctx.currentTime))));
    }
    voice(e, t) {
      this.clearGainRamps();
      let n = this.builtin;
      if (
        (this.useMeasuredCab(n.measured && e === `overdrive`),
        this.measuredEnvScale &&
          this.measuredEnvScale.gain.setValueAtTime(n.measured && e === `overdrive` ? 8 : 0, t),
        this.measuredEnvControl &&
          this.voicedBuiltin !== n.id &&
          (this.measuredEnvControl.curve = M(n.measuredProfile)),
        this.measuredEnvFilter?.frequency.setValueAtTime(n.measuredProfile.envelopeHz, t),
        this.dynamicEnvScale &&
          this.dynamicEnvScale.gain.setValueAtTime(n.dynamic && e === `overdrive` ? 8 : 0, t),
        this.attack?.scale.gain.setValueAtTime(n.refined && e === `overdrive` ? 8 : 0, t),
        this.attack &&
          this.voicedBuiltin !== n.id &&
          (this.attack.control.curve = V(n.recoveryProfile)),
        this.recovery && this.voicedBuiltin !== n.id)
      ) {
        let e = n.recoveryProfile,
          r = this.recovery,
          i = Math.max(0, Math.min(1, e.envelopeSlowShare));
        (r.fast.frequency.setValueAtTime(e.postEnvelopeHz, t),
          r.slow.frequency.setValueAtTime(e.envelopeSlowHz, t),
          r.fastGain.gain.setValueAtTime(1 - i, t),
          r.slowGain.gain.setValueAtTime(i, t),
          r.delay.delayTime.setValueAtTime(e.envelopeSlowDelayMs / 1e3, t),
          (r.control.curve = B(e)));
      }
      let r = n.british && e === `overdrive`,
        i = r ? n.profile : g[e],
        a = n.singing && e === `overdrive` ? n.singingProfile.prePresenceDb : 0;
      (this.singingPrePresence?.frequency.setValueAtTime(n.singingProfile.presenceHz, t),
        this.singingPrePresence?.gain.setValueAtTime(a, t));
      let o = r ? [n.profile.bodyDb, n.profile.hollowDb, n.profile.presenceDb - a] : [0, 0, 0],
        s = [n.profile.bodyHz, n.profile.hollowHz, n.profile.presenceHz];
      (this.britishEq.forEach((e, n) => {
        (e.frequency.setValueAtTime(s[n], t), e.gain.setValueAtTime(o[n], t));
      }),
        (this.stage1.curve = this.curve(e, 1)),
        (this.stage2.curve = this.curve(e, 2)),
        this.preHp.frequency.setValueAtTime(i.preHpHz, t),
        this.hump.frequency.setValueAtTime(i.humpHz, t),
        this.hump.gain.setValueAtTime(i.humpDb, t),
        this.interLp.frequency.setValueAtTime(Se || i.interLpHz, t),
        (this.voiced = e),
        (this.voicedBuiltin = n.id));
    }
    setLevels(e, t, n) {
      let r = this.builtin,
        a = t === `overdrive` && !De,
        o = ee(t, e.gain) + this.offset,
        s = r.driven && t === `overdrive` ? de(o) : null,
        { gain: c, levelDb: l } = s ?? (a ? E(o) : { gain: e.gain + this.offset, levelDb: 0 }),
        u = r.british && t === `overdrive`,
        { pre1: d, pre2: f } = u
          ? r.measured
            ? pe(c, r.measuredProfile, s?.extraDriveDb ?? 0)
            : ue(c)
          : y(t, c),
        p = r.bloom && t === `overdrive` && !0;
      p
        ? (this.rampGain(this.pre1.gain, d, n, 0, 0.06),
          this.rampGain(this.pre2.gain, f, n, $[this.stage1.oversample], 0.06))
        : (this.set(this.pre1.gain, d, n), this.set(this.pre2.gain, f, n));
      let m = (e, t) => {
        (p && !this.first && i(e, n), this.set(e, t, n));
      };
      if ((m(this.tone.gain, D(e.tone)), p)) {
        let e = _e(
          o,
          r.profile.presenceHz,
          r.profile.presenceDb - r.singingProfile.prePresenceDb,
          r.profile.preHpHz,
        );
        (this.measuredEnvScale && m(this.measuredEnvScale.gain, 8 * e.envelopeScale),
          m(this.preHp.frequency, e.preHpHz));
        let t = this.britishEq[2];
        t && (m(t.frequency, e.presenceHz), m(t.gain, e.presenceDb));
      }
      let h = a ? 10 ** (l / 20) * ne(t, e.gain) : 1,
        g = u ? 10 ** (r.profile.outputDb / 20) : 1,
        _ = Math.max(0, Math.min(1, e.level)) * S(t, c) * h * this.levelOffset * g,
        v = _ > (this.gainRamps.get(this.level.gain)?.valueAt(n) ?? this.level.gain.value),
        b = $[this.stage1.oversample] + (v ? 2 * $[this.stage2.oversample] : 0),
        x = v ? 0.069 : 0.045;
      if (
        (p ? this.rampGain(this.level.gain, _, n, b, x) : this.set(this.level.gain, _, n),
        this.densityOn && this.density)
      ) {
        let e = 1 / (Math.max(0.001, _) * 8),
          t = _ * 8 * 10 ** ((r.texture ? W : r.bloom ? U : R).densityMakeupDb / 20);
        p
          ? (this.rampGain(this.density.pre.gain, e, n, b, x),
            this.rampGain(this.density.post.gain, t, n, b + $[this.density.shaper.oversample], x))
          : (this.set(this.density.pre.gain, e, n), this.set(this.density.post.gain, t, n));
      }
    }
    setDriveOffset(e, t, n = 0) {
      let r = 10 ** (n / 20);
      if (e === this.offset && r === this.levelOffset) return;
      ((this.offset = e), (this.levelOffset = r));
      let i = this.current;
      if (i.type === `off`) return;
      let a = this.ctx.currentTime;
      this.dropAhead = t <= a;
      try {
        this.namWanted(i)
          ? this.namLevels(i, Math.max(t, a))
          : this.voiced === i.type &&
            this.voicedBuiltin === this.builtin.id &&
            this.setLevels(i, i.type, Math.max(t, a));
      } finally {
        this.dropAhead = !1;
      }
    }
    setRig(e) {
      (be && (e = void 0), (this.rig = e));
      let n = this.rec && this.recOn !== null ? f(e).get(this.recOn) : void 0,
        r = n?.guitarTone ?? e?.guitarTone;
      (this.guitarTone.frequency.cancelScheduledValues(this.ctx.currentTime),
        r === void 0 || r >= 0.999
          ? ((this.guitarTone.type = `allpass`), (this.guitarTone.frequency.value = 2e4))
          : ((this.guitarTone.type = `lowpass`),
            (this.guitarTone.frequency.value = 1e3 * 20 ** Math.max(0, r)),
            (this.guitarTone.Q.value = K)));
      let i = e?.post ?? [],
        o = i.findIndex((e) => e.type === `lowpass`);
      if (
        (this.post.forEach((e, t) => {
          e.frequency.cancelScheduledValues(this.ctx.currentTime);
          let r = i[t];
          if (!r) {
            ((e.type = `peaking`), (e.gain.value = 0));
            return;
          }
          ((e.type = r.type), (e.frequency.value = n && t === o ? n.highCutHz : r.hz));
          let a = r.q ?? 0.707;
          ((e.Q.value = r.type === `lowpass` || r.type === `highpass` ? 20 * Math.log10(a) : a),
            (e.gain.value = r.db ?? 0));
        }),
        this.applyLabVoicing(this.current),
        this.rec)
      ) {
        this.recSounds = f(e);
        let n = this.post[this.post.length - 1];
        for (let [e, t] of this.recCurves)
          this.recSounds.has(e) ||
            (n.disconnect(t.send),
            t.send.disconnect(),
            t.fir.disconnect(),
            t.wet.disconnect(),
            this.recCurves.delete(e));
        for (let [e, r] of this.recSounds) {
          let i = this.recCurves.get(e);
          i ||
            ((i = {
              send: p(this.ctx, 0),
              fir: this.ctx.createConvolver(),
              wet: p(this.ctx, 0),
              curve: ``,
              fed: !1,
            }),
            (i.fir.normalize = !1),
            s(n, i.send, i.fir, i.wet, this.rec.out),
            this.recCurves.set(e, i));
          let o = `${r.curveDb.join(`,`)}|${r.lowFallDb ?? ``}|${r.topDb?.join(`,`) ?? ``}|${r.lowDb?.join(`,`) ?? ``}`;
          if (o !== i.curve) {
            let e = this.ctx.createBuffer(1, 4096, this.ctx.sampleRate);
            (e.copyToChannel(
              t(this.ctx.sampleRate, 4096, a(r.curveDb, r.lowFallDb, r.topDb, r.lowDb)),
              0,
            ),
              (i.fir.buffer = e),
              (i.curve = o));
          }
        }
        this.setRecord(this.recOn, this.ctx.currentTime);
      }
    }
    setRecord(t, n) {
      this.recOn = t;
      let r = this.rec;
      if (!r) return;
      let i = t === null ? void 0 : this.recSounds.get(t),
        a = Math.max(n, this.ctx.currentTime),
        o = (e, t) => {
          (e.cancelScheduledValues(a), e.setTargetAtTime(t, a, 0.012));
        },
        s = i ? c(this.current.gain, i.atDrive) : 0;
      (o(r.boost1.gain, i ? e(i.extraDriveDb[0] * s) : 1),
        o(r.boost2.gain, i ? e(i.extraDriveDb[1] * s) : 1),
        o(r.dry.gain, +!i));
      let l = this.ctx.currentTime;
      for (let [n, r] of this.recCurves) {
        let c = !!i && n === t;
        o(r.wet.gain, c ? e(i.levelDb + (m(i) ? we * (1 - s) ** 2 : 0)) : 0);
        let u = c || n === this.recWarm;
        u !== r.fed && ((r.fed = u), d(r.send.gain, u, l, a));
      }
      let u = i?.guitarTone ?? this.rig?.guitarTone,
        f = u === void 0 || u >= 0.999;
      (!f || this.guitarTone.type === `lowpass`) &&
        (this.guitarTone.type !== `lowpass` &&
          ((this.guitarTone.type = `lowpass`), (this.guitarTone.Q.value = K)),
        o(this.guitarTone.frequency, f ? this.ctx.sampleRate / 2 : 1e3 * 20 ** Math.max(0, u)));
      let p = this.rig?.post ?? [],
        h = p.findIndex((e) => e.type === `lowpass`);
      h >= 0 && this.post[h] && o(this.post[h].frequency, i ? i.highCutHz : p[h].hz);
    }
    warmRecord(e, t = !1) {
      e !== this.recWarm &&
        ((this.recWarm = e), t || this.setRecord(this.recOn, this.ctx.currentTime));
    }
    applyLabVoicing(e) {}
    apply(e) {
      if ((this.applyLabVoicing(e), this.namWanted(e))) return this.applyNam(e);
      this.top && this.top.node.buffer !== this.top.on && (this.top.node.buffer = this.top.on);
      let t = this.ctx.currentTime;
      this.nam &&
        ((this.namReady = Promise.resolve()),
        this.nam.stage.rest(),
        this.set(this.namIn.gain, 0, t, Z),
        this.set(this.nam.toCab.gain, 0, t, Z),
        this.set(this.nam.pastCab.gain, 0, t, Z),
        this.set(this.nam.direct.gain, 0, t, Z));
      let n = this.current;
      if (
        ((this.current = { ...e }),
        this.rec && this.recOn !== null && this.setRecord(this.recOn, t),
        this.set(this.squeakIn.gain, e.type === `off` ? 1 : 10 ** (Te / 20), t, Z),
        e.type === `off`)
      ) {
        (this.clearGainRamps(),
          this.bloom?.setEnabled(!1, t),
          this.set(this.clean.gain, 1, t, Z),
          this.set(this.drive.gain, 0, t, Z),
          (this.first = !1));
        return;
      }
      let r = e.type,
        i = this.voiced !== r || this.voicedBuiltin !== this.builtin.id;
      if (i && this.voiced !== null && n.type !== `off` && !this.first) {
        (this.drive.gain.setTargetAtTime(0, t, Z),
          this.set(this.clean.gain, 0, t, Z),
          this.swapTimer !== null && clearTimeout(this.swapTimer),
          (this.swapTimer = setTimeout(() => {
            this.swapTimer = null;
            let e = this.ctx.currentTime,
              t = this.current;
            t.type === `off` ||
              this.namWanted(t) ||
              (this.voice(t.type, e),
              this.setLevels(t, t.type, e),
              this.drive.gain.setTargetAtTime(1, e, Z));
          }, 40)),
          (this.first = !1));
        return;
      }
      (this.useMeasuredCab(this.builtin.measured && r === `overdrive`),
        i && this.voice(r, t),
        this.setLevels(e, r, t),
        this.set(this.clean.gain, 0, t, Z),
        this.swapTimer === null && this.set(this.drive.gain, 1, t, Z),
        (this.first = !1));
    }
    noiseTrim(e) {
      let t = this.current;
      return ae(t.type, t.gain, e);
    }
    squeakInput() {
      return this.squeakIn;
    }
    liftShare() {
      let e = this.current;
      return e.type === `off` ? 1 : se(e.type, e.gain);
    }
    latencySec() {
      return this.current.type === `off` || this.namWanted(this.current)
        ? 0
        : $[Q.stage1] + $[Q.stage2] + (this.densityOn ? $[`2x`] : 0);
    }
  };
export { Ae as ElectricAmp };
