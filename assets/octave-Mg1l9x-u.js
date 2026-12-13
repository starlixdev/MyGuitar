import { t as e } from './hold-CZC4kSUp.js';
import { an as t, sn as n } from './main-BBPtJzU8.js';
var r = `/MyGuitar/assets/octave.worklet-Bn0yU44c.js`,
  i = new WeakMap(),
  a = 0.008,
  o = class o {
    ctx;
    input;
    output;
    dry;
    wet;
    active;
    baseMix = 0;
    ramps = [];
    mix = 0;
    ready = !0;
    static async create(e) {
      if (!e.audioWorklet) throw Error(`AudioWorklet unavailable`);
      let t = i.get(e);
      return (
        t ||
          ((t = e.audioWorklet.addModule(r).catch((t) => {
            throw (i.delete(e), t);
          })),
          i.set(e, t)),
        await t,
        new o(e)
      );
    }
    constructor(e) {
      ((this.ctx = e),
        (this.input = n(e, 1)),
        (this.output = n(e, 1)),
        (this.dry = n(e, 1)),
        (this.wet = n(e, 0)));
      let r = new AudioWorkletNode(e, `guitar-octave-down`, {
        numberOfInputs: 1,
        numberOfOutputs: 1,
        outputChannelCount: [1],
        channelCount: 1,
        channelCountMode: `explicit`,
        channelInterpretation: `speakers`,
      });
      ((this.active = r.parameters.get(`active`)),
        t(this.input, this.dry, this.output),
        t(this.input, r, this.wet, this.output),
        (r.onprocessorerror = () => {
          ((this.ready = !1),
            this.set(0, this.ctx.currentTime),
            console.warn(`[audio] octave processor failed; playing the original guitar`));
        }));
    }
    set(t, n) {
      this.mix = this.ready && Number.isFinite(t) ? Math.max(0, Math.min(1, t)) : 0;
      let r = this.ctx.currentTime,
        i = Math.max(r + a, Number.isFinite(n) ? n : r),
        o = Math.max(this.ctx.currentTime, i - a);
      for (; this.ramps.length && this.ramps[0].end <= r;) this.baseMix = this.ramps.shift().to;
      let s = this.baseMix;
      for (let e of this.ramps)
        if (
          o < e.begin ||
          ((s = o >= e.end ? e.to : e.from + ((e.to - e.from) * (o - e.begin)) / (e.end - e.begin)),
          o < e.end)
        )
          break;
      this.ramps = this.ramps.filter((e) => e.begin < o);
      let c = this.ramps.at(-1);
      (c && c.end > o && ((c.end = o), (c.to = s)),
        this.ramps.push({ begin: o, end: i, from: s, to: this.mix }));
      for (let [t, n, r] of [
        [this.dry.gain, 1 - s, 1 - this.mix],
        [this.wet.gain, s, this.mix],
      ])
        (e(t, o), t.setValueAtTime(n, o), t.linearRampToValueAtTime(r, i));
      (this.active.cancelScheduledValues(o),
        this.active.setValueAtTime(+(this.mix > 0), this.mix > 0 ? o : i));
    }
  };
export { o as OctavePedal };
