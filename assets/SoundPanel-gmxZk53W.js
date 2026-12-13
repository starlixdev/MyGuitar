// Edição local: Painel de som: timbres e controles dos efeitos do instrumento.
// Caminhos originais preservados. Consulte docs/ARQUITETURA.md antes de renomear módulos.
import { a as e } from './signals-CSqnLZAQ.js';
import { t } from './msg-Dfvzj6n2.js';
import { c as n, f as r, i, l as a, m as o, r as s, u as c } from './audio-CMaXBdLq.js';
import { y as l } from './register-BTPuKY8-.js';
import { d as u, i as d, l as f, n as p, o as m, s as h } from './preact-DQLwzdTU.js';
import {
  $t as g,
  Mt as _,
  Tt as ee,
  Xt as v,
  Zt as y,
  bt as te,
  wt as b,
  yt as ne,
} from './main-BBPtJzU8.js';
import { d as x, u as S } from './i18n-S-B_ADX3.js';
import { g as C, n as w, r as T, s as E, u as D } from './icons-YXUXUp2S.js';
import { c as re, r as ie, t as O } from './instrumentTiles-CL1DGNNo.js';
import { a as k, d as A, f as j, i as M, l as N, s as P, t as F } from './presets-DyRXxPv2.js';
import { M as ae, N as oe, P as se, h as ce, m as le, p as I } from './lazy-DAs_55i4.js';
import { n as L, t as R } from './song-session-CYsYccO8.js';
import { i as z, n as B, r as V, t as H } from './format-Bi_fdRK5.js';
import { t as U } from './Knob-iO8abSuG.js';
import { t as W } from './Sheet-VzOIvnNN.js';
import { t as ue } from './VolumeSlider-BaDCSBvo.js';
function G(e, t) {
  if (t === `master`) return e.master;
  let [n, r] = t.split(`.`);
  return e[n][r] ?? 0;
}
function K(e, t, n) {
  if (G(e, t) === n) return e;
  if (t === `master`) return { ...e, master: n };
  let [r, i] = t.split(`.`);
  return { ...e, [r]: { ...e[r], [i]: n } };
}
function de(e, t) {
  return e.reverb.type === t ? e : { ...e, reverb: { ...e.reverb, type: t } };
}
var fe = [
    { value: `room`, label: t(`Room`), title: t(`Room · A small space, short reverb`) },
    { value: `hall`, label: t(`Hall`), title: t(`Hall · A large space, long reverb`) },
  ],
  pe = [
    { value: `neck`, label: t(`Neck`), title: t(`Neck · Warmer and rounder`) },
    { value: `bridge`, label: t(`Bridge`), title: t(`Bridge · Brighter, with more bite`) },
  ];
function q({ store: e }) {
  let { guitar: t, pickup: n } = i.parse(o(`electric`, e.sampleSets.value));
  return p(`div`, {
    class: `sound-pickup`,
    children: [
      p(`span`, { children: S(`Pickup`) }),
      p(I, {
        label: S(`Pickup`),
        class: `seg--sm`,
        options: x(pe),
        value: n,
        onChange: (n) => {
          let r = i.id(t, n);
          ((e.sampleSets.value = { ...e.sampleSets.peek(), electric: r }), b(`electric`, r));
        },
      }),
    ],
  });
}
function J({ store: e, compact: t = !1 }) {
  e.fx.value;
  let n = A(e) !== null,
    r = n && j(e);
  return p(`section`, {
    class: `sound-electric sound-chips`,
    'aria-label': S(`Presets`),
    children: [
      n &&
        p(`button`, {
          type: `button`,
          class: `sound-chip`,
          'aria-pressed': r,
          title: S(`Song preset · The amp and effects as this song sets them`),
          onClick: () => L(e),
          children: S(t ? `Song` : `Song preset`),
        }),
      F.filter(
        (e) =>
          e.instrument === `electric` &&
          (!t || [`clean-electric`, `crunch`, `lead`].includes(e.id)),
      ).map((n) =>
        p(
          `button`,
          {
            type: `button`,
            class: `sound-chip`,
            'aria-pressed': !r && e.soundPreset.value === n.id,
            onClick: () => R(e, n),
            children: S(t && n.id === `clean-electric` ? `Clean` : n.name),
          },
          n.id,
        ),
      ),
      !r &&
        e.soundPreset.value === null &&
        p(`span`, {
          class: `sound-chip sound-custom`,
          role: `status`,
          title: S(`Custom · Your own amp and effects settings. Choose a preset to go back.`),
          children: S(`Custom`),
        }),
    ],
  });
}
function me({ store: e }) {
  return p(`button`, {
    type: `button`,
    class: `btn sound-adv-reset`,
    title: M(e).song
      ? S(`Reset · Every knob back to the song's sound`)
      : S(`Reset · Every knob back to this instrument's default sound`),
    disabled: k(e),
    onClick: () => N(e),
    children: [
      p(C, { children: p(`path`, { d: `M3 11a9 9 0 1 1 2.6 7.4M3 4v7h7` }) }),
      p(`span`, { children: S(`Reset`) }),
    ],
  });
}
var Y = { min: 0, max: 1, step: 0.01, pageStep: 0.1 },
  X = { min: -12, max: 12, step: 0.5, pageStep: 3 },
  he = { min: 60, max: 1e3, step: 10, pageStep: 100 },
  ge = { min: 0, max: 0.9, step: 0.01, pageStep: 0.1 },
  Z = (e, t, n = Y, r = z) => ({ path: e, label: t, range: n, format: r }),
  _e = [
    Z(`drive.gain`, t(`Drive`), Y, B),
    Z(`drive.tone`, t(`Tone`), Y, B),
    Z(`drive.level`, t(`Level`), Y, B),
  ],
  ve = [Z(`eq.low`, t(`Bass`), X, H), Z(`eq.mid`, t(`Mid`), X, H), Z(`eq.high`, t(`Treble`), X, H)],
  ye = Z(`reverb.mix`, t(`Amount`)),
  be = Z(`delay.mix`, t(`Amount`)),
  xe = [Z(`delay.timeMs`, t(`Time`), he, V), Z(`delay.feedback`, t(`Repeats`), ge)];
function Q({ id: e, name: t, hint: n, on: r, children: i }) {
  return p(`section`, {
    class: `pedal`,
    'data-fx': e,
    'data-on': r || void 0,
    'aria-label': t,
    'aria-description': n,
    children: [
      p(`h4`, {
        class: `pedal-name`,
        title: n,
        children: [p(`i`, { class: `pedal-led`, 'aria-hidden': `true` }), t],
      }),
      n && p(`p`, { class: `pedal-hint`, children: n }),
      p(`div`, { class: `pedal-knobs`, children: i }),
    ],
  });
}
function Se({ store: e, showPickup: t = !0, showReset: n = !0 }) {
  let r = e.fx.value,
    i = e.instrument.value,
    a = ae(se(e)),
    o = i === `electric` && r.drive.type !== `off`,
    c = e.songDrive.value,
    l = g(r.rig, e.songRecord.value),
    u = e.soundPreset.value,
    d = F.find((e) => e.id === u)?.name,
    f = (t) => {
      t !== e.fx.peek() && ((e.fx.value = t), (e.soundPreset.value = P(e.instrument.peek(), t)));
    },
    m = (t, n = {}) => {
      let i = (e) => (n.drive ? y(e, c, l) : e);
      return p(
        U,
        {
          label: S(t.label),
          value: i(G(r, t.path)),
          range: t.range,
          defaultValue: i(G(s, t.path)),
          format: t.format,
          dim: n.dim,
          small: n.small,
          onChange: (r) => f(K(e.fx.peek(), t.path, n.drive ? v(r, c, l) : r)),
        },
        t.path,
      );
    },
    h = r.delay.mix === 0,
    _ = r.eq.low === 0 && r.eq.mid === 0 && r.eq.high === 0;
  return p(`div`, {
    class: `sound-adv`,
    id: `sound-advanced`,
    'data-electric': i === `electric` || void 0,
    children: [
      p(`div`, {
        class: `sound-adv-head`,
        children: [
          i === `electric`
            ? p(`h3`, {
                class: `sound-library-title`,
                children: [p(E, {}), S(a.label), a.sub && p(`em`, { children: S(a.sub) })],
              })
            : p(`span`, {
                class: `sound-adv-now`,
                children: [S(a.label), ` · `, p(`b`, { children: S(d || `Custom`) })],
              }),
          i === `electric` && t && p(q, { store: e }),
          n && p(me, { store: e }),
        ],
      }),
      i === `electric` && p(J, { store: e }),
      p(`div`, {
        class: `sound-board`,
        'data-amped': o || void 0,
        children: [
          o &&
            p(Q, {
              id: `amp`,
              name: S(`Amp`),
              on: !0,
              children: [
                _e.map((e) => m(e, e.path === `drive.gain` ? { drive: !0 } : {})),
                c !== 0 &&
                  p(`p`, {
                    class: `pedal-song`,
                    children:
                      c < 0
                        ? S(`This part of the song: guitar volume knob down {n}, less distortion`, {
                            n: (-c * 10).toFixed(1),
                          })
                        : S(`This part of the song: guitar volume knob up {n}, more distortion`, {
                            n: (c * 10).toFixed(1),
                          }),
                  }),
              ],
            }),
          p(Q, {
            id: `eq`,
            name: S(`EQ`),
            hint: S(`Bass, middle and treble of the whole sound.`),
            on: !_,
            children: ve.map((e) => m(e)),
          }),
          p(Q, {
            id: `reverb`,
            name: S(`Reverb`),
            hint: S(`The room you play in: small room or big hall.`),
            on: r.reverb.mix > 0,
            children: [
              m(ye),
              p(I, {
                label: S(`Reverb type`),
                options: x(fe),
                value: r.reverb.type,
                onChange: (t) => f(de(e.fx.peek(), t)),
                class: `seg--sm pedal-seg`,
              }),
            ],
          }),
          p(Q, {
            id: `delay`,
            name: S(`Delay`),
            hint: S(`Echo: each note repeats after a short gap.`),
            on: !h,
            children: [
              m(be),
              p(`div`, {
                class: `pedal-small`,
                children: xe.map((e) => m(e, { small: !0, dim: h })),
              }),
            ],
          }),
        ],
      }),
    ],
  });
}
var Ce = { acoustic: w, nylon: D, electric: E, bass: T },
  we = [
    { value: `sounds`, label: t(`Sounds`) },
    { value: `advanced`, label: t(`Advanced`) },
  ],
  Te = [
    { value: `auto`, label: t(`Auto`), title: t(`Songs play mp, your own bass playing mf`) },
    { value: `p`, label: `p`, title: t(`Softest recorded pluck`) },
    { value: `mp`, label: `mp`, title: t(`Soft pluck`) },
    { value: `mf`, label: `mf`, title: t(`Medium pluck`) },
    { value: `f`, label: `f`, title: t(`Hardest pluck, the most finger snap`) },
  ],
  Ee = [
    { value: `0`, label: t(`Off`), title: t(`No vibrato on held notes`) },
    { value: `10`, label: t(`Gentle`), title: t(`Gentle · A light finger vibrato on held notes`) },
    { value: `25`, label: t(`Medium`), title: t(`Medium · A clear, singing vibrato`) },
    { value: `40`, label: t(`Wide`), title: t(`Wide · A big rock vibrato`) },
  ],
  $ = (e) => e.map((e) => ({ ...e, label: S(e.label), title: e.title && S(e.title) }));
function De({ deps: t, onClose: i }) {
  let { store: s } = t,
    g = s.instrument.value,
    v = se(s),
    y = re(),
    x = _(),
    w = s.sampleSets.value,
    T = l.value,
    E = d(null),
    D = d(!1);
  m(() => {
    x &&
      (E.current?.closest(`.sheet-body`)?.scrollTo(0, 0),
      (D.current &&= (document.getElementById(`panel-sound-title`)?.focus(), !1)));
  }, [x, T]);
  let k = (e, t) => {
      ((D.current = t.detail === 0), (l.value = e));
    },
    A = g === `electric`,
    j = A ? s.autoVibratoElectric : s.autoVibrato,
    M = A ? (s.songVibrato.value ?? j.value) : j.value,
    [N, P] = h(v);
  f(() => P(v), [v]);
  let F = ae(N),
    L = Ce[F.instrument],
    R = F.instrument === `electric` ? void 0 : c[F.instrument],
    z = R ? [...(r(F.instrument) ? [{ id: n, ...a }] : []), ...R] : [],
    B = (e) => v === N && o(F.instrument, w) === e,
    V = (t, n) => {
      e(() => {
        let e = { ...s.sampleSets.peek(), [t]: n };
        ((s.sampleSets.value = e), b(t, n), oe(s, N));
      });
    },
    H = (e) => {
      (P(e), oe(s, e));
    },
    U = (e) =>
      p(
        `button`,
        {
          type: `button`,
          class: `sound-chip`,
          'aria-pressed': B(e.id),
          title: e.detail ? S(e.detail) : void 0,
          onClick: () => V(F.instrument, e.id),
          children: S(e.label),
        },
        `${N}:${e.id}`,
      ),
    G = p(`div`, {
      class: `sound-playing`,
      role: `group`,
      'aria-label': S(`Playing`),
      children: [
        p(`p`, { class: `sound-group`, children: S(`Playing`) }),
        p(ce, {
          id: `sound-ring`,
          label: S(`Let ring`),
          help: S(`Notes keep ringing after you let go.`),
          checked: s.letRing.value,
          onChange: (e) => (s.letRing.value = e),
        }),
        g !== `bass` &&
          p(`div`, {
            class: `sound-vibrato`,
            children: [
              p(`span`, {
                children: [
                  p(`b`, { children: S(`Auto vibrato`) }),
                  p(`small`, {
                    children: S(`Held notes ease into a finger vibrato (guitars, not the bass).`),
                  }),
                ],
              }),
              p(I, {
                label: S(`Auto vibrato`),
                class: `seg--sm`,
                options: $(Ee),
                value: `${M}`,
                onChange: (e) => {
                  let t = Number(e);
                  (A && (s.songVibrato.value = null), (j.value = t), ne(t, A));
                },
              }),
            ],
          }),
      ],
    }),
    K = p(u, {
      children: [
        p(`div`, {
          class: `sound-menu-tools`,
          children: p(ue, {
            label: S(`Volume`),
            title: S(`App volume · Everything you hear, saved on this device`),
            value: s.volume.value,
            onChange: (e) => {
              ((s.volume.value = e), ee(e));
            },
          }),
        }),
        p(`div`, {
          class: `sound-instruments`,
          role: `tablist`,
          'aria-label': S(`Instrument sounds`),
          onKeyDown: (e) => {
            let t = O.length,
              n = O.findIndex((e) => e.value === N),
              r =
                e.key === `ArrowRight`
                  ? (n + 1) % t
                  : e.key === `ArrowLeft`
                    ? (n + t - 1) % t
                    : e.key === `Home`
                      ? 0
                      : e.key === `End`
                        ? t - 1
                        : -1;
            r < 0 ||
              (e.preventDefault(),
              e.stopPropagation(),
              H(O[r].value),
              e.currentTarget.querySelectorAll(`[role="tab"]`)[r]?.focus());
          },
          children: O.map((e) =>
            p(
              `button`,
              {
                type: `button`,
                role: `tab`,
                id: `sound-tab-${e.value}`,
                'aria-selected': N === e.value,
                'aria-controls': `sound-options`,
                tabIndex: N === e.value ? 0 : -1,
                'data-instrument': e.value,
                title: S(e.title),
                onClick: (t) => {
                  (H(e.value), y && i(t.detail === 0));
                },
                children: [
                  p(ie, { id: e.instrument, guitar: e.guitar }),
                  p(`span`, {
                    children: [S(e.label), e.sub && p(`small`, { children: S(e.sub) })],
                  }),
                ],
              },
              e.value,
            ),
          ),
        }),
        p(`div`, {
          class: `sound-library`,
          id: `sound-options`,
          role: `tabpanel`,
          'aria-labelledby': `sound-tab-${N}`,
          'data-instrument': F.instrument,
          children: [
            z.length > 0 &&
              p(u, {
                children: [
                  p(`h3`, {
                    class: `sound-library-title`,
                    children: [
                      p(L, {}),
                      S(F.label),
                      F.sub && p(`em`, { children: S(F.sub) }),
                      p(`span`, { children: S(`Recordings`) }),
                    ],
                  }),
                  p(`div`, { class: `sound-chips sound-recordings`, children: z.map(U) }),
                ],
              }),
            F.instrument === `bass` &&
              p(`div`, {
                class: `sound-takes`,
                children: [
                  p(`span`, {
                    title: S(
                      `Which recorded pluck the bass plays, free play and backing band alike`,
                    ),
                    children: S(`Bass takes`),
                  }),
                  p(I, {
                    label: S(`Bass takes`),
                    class: `seg--sm`,
                    options: Te.map((e) => ({
                      ...e,
                      label: e.value === `auto` ? S(e.label) : e.label,
                      title: e.title && S(e.title),
                    })),
                    value: s.bassTakes.value,
                    onChange: (e) => {
                      ((s.bassTakes.value = e), te(e));
                    },
                  }),
                ],
              }),
          ],
        }),
        !x && G,
      ],
    });
  return x
    ? p(W, {
        id: `panel-sound`,
        title: S(T === `advanced` ? `Advanced` : `Instrument & sound`),
        kind: `side`,
        learning: !0,
        onClose: i,
        actions:
          T === `advanced` &&
          p(u, {
            children: [
              p(`button`, {
                type: `button`,
                class: `new-sound-back`,
                'aria-label': S(`Back`),
                title: S(`Back`),
                onClick: (e) => k(`sounds`, e),
                children: [
                  p(C, { children: p(`path`, { d: `m14 6-6 6 6 6` }) }),
                  p(`span`, { children: S(`Back`) }),
                ],
              }),
              p(me, { store: s }),
            ],
          }),
        children:
          T === `advanced`
            ? p(`div`, {
                ref: E,
                id: `new-sound-content`,
                class: `new-sound-advanced-page`,
                children: p(Se, { store: s, showPickup: !1, showReset: !1 }),
              })
            : p(`div`, {
                ref: E,
                id: `new-sound-content`,
                class: `new-sound-main`,
                children: [
                  K,
                  A &&
                    p(`div`, {
                      class: `new-sound-quick`,
                      children: [
                        p(q, { store: s }),
                        p(`div`, {
                          class: `new-sound-row`,
                          children: [
                            p(`span`, { children: S(`Sound`) }),
                            p(J, { store: s, compact: !0 }),
                          ],
                        }),
                      ],
                    }),
                  G,
                  p(`button`, {
                    type: `button`,
                    class: `new-sound-advanced-link`,
                    'aria-controls': `new-sound-content`,
                    onClick: (e) => k(`advanced`, e),
                    children: [
                      p(`span`, { children: S(`Advanced`) }),
                      p(C, { children: p(`path`, { d: `m9 6 6 6-6 6` }) }),
                    ],
                  }),
                ],
              }),
      })
    : p(W, {
        id: `panel-sound`,
        title: S(y ? `Instrument & sound` : `Sound`),
        kind: `side`,
        learning: !0,
        onClose: i,
        children: [
          p(I, {
            class: `sound-views`,
            idBase: `sound-view`,
            label: S(`Sound`),
            options: $(we),
            value: T,
            onChange: (e) => (l.value = e),
          }),
          p(`div`, {
            class: `sound-view`,
            ...le(`sound-view`, T),
            children: T === `sounds` ? K : p(Se, { store: s }),
          }),
        ],
      });
}
export { De as default };
