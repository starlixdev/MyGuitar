var e = 0.02,
  t = class {
    ctx;
    input;
    output;
    delay;
    fb;
    cutUntil = 0;
    constructor(e) {
      ((this.ctx = e), (this.input = e.createGain()), (this.delay = e.createDelay(2)));
      let t = e.createBiquadFilter();
      ((t.type = `lowpass`),
        (t.frequency.value = 4e3),
        (t.Q.value = -3),
        (this.fb = e.createGain()),
        (this.fb.gain.value = 0),
        (this.output = e.createGain()),
        (this.output.gain.value = 0),
        this.input.connect(this.delay),
        this.delay.connect(t),
        t.connect(this.fb),
        this.fb.connect(this.delay),
        t.connect(this.output));
    }
    cut(t, n) {
      let r = this.ctx.currentTime;
      this.cutUntil = n;
      for (let [i, a] of [
        [this.output.gain, t.mix],
        [this.fb.gain, t.feedback],
      ])
        (i.cancelScheduledValues(r),
          i.setTargetAtTime(0, r, e),
          i.setTargetAtTime(Math.max(0, Math.min(i === this.fb.gain ? 0.9 : 1, a)), n, e));
    }
    apply(t, n) {
      let r = this.ctx.currentTime,
        i = (e, t) => (n ? (e.value = t) : e.setTargetAtTime(t, r, 0.02)),
        a = (t, n) => {
          (t.cancelScheduledValues(r),
            r < this.cutUntil ? t.setTargetAtTime(n, this.cutUntil, e) : i(t, n));
        };
      (i(this.delay.delayTime, Math.max(0.01, Math.min(2, (t.timeMs || 0) / 1e3))),
        a(this.fb.gain, Math.max(0, Math.min(0.9, t.feedback))),
        a(this.output.gain, Math.max(0, Math.min(1, t.mix))));
    }
  };
export { t as Delay };
