const e = 0.02585,
  t = 1e-14,
  n = /* @__PURE__ */ new Map(),
  r = [
    4.691718891717723, 8.654121691085987, 3.4374570941777782, 3.4374570941777782,
    0.6829377915599963, 4.744714996108785, 0.07193661048746325, 0.6834027579567743,
    0.6833981563999911, 0, 0, 4.446256417392273, 8.618989046934507, 3.816459713180821,
  ],
  i = [
    [0, -1, 22e5],
    [0, 1, 18e5],
    [1, -1, 1e3],
    [2, -1, 1e4],
    [2, 3, 68e3],
    [4, 8, 1500],
    [5, -1, 22e3],
    [6, -1, 390],
    [5, 11, 47e4],
    [5, 7, 47e4],
    [7, 8, 33e3],
    [7, -1, 82e3],
    [12, -1, 1e3],
    [13, -1, 1e4],
    [9, -1, 1e6],
  ],
  a = [
    [0, -2, 1e-8],
    [0, -1, 22e-12],
    [3, 4, 1e-8],
    [8, 13, 1e-8],
    [7, -1, 47e-7],
    [10, 11, 22e-8],
    [5, 9, 22e-8],
  ],
  o = (e, t) => Array.from({ length: e }, () => Array(t).fill(0));
function s(e, t) {
  let n = Array(14).fill(0);
  return (e >= 0 && (n[e] = 1), t >= 0 && (n[t] = -1), n);
}
function c(e, t, n, r) {
  for (let i = 0; i < 14; i++) for (let a = 0; a < 14; a++) e[i][a] = e[i][a] + r * t[i] * n[a];
}
function l(e, t) {
  return e.map((e) => t[0].map((n, r) => e.reduce((e, n, i) => e + n * t[i][r], 0)));
}
function u(e) {
  let t = e.map((e, t) => [...e, ...e.map((e, n) => +(t === n))]);
  for (let e = 0; e < 14; e++) {
    let n = e;
    for (let r = e + 1; r < 14; r++) Math.abs(t[r][e]) > Math.abs(t[n][e]) && (n = r);
    [t[e], t[n]] = [t[n], t[e]];
    let r = t[e][e];
    if (Math.abs(r) < 1e-20) throw Error(`Singular wah circuit`);
    for (let n = 0; n < 28; n++) t[e][n] = t[e][n] / r;
    for (let n = 0; n < 14; n++)
      if (n !== e) {
        let r = t[n][e];
        for (let i = 0; i < 28; i++) t[n][i] = t[n][i] - r * t[e][i];
      }
  }
  return t.map((e) => e.slice(14));
}
function d(e) {
  return 0.99 * 10 ** (-2 * Math.max(0, Math.min(1, Number.isFinite(e) ? e : 0.5)));
}
var f = class {
  sampleRate;
  position = 0.5;
  failures = 0;
  iterations = 0;
  z = /* @__PURE__ */ new Float64Array(9);
  u = /* @__PURE__ */ new Float64Array(4);
  f = /* @__PURE__ */ new Float64Array(4);
  df = /* @__PURE__ */ new Float64Array(4);
  rhs = /* @__PURE__ */ new Float64Array(4);
  work = /* @__PURE__ */ new Float64Array(20);
  junctions = [];
  scatter = o(14, 4);
  dcCurrent = /* @__PURE__ */ new Float64Array(4);
  dcVoltage = /* @__PURE__ */ new Float64Array(4);
  g = /* @__PURE__ */ new Float64Array(8);
  t = /* @__PURE__ */ new Float64Array(36);
  k = /* @__PURE__ */ new Float64Array(16);
  stateU = /* @__PURE__ */ new Float64Array(72);
  stateW = /* @__PURE__ */ new Float64Array(32);
  outU = /* @__PURE__ */ new Float64Array(9);
  outW = /* @__PURE__ */ new Float64Array(4);
  maps = [this.t, this.k, this.stateU, this.stateW, this.outU, this.outW];
  sweepTable;
  constructor(n, i = 0.5) {
    if (!Number.isFinite(n) || n < 8e3) throw Error(`Invalid circuit sample rate`);
    this.sampleRate = n;
    for (let [n, i, a] of [
      [4, 5, 6],
      [11, 12, 13],
    ]) {
      let o = s(n, a),
        c = s(n, i),
        l = s(i, a);
      for (let [n, i] of [
        [o, o.map((e, t) => e / 600 + l[t])],
        [c, c.map((e, t) => e / 4 - l[t])],
      ]) {
        let a = this.junctions.length;
        this.junctions.push(n);
        for (let e = 0; e < 14; e++) this.scatter[e][a] = i[e];
        ((this.dcVoltage[a] = n.reduce((e, t, n) => e + t * r[n], 0)),
          (this.dcCurrent[a] = t * Math.exp(this.dcVoltage[a] / e)));
      }
    }
    this.configure(i);
  }
  configure(n) {
    this.position = Math.max(0, Math.min(1, Number.isFinite(n) ? n : 0.5));
    let f = d(this.position),
      p = o(14, 14),
      m = o(14, 9);
    for (let [e, t, n] of [...i, [9, 10, 1e5 * (1 - f)], [10, -1, 1e5 * f]]) {
      let r = s(e, t);
      c(p, r, r, 1 / n);
    }
    let h = s(0, 2),
      g = s(0, 1),
      _ = s(1, 2);
    for (let [n, i] of [
      [h, h.map((e, t) => e / 5e3 + _[t])],
      [g, g.map((e, t) => e / 4 - _[t])],
    ]) {
      let a = n.reduce((e, t, n) => e + t * r[n], 0);
      c(p, i, n, (t * Math.exp(a / (2 * e))) / (2 * e));
    }
    let v = [];
    for (let e = 0; e < 8; e++) {
      let [t, n, r] = e < 7 ? a[e] : [7, 8, 0.5],
        i = s(t, n);
      v.push(i);
      let o = e < 7 ? 2 * this.sampleRate * r : 1 / (15 + 2 * this.sampleRate * r);
      ((this.g[e] = o), c(p, i, i, o));
      for (let t = 0; t < 14; t++) m[t][e + 1] = -i[t];
      e === 0 && (m[0][0] = o);
    }
    let y = u(p),
      b = l(y, m),
      x = l(y, this.scatter);
    (this.t.set(l(this.junctions, b).flat()), this.k.set(l(this.junctions, x).flat()));
    let S = l(v, b);
    ((S[0][0] = S[0][0] - 1),
      this.stateU.set(S.flat()),
      this.stateW.set(l(v, x).flat()),
      this.outU.set(b[9]),
      this.outW.set(x[9]));
  }
  prepareSweep() {
    let e = n.get(this.sampleRate);
    if (!e) {
      e = [];
      let t = this.position;
      for (let t = 0; t <= 128; t++) {
        this.configure(t / 128);
        let n = new Float64Array(this.maps.reduce((e, t) => e + t.length, 0)),
          r = 0;
        for (let e of this.maps) (n.set(e, r), (r += e.length));
        e.push(n);
      }
      (this.configure(t), n.set(this.sampleRate, e));
    }
    this.sweepTable = e;
  }
  move(e) {
    if (!this.sweepTable) {
      this.configure(e);
      return;
    }
    this.position = Math.max(0, Math.min(1, Number.isFinite(e) ? e : 0.5));
    let t = this.position * 128,
      n = Math.min(127, Math.floor(t)),
      r = t - n,
      i = this.sweepTable[n],
      a = this.sweepTable[n + 1],
      o = 0;
    for (let e of this.maps)
      for (let t = 0; t < e.length; t++, o++) e[t] = i[o] + (a[o] - i[o]) * r;
  }
  reset() {
    (this.z.fill(0), this.u.fill(0));
  }
  currents() {
    for (let n = 0; n < 4; n++) {
      let r = this.u[n] / e,
        i = Math.max(-60, Math.min(35, this.dcVoltage[n] / e + r)),
        a = t * Math.exp(i);
      ((this.f[n] = Math.abs(r) < 0.1 ? this.dcCurrent[n] * Math.expm1(r) : a - this.dcCurrent[n]),
        (this.df[n] = a / e));
    }
  }
  tick(e) {
    this.z[0] = Number.isFinite(e) ? e : 0;
    for (let e = 0; e < 4; e++) {
      let t = 0;
      for (let n = 0; n < 9; n++) t += this.t[e * 9 + n] * this.z[n];
      this.rhs[e] = t;
    }
    let t = !1;
    for (let e = 0; e < 48; e++) {
      (this.iterations++, this.currents());
      let e = 0;
      for (let t = 0; t < 4; t++) {
        let n = this.u[t] - this.rhs[t];
        for (let e = 0; e < 4; e++) {
          let r = this.k[t * 4 + e];
          ((n += r * this.f[e]), (this.work[t * 5 + e] = +(t === e) + r * this.df[e]));
        }
        ((this.work[t * 5 + 4] = n), (e = Math.max(e, Math.abs(n))));
      }
      if (e < 1e-12) {
        t = !0;
        break;
      }
      for (let e = 0; e < 4; e++) {
        let t = e;
        for (let n = e + 1; n < 4; n++)
          Math.abs(this.work[n * 5 + e]) > Math.abs(this.work[t * 5 + e]) && (t = n);
        if (t !== e)
          for (let n = e; n <= 4; n++) {
            let r = this.work[e * 5 + n];
            ((this.work[e * 5 + n] = this.work[t * 5 + n]), (this.work[t * 5 + n] = r));
          }
        let n = this.work[e * 5 + e];
        for (let t = e + 1; t < 4; t++) {
          let r = this.work[t * 5 + e] / n;
          for (let n = e + 1; n <= 4; n++)
            this.work[t * 5 + n] = this.work[t * 5 + n] - r * this.work[e * 5 + n];
        }
      }
      let n = 0;
      for (let e = 3; e >= 0; e--) {
        let t = this.work[e * 5 + 4];
        for (let n = e + 1; n < 4; n++) t -= this.work[e * 5 + n] * this.work[n * 5 + 4];
        ((t /= this.work[e * 5 + e]),
          (this.work[e * 5 + 4] = t),
          this.dcVoltage[e] + this.u[e] - t > 0.2 && (n = Math.max(n, Math.abs(t))));
      }
      let r = n > 0.15 ? 0.15 / n : 1;
      for (let e = 0; e < 4; e++) this.u[e] = this.u[e] - r * this.work[e * 5 + 4];
    }
    if ((this.currents(), !t)) {
      let e = 0;
      for (let t = 0; t < 4; t++) {
        let n = this.u[t] - this.rhs[t];
        for (let e = 0; e < 4; e++) n += this.k[t * 4 + e] * this.f[e];
        e = Math.max(e, Math.abs(n));
      }
      e >= 1e-10 && this.failures++;
    }
    let n = 0;
    for (let e = 0; e < 9; e++) n += this.outU[e] * this.z[e];
    for (let e = 0; e < 4; e++) n -= this.outW[e] * this.f[e];
    let r = this.history(0),
      i = this.history(1),
      a = this.history(2),
      o = this.history(3),
      s = this.history(4),
      c = this.history(5),
      l = this.history(6),
      u = this.history(7);
    return (
      (this.z[1] = r),
      (this.z[2] = i),
      (this.z[3] = a),
      (this.z[4] = o),
      (this.z[5] = s),
      (this.z[6] = c),
      (this.z[7] = l),
      (this.z[8] = u),
      !Number.isFinite(n) || Math.abs(n) > 100 ? (this.failures++, this.reset(), 0) : n
    );
  }
  history(e) {
    let t = 0;
    for (let n = 0; n < 9; n++) t += this.stateU[e * 9 + n] * this.z[n];
    for (let n = 0; n < 4; n++) t -= this.stateW[e * 4 + n] * this.f[n];
    let n = this.g[e],
      r = this.z[e + 1];
    return e < 7 ? -2 * n * t - r : 2 * n * (1 - 15 * n) * t + (1 - 30 * n) * r;
  }
};
function p() {
  let e = /* @__PURE__ */ new Float64Array(33),
    t = 0;
  for (let n = 0; n < 33; n++) {
    let r = n - 16;
    ((e[n] =
      (r === 0 ? 0.5 : Math.sin(Math.PI * 0.5 * r) / (Math.PI * r)) *
      (0.42 - 0.5 * Math.cos((2 * Math.PI * n) / 32) + 0.08 * Math.cos((4 * Math.PI * n) / 32))),
      (t += e[n]));
  }
  return e.map((e) => e / t);
}
p();
function m(e, t = 0.5) {
  return new f(e, t);
}
const h = 0.025;
var g = class extends AudioWorkletProcessor {
  circuit = m(sampleRate);
  wasActive = !1;
  position = 0.5;
  step = 1 - Math.exp(-128 / (sampleRate * h));
  static get parameterDescriptors() {
    return [
      { name: `active`, defaultValue: 0, minValue: 0, maxValue: 1, automationRate: `k-rate` },
      { name: `position`, defaultValue: 0.5, minValue: 0, maxValue: 1, automationRate: `k-rate` },
    ];
  }
  constructor() {
    (super(), this.circuit.prepareSweep());
  }
  process(e, t, n) {
    let r = t[0]?.[0];
    if (!r) return !0;
    if (n.active[0] <= 0.5) return (r.fill(0), (this.wasActive = !1), !0);
    let i = n.position[0];
    ((this.wasActive ||=
      (this.circuit.reset(), (this.position = i), this.circuit.move(this.position), !0)),
      (this.position +=
        (i - this.position) *
        (r.length === 128 ? this.step : 1 - Math.exp(-r.length / (sampleRate * h)))),
      Math.abs(this.position - this.circuit.position) > 1e-5 && this.circuit.move(this.position));
    let a = e[0]?.[0];
    if (a) for (let e = 0; e < r.length; e++) r[e] = this.circuit.tick(a[e]);
    else for (let e = 0; e < r.length; e++) r[e] = this.circuit.tick(0);
    return !0;
  }
};
registerProcessor(`wah-circuit`, g);
