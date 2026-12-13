const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      'assets/SoundPanel-gmxZk53W.js',
      'assets/signals-CSqnLZAQ.js',
      'assets/msg-Dfvzj6n2.js',
      'assets/audio-CMaXBdLq.js',
      'assets/register-BTPuKY8-.js',
      'assets/analytics-BOt-bZiq.js',
      'assets/preact-DQLwzdTU.js',
      'assets/main-BBPtJzU8.js',
      'assets/music-B3Lp4KF_.js',
      'assets/notes-BHX5YtbP.js',
      'assets/catalog-CrWjazFb.js',
      'assets/rolldown-runtime-DK3Fl9T5.js',
      'assets/notes-B0u1JHH8.js',
      'assets/hold-CZC4kSUp.js',
      'assets/early-F-7VY4IS.js',
      'assets/levels-D14XIcuv.js',
      'assets/keys-BmcoUeIG.js',
      'assets/headstock-orientation-DAqq-aBx.js',
      'assets/acoustic-art-BB5Lb9jE.js',
      'assets/brand-kbYwbHc1.js',
      'assets/main-X2IgubV8.css',
      'assets/i18n-S-B_ADX3.js',
      'assets/icons-YXUXUp2S.js',
      'assets/instrumentTiles-CL1DGNNo.js',
      'assets/link-BcVYThMr.js',
      'assets/presets-DyRXxPv2.js',
      'assets/song-session-CYsYccO8.js',
      'assets/format-Bi_fdRK5.js',
      'assets/Knob-iO8abSuG.js',
      'assets/Sheet-VzOIvnNN.js',
      'assets/Sheet-BomtQgDE.css',
      'assets/VolumeSlider-BaDCSBvo.js',
      'assets/SoundPanel-CskALgzE.css',
      'assets/SettingsPanel-C6bisZwS.js',
      'assets/setup-LZTiDhB2.js',
      'assets/keySpellings-MW2UXGVx.js',
      'assets/AutoStrum-9AmNF6iu.js',
      'assets/KeySelect-CJven3N0.js',
      'assets/Tip-BQ3fVUSQ.js',
      'assets/Tip-DCKJwgN3.css',
      'assets/songPanelPosition-Dc5cOioR.js',
      'assets/SettingsPanel-BU-WkzQu.css',
      'assets/RhythmPanel-ZyAVI2pU.js',
      'assets/rhythmView-DyJQIrJ4.js',
      'assets/barStarts-CM_K1JDT.js',
      'assets/catalog-Q5EUlSOY.js',
      'assets/meter-Dap1HIOi.js',
      'assets/keys-D60SPRbl.js',
      'assets/music-DzviyUy6.js',
      'assets/bass-CUuJFrxF.js',
      'assets/solo-COz9wXWL.js',
      'assets/StudioBar-DmKU1B3E.js',
      'assets/BassLine--El1_oPv.js',
      'assets/StepGrid-n6Tcx1wl.js',
      'assets/rhythm-CEYgz6bH.css',
      'assets/SongsPanel-CJ4QveM2.js',
      'assets/library-D8XbmPgM.js',
      'assets/chordSymbol-BUnYjfCz.js',
      'assets/status-BTZgs2Pd.js',
      'assets/progression-pvLVE0Eh.js',
      'assets/songPattern-Cmf_14U1.js',
      'assets/pages-BcWw82Rz.js',
      'assets/chords-DJx-6loC.js',
      'assets/accountSave-BDYbPueD.js',
      'assets/library-KCiM85ux.js',
      'assets/dist-Cm-Jdib2.js',
      'assets/keyText-CN8P9-H6.js',
      'assets/library-C_Gm9zW1.js',
      'assets/timing-vFlwY-Gk.js',
      'assets/format-VBfQu45A.js',
      'assets/bass-NOeVxJKt.js',
      'assets/SongPattern-Bqnb8WQu.js',
      'assets/FreeChordBox-BKVrb7pf.js',
      'assets/songs-strip-B729q7la.js',
      'assets/songs-strip-BoWBqV67.css',
      'assets/ChordLevel-CITiK7Nz.js',
      'assets/SessionBar-DlwPUaVf.js',
      'assets/song-pattern-DlfEd6O8.css',
      'assets/songs-Csvbjxbc.js',
      'assets/songs-rNg9gNd-.css',
      'assets/SongEditor-CMwQNyHK.js',
      'assets/GuitarProImport-uGz8GAV4.js',
      'assets/HelpPanel-CZV1g9--.js',
      'assets/HelpPanel-C3EGAtdI.css',
      'assets/FeedbackPanel-BFAmSKAy.js',
      'assets/turnstile-DRqdR9Zn.js',
      'assets/nudge-DyMlV1YB.js',
      'assets/FeedbackPanel-BAjJjLik.css',
    ]),
) => i.map((i) => d[i]);
import { a as e, o as t, r as n } from './signals-CSqnLZAQ.js';
import { t as r } from './msg-Dfvzj6n2.js';
import { i, m as a } from './audio-CMaXBdLq.js';
import { c as o } from './analytics-BOt-bZiq.js';
import { c as s, i as c, l, n as u, s as d } from './preact-DQLwzdTU.js';
import { R as f, S as p, _t as m, v as h, wt as g } from './main-BBPtJzU8.js';
import { d as ee, u as _ } from './i18n-S-B_ADX3.js';
import { c as te, d as v, g as y, l as ne } from './icons-YXUXUp2S.js';
import { f as re, l as ie, t as ae } from './instrumentTiles-CL1DGNNo.js';
import { D as b, p as oe } from './presets-DyRXxPv2.js';
import './format-VBfQu45A.js';
var x = (e) => ae.find((t) => t.value === e);
function se(e) {
  let t = e.instrument.value;
  return t === `electric`
    ? i.parse(a(`electric`, e.sampleSets.value)).guitar === `humbucker`
      ? `electric-hb`
      : `electric`
    : t;
}
function ce(e, t) {
  return i.id(t, i.parse(a(`electric`, e.sampleSets.peek())).pickup);
}
function le(t, n) {
  let r = x(n);
  ((t.instrument.peek() === r.instrument && !r.guitar) || !f(r.instrument, r.guitar)) &&
    e(() => {
      if (r.guitar) {
        let e = { ...t.sampleSets.peek(), electric: ce(t, r.guitar) };
        a(`electric`, t.sampleSets.peek()) !== e.electric &&
          ((t.sampleSets.value = e), g(`electric`, e.electric));
      }
      t.instrument.peek() !== r.instrument && oe(t, r.instrument);
    });
}
function S(e) {
  let t = Math.max(0, Math.floor(e));
  return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, `0`)}`;
}
function C(e, t, n) {
  switch (e) {
    case `countIn`:
      return {
        text: _(`Count-in`),
        label: _(`Stop recording`),
        live: !0,
        disabled: !1,
        nearLimit: !1,
      };
    case `recording`:
      return {
        text: S(n),
        label: _(`Stop recording, {elapsed} of {limit}`, { elapsed: S(n), limit: S(600) }),
        live: !0,
        disabled: !1,
        nearLimit: n >= 540,
      };
    case `saving`:
      return {
        text: _(`Saving`),
        label: _(`Saving the take`),
        live: !1,
        disabled: !0,
        nearLimit: !1,
      };
    case `replaying`:
      return { text: S(n), label: _(`Stop the replay`), live: !1, disabled: !1, nearLimit: !1 };
    default:
      return t
        ? { text: _(`Starting`), label: _(`Stop recording`), live: !0, disabled: !1, nearLimit: !1 }
        : { text: ``, label: _(`Record`), live: !1, disabled: !1, nearLimit: !1 };
  }
}
function w(e) {
  if (!e) return null;
  let t = e.toLowerCase();
  return t.includes(`mp4`) || t.includes(`aac`) || t.includes(`m4a`)
    ? `m4a`
    : t.includes(`webm`)
      ? `webm`
      : t.includes(`ogg`)
        ? `ogg`
        : null;
}
var T = (e) => (w(e) ?? `audio`).toUpperCase();
function E(e, t) {
  return `${
    e
      .replace(/[^\p{L}\p{N} _-]+/gu, ``)
      .trim()
      .replace(/\s+/g, `-`)
      .slice(0, 60) || `take`
  }.${t}`;
}
var D = (e) => [...e].sort((e, t) => t.createdAt - e.createdAt),
  ue = {
    'storage-low': r(`Storage is almost full. Export or delete a few takes to keep recording.`),
    'audio-locked': r(`Sound is not on yet. Tap the guitar or press a key, then try again.`),
    'save-failed': r(`Couldn't save the take.`),
    'not-found': r(`That take is no longer here.`),
    'no-audio': r(`This take has no audio to export.`),
  };
function de(e, t) {
  let n = e ? ue[e] : void 0;
  return (n && _(n)) || t || _(`Something went wrong with the recorder.`);
}
function fe(e, t) {
  return e.trim().replace(/\s+/g, ` `).slice(0, 60) || t;
}
var O = (e) => Math.min(220, Math.max(10, Math.round(e)));
function pe(e) {
  let t = Number(e.trim());
  return e.trim() !== `` && Number.isFinite(t) ? O(t) : null;
}
var k = () => _(`{min} to {max} BPM`, { min: 10, max: 220 });
function A(e, t) {
  let n = pe(e);
  if (n === null)
    return {
      bpm: null,
      message: _(`Enter a tempo from {min} to {max} BPM. Kept {current}.`, {
        min: 10,
        max: 220,
        current: t,
      }),
    };
  let r = Number(e.trim());
  return r > 220
    ? { bpm: n, message: _(`{max} BPM is the fastest tempo.`, { max: 220 }) }
    : r < 10
      ? { bpm: n, message: _(`{min} BPM is the slowest tempo.`, { min: 10 }) }
      : { bpm: n, message: `` };
}
function j({ store: e, engine: t }) {
  t.unlock();
  let n = e.playRequested.peek();
  ((e.replayRequested.value = null),
    (e.originalReplayRequested.value = null),
    (e.chordLead.value = !1),
    (e.playRequested.value = !n));
}
var me = () => u(y, { children: u(`path`, { d: `m8 4 12 8-12 8Z` }) }),
  M = () => u(y, { children: u(`rect`, { x: `5`, y: `5`, width: `14`, height: `14`, rx: `2` }) });
function N({ deps: e, label: t = !1 }) {
  let { store: n, engine: r } = e,
    i = n.playRequested.value,
    a = n.progression.value !== null,
    o = () => j(e);
  return u(`button`, {
    type: `button`,
    class: `btn rb-play`,
    'aria-pressed': i,
    'aria-label': _(a ? (i ? `Pause song` : `Play song`) : i ? `Stop rhythm` : `Play rhythm`),
    title: _(
      a
        ? i
          ? `Pause`
          : `Play`
        : i
          ? `Stop`
          : `Play · Strums your chord in time. Chord keys change it`,
    ),
    onPointerDown: (e) => {
      e.button === 0 && o();
    },
    onClick: (e) => {
      e.detail === 0 ? o() : r.unlock();
    },
    children: [
      u(i ? (a ? v : M) : me, {}),
      t && u(`span`, { class: `rb-play-label`, children: _(i ? (a ? `Pause` : `Stop`) : `Play`) }),
    ],
  });
}
function P(e) {
  (b(e), (e.resumeBar.value = 0), (e.position.value = null), (e.seekBar.value = 0));
}
function F({ store: e, label: t = !1 }) {
  return e.progression.value === null
    ? null
    : u(`button`, {
        type: `button`,
        class: `btn rb-song-stop`,
        'aria-label': _(`Stop song`),
        title: _(`Stop and return to beginning`),
        onClick: () => P(e),
        children: [u(M, {}), t && u(`span`, { children: _(`Stop`) })],
      });
}
var I = 0;
function L(e) {
  let t = () => {
    (window.clearTimeout(I), (I = 0));
  };
  return {
    onPointerDown: (n) => {
      if (n.button !== 0) return;
      (n.preventDefault(), n.currentTarget.setPointerCapture(n.pointerId), t(), e());
      let r = 0,
        i = () => {
          (e(), r++, (I = window.setTimeout(i, r < 8 ? 110 : r < 24 ? 60 : 30)));
        };
      I = window.setTimeout(i, 380);
    },
    onPointerUp: t,
    onPointerCancel: t,
    onLostPointerCapture: t,
    onClick: (t) => {
      t.detail === 0 && e();
    },
  };
}
function R({ store: e, extra: t }) {
  let n = e.bpm.value,
    r = (t) => (e.bpm.value = O(t)),
    [i, a] = d(``),
    o = s(),
    [f, p] = d(null),
    m = c(null),
    h = (t) => {
      p(null);
      let n = e.bpm.peek();
      if (t.value === String(n)) return;
      let i = A(t.value, n);
      (i.bpm !== null && r(i.bpm), (t.value = String(e.bpm.peek())), a(i.message));
    };
  (l(
    () => () => {
      m.current && m.current === document.activeElement && m.current.blur();
    },
    [],
  ),
    l(() => p(null), [n]));
  let g = (t) => {
    (m.current && m.current === document.activeElement && h(m.current), r(e.bpm.peek() + t));
  };
  return u(`span`, {
    class: `rb-tempo`,
    role: `group`,
    'aria-label': _(`Tempo`),
    children: [
      u(`button`, {
        type: `button`,
        class: `btn rb-step`,
        'aria-label': _(`Slower`),
        title: _(`Slower · Hold to keep going`),
        ...L(() => g(-1)),
        children: `−`,
      }),
      u(`input`, {
        class: `rb-bpm`,
        type: `text`,
        inputMode: `numeric`,
        'aria-label': _(`Beats per minute`),
        'aria-describedby': o,
        title: _(`Tempo · {range}. Up and down arrows step it`, { range: k() }),
        ref: m,
        value: f ?? String(n),
        size: 3,
        onInput: (e) => p(e.currentTarget.value),
        onBlur: (e) => h(e.currentTarget),
        onKeyDown: (t) => {
          t.key === `ArrowUp` || t.key === `ArrowDown`
            ? (t.preventDefault(),
              h(t.currentTarget),
              r(e.bpm.value + (t.key === `ArrowUp` ? 1 : -1) * (t.shiftKey ? 10 : 1)))
            : t.key === `Enter` && t.currentTarget.blur();
        },
      }),
      u(`button`, {
        type: `button`,
        class: `btn rb-step`,
        'aria-label': _(`Faster`),
        title: _(`Faster · Hold to keep going`),
        ...L(() => g(1)),
        children: `+`,
      }),
      u(`span`, { class: `rb-unit`, 'aria-hidden': `true`, children: `BPM` }),
      u(`span`, { id: o, class: `sr-only`, children: k() }),
      u(`span`, { class: `sr-only`, 'aria-live': `polite`, children: i }),
      t,
    ],
  });
}
function z({ deps: e, activeOnly: t = !1, brief: n = !1 }) {
  let { store: r, engine: i } = e,
    a = r.recorderState.value,
    o = C(a, r.recordRequested.value, r.recordElapsed.value);
  if (t && a === `idle` && !r.recordRequested.value) return null;
  let s = () => {
    (i.unlock(),
      r.recorderState.value === `replaying` || r.recordRequested.peek()
        ? b(r)
        : ((r.recordBandRequested.value = r.progression.peek() !== null),
          (r.recordRequested.value = !0)));
  };
  return u(`button`, {
    type: `button`,
    class: `btn rb-rec`,
    'data-active-only': t || void 0,
    'data-state': a,
    'data-live': o.live || void 0,
    'data-near': o.nearLimit || void 0,
    'aria-pressed': o.live,
    'aria-label': o.label,
    title: o.label,
    disabled: o.disabled,
    onPointerDown: (e) => {
      e.button === 0 && s();
    },
    onClick: (e) => {
      e.detail === 0 ? s() : i.unlock();
    },
    children: [
      a === `replaying` ? u(M, {}) : u(`i`, { class: `rec-dot`, 'aria-hidden': `true` }),
      u(`span`, {
        class: `rb-rec-text`,
        'aria-hidden': `true`,
        children: n
          ? o.text
          : t && o.live
            ? _(`Recording · {time} · Stop`, { time: o.text })
            : t && a === `replaying`
              ? _(`{time} · Stop`, { time: o.text })
              : o.text,
      }),
    ],
  });
}
function he() {
  return re.value && !p.value.paused ? u(`div`, { class: `learning-slot` }) : null;
}
function ge(e) {
  return u(`button`, {
    type: `button`,
    class: `switch`,
    role: `switch`,
    'aria-checked': e.checked,
    'aria-labelledby': `${e.id}-l`,
    'aria-describedby': `${e.id}-d`,
    disabled: e.disabled,
    onClick: () => e.onChange(!e.checked),
    children: [
      u(`span`, {
        class: `switch-text`,
        children: [
          u(`span`, { id: `${e.id}-l`, class: `switch-label`, children: e.label }),
          u(`span`, { id: `${e.id}-d`, class: `switch-help`, children: e.help }),
        ],
      }),
      u(`span`, { class: `switch-track`, 'aria-hidden': `true`, children: u(`i`, {}) }),
    ],
  });
}
var B = (e, t) => `${e}-tab-${t}`;
function _e(e, t) {
  return { id: `${e}-panel`, role: `tabpanel`, 'aria-labelledby': B(e, t) };
}
function V({ label: e, options: t, value: n, onChange: r, off: i, class: a, idBase: o }) {
  let s = (e) => {
      let i = t.length,
        a = Math.max(
          0,
          t.findIndex((e) => e.value === n),
        ),
        o = -1;
      e.key === `ArrowRight` || e.key === `ArrowDown`
        ? (o = (a + 1) % i)
        : e.key === `ArrowLeft` || e.key === `ArrowUp`
          ? (o = (a - 1 + i) % i)
          : e.key === `Home`
            ? (o = 0)
            : e.key === `End` && (o = i - 1);
      let s = e.key === `ArrowLeft` || e.key === `ArrowUp` || e.key === `End` ? -1 : 1;
      for (let e = 0; o >= 0 && t[o]?.disabled && e < i; e++) o = (o + s + i) % i;
      o >= 0 && t[o]?.disabled && (o = -1);
      let c = t[o];
      c &&
        (e.preventDefault(),
        e.stopPropagation(),
        r(c.value),
        e.currentTarget.querySelectorAll(`button`)[o]?.focus());
    },
    c = o !== void 0;
  return u(`div`, {
    class: a ? `seg ${a}` : `seg`,
    role: c ? `tablist` : `radiogroup`,
    'aria-label': e,
    'data-off': i || void 0,
    'aria-hidden': i || void 0,
    inert: i,
    onKeyDown: s,
    children: t.map((e) => {
      let t = e.value === n;
      return u(
        `button`,
        {
          type: `button`,
          role: c ? `tab` : `radio`,
          id: c ? B(o, e.value) : void 0,
          'aria-checked': c ? void 0 : t,
          'aria-selected': c ? t : void 0,
          'aria-controls': c && t ? `${o}-panel` : void 0,
          tabIndex: t ? 0 : -1,
          title: e.title,
          'aria-disabled': e.disabled || void 0,
          onClick: () => {
            e.disabled || r(e.value);
          },
          children: [
            e.icon,
            u(`span`, {
              children: [e.label, e.description && u(`small`, { children: e.description })],
            }),
          ],
        },
        e.value,
      );
    }),
  });
}
var H = 0.2;
function U(e, t) {
  e.songMode.value = t;
  try {
    localStorage.setItem(m, t);
  } catch {}
}
var W = (e) => e.progression.value !== null && e.songMode.value === `practice`;
function ve(e) {
  let t = null,
    r = null,
    i = 1,
    a = !1,
    o = !1;
  return n(() => {
    let n = e.sessionDefaults.value,
      s = e.bpm.value,
      c = e.progression.value !== null && e.started.value && n !== null,
      l = c && W(e);
    (l && !a && !e.metronome.peek() && e.songClick.peek() && ((e.metronome.value = !0), (o = !0)),
      !l && o && ((e.metronome.value = !1), (o = !1)),
      (a = l));
    let u = e.progression.value;
    if (!c) {
      ((t = null), (r = null));
      return;
    }
    (u === `user:draft` && r !== `user:draft` && (i = 1),
      t !== null && n !== t ? (e.bpm.value = O(n.bpm * i)) : (i = s / n.bpm),
      (t = n),
      (r = u));
  });
}
function ye({ store: e }) {
  return e.songMode.value !== null ||
    !e.sessionSong.value?.song ||
    !e.started.value ||
    e.transport.value === `countIn`
    ? null
    : u(`div`, {
        class: `song-ask`,
        role: `dialog`,
        'aria-labelledby': `song-ask-title`,
        children: [
          u(`p`, {
            id: `song-ask-title`,
            class: `song-ask-title`,
            children: _(`Playing along on a real guitar?`),
          }),
          u(`p`, {
            class: `song-ask-sub`,
            children: _(
              `With your own guitar, the keyboard steps aside and you can slow the song down.`,
            ),
          }),
          u(`div`, {
            class: `song-ask-actions`,
            children: [
              u(`button`, {
                type: `button`,
                class: `btn btn--primary`,
                onClick: () => U(e, `practice`),
                children: _(`Yes, my guitar`),
              }),
              u(`button`, {
                type: `button`,
                class: `btn`,
                onClick: () => U(e, `play`),
                children: _(`No, keyboard`),
              }),
            ],
          }),
        ],
      });
}
var G = (e, t, n) => [
    { value: `play`, label: e, icon: u(te, {}), title: n },
    {
      value: `practice`,
      label: t,
      icon: u(ne, {}),
      title: r(`Play my guitar · The keyboard steps aside and you can slow the song down`),
    },
  ],
  K = r(`Play with keyboard · The band plays and you play the chords on the keys`),
  be = G(r(`Play with keyboard`), r(`Play my guitar`), K),
  xe = G(r(`Keyboard`), r(`My guitar`), K),
  Se = G(
    r(`On screen`),
    r(`My guitar`),
    r(`Play on screen · The band plays and you tap the chords`),
  ),
  q = t(!1);
if (typeof matchMedia == `function`) {
  let e = matchMedia(`(min-width: 768px) and (max-width: 1279px)`);
  ((q.value = e.matches), e.addEventListener(`change`, (e) => (q.value = e.matches)));
}
function Ce({ store: e }) {
  if (e.progression.value === null || !e.sessionSong.value?.song) return null;
  let t = e.bpm.value,
    n = e.sessionDefaults.value?.bpm ?? t,
    r = Math.round((t / n) * 100);
  return u(`label`, {
    class: `song-speed`,
    children: [
      u(`span`, { class: `song-speed-name`, children: _(`Speed`) }),
      u(`input`, {
        type: `range`,
        min: H * 100,
        max: 100,
        step: 1,
        value: r,
        title: _(`Song speed · 100% is the song's own tempo`),
        'aria-valuetext': _(`{percent}%, {bpm} BPM`, { percent: r, bpm: t }),
        onInput: (t) => {
          ((e.bpm.value = O((n * Number(t.currentTarget.value)) / 100)),
            e.bpm.peek() < n && h(`song-speed`));
        },
        onPointerUp: (e) => e.currentTarget.blur(),
      }),
      u(`span`, { class: `song-speed-bpm`, children: u(`b`, { children: [r, `%`] }) }),
    ],
  });
}
var we = [50, 75, 100],
  J = 5;
function Te(e, t) {
  let n = (e / t) * 100,
    r = Math.round(n / J) * J;
  return O((t * r) / 100) === e ? r : Math.round(n);
}
function Ee({ store: e }) {
  let t = e.bpm.value,
    n = e.sessionDefaults.value?.bpm ?? t,
    r = Te(t, n),
    i = (t) => {
      ((e.bpm.value = O((n * Math.max(H * 100, Math.min(100, t))) / 100)),
        e.bpm.peek() < n && h(`song-speed`));
    },
    a = Math.max(0, Math.min(100, ((r - H * 100) / 80) * 100));
  return u(`div`, {
    class: `practice-speed`,
    role: `group`,
    'aria-label': _(`Song speed`),
    children: [
      u(`output`, {
        class: `practice-speed-tempo`,
        'aria-hidden': `true`,
        children: [
          u(y, {
            children: [
              u(`path`, { d: `M9 3h6l2.5 17h-11L9 3Z` }),
              u(`path`, { d: `M12 17 16.5 8` }),
              u(`circle`, { cx: `16.8`, cy: `7.2`, r: `1.3` }),
            ],
          }),
          u(`strong`, { children: t }),
          u(`span`, { children: `BPM` }),
        ],
      }),
      u(`span`, {
        class: `practice-speed-control`,
        children: [
          u(`input`, {
            class: `practice-speed-slider`,
            type: `range`,
            min: H * 100,
            max: 100,
            step: J,
            value: r,
            style: { '--speed-fill': `${a}%` },
            'aria-label': _(`Song speed`),
            'aria-valuetext': _(`{percent}%, {bpm} BPM`, { percent: r, bpm: t }),
            onInput: (e) => i(Number(e.currentTarget.value)),
          }),
          u(`output`, {
            class: `practice-speed-value`,
            'aria-hidden': `true`,
            style: { left: `calc(${a}% + ${23 - a * 0.46}px)` },
            children: [r, `%`],
          }),
        ],
      }),
      u(`span`, {
        class: `practice-speed-picks`,
        children: we.map((e) =>
          u(
            `button`,
            {
              type: `button`,
              class: `practice-speed-pick`,
              'aria-pressed': r === e,
              onClick: () => i(e),
              children: [e, `%`],
            },
            e,
          ),
        ),
      }),
    ],
  });
}
function Y({ store: e, class: t = `seg--sm`, phone: n, compact: r }) {
  let i = e.songMode.value ?? `play`,
    a = n || ie() ? Se : r || q.value ? xe : be;
  return u(V, {
    class: t,
    label: _(`Who plays the song`),
    options: ee(a),
    value: i,
    onChange: (t) => U(e, t),
  });
}
function X({ store: e }) {
  return u(`div`, { class: `song-mode`, children: u(Y, { store: e, phone: !0 }) });
}
function De({ store: e }) {
  let t = e.transport.value === `countIn` && e.progression.value !== null ? e.position.value : null;
  return !t || t.bar >= 0
    ? null
    : u(`div`, { class: `count-in-number`, 'aria-hidden': `true`, children: t.beat + 1 }, t.beat);
}
var Oe = (e, t) => e.left < t.right && e.right > t.left && e.top < t.bottom && e.bottom > t.top,
  ke = {
    fx: () =>
      o(
        () => import(`./SoundPanel-gmxZk53W.js`),
        __vite__mapDeps([
          0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24,
          25, 26, 27, 28, 29, 30, 31, 32,
        ]),
      ),
    settings: () =>
      o(
        () => import(`./SettingsPanel-C6bisZwS.js`),
        __vite__mapDeps([
          33, 2, 12, 4, 1, 5, 6, 19, 7, 3, 8, 9, 10, 11, 13, 14, 15, 16, 17, 18, 20, 21, 22, 23, 24,
          34, 35, 25, 36, 37, 38, 39, 40, 29, 30, 41,
        ]),
      ),
    rhythm: () =>
      o(
        () => import(`./RhythmPanel-ZyAVI2pU.js`),
        __vite__mapDeps([
          42, 1, 3, 2, 10, 11, 8, 12, 16, 15, 6, 7, 9, 5, 13, 14, 4, 17, 18, 19, 20, 21, 22, 25, 26,
          43, 44, 45, 46, 47, 48, 49, 50, 51, 23, 24, 29, 30, 31, 27, 52, 53, 54,
        ]),
      ),
    library: () =>
      o(
        () => import(`./SongsPanel-CJ4QveM2.js`),
        __vite__mapDeps([
          55, 1, 2, 8, 5, 10, 11, 12, 4, 6, 16, 15, 19, 7, 3, 9, 13, 14, 17, 18, 20, 24, 21, 56, 22,
          23, 57, 25, 26, 58, 44, 59, 60, 43, 45, 61, 62, 63, 64, 65, 66, 67, 35, 68, 69, 70, 71,
          72, 53, 73, 74, 75, 54, 76, 36, 77, 38, 39, 29, 30, 42, 46, 47, 48, 49, 50, 51, 31, 27,
          52, 78, 79,
        ]),
      ),
    songs: () =>
      o(
        () => import(`./SongsPanel-CJ4QveM2.js`),
        __vite__mapDeps([
          55, 1, 2, 8, 5, 10, 11, 12, 4, 6, 16, 15, 19, 7, 3, 9, 13, 14, 17, 18, 20, 24, 21, 56, 22,
          23, 57, 25, 26, 58, 44, 59, 60, 43, 45, 61, 62, 63, 64, 65, 66, 67, 35, 68, 69, 70, 71,
          72, 53, 73, 74, 75, 54, 76, 36, 77, 38, 39, 29, 30, 42, 46, 47, 48, 49, 50, 51, 31, 27,
          52, 78, 79,
        ]),
      ),
    songEditor: () =>
      o(
        () => import(`./SongEditor-CMwQNyHK.js`),
        __vite__mapDeps([
          80, 10, 11, 2, 8, 12, 16, 15, 6, 1, 21, 5, 14, 69, 26, 3, 7, 9, 13, 4, 17, 18, 19, 20, 25,
          43, 44, 59, 45, 66, 61, 62, 67, 57, 35, 68, 65, 70, 53, 73, 74, 38, 39, 29, 30, 42, 22,
          46, 47, 48, 49, 50, 51, 23, 24, 31, 27, 52, 54, 78, 56, 79, 81,
        ]),
      ),
    sound: () =>
      o(
        () => import(`./SoundPanel-gmxZk53W.js`),
        __vite__mapDeps([
          0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24,
          25, 26, 27, 28, 29, 30, 31, 32,
        ]),
      ),
    help: () =>
      o(
        () => import(`./HelpPanel-CZV1g9--.js`),
        __vite__mapDeps([
          82, 4, 1, 5, 6, 19, 7, 2, 3, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 20, 21, 23, 24, 22,
          38, 39, 29, 30, 83,
        ]),
      ),
    feedback: () =>
      o(
        () => import(`./FeedbackPanel-BFAmSKAy.js`),
        __vite__mapDeps([
          84, 6, 1, 21, 11, 5, 14, 85, 86, 29, 4, 7, 2, 3, 8, 9, 10, 12, 13, 15, 16, 17, 18, 19, 20,
          30, 87,
        ]),
      ),
  },
  Z = {},
  Q = {};
function $(e) {
  return Q[e]
    ? Promise.resolve(Q[e])
    : (Z[e] ??= ke[e]()
        .then((t) => (Q[e] = t.default))
        .catch((t) => {
          throw (delete Z[e], t);
        }));
}
function Ae() {
  let e = () => {
    for (let e of [`sound`, `settings`, `help`]) $(e).catch(() => {});
  };
  `requestIdleCallback` in window ? requestIdleCallback(e, { timeout: 4e3 }) : setTimeout(e, 1500);
}
export {
  de as A,
  A as C,
  T as D,
  w as E,
  x as M,
  le as N,
  E as O,
  se as P,
  j as S,
  S as T,
  N as _,
  De as a,
  R as b,
  X as c,
  ve as d,
  W as f,
  he as g,
  ge as h,
  Oe as i,
  D as j,
  C as k,
  Y as l,
  _e as m,
  Q as n,
  Ee as o,
  V as p,
  Ae as r,
  ye as s,
  $ as t,
  Ce as u,
  z as v,
  fe as w,
  P as x,
  F as y,
};
