import { r as e } from './signals-CSqnLZAQ.js';
import { n as t } from './music-B3Lp4KF_.js';
import { i as n, o as r, s as i } from './analytics-BOt-bZiq.js';
var a = 0.8,
  o = 32,
  s = 5,
  c = 180;
function l(e, t) {
  return e ? (t === `practice` ? `my-guitar` : `keyboard-song`) : `free-play`;
}
function u(e, t = !1) {
  return e.startsWith(`user:`) ? (t ? `my-gp-song` : `my-song`) : e;
}
var d = /^\s*\{\s*x_picked:\s*Guitar Pro\s*\}/m;
function f(e, t, n) {
  return n > 0 && e >= Math.ceil(n * a) && t >= o;
}
function p(a) {
  let o = () => {
      let e = a.progression.value;
      if (!e) return null;
      let t = e.startsWith(`user:`)
        ? a.userSongs.peek().find((t) => t.id === e.replace(/:g\d+$/, ``))
        : void 0;
      return u(e, !!t && d.test(t.source));
    },
    p = () => (a.songMode.value === `practice` ? `my-guitar` : `keyboard`),
    m = (t, n) => {
      let r = !0,
        i;
      e(() => {
        let e = t();
        if (r) {
          ((r = !1), (i = e));
          return;
        }
        e !== i && ((i = e), n(e));
      });
    };
  (e(() => {
    if (a.transport.value !== `playing`) return;
    let e = o();
    e
      ? i(`song-play`, { song: e, mode: p(), instrument: a.instrument.peek() }, `song-play:${e}`)
      : i(`free-play`);
  }),
    e(() => {
      let e = o();
      e && a.chordLead.value && i(`song-lead`, { song: e }, `song-lead:${e}`);
    }));
  let h = null,
    g = new Set(),
    _ = -1,
    v = 0;
  e(() => {
    let e = a.position.value,
      t = o(),
      n = a.sessionSong.peek()?.bars.length ?? 0;
    (t !== h && ((h = t), g.clear(), (_ = -1), (v = 0)),
      e &&
        t &&
        n &&
        a.transport.peek() === `playing` &&
        e.bar !== _ &&
        ((_ = e.bar),
        v++,
        g.add(e.bar % n),
        f(g.size, v, n) && i(`song-finish`, { song: t, mode: p() }, `song-finish:${t}`)));
  });
  let y = { 'free-play': 0, 'keyboard-song': 0, 'my-guitar': 0 },
    b = 0,
    x = setInterval(() => {
      if (document.visibilityState !== `visible` || (!n() && a.transport.peek() === `stopped`))
        return;
      let e = l(!!a.progression.peek(), a.songMode.peek());
      ((y[e] += s),
        y[e] % 60 == 0 &&
          (r(`mode-minute`, { mode: e, instrument: a.instrument.peek() }),
          ++b >= c && clearInterval(x)));
    }, s * 1e3);
  (m(
    () => (a.progression.value ? a.songMode.value : null),
    (e) => {
      e &&
        i(
          `song-mode-switch`,
          { to: e === `practice` ? `my-guitar` : `keyboard` },
          `song-mode:${e}`,
        );
    },
  ),
    m(
      () => a.palmMute.value,
      (e) => {
        e && i(`use-palm-mute`);
      },
    ),
    m(
      () => a.letRing.value,
      (e) => {
        e || i(`let-ring-off`);
      },
    ),
    m(
      () => a.powerChords.value,
      (e) => {
        e || i(`power-chords-off`);
      },
    ),
    m(
      () => a.wah.value,
      (e) => {
        e && !a.sessionSong.peek()?.song?.wah && i(`use-wah`);
      },
    ),
    m(
      () => a.octavePedal.value,
      (e) => {
        e && i(`use-octave`);
      },
    ),
    m(
      () => a.drumStyle.value,
      (e) => i(`use-drum-style`, { style: e ?? `none` }, `drum-style:${e}`),
    ),
    m(
      () => a.songAutoPlay.value,
      (e) => {
        e || i(`song-autoplay-off`);
      },
    ),
    m(
      () => a.keyboardGame.value,
      (e) => {
        e && i(`keyboard-game`);
      },
    ),
    m(
      () => a.instrument.value,
      (e) => i(`instrument-switch`, { to: e }, `instrument:${e}`),
    ),
    m(
      () => a.playMode.value,
      (e) => {
        e === `solo` && i(`use-solo`);
      },
    ),
    m(
      () => a.bandOn.value,
      (e) => {
        e && i(`use-band`);
      },
    ),
    m(
      () => a.autoPattern.value?.id ?? null,
      (e) => {
        e && i(`use-pattern`, { pattern: e });
      },
    ),
    m(
      () => a.soundPreset.value,
      (e) => {
        e && i(`use-amp`, { preset: e });
      },
    ),
    m(
      () => a.capo.value,
      (e) => {
        e > 0 && i(`use-capo`);
      },
    ),
    m(
      () => a.tuning.value,
      (e) => {
        e.some((e, n) => e !== t[n]) && i(`use-tuning`);
      },
    ),
    m(
      () => a.metronome.value,
      (e) => {
        e && i(`use-metronome`);
      },
    ),
    m(
      () => a.chordLevel.value,
      (e) => i(`use-chord-level`, { level: String(e) }),
    ),
    m(
      () => a.stageView.value,
      (e) => {
        e === `tab` && i(`use-tab-view`);
      },
    ),
    m(
      () => a.leftHanded.value,
      (e) => {
        e && i(`use-left-handed`);
      },
    ),
    m(
      () => a.recorderState.value,
      (e) => {
        e === `recording`
          ? i(`record-start`)
          : e === `saving`
            ? i(`record-saved`)
            : e === `replaying` && i(`record-replay`);
      },
    ));
}
export { f as finished, u as songLabel, l as usageMode, p as watchFeatures };
