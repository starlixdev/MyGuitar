function e(e) {
  return new t(e);
}
var t = class {
    ring;
    mask;
    window;
    hop;
    delay;
    search;
    match;
    stride;
    write = 0;
    phase = 0;
    old = 0;
    next = 0;
    running = !1;
    constructor(e) {
      ((this.hop = Math.round(e * 0.032)),
        (this.delay = Math.round(e * 0.01)),
        (this.search = Math.round(e * 0.006)),
        (this.match = Math.round(e * 0.008)),
        (this.stride = Math.max(1, Math.round(e / 12e3))));
      let t = 1;
      for (; t < e * 0.12;) t *= 2;
      ((this.ring = new Float32Array(t)),
        (this.mask = t - 1),
        (this.window = Float32Array.from(
          { length: this.hop },
          (e, t) => 0.5 - 0.5 * Math.cos((Math.PI * t) / this.hop),
        )));
    }
    reset() {
      (this.ring.fill(0), (this.write = this.phase = 0), (this.running = !1));
    }
    read(e) {
      let t = Math.floor(e),
        n = e - t,
        r = this.ring[t & this.mask];
      return r + n * (this.ring[(t + 1) & this.mask] - r);
    }
    score(e, t, n, r) {
      let i = 0,
        a = 0;
      for (let n = this.stride; n <= this.match; n += this.stride) {
        let r = this.read(t - n),
          o = this.read(e - n);
        ((i += r * o), (a += o * o));
      }
      return i / Math.sqrt(r * a + 1e-20) - (0.015 * Math.abs(e - n)) / this.search;
    }
    align(e, t) {
      let n = this.stride,
        r = 0;
      for (let e = n; e <= this.match; e += n) {
        let n = this.read(t - e);
        r += n * n;
      }
      if (r < 1e-9) return e;
      let i = e,
        a = -1 / 0;
      for (let o = -this.search; o <= this.search; o += n) {
        let n = e + o,
          s = this.score(n, t, e, r);
        s > a && ((a = s), (i = n));
      }
      let o = i;
      for (let s = -n + 1; s < n; s++) {
        let n = o + s,
          c = this.score(n, t, e, r);
        c > a && ((a = c), (i = n));
      }
      return i;
    }
    process(e, t, n) {
      for (let r = 0; r < t.length; r++) {
        let i = e?.[r] ?? 0;
        if (
          ((this.ring[this.write & this.mask] = Number.isFinite(i) ? i : 0),
          (n.length === 1 ? n[0] : n[r]) <= 0)
        )
          ((t[r] = 0), (this.running = !1));
        else {
          this.running
            ? this.phase === 0 &&
              ((this.old = this.next), (this.next = this.align(this.write - this.delay, this.old)))
            : ((this.old = this.next = this.write - this.delay),
              (this.phase = 0),
              (this.running = !0));
          let e = this.window[this.phase];
          ((t[r] = this.read(this.old) * (1 - e) + this.read(this.next) * e),
            (this.old += 0.5),
            (this.next += 0.5),
            ++this.phase === this.hop && (this.phase = 0));
        }
        (this.write++,
          this.write >= this.ring.length * 1024 &&
            ((this.write -= this.ring.length * 1024),
            (this.old -= this.ring.length * 1024),
            (this.next -= this.ring.length * 1024)));
      }
    }
  },
  n = class extends AudioWorkletProcessor {
    shifter = e(sampleRate);
    static get parameterDescriptors() {
      return [
        { name: `active`, defaultValue: 0, minValue: 0, maxValue: 1, automationRate: `a-rate` },
      ];
    }
    constructor() {
      (super(), (this.port.onmessage = () => this.shifter.reset()));
    }
    process(e, t, n) {
      let r = t[0]?.[0];
      return (r && this.shifter.process(e[0]?.[0], r, n.active), !0);
    }
  };
registerProcessor(`guitar-octave-down`, n);
