const e = 4095;
function t(e) {
  return 0.35 + 0.55 * Math.min(1, Math.max(0, e));
}
function n(e, t, n) {
  let r = e / t - (1 - n) / n;
  return Math.min(4092, Math.max(2, r));
}
function r(e, t) {
  let n = 10 ** (-3 / (Math.max(0.05, t) * e));
  return Math.min(0.99995, n);
}
function i(e, t) {
  return Math.exp(-1 / (Math.max(1e-4, t) * e));
}
function a() {
  return {
    buf: /* @__PURE__ */ new Float32Array(4096),
    w: 0,
    d: 100,
    dBase: 100,
    dTarget: 100,
    glide: 0,
    a: 0.5,
    lp: 0,
    g: 0.99,
    env: 0,
    envTarget: 0,
    envCoef: 0,
    active: !1,
    dying: !1,
    age: 0,
    maxAge: 0,
    vib: 0,
    vibOn: !1,
  };
}
var o = class extends AudioWorkletProcessor {
  slots = [];
  cur = [0, 0, 0, 0, 0, 0];
  pending = [];
  due = [];
  seed = 22222;
  vibPhase = 0;
  vibInc = (2 * Math.PI * 5.5) / sampleRate;
  constructor(e) {
    super(e);
    for (let e = 0; e < 12; e++) this.slots.push(a());
    this.port.onmessage = (e) => {
      this.pending.push(e.data);
    };
  }
  rand() {
    let e = this.seed;
    return (
      (e ^= e << 13),
      (e ^= e >>> 17),
      (e ^= e << 5),
      (this.seed = e >>> 0),
      this.seed / 4294967296
    );
  }
  slotOf(e) {
    return this.slots[e * 2 + (this.cur[e] ?? 0)];
  }
  apply(e) {
    if (!(e.s < 0 || e.s > 5)) {
      if (e.t === `pluck`) {
        let t = this.slotOf(e.s);
        (t.active && ((t.envTarget = 0), (t.envCoef = i(sampleRate, 0.0017)), (t.dying = !0)),
          (this.cur[e.s] = (this.cur[e.s] ?? 0) ^ 1),
          this.pluck(this.slotOf(e.s), e));
      } else if (e.t === `damp`) {
        let t = this.slotOf(e.s);
        if (!t.active) return;
        ((t.envTarget = 0), (t.envCoef = i(sampleRate, e.tc)), (t.dying = !0));
      } else if (e.t === `bend`) {
        let t = this.slotOf(e.s);
        ((t.dTarget = t.dBase / e.ratio),
          (t.glide = e.glide > 0 ? i(sampleRate, e.glide / 3) : 0),
          t.glide === 0 && (t.d = t.dTarget));
      } else this.slotOf(e.s).vibOn = e.on;
    }
  }
  pluck(a, o) {
    let s = Math.min(1, Math.max(0, o.vel));
    ((a.a = t(o.bright)),
      (a.d = a.dBase = a.dTarget = n(sampleRate, o.freq, a.a)),
      (a.g = r(o.freq, o.t60)),
      (a.glide = 0),
      (a.lp = 0),
      a.buf.fill(0));
    let c = Math.ceil(a.d) + 1,
      l = 0.15 + 0.8 * Math.min(1, Math.max(0, o.bright)),
      u = (o.legato ? 0.35 : 0.8) * (0.25 + 0.75 * s),
      d = 0,
      f = 0,
      p = (a.w - c) & e;
    for (let t = 0; t < c; t++) ((d += l * (this.rand() * 2 - 1 - d)), (a.buf[(p + t) & e] = d));
    let m = Math.max(1, Math.round(c * 0.13));
    for (let t = c - 1; t >= m; t--) {
      let n = (p + t) & e;
      a.buf[n] = a.buf[n] - a.buf[(p + t - m) & e];
    }
    for (let t = 0; t < c; t++) f += a.buf[(p + t) & e];
    f /= c;
    let h = 1e-6;
    for (let t = 0; t < c; t++) {
      let n = (p + t) & e,
        r = a.buf[n] - f;
      ((a.buf[n] = r), Math.abs(r) > h && (h = Math.abs(r)));
    }
    let g = u / h;
    for (let t = 0; t < c; t++) {
      let n = (p + t) & e;
      a.buf[n] = a.buf[n] * g;
    }
    ((a.env = +!o.legato),
      (a.envTarget = 1),
      (a.envCoef = i(sampleRate, o.legato ? 0.004 : 5e-4)),
      (a.active = !0),
      (a.dying = !1),
      (a.age = 0),
      (a.maxAge = Math.round(Math.max(0.2, o.t60) * 1.1 * sampleRate)));
  }
  render(t, n, r) {
    if (n >= r) return;
    let i = this.vibInc;
    for (let a = 0; a < 12; a++) {
      let o = this.slots[a];
      if (!o.active) continue;
      let s = o.buf,
        { w: c, d: l, lp: u, env: d } = o,
        { a: f, g: p, envTarget: m, envCoef: h, dTarget: g, glide: _ } = o,
        v = o.vib,
        y = +!!o.vibOn,
        b = this.vibPhase + n * i;
      for (let a = n; a < r; a++) {
        _ !== 0 && (l = g + (l - g) * _);
        let n = l;
        (v > 1e-4 || y) &&
          ((v += (y - v) * 5e-4), (n = l * (1 - 0.01155 * v * Math.sin(b))), (b += i));
        let r = c - n,
          o = Math.floor(r),
          x = r - o,
          S = s[o & e] * (1 - x) + s[(o + 1) & e] * x;
        ((u += f * (S - u)),
          (s[c] = u * p),
          (c = (c + 1) & e),
          (d = m + (d - m) * h),
          (t[a] = t[a] + S * d * 0.35));
      }
      ((o.w = c),
        (o.d = l),
        (o.lp = u),
        (o.env = d),
        (o.vib = v),
        (o.age += r - n),
        ((o.dying && d < 1e-4) || o.age > o.maxAge) && (o.active = !1));
    }
  }
  process(e, t) {
    let n = t[0]?.[0];
    if (!n) return !0;
    let r = n.length || 128,
      i = currentTime,
      a = this.due;
    a.length = 0;
    let o = this.pending,
      s = 0;
    for (let e = 0; e < o.length; e++) {
      let t = o[e];
      (t.when - i) * sampleRate < r ? a.push(t) : (o[s++] = t);
    }
    ((o.length = s), a.length > 1 && a.sort((e, t) => e.when - t.when));
    let c = 0;
    for (let e of a) {
      let t = Math.min(r, Math.max(0, Math.round((e.when - i) * sampleRate)));
      (this.render(n, c, t), (c = Math.max(c, t)), this.apply(e));
    }
    return (
      this.render(n, c, r),
      (this.vibPhase = (this.vibPhase + this.vibInc * r) % (2 * Math.PI)),
      !0
    );
  }
};
registerProcessor(`guitar-ks`, o);
