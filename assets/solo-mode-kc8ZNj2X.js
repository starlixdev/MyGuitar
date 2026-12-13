import { H as e, lt as t } from './main-BBPtJzU8.js';
import { n, r, t as i } from './solo-COz9wXWL.js';
var a = 1500,
  o =
    typeof location < `u` && new URLSearchParams(location.search).get(`pulloff`) === `old`
      ? 600
      : 0,
  s = class {
    strings;
    held = [];
    sounding = [];
    lastString = null;
    constructor(e = null) {
      this.strings = e;
    }
    rings(e, t, n) {
      return this.strings ? this.strings.sounding(e) : n - t.at <= a;
    }
    press(e, t, n, r) {
      this.held = this.held.filter((t) => t.id !== e);
      let i = this.sounding[t] ?? null,
        a = this.held.some((e) => e.string === t),
        o = i !== null && (a || i.fret === 0) && i !== null && n > i.fret && this.rings(t, i, r);
      return (
        this.held.push({ id: e, string: t, fret: n }),
        (this.sounding[t] = { fret: n, at: r }),
        (this.lastString = t),
        { kind: `pluck`, string: t, fret: n, legato: o }
      );
    }
    release(e, t) {
      let n = this.held.findIndex((t) => t.id === e);
      if (n < 0) return { kind: `none` };
      let r = this.held[n],
        i = this.held.filter((e) => e.string === r.string),
        a = i[i.length - 1] === r;
      if ((this.held.splice(n, 1), !a)) return { kind: `none` };
      let s = i[i.length - 2];
      if (s)
        return (
          (this.sounding[r.string] = { fret: s.fret, at: t }),
          { kind: `pluck`, string: r.string, fret: s.fret, legato: !0 }
        );
      let c = this.sounding[r.string];
      return c &&
        c.fret > 0 &&
        o > 0 &&
        t - c.at <= o &&
        !this.strings?.letRing() &&
        this.rings(r.string, c, t)
        ? ((this.sounding[r.string] = { fret: 0, at: t }),
          { kind: `pluck`, string: r.string, fret: 0, legato: !0 })
        : { kind: `lift`, string: r.string };
    }
    fretOn(e) {
      let t = this.held.filter((t) => t.string === e);
      return t[t.length - 1]?.fret ?? 0;
    }
    isHeld(e) {
      return this.held.some((t) => t.id === e);
    }
    heldStrings() {
      return [...new Set(this.held.map((e) => e.string))];
    }
    clear() {
      ((this.held = []), (this.sounding = []), (this.lastString = null));
    }
  },
  c = 0.8,
  l = 0.55,
  u = 0.7,
  d = { acoustic: 2, electric: 2, nylon: 1, bass: 1 },
  f = 150,
  p = class {
    ctx;
    hands;
    bendString = null;
    vibratoString = null;
    live = [];
    constructor(e) {
      ((this.ctx = e),
        (this.hands = new s({
          sounding: (e) => this.live[e] === !0,
          letRing: () => e.store.letRing.peek(),
        })),
        e.engine.onVoice((e) => {
          e.type === `start`
            ? (this.live[e.string] = !0)
            : (e.type === `end` || e.type === `damp`) && (this.live[e.string] = !1);
        }));
    }
    shift(e) {
      let t = this.ctx.store;
      (e &&
        this.ctx.stringCount() > i.length &&
        this.ctx.later(() => (t.soloLowStrings.value = !0)),
        !e && t.soloLowStrings.peek() && this.ctx.later(() => (t.soloLowStrings.value = !1)));
    }
    keyDown(e) {
      let { engine: t, store: i } = this.ctx,
        a = e.code;
      switch (a) {
        case `ArrowLeft`:
        case `ArrowRight`:
          return (
            (i.soloPosition.value = n(i.soloPosition.peek() + (a === `ArrowLeft` ? -1 : 1))),
            !0
          );
        case `ArrowUp`: {
          let n = this.hands.lastString;
          return (
            n !== null &&
              (t.bend(n, e.altKey ? 1 : d[i.instrument.peek()], f), (this.bendString = n)),
            !0
          );
        }
        case `ArrowDown`: {
          let e = this.hands.lastString;
          return (e !== null && (t.vibrato(e, !0), (this.vibratoString = e)), !0);
        }
        case `Space`:
          return (this.ctx.letRingDown(), !0);
      }
      let o = r(
        a,
        e.shiftKey !== i.soloStringsFlip.peek(),
        i.soloPosition.peek(),
        this.ctx.stringCount(),
        i.stageView.peek() === `front`,
      );
      return o
        ? (this.apply(this.hands.press(`k:` + a, o.string, o.fret, e.timeStamp), e.altKey ? l : c),
          !0)
        : !1;
    }
    keyUp(e, t) {
      switch (e) {
        case `ArrowUp`:
          (this.bendString !== null && this.ctx.engine.bend(this.bendString, 0, f),
            (this.bendString = null));
          return;
        case `ArrowDown`:
          (this.vibratoString !== null && this.ctx.engine.vibrato(this.vibratoString, !1),
            (this.vibratoString = null));
          return;
        case `Space`:
          this.ctx.letRingUp();
          return;
        case `ArrowLeft`:
        case `ArrowRight`:
          return;
      }
      this.apply(this.hands.release(`k:` + e, t), u);
    }
    neckDown(n, r, i, a, o) {
      let s = e(r, i, a);
      if (!s) return !1;
      let c = Math.max(0, s.fret - t(this.ctx.store));
      return (this.noteDown(n, s.string, c, o), !0);
    }
    noteDown(e, t, n, r) {
      this.apply(this.hands.press(`p:` + e, t, n, r), c);
    }
    neckUp(e, t) {
      this.apply(this.hands.release(`p:` + e, t), u);
    }
    fretOn(e) {
      return this.hands.fretOn(e);
    }
    releaseAll() {
      let e = this.ctx.engine;
      for (let t of this.hands.heldStrings()) (e.liftFinger(t), this.ctx.postFinger(t, null));
      (this.hands.clear(),
        this.bendString !== null && e.bend(this.bendString, 0, f),
        this.vibratoString !== null && e.vibrato(this.vibratoString, !1),
        (this.bendString = null),
        (this.vibratoString = null),
        this.ctx.store.soloLowStrings.peek() &&
          this.ctx.later(() => (this.ctx.store.soloLowStrings.value = !1)));
    }
    apply(e, t) {
      if (e.kind === `pluck`) {
        let n = this.hands.heldStrings().length >= 2;
        (this.ctx.engine.pluck(e.string, e.fret, { velocity: t, legato: e.legato, fingers: n }),
          this.ctx.postFinger(e.string, e.fret));
      } else
        e.kind === `lift` &&
          (this.ctx.engine.liftFinger(e.string, { open: !0 }), this.ctx.postFinger(e.string, null));
    }
  };
export { p as SoloMode };
