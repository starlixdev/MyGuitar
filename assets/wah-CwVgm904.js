import { Jt as e } from './main-BBPtJzU8.js';
var t = `/MyGuitar/assets/wah.worklet-BPGqo2YM.js`,
  n = 0.025,
  r = new WeakMap(),
  i = class i {
    ctx;
    input;
    output;
    node;
    dry;
    wet;
    failed = !1;
    mix = [1, 0];
    static async create(e, n) {
      let a = r.get(e);
      return (
        a ||
          ((a = e.audioWorklet.addModule(t).catch((t) => {
            throw (r.delete(e), t);
          })),
          r.set(e, a)),
        await a,
        new i(e, n)
      );
    }
    constructor(e, t) {
      ((this.ctx = e),
        (this.input = e.createGain()),
        (this.output = e.createGain()),
        (this.dry = e.createGain()),
        (this.wet = e.createGain()),
        (this.wet.gain.value = 0),
        (this.node = new AudioWorkletNode(e, `wah-circuit`, {
          numberOfInputs: 1,
          numberOfOutputs: 1,
          outputChannelCount: [1],
          channelCount: 1,
          channelCountMode: `explicit`,
          channelInterpretation: `speakers`,
        })),
        this.input.connect(this.dry).connect(this.output),
        this.input.connect(this.node).connect(this.wet).connect(this.output),
        (this.node.onprocessorerror = () => {
          ((this.failed = !0),
            this.set(0),
            t?.(),
            console.warn(`[audio] wah pedal stopped, playing without it`));
        }));
    }
    set(t, r = 0) {
      let i = this.ctx.currentTime,
        a = t > 0 && !this.failed,
        o = this.node.parameters.get(`active`),
        s = this.node.parameters.get(`position`);
      (o.cancelScheduledValues(i),
        o.setValueAtTime(+!!a, a ? i : i + n + 0.015),
        a && s.setValueAtTime(e(t), i));
      let c = [a ? Math.max(0, Math.min(1, r)) : 1, +!!a];
      if (c[0] !== this.mix[0] || c[1] !== this.mix[1]) {
        this.mix = c;
        for (let [e, t] of [
          [this.dry.gain, c[0]],
          [this.wet.gain, c[1]],
        ])
          (e.cancelScheduledValues(i),
            e.setValueAtTime(e.value, i),
            e.linearRampToValueAtTime(t, i + n));
      }
      return a;
    }
  };
export { i as WahPedal };
