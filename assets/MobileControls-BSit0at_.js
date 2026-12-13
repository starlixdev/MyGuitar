const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      'assets/MobileSheetContent-BC0XX6HK.js',
      'assets/keys-BmcoUeIG.js',
      'assets/music-B3Lp4KF_.js',
      'assets/notes-B0u1JHH8.js',
      'assets/levels-D14XIcuv.js',
      'assets/preact-DQLwzdTU.js',
      'assets/signals-CSqnLZAQ.js',
      'assets/main-BBPtJzU8.js',
      'assets/msg-Dfvzj6n2.js',
      'assets/audio-CMaXBdLq.js',
      'assets/notes-BHX5YtbP.js',
      'assets/analytics-BOt-bZiq.js',
      'assets/catalog-CrWjazFb.js',
      'assets/rolldown-runtime-DK3Fl9T5.js',
      'assets/hold-CZC4kSUp.js',
      'assets/early-F-7VY4IS.js',
      'assets/register-BTPuKY8-.js',
      'assets/headstock-orientation-DAqq-aBx.js',
      'assets/acoustic-art-BB5Lb9jE.js',
      'assets/brand-kbYwbHc1.js',
      'assets/main-X2IgubV8.css',
      'assets/i18n-S-B_ADX3.js',
      'assets/ChordLevel-CITiK7Nz.js',
      'assets/lazy-DAs_55i4.js',
      'assets/icons-YXUXUp2S.js',
      'assets/instrumentTiles-CL1DGNNo.js',
      'assets/link-BcVYThMr.js',
      'assets/presets-DyRXxPv2.js',
      'assets/format-VBfQu45A.js',
      'assets/AutoStrum-9AmNF6iu.js',
      'assets/music-DzviyUy6.js',
      'assets/bass-CUuJFrxF.js',
      'assets/solo-COz9wXWL.js',
      'assets/assignments-CItFlODN.js',
      'assets/chordSymbol-BUnYjfCz.js',
      'assets/KeySelect-CJven3N0.js',
      'assets/StylePopover-V5J2l0fs.js',
      'assets/rhythmView-DyJQIrJ4.js',
      'assets/barStarts-CM_K1JDT.js',
      'assets/meter-Dap1HIOi.js',
      'assets/StepGrid-n6Tcx1wl.js',
      'assets/Tip-BQ3fVUSQ.js',
      'assets/Tip-DCKJwgN3.css',
      'assets/rhythm-CEYgz6bH.css',
    ]),
) => i.map((i) => d[i]);
import { i as e, m as t } from './audio-CMaXBdLq.js';
import { c as n } from './analytics-BOt-bZiq.js';
import { l as r, p as i, u as a, x as o } from './register-BTPuKY8-.js';
import { d as s, i as c, l, n as u, s as d, t as f } from './preact-DQLwzdTU.js';
import { Mt as p } from './main-BBPtJzU8.js';
import { u as m } from './i18n-S-B_ADX3.js';
import { f as h, g, o as _, p as v } from './icons-YXUXUp2S.js';
import { d as y, f as b, h as x, o as S, r as C, s as w } from './instrumentTiles-CL1DGNNo.js';
import { g as T, x as E } from './presets-DyRXxPv2.js';
import { _ as D, g as O, t as k, v as A, y as j } from './lazy-DAs_55i4.js';
import { n as M, r as N, t as P } from './StrumReset-zhPJv5jz.js';
function F({ deps: n }) {
  let { store: i } = n;
  if (!b.value) return null;
  let c = e.parse(t(`electric`, i.sampleSets.value)).guitar;
  return u(s, {
    children: [
      u(V, { deps: n, placement: `header` }),
      u(`div`, {
        class: `mobile-header-actions`,
        children: [
          u(`button`, {
            type: `button`,
            class: `btn mobile-instrument`,
            'aria-label': m(`Instrument & sound`),
            'aria-expanded': a(i) === `sound`,
            onPointerDown: () => void k(`sound`).catch(() => {}),
            onClick: (e) => o(i, `sound`, e),
            children: [
              u(C, { id: i.instrument.value, guitar: c }),
              u(`svg`, {
                class: `mobile-instrument-chevron`,
                viewBox: `0 0 24 24`,
                fill: `none`,
                stroke: `currentColor`,
                'stroke-width': `2`,
                'stroke-linecap': `round`,
                'stroke-linejoin': `round`,
                'aria-hidden': `true`,
                children: u(`path`, { d: `m6 9 6 6 6-6` }),
              }),
            ],
          }),
          u(`button`, {
            type: `button`,
            class: `btn btn--icon`,
            'aria-label': m(`Settings`),
            'aria-expanded': a(i) === `settings`,
            onPointerDown: () => void k(`settings`).catch(() => {}),
            onClick: (e) => o(i, `settings`, e),
            children: u(v, {}),
          }),
          u(x, {
            store: i,
            idPrefix: `mobile-mm`,
            mobile: !0,
            playExtra: u(N, { deps: n, id: `metro-mobile` }),
            onExplore: () => {
              (r(i, !1), S(!0));
            },
          }),
        ],
      }),
    ],
  });
}
function I({ store: e }) {
  return !b.value || e.progression.value === null
    ? null
    : u(`div`, {
        class: `mobile-session`,
        children: [
          u(`button`, {
            type: `button`,
            class: `mobile-session-name`,
            onClick: (t) => o(e, `songs`, t),
            children: E(e),
          }),
          u(`span`, {
            children: [
              e.musicalKey.value,
              e.capo.value > 0 ? ` · ${m(`Capo`)} ${e.capo.value}` : ``,
            ],
          }),
          u(`button`, {
            type: `button`,
            class: `mobile-exit`,
            'aria-label': m(`Back to free play`),
            onClick: () => T(e),
            children: u(g, { children: u(`path`, { d: `m6 6 12 12M6 18 18 6` }) }),
          }),
        ],
      });
}
function L() {
  let [e, t] = d(null);
  return (
    l(() => {
      let e = document.getElementById(`pads`);
      if (!e) return;
      let n = () => t(e.querySelector(`.gs-pads`));
      n();
      let r = new MutationObserver(n);
      return (r.observe(e, { childList: !0 }), () => r.disconnect());
    }, []),
    e
  );
}
function R({ store: e }) {
  let t = L();
  return t
    ? f(
        u(`button`, {
          type: `button`,
          class: `btn mobile-chord-edit mobile-chord-reset`,
          'aria-label': m(`Reset`),
          onClick: () => e.chordResetRequest.value++,
          children: [
            u(g, { children: u(`path`, { d: `M3 10a9 9 0 1 1 2.6 8.4M3 4v6h6` }) }),
            u(`span`, { children: m(`Reset`) }),
          ],
        }),
        t,
      )
    : null;
}
function z() {
  let e = L();
  return e
    ? f(
        u(`button`, {
          type: `button`,
          class: `btn mobile-chord-edit`,
          'aria-label': m(`Edit chords`),
          'aria-haspopup': `dialog`,
          onClick: () => (w.value = `chords`),
          children: [u(_, {}), u(`span`, { children: m(`Edit`) })],
        }),
        e,
      )
    : null;
}
function B({ deps: e }) {
  let t = w.value,
    r = c(null);
  l(() => {
    r.current && i(r.current);
  }, []);
  let [a, o] = d(null),
    [s, f] = d(!1);
  return (
    l(() => {
      if (!t) return;
      let e = !0;
      (f(!1),
        n(
          () =>
            import(`./MobileSheetContent-BC0XX6HK.js`).then(
              (t) => {
                e && o(() => t.default);
              },
              () => {
                e && f(!0);
              },
            ),
          __vite__mapDeps([
            0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23,
            24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43,
          ]),
        ));
      let i = r.current,
        a = document.activeElement,
        s = { left: window.scrollX, top: window.scrollY };
      return (
        i?.showModal(),
        window.scrollTo({ ...s, behavior: `instant` }),
        () => {
          ((e = !1), i?.close(), a?.focus({ preventScroll: !0 }));
        }
      );
    }, [t]),
    u(`dialog`, {
      ref: r,
      role: `dialog`,
      class: `mobile-sheet`,
      'data-kind': t,
      'aria-label': m(t === `chords` ? `Edit chords` : `Strumming`),
      onCancel: () => (w.value = null),
      children: [
        u(`header`, {
          children: [
            u(`h2`, { children: m(t === `chords` ? `Edit chords` : `Strumming`) }),
            u(`div`, {
              class: `sp-heading-actions`,
              children: [
                t === `strum` && u(P, { store: e.store }),
                u(`button`, {
                  type: `button`,
                  class: `btn btn--icon`,
                  'aria-label': m(`Close`),
                  onClick: () => (w.value = null),
                  children: u(g, { children: u(`path`, { d: `m6 6 12 12M6 18 18 6` }) }),
                }),
              ],
            }),
          ],
        }),
        t === `strum` && u(O, {}),
        t &&
          (a
            ? u(a, { deps: e, kind: t })
            : u(`p`, {
                role: `status`,
                children: m(s ? `Could not load. Close and try again.` : `Loading…`),
              })),
      ],
    })
  );
}
function V({ deps: e, placement: t = `footer` }) {
  let { store: n } = e,
    r = n.progression.value,
    [i, c] = d(!1);
  if ((l(() => c(!1), [r]), p() || !b.value || (t === `header`) !== y.value)) return null;
  let f = r !== null && t === `footer`;
  return u(s, {
    children: [
      f &&
        u(`button`, {
          type: `button`,
          class: `mobile-dock-handle`,
          'aria-label': m(i ? `Hide controls` : `Playback controls`),
          'aria-expanded': i,
          'aria-controls': `mobile-playback-controls`,
          onClick: () => c(!i),
          children: [
            u(`span`, { class: `mobile-dock-grip`, 'aria-hidden': `true` }),
            u(`span`, { class: `mobile-dock-handle-label`, children: m(`Playback controls`) }),
            u(g, { children: u(`path`, { d: i ? `m5 9 7 7 7-7` : `m5 15 7-7 7 7` }) }),
          ],
        }),
      u(`nav`, {
        id: `mobile-playback-controls`,
        class: `rb phone-bar mobile-dock`,
        'data-song': r !== null || void 0,
        hidden: f && !i,
        'aria-label': m(`Playback and menus`),
        children: [
          u(D, { deps: e, label: !0 }),
          r !== null && u(j, { store: n, label: !0 }),
          u(`button`, {
            type: `button`,
            class: `btn`,
            'data-learning-control': `songs`,
            'aria-label': m(`Songs & recordings`),
            'aria-expanded': a(n) === `songs`,
            onClick: (e) => o(n, `songs`, e),
            children: [
              u(g, {
                children: [
                  u(`path`, { d: `M9 18V5l11-2v13` }),
                  u(`circle`, { cx: `6`, cy: `18`, r: `3` }),
                  u(`circle`, { cx: `17`, cy: `16`, r: `3` }),
                ],
              }),
              u(`span`, { children: m(`Songs`) }),
            ],
          }),
          u(M, { store: n, id: `speed-mobile`, compact: !0 }),
          r === null &&
            u(`button`, {
              type: `button`,
              class: `btn`,
              'data-learning-control': `strum`,
              'aria-haspopup': `dialog`,
              onClick: () => (w.value = `strum`),
              children: [u(h, {}), u(`span`, { children: m(`Strum`) })],
            }),
          u(`button`, {
            type: `button`,
            class: `btn`,
            'data-learning-control': `band`,
            'aria-label': m(`Backing band`),
            'aria-expanded': a(n) === `rhythm`,
            onClick: (e) => o(n, `rhythm`, e),
            children: [
              u(g, {
                children: [
                  u(`ellipse`, { cx: `12`, cy: `10`, rx: `8`, ry: `3` }),
                  u(`path`, { d: `M4 10v7c0 4 16 4 16 0v-7M7 12v7m10-7v7M5 3l6 4m8-4-6 4` }),
                ],
              }),
              u(`span`, { children: m(`Band`) }),
            ],
          }),
          u(A, { deps: e, activeOnly: !0 }),
        ],
      }),
      u(B, { deps: e }),
    ],
  });
}
export {
  z as MobileChordEdit,
  R as MobileChordReset,
  V as MobileDock,
  F as MobileHeader,
  I as MobileSession,
  B as MobileSheet,
};
