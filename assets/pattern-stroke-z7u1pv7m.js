import { ct as e, et as t, nt as n, pt as r, rt as i } from './catalog-CrWjazFb.js';
import { i as a, n as o, r as s, t as c } from './strum-DgzWIC8p.js';
var l = [[0], [1], [2], [3], [4], [5]],
  u = [0, 1, 2, 3, 4, 5].map((e) =>
    [0, 1, 2, 3, 4, 5].map((t) => [0, 1, 2, 3, 4, 5].filter((n) => n >= e && n <= t)),
  );
function d(t, n) {
  if (n) {
    let e = !0;
    for (let r = 0; r < 6; r++) (n.frets[r] ?? null) !== (t[r] ?? null) && (e = !1);
    if (e) return n.rootString;
  }
  return e(t);
}
var f = class {
  g;
  plan = s();
  ctx;
  downSpan = -1;
  downHash = ``;
  downCount = 0;
  constructor(e) {
    ((this.g = r(e)),
      (this.ctx = {
        stroke: t.Rest,
        prev: t.Rest,
        step: 0,
        stepsPerBeat: this.g.stepsPerBeat,
        beats: this.g.beatsPerBar,
        bpm: 90,
        bar: 0,
        feel: this.g.feel,
        frets: [],
        root: 0,
        altBass: 2,
        rand: 0.5,
      }));
  }
  play(e, r, s, f, p, m) {
    let h = this.g,
      g = h.steps[r % h.steps.length];
    if (g === t.Rest) return -1;
    let _ = e.currentFrets(),
      v = d(_, p),
      y = this.ctx;
    if (
      ((y.stroke = g),
      (y.prev = h.steps[(r + h.steps.length - 1) % h.steps.length]),
      (y.steps = h.steps),
      (y.step = r % h.steps.length),
      (y.bpm = m),
      (y.bar = s),
      (y.frets = _),
      (y.root = v),
      (y.altBass = i(v, _)),
      (y.rand = Math.random()),
      (y.full = !0),
      (g === t.Down || g === t.LightDown) && h.feel.bassDowns === `second`)
    )
      y.full = o(h.steps, y.step, h.stepsPerBeat * h.beatsPerBar) !== 1;
    else if ((g === t.Down || g === t.LightDown) && h.feel.bassAlternate !== !1) {
      let e = s * 2 + +((y.step * 4) / h.stepsPerBeat >= h.beatsPerBar * 2),
        t = _.join(`,`);
      ((e !== this.downSpan || t !== this.downHash) && (this.downCount = 0),
        (this.downSpan = e),
        (this.downHash = t),
        (y.full = this.downCount % 2 == 0),
        this.downCount++);
    }
    let b = this.plan;
    a(b, y);
    let x = f ?? e.currentTime();
    if (b.action === 2)
      return (
        e.chuck({ direction: b.direction, velocity: b.velocity, when: x, clean: h.feel.clean }),
        0
      );
    if (b.action !== 1) return -1;
    let S = b.single >= 0 ? l[b.single] : u[b.lo][b.hi],
      C,
      w = y.altBass;
    if (h.feel.boom && (_[w] === null || _[w] === void 0) && b.single === w) {
      let e = [..._];
      ((e[w] = n(w, _)), (C = e));
    }
    if (
      (e.strum({
        direction: b.direction,
        velocity: b.velocity,
        gapMs: b.gapMs,
        strings: S,
        when: x,
        frets: C,
        palmMute: b.palmMute,
        humanize: !h.feel.clean,
        clean: h.feel.clean,
      }),
      b.single >= 0 &&
        b.followSec > 0 &&
        e.strum({
          direction: `down`,
          velocity: b.followVelocity,
          gapMs: b.gapMs,
          strings: u[b.lo][b.hi],
          when: x + b.followSec,
          frets: C,
          palmMute: b.palmMute,
        }),
      b.chokeSec > 0)
    ) {
      let t = x + b.chokeSec;
      (e.damp(u[b.chokeLo][5], c, t),
        b.chokeLo > 0 && e.damp(u[0][b.chokeLo - 1], b.chokeBassTc, t));
    }
    return b.gapMs;
  }
};
export { f as PatternStroke };
