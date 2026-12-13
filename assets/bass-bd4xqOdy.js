import { n as e, t } from './audio-CMaXBdLq.js';
import { _ as n, a as r, d as i, g as a, o, p as s, r as c, t as l } from './notes-BHX5YtbP.js';
import { t as u } from './hold-CZC4kSUp.js';
import { Ft as d, Pt as f, an as p, in as m } from './main-BBPtJzU8.js';
function h(e) {
  return [
    m(e, `highpass`, 35, -3),
    m(e, `peaking`, 250, 0.9, -2.5),
    m(e, `peaking`, 2e3, 0.8, 4.5),
    m(e, `lowpass`, 6e3, -3),
  ];
}
var g = class {
    ctx;
    input;
    output;
    low;
    mid;
    high;
    constructor(e) {
      this.ctx = e;
      let t = h(e);
      ((this.low = m(e, `lowshelf`, 80, 0.7)),
        (this.mid = m(e, `peaking`, 700, 0.8)),
        (this.high = m(e, `highshelf`, 2500, 0.7)),
        p(...t, this.low, this.mid, this.high),
        (this.input = t[0]),
        (this.output = this.high));
    }
    setEq(e, t) {
      let n = this.ctx.currentTime,
        r = (e) => Math.max(-12, Math.min(12, e || 0));
      for (let [i, a] of [
        [this.low.gain, r(e.low)],
        [this.mid.gain, r(e.mid)],
        [this.high.gain, r(e.high)],
      ])
        t ? (i.value = a) : i.setTargetAtTime(a, n, 0.02);
    }
  },
  _ = 0.5 * 10 ** (5.3 / 20),
  v = 0.03,
  y = 0.04,
  b = -6,
  x = class {
    ctx;
    bank;
    input;
    volume;
    pool;
    current = null;
    synth = null;
    synths = [];
    seed = 40503;
    takes = `auto`;
    constructor(e, t, n, r) {
      ((this.ctx = e),
        (this.bank = n),
        (this.input = e.createGain()),
        (this.volume = e.createGain()),
        (this.volume.gain.value = Math.max(0, Math.min(1, r))),
        p(this.input, ...h(e), this.volume, t),
        (this.pool = new d(e)));
    }
    rand() {
      return ((this.seed = (this.seed * 1664525 + 1013904223) >>> 0), this.seed / 4294967296);
    }
    setTakes(e) {
      this.takes = e;
    }
    setVolume(e) {
      this.volume.gain.setTargetAtTime(Math.max(0, Math.min(1, e)), this.ctx.currentTime, 0.02);
    }
    play(i) {
      let u = this.ctx.currentTime,
        d = Math.max(u, i.when),
        p = Math.max(0.02, i.durationSec),
        m = Math.max(0, Math.min(1, i.velocity));
      (this.current?.alive && this.pool.fade(this.current, d, f, !1),
        (this.current = null),
        this.synth && this.cutSynth(this.synth, d, f),
        (this.synth = null));
      let h = this.bank(),
        g = _ * o(l) * n(m, c.bass);
      if (h?.available) {
        if (i.ghost) {
          let e = h.noise(`dead`, this.rand(), i.midi);
          if (e) {
            let t = e.midi === void 0 ? 1 : s(i.midi, e.midi);
            this.pool.oneShot(e.buffer, e.offset, h.noiseGain(e) * g, t, d, this.input);
            return;
          }
        }
        let n = this.takes === `auto` ? t.songs : this.takes,
          c = h.pick(i.midi, -1, e[n]);
        if (c) {
          let e = this.pool.start({
            string: 0,
            fret: 0,
            buffer: c.take.buffer,
            offset: c.take.offset,
            rate: s(i.midi, c.zoneMidi),
            lead: (c.take.lead ?? 0) / s(i.midi, c.zoneMidi),
            gain: c.norm * g * (i.ghost ? o(b) : 1) * r(c.refVelocity),
            cutoff: i.ghost ? 800 : a(c.refVelocity, c.refVelocity, i.midi),
            when: d,
            legato: !1,
            decayTc: i.ghost ? y : 0,
            loop: null,
            ...(c.take.glide && !i.ghost ? { glide: c.take.glide } : {}),
            dest: this.input,
          });
          (i.ghost || this.pool.fade(e, d + p, v, !1), (this.current = e));
          return;
        }
      }
      this.synth = this.playSynth(i.midi, g * (i.ghost ? o(b) : 1), d, i.ghost ? 0.06 : p);
    }
    playSynth(e, t, n, r) {
      let a = this.ctx,
        o = a.createOscillator();
      ((o.type = `triangle`), (o.frequency.value = i(e)));
      let s = m(a, `lowpass`, 900, -3),
        c = a.createGain(),
        l = c.gain,
        u = t * 0.6;
      (l.setValueAtTime(0, n),
        l.linearRampToValueAtTime(u, n + 0.005),
        l.setTargetAtTime(u * 0.4, n + 0.01, 0.5),
        l.setTargetAtTime(0, n + r, v),
        p(o, s, c, this.input));
      let d = n + r + v * 9;
      (o.start(n), o.stop(d));
      let f = { osc: o, amp: c, start: n, end: d };
      return (
        (o.onended = () => {
          c.disconnect();
          let e = this.synths.indexOf(f);
          e >= 0 && this.synths.splice(e, 1);
        }),
        this.synths.push(f),
        f
      );
    }
    cutSynth(e, t, n) {
      if (t >= e.end) return;
      let r = e.amp.gain;
      (t <= e.start
        ? (r.cancelScheduledValues(0), r.setValueAtTime(0, t))
        : (u(r, t), r.setTargetAtTime(0, t, n)),
        (e.end = Math.max(t, Math.min(e.end, t + n * 9))));
      try {
        e.osc.stop(e.end);
      } catch {}
    }
    stop() {
      let e = this.ctx.currentTime;
      for (let t of this.pool.live) this.pool.fade(t, e, 0.01, !1);
      for (let t of this.synths) this.cutSynth(t, e, 0.01);
      ((this.current = null), (this.synth = null));
    }
  };
export { x as Accompanist, g as BassTone };
