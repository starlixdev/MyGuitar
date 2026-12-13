import { Kt as e, qt as t } from './main-BBPtJzU8.js';
var n = `/MyGuitar/assets/ks.worklet-N_Pe7QBt.js`,
  r = class {
    ctx;
    node = null;
    noise = null;
    scrapes = new Map();
    scrapeResult = { buffer: null, rate: 1 };
    chuck = null;
    gains;
    constructor(e, t, r) {
      this.ctx = e;
      let i = (n) => {
          let i = e.createGain();
          return ((i.gain.value = +(r === n)), i.connect(t[n]), i);
        },
        a = i(`acoustic`),
        o = i(`electric`),
        s = i(`nylon`),
        c = i(`bass`);
      this.gains = { acoustic: a, nylon: s, electric: o, bass: c };
      let l = e.audioWorklet;
      if (!l) {
        console.warn(
          `[audio] AudioWorklet not available (needs a secure context); no fallback voice`,
        );
        return;
      }
      l.addModule(n)
        .then(() => {
          let t = new AudioWorkletNode(e, `guitar-ks`, {
            numberOfInputs: 0,
            numberOfOutputs: 1,
            outputChannelCount: [1],
          });
          (t.connect(a), t.connect(s), t.connect(o), t.connect(c), (this.node = t));
        })
        .catch((e) => console.warn(`[audio] fallback worklet failed to load:`, e));
    }
    burst(e, t, n, r) {
      let i = this.ctx;
      if (!this.noise) {
        let e = i.createBuffer(1, Math.round(i.sampleRate * 0.5), i.sampleRate),
          t = e.getChannelData(0);
        for (let e = 0; e < t.length; e++) t[e] = Math.random() * 2 - 1;
        this.noise = e;
      }
      let a = i.createBufferSource();
      a.buffer = this.noise;
      let o = i.createBiquadFilter();
      ((o.type = `bandpass`), (o.frequency.value = e), (o.Q.value = 1.4));
      let s = i.createGain(),
        c = s.gain;
      (c.setValueAtTime(0, n),
        c.linearRampToValueAtTime(t, n + 0.001),
        c.setTargetAtTime(0, n + 0.002, 0.012),
        a.connect(o),
        o.connect(s),
        s.connect(r),
        (a.onended = () => s.disconnect()),
        a.start(n, Math.random() * Math.max(0, this.noise.duration - 0.1)),
        a.stop(n + 0.09));
    }
    scrape(e) {
      let t = i[0];
      for (let n of i) Math.abs(Math.log(n / e)) < Math.abs(Math.log(t / e)) && (t = n);
      let n = this.scrapes.get(t);
      if (!n) {
        let e = s(this.ctx.sampleRate, t);
        ((n = this.ctx.createBuffer(1, e.length, this.ctx.sampleRate)),
          n.copyToChannel(e, 0),
          this.scrapes.set(t, n));
      }
      return (
        (this.scrapeResult.buffer = n),
        (this.scrapeResult.rate = Math.min(2, Math.max(0.5, t / Math.max(0.005, e)))),
        this.scrapeResult
      );
    }
    chuckScratch() {
      if (!this.chuck) {
        let e = c(this.ctx.sampleRate);
        ((this.chuck = this.ctx.createBuffer(1, e.length, this.ctx.sampleRate)),
          this.chuck.copyToChannel(e, 0));
      }
      return this.chuck;
    }
    get ready() {
      return this.node !== null;
    }
    setInstrument(e) {
      let t = this.ctx.currentTime;
      for (let n of [`acoustic`, `nylon`, `electric`, `bass`])
        this.gains[n].gain.setTargetAtTime(+(e === n), t, 0.025);
    }
    post(e) {
      this.node?.port.postMessage(e);
    }
    pluck(e, t, n, r, i, a, o) {
      this.post({ t: `pluck`, s: e, when: r, freq: t, vel: n, t60: i, legato: a, bright: o });
    }
    damp(e, t, n) {
      this.post({ t: `damp`, s: e, when: t, tc: n });
    }
    bend(e, t, n, r) {
      this.post({ t: `bend`, s: e, when: n, ratio: 2 ** (t / 12), glide: r });
    }
    vibrato(e, t, n) {
      this.post({ t: `vib`, s: e, when: n, on: t });
    }
  },
  i = [0.02, 0.03, 0.04, 0.055, 0.075, 0.1, 0.14];
function a(e, t, n, r, i, a) {
  let o = 0,
    s = 0,
    c = 0,
    l = 0;
  for (let u = 0; u < e.length; u++) {
    let d = e[u],
      f = t * d + n * o + r * s - i * c - a * l;
    ((e[u] = f), (s = o), (o = d), (l = c), (c = f));
  }
}
function o(e, t, n, r) {
  let i = (2 * Math.PI * n) / t,
    o = Math.sin(i) / (2 * Math.SQRT1_2),
    s = Math.cos(i),
    c = 1 + o,
    l = r ? (1 + s) / 2 : (1 - s) / 2,
    u = r ? -(1 + s) : 1 - s;
  a(e, l / c, u / c, l / c, (-2 * s) / c, (1 - o) / c);
}
function s(e, t) {
  let n = Math.max(16, Math.round(t * e)),
    r = new Float32Array(n + 256);
  for (let e = 0; e < r.length; e++) r[e] = Math.random() * 2 - 1;
  (o(r, e, 2e3, !0), o(r, e, 2e3, !0), o(r, e, 8e3, !1), o(r, e, 8e3, !1));
  let i = new Float32Array(n),
    a = Math.min(n / 3, Math.round(0.006 * e)),
    s = Math.min(n / 2, Math.round(0.015 * e)),
    c = 0;
  for (let e = 0; e < n; e++) c += r[e + 256] * r[e + 256];
  let l = 0.158 / Math.sqrt(c / n + 1e-12);
  for (let e = 0; e < n; e++) {
    let t = 0.8 + (0.2 * e) / n;
    (e < a && (t *= 0.5 - 0.5 * Math.cos((Math.PI * e) / a)),
      e > n - s && (t *= 0.5 - 0.5 * Math.cos((Math.PI * (n - e)) / s)),
      (i[e] = r[e + 256] * l * t));
  }
  return i;
}
function c(n) {
  let r = Math.round(e * n),
    i = new Float32Array(r + 256),
    a = 2654435769;
  for (let e = 0; e < i.length; e++)
    ((a = (Math.imul(a, 1664525) + 1013904223) >>> 0), (i[e] = a / 2147483648 - 1));
  (o(i, n, 300, !0), o(i, n, 300, !0), o(i, n, 5e3, !1), o(i, n, 5e3, !1));
  let s = new Float32Array(r);
  for (let e = 0; e < r; e++) s[e] = i[e + 256] * t(e / n);
  let c = Math.min(r, Math.round(0.03 * n)),
    l = 0;
  for (let e = 0; e < c; e++) l += s[e] * s[e];
  let u = 0.158 / Math.sqrt(l / c + 1e-12);
  for (let e = 0; e < r; e++) s[e] = s[e] * u;
  return s;
}
export { r as KsFallback };
