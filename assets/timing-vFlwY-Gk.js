function e(e) {
  return Number.isFinite(e) ? Math.max(10, Math.min(220, e)) : 90;
}
function t(e, t, n) {
  return n <= 0 || t % 2 != 0 || e % 2 == 0 ? 0 : Math.min(n, 0.75) * 0.5;
}
function n(e, t, n) {
  if (n <= 0 || t <= 0) return 0;
  let r = Math.min(n, 0.75),
    i = (e / t) % 1;
  if (i < 1e-9) return 0;
  let a = 0.5 + r / 4;
  return ((i <= 0.5 ? i * 2 * a : a + (i - 0.5) * 2 * (1 - a)) - i) * t;
}
var r = class {
  t = 0;
  b = 0;
  spb = 60 / 90;
  pt = 0;
  pb = 0;
  pspb = 60 / 90;
  reset(t, n, r) {
    ((this.t = this.pt = t), (this.b = this.pb = n), (this.spb = this.pspb = 60 / e(r)));
  }
  get bpm() {
    return 60 / this.spb;
  }
  secPerBeat(e) {
    return e >= this.b ? this.spb : this.pspb;
  }
  beatToTime(e) {
    return e >= this.b ? this.t + (e - this.b) * this.spb : this.pt + (e - this.pb) * this.pspb;
  }
  timeToBeat(e) {
    return e >= this.t
      ? this.b + (e - this.t) / this.spb
      : Math.min(this.b, this.pb + (e - this.pt) / this.pspb);
  }
  hold(e, t) {
    ((this.pt = this.t), (this.pb = this.b), (this.pspb = this.spb), (this.t = t), (this.b = e));
  }
  setBpm(t, n) {
    let r = 60 / e(t);
    if (r === this.spb) return;
    if (n <= this.t) {
      this.spb = r;
      return;
    }
    let i = this.timeToBeat(n);
    ((this.pt = this.t),
      (this.pb = this.b),
      (this.pspb = this.spb),
      (this.t = n),
      (this.b = i),
      (this.spb = r));
  }
};
function i(e) {
  return { spb: 1, steps: 0, cursor: 0, swing: 0, swingPair: 0, ahead: 0, fire: e };
}
var a = class {
  onBar;
  tempo = new r();
  bar = 0;
  barStart = 0;
  barBeats = 4;
  scheduledUntil = 0;
  skipped = 0;
  lanes = [];
  constructor(e) {
    this.onBar = e;
  }
  start(e, t, n) {
    (this.tempo.reset(e, 0, t),
      (this.bar = Math.floor(n)),
      (this.barStart = 0),
      (this.scheduledUntil = e),
      (this.skipped = 0),
      this.enterBar());
    let r = (n - this.bar) * this.barBeats;
    if (r > 0) {
      this.tempo.reset(e, r, t);
      for (let t of this.lanes)
        for (; t.cursor < t.steps && this.stepTime(t, t.cursor) < e - 1e-9;) t.cursor++;
    }
    this.startBeat = this.tempo.timeToBeat(e);
  }
  keepStart(e, t) {
    if (this.startBeat === null) return !1;
    let n = this.tempo.beatToTime(this.startBeat);
    if (n < this.scheduledUntil - 1e-9) this.startBeat = null;
    else if (n < e) return (this.tempo.hold(this.startBeat, t), !0);
    return !1;
  }
  startBeat = null;
  enterBar() {
    for (let e = 0; e < this.lanes.length; e++) this.lanes[e].cursor = 0;
    this.onBar(this.bar);
  }
  stepTime(e, r) {
    let i = this.barStart + r / e.spb,
      a = this.tempo.beatToTime(i);
    if (e.swing > 0 && e.spb % 2 == 0) {
      let o = e.swingPair > 0 ? n(r / e.spb, e.swingPair, e.swing) : t(r, e.spb, e.swing) / e.spb;
      o > 0 && (a += o * this.tempo.secPerBeat(i));
    }
    return a;
  }
  barEndTime() {
    return this.tempo.beatToTime(this.barStart + this.barBeats);
  }
  advance(e, t = -1 / 0, n = -1 / 0) {
    for (let r = 0; r < 64; r++) {
      let r = !1;
      for (let i = 0; i < this.lanes.length; i++) {
        let a = this.lanes[i],
          o = a.ahead > 0 && n > -1 / 0 ? Math.min(e, n + a.ahead) : e;
        for (; a.cursor < a.steps;) {
          let e = this.stepTime(a, a.cursor);
          if (e >= o) {
            r = !0;
            break;
          }
          (e >= t ? a.fire(a.cursor, e) : this.skipped++, a.cursor++);
        }
      }
      if (r || this.barEndTime() >= e) break;
      ((this.barStart += this.barBeats), this.bar++, this.enterBar());
    }
    e > this.scheduledUntil && (this.scheduledUntil = e);
  }
  setBpmAtBar(e) {
    this.tempo.setBpm(e, Math.max(this.scheduledUntil, this.tempo.beatToTime(this.barStart)));
  }
  setBpm(e) {
    this.tempo.setBpm(e, this.scheduledUntil);
  }
  skipScheduled(e) {
    for (
      e.cursor = 0;
      e.cursor < e.steps && this.stepTime(e, e.cursor) < this.scheduledUntil - 1e-9;
    )
      e.cursor++;
  }
  nextBeatInBar() {
    let e = this.tempo.timeToBeat(this.scheduledUntil) - this.barStart;
    return Math.max(0, Math.min(this.barBeats, Math.ceil(e - 1e-9)));
  }
};
export { n as i, e as n, i as r, a as t };
