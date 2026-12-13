// Edição local: Painel de ajustes: configuração do instrumento e preferências de execução.
// Caminhos originais preservados. Consulte docs/ARQUITETURA.md antes de renomear módulos.
import { t as e } from './msg-Dfvzj6n2.js';
import './notes-B0u1JHH8.js';
import './register-BTPuKY8-.js';
import { i as t, n, o as r, s as i } from './preact-DQLwzdTU.js';
import { n as a } from './brand-kbYwbHc1.js';
import { Et as o, Mt as s, pt as c, vt as l, xt as u } from './main-BBPtJzU8.js';
import { d, u as f } from './i18n-S-B_ADX3.js';
import { g as p } from './icons-YXUXUp2S.js';
import { c as m, r as h } from './instrumentTiles-CL1DGNNo.js';
import {
  a as g,
  i as _,
  l as v,
  n as y,
  o as b,
  r as x,
  s as S,
  t as C,
} from './setup-LZTiDhB2.js';
import { M as w, P as T, h as E, p as D } from './lazy-DAs_55i4.js';
import { t as O } from './AutoStrum-9AmNF6iu.js';
import { t as k } from './KeySelect-CJven3N0.js';
import { t as A } from './Tip-BQ3fVUSQ.js';
import { n as j } from './songPanelPosition-Dc5cOioR.js';
import { t as M } from './Sheet-VzOIvnNN.js';
var N = [
  { id: `standard`, name: e(`Standard`), notes: `E A D G B E`, midi: [40, 45, 50, 55, 59, 64] },
  { id: `drop-d`, name: e(`Drop D`), notes: `D A D G B E`, midi: [38, 45, 50, 55, 59, 64] },
  {
    id: `half-down`,
    name: e(`Half step down`),
    notes: `Eb Ab Db Gb Bb Eb`,
    midi: [39, 44, 49, 54, 58, 63],
  },
  {
    id: `whole-step-down`,
    name: e(`Whole step down`),
    notes: `D G C F A D`,
    midi: [38, 43, 48, 53, 57, 62],
  },
  { id: `drop-c`, name: e(`Drop C`), notes: `C G C F A D`, midi: [36, 43, 48, 53, 57, 62] },
  {
    id: `double-drop-d`,
    name: e(`Double drop D`),
    notes: `D A D G B D`,
    midi: [38, 45, 50, 55, 59, 62],
  },
  { id: `dadgad`, name: `DADGAD`, notes: `D A D G A D`, midi: [38, 45, 50, 55, 57, 62] },
  { id: `open-g`, name: e(`Open G`), notes: `D G D G B D`, midi: [38, 43, 50, 55, 59, 62] },
  { id: `open-d`, name: e(`Open D`), notes: `D A D F# A D`, midi: [38, 45, 50, 54, 57, 62] },
  { id: `open-e`, name: e(`Open E`), notes: `E B E G# B E`, midi: [40, 47, 52, 56, 59, 64] },
];
function P(e) {
  let t = N.find((t) => t.midi.length === e.length && t.midi.every((t, n) => t === e[n]));
  return t ? t.id : `custom`;
}
var F = [`C`, `C#`, `D`, `Eb`, `E`, `F`, `F#`, `G`, `Ab`, `A`, `Bb`, `B`];
function I(e, t) {
  let n = N[0].midi[e];
  return n + ((((t - n) % 12) + 18) % 12) - 6;
}
function L(e, t) {
  if (e === t) return !0;
  if (!e || !t || typeof e != `object` || typeof t != `object`) return !1;
  let n = t,
    r = Object.entries(e);
  return (
    r.length === Object.keys(t).length && r.every(([e, t]) => Object.hasOwn(n, e) && L(t, n[e]))
  );
}
function R({ store: e, onRestore: i }) {
  let a = t(null),
    o = t(null),
    s = x.value;
  r(() => {
    s && (a.current?.scrollIntoView({ block: `nearest` }), (x.value = !1));
  }, [s]);
  let c = w(T(e)),
    l = c.instrument === `bass`,
    u = e.tuning.value,
    d = l ? `standard` : P(u),
    m = N.find((e) => e.id === d)?.name,
    E = g.value,
    D = !!E && L(v(e), E),
    O = S.value === `saving`,
    k = y(e),
    A = k && D && !O && S.value !== `error`,
    j = O
      ? f(`Saving…`)
      : A
        ? S.value === `restored`
          ? f(`Setup restored`)
          : f(`Setup saved`)
        : b.value === !1
          ? f(`Sign in to save your setup`)
          : f(`Save my setup`);
  return n(`div`, {
    class: `set-account`,
    ref: a,
    children: [
      n(`div`, {
        class: `set-account-preview`,
        children: [
          n(h, { id: c.instrument, guitar: c.guitar }),
          n(`div`, {
            children: [
              n(`strong`, { children: f(c.sub ?? c.label) }),
              n(`div`, {
                class: `set-account-details`,
                children: [
                  n(`span`, {
                    children: m
                      ? f(m)
                      : n(`bdi`, { dir: `ltr`, children: u.map((e) => F[e % 12]).join(` `) }),
                  }),
                  !l && e.capo.value > 0 && n(`span`, { children: [f(`Capo`), ` `, e.capo.value] }),
                ],
              }),
            ],
          }),
        ],
      }),
      n(`p`, {
        children: f(
          k
            ? `Keep your guitar, tuning and sound across devices.`
            : `Return to free play to save your setup.`,
        ),
      }),
      n(`div`, {
        class: `set-account-actions`,
        children: [
          n(`button`, {
            ref: o,
            type: `button`,
            class: `btn btn--primary`,
            'data-complete': A || void 0,
            disabled: !k,
            'aria-disabled': !k || O || A,
            onClick: () => {
              k && !O && !A && _(e);
            },
            children: [
              A && n(p, { children: n(`path`, { d: `m5 12 4 4L19 6` }) }),
              n(`span`, { 'aria-live': `polite`, children: j }),
            ],
          }),
          E &&
            !D &&
            k &&
            n(`button`, {
              type: `button`,
              class: `btn`,
              disabled: O,
              onClick: () => {
                (C(e, E), i(), (S.value = `restored`), o.current?.focus({ preventScroll: !0 }));
              },
              children: f(`Restore saved setup`),
            }),
        ],
      }),
      n(`span`, {
        role: `status`,
        class: `set-account-error`,
        children: S.value === `error` && f(`Could not save your change. Please try again.`),
      }),
    ],
  });
}
var z = (e) => e.map((e) => F[e % 12]).join(` `),
  B = [
    { value: `front`, label: e(`Front`), title: e(`Front · Facing you, low E on top`) },
    { value: `tab`, label: e(`Tab`), title: e(`Tab · High e on top, like tablature`) },
  ],
  V = ({ title: e, children: t }) =>
    n(`section`, {
      class: `set-group`,
      children: [
        n(`h3`, { class: `silk`, children: e }),
        n(`div`, { class: `set-card`, children: t }),
      ],
    });
function H() {
  r(() => {
    if (s()) return;
    let e = () => {
      let e = document.getElementById(`panel-settings`);
      if (
        !e ||
        (e.style.removeProperty(`right`),
        e.style.removeProperty(`width`),
        matchMedia(`(max-width: 767px), (max-height: 550px)`).matches)
      )
        return;
      let t = e.getBoundingClientRect(),
        n = getComputedStyle(e).transform,
        r = n && n !== `none` ? new DOMMatrixReadOnly(n).m41 : 0,
        i = (e, n) =>
          e.width > 0 && e.left < n && e.right > n && e.top < t.bottom && e.bottom > t.top,
        a = (e) => document.querySelector(`.guitar-toolbar ${e}`)?.getBoundingClientRect(),
        o = t.right - r,
        s = a(`.guitar-tools`);
      if (s && i(s, o)) {
        let t = o + parseFloat(getComputedStyle(e).right);
        ((o = s.left - 8), (e.style.right = `${Math.round(t - o)}px`));
      }
      let c = a(`.session-bar`),
        l = a(`.playback-dock`);
      if (c && i(c, o - t.width)) {
        let n = Math.ceil(o - c.left + 8);
        n <= t.width * 1.4 && (e.style.width = `${n}px`);
      } else
        l &&
          i(l, o - t.width) &&
          (e.style.width = `${Math.max(320, Math.floor(o - l.right - 8))}px`);
    };
    e();
    let t = new ResizeObserver(e);
    for (let e of [`.guitar-tools`, `.session-bar`, `.playback-dock`].map(
      (e) => `.guitar-toolbar ${e}`,
    )) {
      let n = document.querySelector(e);
      n && t.observe(n);
    }
    return (
      window.addEventListener(`resize`, e),
      () => {
        (t.disconnect(), window.removeEventListener(`resize`, e));
      }
    );
  }, []);
}
function U({ deps: e, onClose: t }) {
  let { store: r } = e,
    p = P(r.tuning.value),
    h = r.instrument.value === `bass`,
    g = m(),
    [_, v] = i(!1),
    y = _ || p === `custom`;
  return (
    H(),
    n(M, {
      id: `panel-settings`,
      title: f(`Settings`),
      kind: `side`,
      onClose: t,
      children: n(`div`, {
        class: `set-body`,
        children: [
          n(V, {
            title: f(`Guitar`),
            children: [
              !g &&
                n(`div`, {
                  class: `set-row set-key-row`,
                  children: [n(`span`, { children: f(`Chords on the keys`) }), n(k, { store: r })],
                }),
              n(`label`, {
                class: `set-row`,
                children: [
                  n(`span`, { children: f(`Capo`) }),
                  n(`select`, {
                    class: `sel`,
                    disabled: h,
                    title: f(
                      h
                        ? `The bass has no capo`
                        : `Capo · Clamps the strings at a fret: the same shapes sound higher`,
                    ),
                    value: String(r.capo.value),
                    onChange: (e) => (r.capo.value = Number(e.currentTarget.value)),
                    children: Array.from({ length: 11 }, (e, t) =>
                      n(
                        `option`,
                        {
                          value: String(t),
                          children: t === 0 ? f(`No capo`) : f(`Fret {n}`, { n: t }),
                        },
                        t,
                      ),
                    ),
                  }),
                ],
              }),
              n(`label`, {
                class: `set-row`,
                children: [
                  n(`span`, { children: f(`Tuning`) }),
                  n(`select`, {
                    class: `sel`,
                    disabled: h,
                    title: f(
                      h
                        ? `The bass stays in standard tuning`
                        : `Tuning · How the open strings are tuned`,
                    ),
                    value: y ? `custom` : p,
                    onChange: (e) => {
                      let t = e.currentTarget.value;
                      v(t === `custom`);
                      let n = N.find((e) => e.id === t);
                      n && (r.tuning.value = n.midi);
                    },
                    children: [
                      N.map((e) =>
                        n(
                          `option`,
                          { value: e.id, children: [f(e.name), ` (`, e.notes, `)`] },
                          e.id,
                        ),
                      ),
                      n(`option`, {
                        value: `custom`,
                        children: y ? `${f(`Custom`)} (${z(r.tuning.value)})` : f(`Custom`),
                      }),
                    ],
                  }),
                ],
              }),
              y &&
                !h &&
                n(`div`, {
                  class: `set-row set-tune`,
                  role: `group`,
                  'aria-label': f(`Custom tuning, low to high string`),
                  children: r.tuning.value.map((e, t) =>
                    n(
                      `label`,
                      {
                        children: [
                          n(`span`, { children: 6 - t }),
                          n(`select`, {
                            class: `sel`,
                            title: f(`String {n}`, { n: 6 - t }),
                            value: String(e % 12),
                            onChange: (e) => {
                              let n = [...r.tuning.value];
                              ((n[t] = I(t, Number(e.currentTarget.value))), (r.tuning.value = n));
                            },
                            children: F.map((e, t) =>
                              n(`option`, { value: String(t), children: e }, e),
                            ),
                          }),
                        ],
                      },
                      t,
                    ),
                  ),
                }),
              h &&
                n(A, {
                  class: `muted set-note`,
                  heading: f(`Good to know`),
                  icon: `info`,
                  children: f(
                    `Capo and tuning apply to the acoustic, classic and electric guitars. The bass stays in standard tuning (E A D G).`,
                  ),
                }),
              r.instrument.value === `electric` &&
                n(E, {
                  id: `set-power`,
                  label: f(`Power chords with drive`),
                  help: f(
                    `With the drive on, the major and minor chords play as power chords (G5).`,
                  ),
                  checked: r.powerChords.value,
                  onChange: (e) => {
                    ((r.powerChords.value = e), u(`vg-power-chords`, e));
                  },
                }),
              n(E, {
                id: `set-left`,
                label: f(`Left-handed`),
                help: f(`Switch to a left-handed guitar.`),
                checked: r.leftHanded.value,
                onChange: (e) => {
                  ((r.leftHanded.value = e), u(c, e));
                },
              }),
            ],
          }),
          n(V, {
            title: f(`Playing`),
            children: [
              n(`div`, {
                class: `set-cplx`,
                children: n(E, {
                  id: `set-auto`,
                  label: f(`Strum on chord key`),
                  help: f(
                    g
                      ? `Tap a chord pad to strum automatically.`
                      : r.chordMode.value === `simple`
                        ? O.on
                        : O.off,
                  ),
                  checked: r.chordMode.value === `simple`,
                  onChange: (e) => o(r, e),
                }),
              }),
              n(E, {
                id: `set-up`,
                label: f(`Up strum on release`),
                help: f(
                  `With Strum on chord key on: letting go of a chord plays a light up strum.`,
                ),
                checked: r.releaseUpstrum.value,
                onChange: (e) => (r.releaseUpstrum.value = e),
              }),
            ],
          }),
          (!s() || !g) &&
            n(V, {
              title: f(`Look`),
              children: [
                !s() &&
                  n(`div`, {
                    class: `set-row`,
                    children: [
                      n(`span`, { children: f(`Guitar view`) }),
                      n(D, {
                        label: f(`Guitar view`),
                        options: d(B),
                        value: r.stageView.value,
                        onChange: (e) => l(r, e),
                        class: `seg--sm`,
                      }),
                    ],
                  }),
                !g &&
                  n(`div`, {
                    class: `set-row`,
                    children: [
                      n(`span`, { children: f(`Box position`) }),
                      n(`button`, {
                        type: `button`,
                        class: `btn`,
                        'aria-label': f(`Reset box position`),
                        title: f(`Reset box position`),
                        onClick: j,
                        children: f(`Reset`),
                      }),
                    ],
                  }),
              ],
            }),
          a.accounts &&
            n(V, { title: f(`My setup`), children: n(R, { store: r, onRestore: () => v(!1) }) }),
        ],
      }),
    })
  );
}
export { U as default };
