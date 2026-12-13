const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      'assets/MobileControls-BSit0at_.js',
      'assets/audio-CMaXBdLq.js',
      'assets/msg-Dfvzj6n2.js',
      'assets/analytics-BOt-bZiq.js',
      'assets/register-BTPuKY8-.js',
      'assets/signals-CSqnLZAQ.js',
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
      'assets/lazy-DAs_55i4.js',
      'assets/format-VBfQu45A.js',
      'assets/StrumReset-zhPJv5jz.js',
      'assets/timing-vFlwY-Gk.js',
      'assets/keyText-CN8P9-H6.js',
      'assets/pages-BcWw82Rz.js',
      'assets/chords-DJx-6loC.js',
      'assets/progression-pvLVE0Eh.js',
    ]),
) => i.map((i) => d[i]);
import { o as e } from './signals-CSqnLZAQ.js';
import { t } from './msg-Dfvzj6n2.js';
import { c as n } from './analytics-BOt-bZiq.js';
import { h as r, l as i, u as a, x as o } from './register-BTPuKY8-.js';
import { d as s, i as c, l, n as u, s as d } from './preact-DQLwzdTU.js';
import { Mt as f, R as p } from './main-BBPtJzU8.js';
import { d as m, u as h } from './i18n-S-B_ADX3.js';
import {
  a as g,
  g as _,
  h as v,
  i as y,
  m as b,
  n as x,
  p as ee,
  r as S,
  s as C,
  u as w,
} from './icons-YXUXUp2S.js';
import { c as te, f as T } from './instrumentTiles-CL1DGNNo.js';
import { b as E, g as D, p as ne, x as O } from './presets-DyRXxPv2.js';
import { p as k, t as A } from './lazy-DAs_55i4.js';
import { l as j, r as M, s as N } from './status-BTZgs2Pd.js';
import { n as re } from './AutoStrum-9AmNF6iu.js';
var P = null,
  F = () =>
    n(
      () => import(`./MobileControls-BSit0at_.js`).then((e) => (P = e)),
      __vite__mapDeps([
        0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24,
        25, 26, 27, 28, 29,
      ]),
    );
function I({ render: e }) {
  let [t, n] = d(P);
  return (
    l(() => {
      t || F().then(n);
    }, []),
    t ? u(s, { children: e(t) }) : null
  );
}
function L({ deps: e }) {
  return T.value ? u(I, { render: (t) => u(t.MobileHeader, { deps: e }) }) : null;
}
function R({ deps: e }) {
  return T.value ? u(I, { render: (t) => u(t.MobileDock, { deps: e }) }) : null;
}
function z({ store: e }) {
  return T.value ? u(I, { render: (t) => u(t.MobileSession, { store: e }) }) : null;
}
function B() {
  return T.value && !f() ? u(I, { render: (e) => u(e.MobileChordEdit, {}) }) : null;
}
var V = {
    acoustic: t(`Steel-string acoustic · Bright, for strumming and picking`),
    nylon: t(`Classic guitar · Nylon strings, warm and soft`),
    electric: t(`Electric guitar · Through the amp and effects`),
    bass: t(`Electric bass · The keys play root notes`),
  },
  H = [
    { value: `acoustic`, label: t(`Acoustic`), icon: u(x, {}), title: V.acoustic },
    { value: `nylon`, label: t(`Classic`), icon: u(w, {}), title: V.nylon },
    { value: `electric`, label: t(`Electric`), icon: u(C, {}), title: V.electric },
    { value: `bass`, label: t(`Bass`), icon: u(S, {}), title: V.bass },
  ],
  U = t(`Solo · Each key plays one note, like a fret on a string`),
  W = [
    {
      value: `chord`,
      label: t(`Chords`),
      icon: u(g, {}),
      title: t(`Chords · Each key strums a whole chord`),
    },
    { value: `solo`, label: t(`Solo`), icon: u(b, {}), title: U },
  ],
  G = [
    {
      value: `chord`,
      label: t(`Root notes`),
      icon: u(g, {}),
      title: t(`Root notes · Each key plays its chord's root note`),
    },
    { value: `solo`, label: t(`Solo`), icon: u(b, {}), title: U },
  ];
function K({ store: e, onPick: t }) {
  let n = H.find((t) => t.value === e.instrument.value) ?? H[0];
  return u(`label`, {
    class: `tb-inst-menu`,
    children: [
      u(`span`, { class: `sr-only`, children: h(`Instrument`) }),
      u(`span`, { class: `tb-inst-icon`, 'aria-hidden': `true`, children: n.icon }),
      u(`select`, {
        class: `sel`,
        value: e.instrument.value,
        onChange: (e) => t(e.currentTarget.value),
        children: H.map((e) => u(`option`, { value: e.value, children: h(e.label) }, e.value)),
      }),
    ],
  });
}
var q = {
    fx: `panel-sound`,
    settings: `panel-settings`,
    rhythm: `panel-rhythm`,
    library: `panel-library`,
    songs: `panel-songs`,
    songEditor: `panel-song-editor`,
    sound: `panel-sound`,
    help: `panel-help`,
    feedback: `panel-feedback`,
  },
  J = (e) => () => void A(e).catch(() => {});
function Y({ store: e, deps: t }) {
  if (te()) return u(L, { deps: t });
  let n = a(e),
    r = e.instrument.value === `bass`,
    i = (t) => {
      (t === e.instrument.peek() || !p(t)) && ne(e, t);
    };
  return u(s, {
    children: [
      u(k, {
        class: `tb-inst seg--invert`,
        label: h(`Instrument`),
        options: m(H),
        value: e.instrument.value,
        onChange: i,
      }),
      u(K, { store: e, onPick: i }),
      u(k, {
        class: `tb-mode`,
        label: h(`Play mode`),
        options: m(r ? G : W),
        value: e.playMode.value,
        onChange: (t) => (e.playMode.value = t),
      }),
      e.playMode.value !== `solo` && !r && u(re, { store: e, class: `tb-cplx` }),
      u(`div`, {
        class: `tb-group tb-util`,
        children: [
          u(`button`, {
            type: `button`,
            class: `btn btn--icon`,
            'data-help-opener': !0,
            'aria-label': h(`Quick tour & help`),
            title: h(`Quick tour & help`),
            'aria-expanded': n === `help`,
            'aria-controls': n === `help` ? q.help : void 0,
            onClick: (t) => o(e, `help`, t),
            onPointerEnter: J(`help`),
            children: u(`span`, { 'aria-hidden': `true`, children: `?` }),
          }),
          u(`button`, {
            type: `button`,
            class: `btn btn--icon tb-sound`,
            'aria-label': M(e.instrument.value),
            title: h(`Sound · {instrument}`, { instrument: M(e.instrument.value) }),
            'aria-expanded': n === `sound`,
            'aria-controls': n === `sound` ? q.sound : void 0,
            onClick: (t) => o(e, `sound`, t),
            onPointerEnter: J(`sound`),
            children: u(v, {}),
          }),
          u(`button`, {
            type: `button`,
            class: `btn btn--icon`,
            'aria-label': h(`Settings`),
            title: h(`Settings`),
            'aria-expanded': n === `settings`,
            'aria-controls': n === `settings` ? q.settings : void 0,
            onClick: (t) => o(e, `settings`, t),
            onPointerEnter: J(`settings`),
            children: u(ee, {}),
          }),
        ],
      }),
    ],
  });
}
var X = e(null),
  Z = !1;
function ie(e) {
  return (
    Z ||
      ((Z = !0),
      n(
        () => import(`./keyText-CN8P9-H6.js`).then((e) => (X.value = e.keyText)),
        __vite__mapDeps([
          30, 21, 11, 5, 3, 14, 31, 8, 10, 2, 12, 16, 15, 32, 33, 7, 1, 9, 13, 4, 6, 17, 18, 19, 20,
        ]),
      ).catch(() => (Z = !1))),
    X.value?.(e.musicalKey.value, e.capo.value, e.tuning.value, !0) ??
      h(`Key {key}`, { key: e.musicalKey.value })
  );
}
function ae() {
  return u(_, {
    children: [
      u(`circle`, { cx: `12`, cy: `12`, r: `9.25` }),
      u(`path`, { d: `M14 6.5v8.1` }),
      u(`ellipse`, {
        cx: `11.4`,
        cy: `15.5`,
        rx: `2.8`,
        ry: `2.05`,
        transform: `rotate(-20 11.4 15.5)`,
        fill: `currentColor`,
        stroke: `none`,
      }),
      u(`path`, { d: `M14 7.25 17 6.5`, 'stroke-width': `2.2` }),
    ],
  });
}
function oe({ store: e }) {
  let t = c(null),
    n = a(e) === `songs`,
    o = e.progression.value !== null,
    s = o ? O(e) : h(`Songs & recordings`),
    { title: l, artist: f } = o
      ? N(s, e.progression.value.startsWith(`user:`))
      : { title: s, artist: void 0 },
    p = j(f, l),
    [m, g] = d(null);
  return u(`div`, {
    class: `session-bar`,
    'aria-label': h(`Current session`),
    children: u(`div`, {
      class: `session-card session-picker`,
      'data-song': o || void 0,
      onPointerEnter: () => void A(`songs`).catch(() => {}),
      children: [
        u(`button`, {
          ref: t,
          type: `button`,
          class: `session-pick`,
          'aria-expanded': n,
          'aria-controls': n ? q.songs : void 0,
          'aria-label': o ? h(`Songs & recordings: {name}`, { name: s }) : h(`Songs & recordings`),
          title: o ? h(`{name} · Songs & recordings`, { name: s }) : h(`Songs & recordings`),
          onClick: (t) => r(e, `songs`, { opener: t.currentTarget, viaKeyboard: t.detail === 0 }),
          children: [
            u(`span`, {
              class: `session-art`,
              'aria-hidden': `true`,
              children:
                p && m !== p
                  ? u(`img`, {
                      src: `/MyGuitar/artists/${p}-100.png`,
                      width: `100`,
                      height: `100`,
                      alt: ``,
                      decoding: `async`,
                      onError: () => g(p),
                    })
                  : u(ae, {}),
            }),
            u(`span`, {
              class: `session-pick-copy`,
              children: [u(`strong`, { children: l }), f && u(`small`, { children: f })],
            }),
            u(y, {}),
          ],
        }),
        o &&
          u(`button`, {
            type: `button`,
            class: `session-exit`,
            'aria-label': h(`Exit song · Back to free play`),
            title: h(`Exit song · Back to free play`),
            onClick: () => {
              (n && i(e, !1), D(e), t.current?.focus({ preventScroll: !0 }));
            },
            children: u(_, { children: u(`path`, { d: `m7 7 10 10M17 7 7 17` }) }),
          }),
      ],
    }),
  });
}
function se({ store: e, pattern: t }) {
  let n = e.progression.value !== null;
  if (!n && !t) return null;
  let r = n ? O(e) : t,
    i = h(n ? `Current riff` : `Keyboard pattern`),
    a = n
      ? [ie(e), E(e) ? h(`modified`) : ``, t ? h(`Keys: {pattern}`, { pattern: t }) : ``]
          .filter(Boolean)
          .join(` · `)
      : e.patternByHand.value
        ? h(`Strum down and up · the pattern picks the strokes`)
        : h(`Chord keys strum · hold a chord key`);
  return u(`div`, {
    class: `guitar-song-title`,
    'data-instrument': e.instrument.value,
    role: `status`,
    'aria-label': h(`{label}: {name}`, { label: i, name: r }),
    children: [
      u(`span`, { class: `guitar-song-kicker`, children: i }),
      u(`strong`, { children: r }),
      u(`span`, { class: `guitar-song-details`, children: a }),
    ],
  });
}
var ce = [`C`, `C#`, `D`, `Eb`, `E`, `F`, `F#`, `G`, `Ab`, `A`, `Bb`, `B`],
  le = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 },
  ue = [`C`, `Db`, `D`, `Eb`, `E`, `F`, `Gb`, `G`, `Ab`, `A`, `Bb`, `B`],
  de = [`C`, `C#`, `D`, `D#`, `E`, `F`, `F#`, `G`, `G#`, `A`, `A#`, `B`],
  Q = (e, t, n = ce) =>
    n[(((le[e[0]] + (e[1] === `#` ? 1 : e[1] === `b` ? -1 : 0) + t) % 12) + 12) % 12];
function $(e, t, n) {
  let r = [40, 45, 50, 55, 59, 64],
    i = n.length === 6 ? n.map((e, t) => e - r[t]) : [0],
    a = t + (i.every((e) => e === i[0]) ? i[0] : 0);
  if (a % 12 == 0) return null;
  let o = /^([A-G][#b]?)(.*?)(?:\/([A-G][#b]?))?$/.exec(e.trim());
  if (!o) return null;
  let s = Q(o[1], a),
    c = s.includes(`b`) || s === `F` ? ue : de;
  return s + o[2] + (o[3] ? `/` + Q(o[3], a, c) : ``);
}
function fe({ store: e, chord: t }) {
  let n = t.frets.filter((e) => e !== null && e > 0),
    r = e.capo.value,
    i = e.instrument.value === `bass` ? null : $(t.name, r, e.tuning.value),
    a = Math.min(24, (n.length ? Math.min(...n) : 1) + r),
    o = Math.min(24, (n.length ? Math.max(...n) : 1) + r);
  return u(`div`, {
    class: `guitar-neck-label`,
    role: `status`,
    'aria-label': h(`Current chord: {chord}`, { chord: t.name }),
    style: {
      left: `calc((var(--chord-fret-${a}-x, -1000px) + var(--chord-fret-${o}-x, -1000px)) / 2)`,
      top: `calc(min(var(--chord-fret-${a}-y, -1000px), var(--chord-fret-${o}-y, -1000px)) - 18px)`,
      visibility: `var(--chord-fret-${a}-visibility, hidden)`,
    },
    children: [
      t.name,
      i && u(`span`, { class: `guitar-neck-sounds`, children: h(`sounds {chord}`, { chord: i }) }),
    ],
  });
}
export {
  G as a,
  B as c,
  F as d,
  $ as i,
  R as l,
  se as n,
  W as o,
  oe as r,
  Y as s,
  fe as t,
  z as u,
};
