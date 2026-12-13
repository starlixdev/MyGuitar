// Edição local: Montagem da interface principal e ligação dos controles com o estado reativo.
// Caminhos originais preservados. Consulte docs/ARQUITETURA.md antes de renomear módulos.
const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      'assets/AlongView-DEgrvdRM.js',
      'assets/catalog-CrWjazFb.js',
      'assets/rolldown-runtime-DK3Fl9T5.js',
      'assets/msg-Dfvzj6n2.js',
      'assets/music-B3Lp4KF_.js',
      'assets/notes-B0u1JHH8.js',
      'assets/keys-BmcoUeIG.js',
      'assets/levels-D14XIcuv.js',
      'assets/preact-DQLwzdTU.js',
      'assets/signals-CSqnLZAQ.js',
      'assets/i18n-S-B_ADX3.js',
      'assets/analytics-BOt-bZiq.js',
      'assets/early-F-7VY4IS.js',
      'assets/rhythmView-DyJQIrJ4.js',
      'assets/barStarts-CM_K1JDT.js',
      'assets/catalog-Q5EUlSOY.js',
      'assets/music-DzviyUy6.js',
      'assets/bass-CUuJFrxF.js',
      'assets/solo-COz9wXWL.js',
      'assets/rhythm-CEYgz6bH.css',
      'assets/SongPattern-Bqnb8WQu.js',
      'assets/main-BBPtJzU8.js',
      'assets/audio-CMaXBdLq.js',
      'assets/notes-BHX5YtbP.js',
      'assets/hold-CZC4kSUp.js',
      'assets/register-BTPuKY8-.js',
      'assets/headstock-orientation-DAqq-aBx.js',
      'assets/acoustic-art-BB5Lb9jE.js',
      'assets/brand-kbYwbHc1.js',
      'assets/main-X2IgubV8.css',
      'assets/lazy-DAs_55i4.js',
      'assets/icons-YXUXUp2S.js',
      'assets/instrumentTiles-CL1DGNNo.js',
      'assets/link-BcVYThMr.js',
      'assets/presets-DyRXxPv2.js',
      'assets/format-VBfQu45A.js',
      'assets/song-session-CYsYccO8.js',
      'assets/progression-pvLVE0Eh.js',
      'assets/songPattern-Cmf_14U1.js',
      'assets/FreeChordBox-BKVrb7pf.js',
      'assets/StepGrid-n6Tcx1wl.js',
      'assets/songs-strip-B729q7la.js',
      'assets/songs-strip-BoWBqV67.css',
      'assets/ChordLevel-CITiK7Nz.js',
      'assets/SessionBar-DlwPUaVf.js',
      'assets/status-BTZgs2Pd.js',
      'assets/AutoStrum-9AmNF6iu.js',
      'assets/song-pattern-DlfEd6O8.css',
      'assets/PracticePanel-Cf_1f2tv.js',
      'assets/PatternStrip-s3aQ2_Nz.js',
      'assets/PatternStrip-COx6me3d.css',
      'assets/BassLine--El1_oPv.js',
      'assets/MobilePattern-CJRMV3Yn.js',
      'assets/meter-Dap1HIOi.js',
      'assets/KeyboardEditor-MTi0It5p.js',
      'assets/identify-BLdjMSMs.js',
      'assets/chordSymbol-BUnYjfCz.js',
      'assets/assignments-CItFlODN.js',
      'assets/StylePopover-V5J2l0fs.js',
      'assets/Tip-BQ3fVUSQ.js',
      'assets/Tip-DCKJwgN3.css',
      'assets/SoloLegend-CArlAji0.js',
      'assets/SongPlayback--5Fl8F-7.js',
      'assets/SongProgress-vIH4PTRu.js',
      'assets/QuickAmp-uuc3jbyg.js',
      'assets/format-Bi_fdRK5.js',
      'assets/songPanelPosition-Dc5cOioR.js',
      'assets/Knob-iO8abSuG.js',
      'assets/QuickAmp-CkxL8xUo.css',
      'assets/KeyboardGame-BsMgQNXt.js',
      'assets/timing-vFlwY-Gk.js',
      'assets/runtime-Btfl_0XY.js',
      'assets/off-shape-fingers-BJ3QR04N.js',
      'assets/KeyboardGame-76wjsW9n.css',
      'assets/InstallNudge-DguN0oqY.js',
      'assets/nudge-DyMlV1YB.js',
      'assets/InstallNudge-BisCyBXW.css',
      'assets/FeedbackNudge-D3tCo2Pf.js',
      'assets/features-DrJErSTo.js',
      'assets/FeedbackNudge-Dis44hOH.css',
      'assets/library-C_Gm9zW1.js',
      'assets/keySpellings-MW2UXGVx.js',
      'assets/dist-Cm-Jdib2.js',
      'assets/bass-NOeVxJKt.js',
      'assets/deepLink-BG-hDR8J.js',
      'assets/pages-BcWw82Rz.js',
      'assets/chords-DJx-6loC.js',
      'assets/belowFold-DcC_t_OZ.js',
      'assets/assignmentsStore-BVILrhEb.js',
    ]),
) => i.map((i) => d[i]);
import { o as e, r as t } from './signals-CSqnLZAQ.js';
import { t as n } from './msg-Dfvzj6n2.js';
import { c as r } from './analytics-BOt-bZiq.js';
import { _ as i, f as a, l as o, m as s, p as c, u as l, x as u } from './register-BTPuKY8-.js';
import {
  d,
  f,
  i as p,
  l as m,
  n as h,
  o as g,
  r as _,
  s as v,
  t as y,
  u as b,
} from './preact-DQLwzdTU.js';
import { n as x } from './brand-kbYwbHc1.js';
import {
  A as S,
  C as ee,
  E as te,
  S as C,
  T as w,
  f as ne,
  g as re,
  h as ie,
  k as ae,
  m as oe,
  p as T,
  tt as se,
  vt as ce,
  w as le,
  x as ue,
  y as de,
} from './main-BBPtJzU8.js';
import { d as fe, o as pe, u as E } from './i18n-S-B_ADX3.js';
import { a as me, f as he, h as ge, i as _e, o as ve, p as ye, t as be } from './icons-YXUXUp2S.js';
import {
  a as xe,
  c as D,
  f as O,
  i as Se,
  o as Ce,
  p as we,
  u as Te,
} from './instrumentTiles-CL1DGNNo.js';
import { x as Ee } from './presets-DyRXxPv2.js';
import {
  A as De,
  S as Oe,
  _ as ke,
  a as Ae,
  b as je,
  c as Me,
  d as Ne,
  f as Pe,
  i as k,
  n as Fe,
  p as Ie,
  r as Le,
  s as Re,
  t as ze,
  v as Be,
  y as Ve,
} from './lazy-DAs_55i4.js';
import { n as He, r as Ue, t as We } from './StrumReset-zhPJv5jz.js';
import {
  a as Ge,
  c as Ke,
  i as qe,
  l as Je,
  n as Ye,
  o as Xe,
  r as Ze,
  s as Qe,
  t as $e,
} from './status-BTZgs2Pd.js';
import { n as et } from './solo-COz9wXWL.js';
import { p as tt, r as nt } from './nudge-DyMlV1YB.js';
import { t as rt } from './ChordLevel-CITiK7Nz.js';
import { i as it, n as at, r as ot } from './AutoStrum-9AmNF6iu.js';
import {
  a as st,
  c as ct,
  d as lt,
  l as ut,
  n as dt,
  o as ft,
  r as pt,
  s as mt,
  u as ht,
} from './SessionBar-DlwPUaVf.js';
import { t as gt } from './KeySelect-CJven3N0.js';
import { t as _t } from './songPanelPosition-Dc5cOioR.js';
import { n as vt, t as yt } from './StudioBar-DmKU1B3E.js';
function bt(e, t, n, r = 12, i = 8) {
  let a = (t) => t.bottom > t.top && t.right > t.left && t.left < e.right && t.right > e.left,
    o = t.filter((t) => a(t) && t.top > e.top);
  if (!o.length) return { lift: 0, clear: !0 };
  let s = e.bottom - (Math.min(...o.map((e) => e.top)) - r);
  if (s <= 0) return { lift: 0, clear: !0 };
  let c = n.filter((t) => a(t) && t.bottom <= e.bottom),
    l = c.length ? e.top - (Math.max(...c.map((e) => e.bottom)) + r) : s,
    u = Math.max(0, Math.min(s, l));
  return { lift: u, clear: u >= s - (r - i) };
}
function xt() {
  let e = p(null);
  return (
    g(() => {
      let t = e.current;
      if (!t) return;
      let n = (e) => [...document.querySelectorAll(e)].map((e) => e.getBoundingClientRect()),
        r = 0,
        i = !1,
        a = 0,
        o = () => Math.round(t.getBoundingClientRect().height),
        s = () => {
          t.style.marginTop = ``;
          let e = bt(
              t.getBoundingClientRect(),
              n(`.pads-col > *`),
              n(`.playback-dock, .session-pick`),
            ),
            r = t.currentCSSZoom ?? (parseFloat(getComputedStyle(t).zoom) || 1);
          return (e.lift && (t.style.marginTop = `${-Math.ceil(e.lift / r)}px`), e.clear);
        },
        c = () => {
          ((r = 0),
            (i || (t.dataset.tight !== void 0 && o() < a)) && delete t.dataset.tight,
            (i = !1),
            (t.style.marginTop = ``),
            !D() &&
              !s() &&
              t.dataset.art !== void 0 &&
              t.dataset.tight === void 0 &&
              ((t.dataset.tight = ``), s(), (a = o())));
        },
        l = () => {
          r ||= requestAnimationFrame(c);
        },
        u = () => {
          ((i = !0), l());
        };
      c();
      let d = new ResizeObserver(l);
      d.observe(t);
      for (let e of document.querySelectorAll(`.pads-col, .pads-col > *`)) d.observe(e);
      return (
        addEventListener(`resize`, u),
        () => {
          (d.disconnect(), removeEventListener(`resize`, u), cancelAnimationFrame(r));
        }
      );
    }, []),
    e
  );
}
var St = (e) => {
  let t = e.progression.value;
  return t === null ? null : Qe(Ee(e), t.startsWith(`user:`));
};
function Ct(e, t, n) {
  let r = _(null),
    i = Je(e, n);
  return !i || r.value === i
    ? null
    : h(`img`, {
        class: t,
        src: `/MyGuitar/artists/${i}-200.webp`,
        srcset: `/MyGuitar/artists/${i}-200.webp 1x, /artists/${i}-300.webp 2x`,
        width: 300,
        height: 300,
        alt: ``,
        loading: `lazy`,
        decoding: `async`,
        onError: () => {
          r.value = i;
        },
      });
}
var A = e(!0),
  wt = 8e3;
function Tt(e) {
  let t = document.getElementById(`song-page-title`)?.closest(`.song-page`),
    n = [...(t?.querySelectorAll(`.song-version`) ?? [])].find((t) => t.dataset.songId === e),
    r = n?.querySelector(`h3 a`)?.href;
  return r && new URL(r).pathname === location.pathname && t?.querySelector(`#song-chords`)
    ? n
    : null;
}
function Et({ deps: e }) {
  let { store: t } = e,
    n = _(!1),
    r = t.engineState.value,
    i = t.loadProgress.value,
    a = i.tier >= 1 || r === `error` || (r === `ready` && !!i.unavailable);
  m(() => {
    if (!n.value) return;
    if (a) {
      A.value = !1;
      return;
    }
    let e = setTimeout(() => {
      A.value = !1;
    }, wt);
    return () => clearTimeout(e);
  }, [n.value, a]);
  let o = St(t),
    s = Ct(o?.artist, `phone-start-art`, o?.title);
  if (!A.value || !D()) return null;
  let c = a ? E(`Tap to play`) : n.value ? E(`Starting`) : E(`Loading sounds`),
    l = o ? `div` : `button`,
    u = o ? Tt(t.progression.value) : null,
    f = h(d, {
      children: [
        o && a && h(ke, { deps: e, label: !0 }),
        o && !a && h(`span`, { class: `phone-start-status`, role: `status`, children: c }),
        !a && h(`span`, { class: `spinner`, 'aria-hidden': `true` }),
        u &&
          h(`a`, {
            class: `phone-start-guide`,
            href: `#song-chords`,
            onClick: (e) => {
              (e.preventDefault(),
                e.stopPropagation(),
                (A.value = !1),
                Ce(!0, document.querySelector(`.new-site-trigger`) ?? void 0),
                requestAnimationFrame(() => {
                  let e = document.getElementById(`song-chords`);
                  (e?.scrollIntoView(), e && ((e.tabIndex = -1), e.focus({ preventScroll: !0 })));
                }));
            },
            children:
              u.dataset.songKind === `strum`
                ? E(`Chords and strumming pattern`)
                : E(`Chords and picking pattern`),
          }),
      ],
    });
  return h(l, {
    type: o ? void 0 : `button`,
    class: `phone-start`,
    'data-song': o ? `` : void 0,
    'data-guide': u ? `` : void 0,
    onClick: () => {
      n.value = !0;
    },
    onPointerUp: () => {
      n.value = !0;
    },
    children:
      o && s
        ? h(`span`, {
            class: `phone-start-card`,
            'data-art': ``,
            children: [s, h(`span`, { class: `phone-start-text`, children: [Dt(o), f] })],
          })
        : h(`span`, {
            class: `phone-start-card`,
            children: [
              h(be, {}),
              o ? Dt(o) : h(`span`, { class: `phone-start-title`, children: c }),
              f,
            ],
          }),
  });
}
var Dt = (e) =>
    h(`span`, {
      class: `phone-start-title phone-start-song`,
      children: [
        e.title,
        e.artist && h(`span`, { class: `phone-start-artist`, children: e.artist }),
      ],
    }),
  Ot = (e) =>
    h(`p`, {
      class: `start-title start-song`,
      children: [e.title, e.artist && h(`span`, { class: `start-artist`, children: e.artist })],
    });
function kt({ deps: e }) {
  let { store: t } = e,
    n = Ye(t.engineState.value, t.loadProgress.value),
    r = St(t),
    i = Ct(r?.artist, `start-art`, r?.title),
    a = xt(),
    o =
      Te() && !r
        ? E(`Swipe across the strings.`)
        : Ke(
            t.playMode.value,
            t.chordMode.value,
            t.musicalKey.value,
            t.instrument.value,
            t.chordLayout.value === `letters`,
            !!r,
          ),
    s = h(d, {
      children: [
        h(`p`, { class: `start-sub`, children: o }),
        r && h(ke, { deps: e, label: !0 }),
        n &&
          h(`p`, {
            class: `start-load`,
            children: [
              h(`span`, { class: `spinner`, 'aria-hidden': `true` }),
              E(`Sounds loading, you can already play`),
            ],
          }),
      ],
    });
  return h(d, {
    children: [
      h(`div`, { class: `start-scrim` }),
      h(`div`, {
        ref: a,
        class: `start`,
        'data-song': r ? `` : void 0,
        'data-art': i ? `` : void 0,
        children: i
          ? h(d, { children: [i, h(`div`, { class: `start-text`, children: [Ot(r), s] })] })
          : h(d, {
              children: [
                h(be, {}),
                r
                  ? Ot(r)
                  : h(`p`, {
                      class: `start-title`,
                      children: Te() ? E(`Tap to play`) : E(`Tap or press any key to play`),
                    }),
                s,
              ],
            }),
      }),
    ],
  });
}
var At = [
  { value: `front`, label: n(`Front`), title: n(`Front · Facing you, low E on top`) },
  { value: `tab`, label: n(`Tab`), title: n(`Tab · High e on top, like tablature`) },
];
function jt({ store: e }) {
  let [t, n] = v(!1),
    r = p(null),
    i = p(null),
    a = e.stageView.value,
    o = At.find((e) => e.value === a) ?? At[0];
  m(() => {
    if (!t) return;
    r.current?.querySelector(`[aria-checked="true"]`)?.focus();
    let e = (e) => {
      r.current?.contains(e.target) || n(!1);
    };
    return (
      document.addEventListener(`pointerdown`, e, !0),
      () => document.removeEventListener(`pointerdown`, e, !0)
    );
  }, [t]);
  let s = (t) => {
      (ce(e, t), n(!1), i.current?.focus());
    },
    c = (e) => {
      if (!t) return;
      let a = [...(r.current?.querySelectorAll(`.guitar-view-option`) ?? [])],
        o = a.indexOf(document.activeElement);
      e.key === `Escape`
        ? (e.preventDefault(), e.stopPropagation(), n(!1), i.current?.focus())
        : (e.key === `ArrowDown` || e.key === `ArrowUp`) &&
          (e.preventDefault(),
          e.stopPropagation(),
          a[(o + (e.key === `ArrowDown` ? 1 : a.length - 1)) % a.length]?.focus());
    },
    l = E(`Guitar view: {view}`, { view: E(o.label) });
  return h(`div`, {
    ref: r,
    class: `guitar-view-switch`,
    'data-instrument': e.instrument.value,
    'data-open': t || void 0,
    onPointerDown: (e) => e.stopPropagation(),
    onKeyDown: c,
    children: [
      h(`span`, {
        class: `guitar-view-heading`,
        'aria-hidden': `true`,
        children: E(`Guitar view`),
      }),
      h(`button`, {
        ref: i,
        type: `button`,
        class: `guitar-view-toggle`,
        'aria-haspopup': `menu`,
        'aria-expanded': t,
        'aria-label': l,
        title: l,
        onClick: () => n(!t),
        children: [
          h(`svg`, {
            viewBox: `0 0 24 24`,
            'aria-hidden': `true`,
            children: [
              h(`path`, {
                d: `M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z`,
              }),
              h(`circle`, { cx: `12`, cy: `12`, r: `3` }),
            ],
          }),
          h(`span`, { children: E(o.label) }),
          h(`svg`, {
            class: `guitar-view-caret`,
            viewBox: `0 0 24 24`,
            'aria-hidden': `true`,
            children: h(`path`, { d: `m6 9 6 6 6-6` }),
          }),
        ],
      }),
      t &&
        h(`div`, {
          class: `guitar-view-menu`,
          role: `menu`,
          'aria-label': E(`Guitar view`),
          children: At.map((e) =>
            h(
              `button`,
              {
                type: `button`,
                role: `menuitemradio`,
                class: `guitar-view-option`,
                'aria-checked': e.value === a,
                title: E(e.title),
                onClick: () => s(e.value),
                children: E(e.label),
              },
              e.value,
            ),
          ),
        }),
    ],
  });
}
function Mt({ store: e }) {
  let t = p(null),
    n = e.activeChord.value;
  n && (t.current = { name: n.name, root: n.root, quality: n.quality });
  let r = e.instrument.value === `bass`;
  if (e.playMode.value === `solo` || r) return null;
  let i = e.musicalKey.value,
    a = i.length > 1 && i.endsWith(`m`),
    o = t.current ?? { name: i, root: a ? i.slice(0, -1) : i, quality: a ? `min` : `maj` };
  return h(`span`, {
    class: `current`,
    'data-idle': n ? void 0 : ``,
    'data-boxed': !0,
    children: [h(`i`, {}), h(`b`, { children: o.name }), h(`span`, { children: Xe(o.quality) })],
  });
}
var Nt = (e) =>
    e.progression.value !== null &&
    !e.holdLoop.value &&
    (e.transport.value === `playing` || e.transport.value === `countIn`),
  Pt = () =>
    r(
      () => import(`./AlongView-DEgrvdRM.js`),
      __vite__mapDeps([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19]),
    ),
  Ft = () =>
    r(
      () => import(`./SongPattern-Bqnb8WQu.js`),
      __vite__mapDeps([
        20, 1, 2, 3, 4, 5, 7, 8, 9, 21, 22, 23, 11, 24, 12, 25, 6, 26, 27, 28, 29, 10, 30, 31, 32,
        33, 34, 35, 36, 14, 37, 38, 13, 15, 39, 40, 41, 42, 43, 19, 44, 45, 46, 47,
      ]),
    ),
  It = () =>
    r(
      () => import(`./PracticePanel-Cf_1f2tv.js`),
      __vite__mapDeps([
        48, 1, 2, 3, 4, 5, 8, 9, 10, 11, 12, 30, 22, 21, 23, 24, 25, 7, 6, 26, 27, 28, 29, 31, 32,
        33, 34, 35, 38, 14, 13, 37, 15, 49, 50, 20, 36, 39, 40, 41, 42, 43, 19, 44, 45, 46, 47, 0,
        16, 17, 18, 51,
      ]),
    );
function Lt({ store: e }) {
  return Pe(e) ? h(M, { store: e, load: It }) : null;
}
var Rt = (e) =>
    e.progression.value === null &&
    e.playMode.value === `chord` &&
    e.instrument.value !== `bass` &&
    (e.activeChord.value !== null || e.autoPattern.value !== null || zt),
  zt = !1,
  Bt = () => (
    (zt = !0),
    r(
      () => import(`./FreeChordBox-BKVrb7pf.js`).then((e) => e.t),
      __vite__mapDeps([
        39, 2, 9, 11, 25, 8, 21, 3, 22, 4, 23, 1, 5, 24, 12, 7, 6, 26, 27, 28, 29, 10, 13, 14, 40,
        41, 42, 43, 30, 31, 32, 33, 34, 35, 19,
      ]),
    )
  ),
  Vt = () =>
    r(
      () => import(`./MobilePattern-CJRMV3Yn.js`),
      __vite__mapDeps([
        52, 1, 2, 3, 4, 5, 8, 9, 21, 22, 23, 11, 24, 12, 25, 7, 6, 26, 27, 28, 29, 10, 31, 34, 30,
        32, 33, 35, 36, 45, 38, 14, 13, 37, 15, 53, 39, 40, 41, 42, 43, 19, 20, 44, 46, 47,
      ]),
    );
function Ht({ deps: e }) {
  let { store: t } = e;
  return D()
    ? h(d, {
        children: [
          h(ht, { store: t }),
          (t.progression.value !== null || t.autoPattern.value !== null) &&
            h(N, { deps: e, load: Vt }),
        ],
      })
    : null;
}
function Ut({ deps: e }) {
  let { store: t } = e;
  return h(d, {
    children: [
      h(Ae, { store: t }),
      h(dt, { store: t, pattern: t.autoPattern.value ? Zt(t) : null }),
      h(jt, { store: t }),
      t.progression.value !== null && h(M, { store: t, load: Ft }),
      Rt(t) && h(M, { store: t, load: Bt }),
      h(`div`, {
        class: `stage-head`,
        children: Nt(t) ? h(M, { store: t, load: Pt }) : h(Mt, { store: t }),
      }),
      h(`div`, {
        class: `stage-bottom`,
        'aria-hidden': `true`,
        children: h(`span`, {
          class: `only-keys`,
          children:
            t.playMode.value !== `solo` &&
            qe(t.playMode.value, t.instrument.value, t.stageView.value === `front`).map(([e, t]) =>
              h(`span`, { children: [e.map((e) => h(`kbd`, { children: e }, e)), ` `, t, ` `] }, t),
            ),
        }),
      }),
      !t.started.value && h(kt, { deps: e }),
      !D() && h(Re, { store: t }),
    ],
  });
}
var Wt = () =>
  r(
    () => import(`./KeyboardEditor-MTi0It5p.js`),
    __vite__mapDeps([
      54, 25, 9, 11, 8, 6, 4, 5, 7, 21, 3, 22, 23, 1, 2, 24, 12, 26, 27, 28, 29, 10, 55, 56, 57,
    ]),
  );
function Gt({ store: e }) {
  let t = e.soloPosition.value,
    n = (n) => (e.soloPosition.value = et(t + n)),
    r = e.stageView.value === `front`,
    i = r !== e.soloStringsFlip.value;
  return h(d, {
    children: [
      h(`div`, {
        class: `solo-frets`,
        role: `group`,
        'aria-label': E(`Fret position`),
        children: [
          h(`button`, {
            type: `button`,
            'aria-label': E(`Lower frets`),
            title: E(`Lower frets · Left arrow key`),
            disabled: t <= 0,
            onClick: () => n(-1),
            children: h(`svg`, {
              viewBox: `0 0 12 12`,
              'aria-hidden': `true`,
              children: h(`path`, { d: `M7.5 3 4.5 6l3 3` }),
            }),
          }),
          h(`span`, {
            'aria-live': `polite`,
            children: E(`Frets {from}-{to}`, { from: t, to: t + 9 }),
          }),
          h(`button`, {
            type: `button`,
            'aria-label': E(`Higher frets`),
            title: E(`Higher frets · Right arrow key`),
            disabled: t >= 12,
            onClick: () => n(1),
            children: h(`svg`, {
              viewBox: `0 0 12 12`,
              'aria-hidden': `true`,
              children: h(`path`, { d: `m4.5 3 3 3-3 3` }),
            }),
          }),
        ],
      }),
      e.instrument.value !== `bass` &&
        h(Ie, {
          class: `solo-strings`,
          label: E(`Strings the keys play`),
          options: fe(Kt),
          value: i ? `low` : `high`,
          onChange: (t) => (e.soloStringsFlip.value = (t === `low`) !== r),
        }),
    ],
  });
}
var Kt = [
    {
      value: `low`,
      label: `E A D G`,
      title: n(`Low strings · The key rows play E A D G. Shift switches`),
    },
    {
      value: `high`,
      label: `D G B e`,
      title: n(`High strings · The key rows play D G B e. Shift switches`),
    },
  ],
  qt = !1;
function Jt({ deps: e }) {
  if (D()) return e.store.progression.value === null ? h(ct, {}) : null;
  let { store: t } = e,
    n = t.progression.value !== null,
    r = t.playMode.value === `solo`,
    i = !r && t.instrument.value !== `bass`,
    o = h(`div`, { class: `keyboard-tempo`, children: h(je, { store: t }) });
  return Pe(t)
    ? h(Me, { store: t })
    : h(d, {
        children: [
          h(`div`, {
            class: `keyboard-modes`,
            children: [
              qt,
              h(Ie, {
                label: E(`Play mode`),
                options: fe(t.instrument.value === `bass` ? st : ft),
                value: t.playMode.value,
                onChange: (e) => {
                  ((a.value = !1), (t.playMode.value = e));
                },
              }),
              n && i && !t.keyboardGame.value && h(it, { store: t }),
              !n &&
                h(d, {
                  children: [
                    i &&
                      h(`div`, {
                        class: `strum-group`,
                        role: `group`,
                        'aria-label': E(`Strumming`),
                        'data-off': t.chordMode.value === `pro` || void 0,
                        children: [
                          h(`div`, {
                            class: `strum-controls`,
                            children: [
                              h(`button`, {
                                type: `button`,
                                class: `btn keyboard-style`,
                                'aria-expanded': j.value,
                                'aria-haspopup': `true`,
                                'aria-label': E(`Strum style: {pattern}`, { pattern: Zt(t) }),
                                title: E(
                                  `Strum styles: a single strum, or a pattern a held chord key loops`,
                                ),
                                onClick: () => (j.value = !j.value),
                                onPointerEnter: () => void Qt().catch(() => {}),
                                children: [
                                  h(`span`, {
                                    class: `strum-heading`,
                                    children: [h(he, {}), E(`Strum`)],
                                  }),
                                  h(`span`, {
                                    class: `strum-choice`,
                                    children: h(`b`, { children: Zt(t) }),
                                  }),
                                  h(_e, {}),
                                ],
                              }),
                              h(at, { store: t, class: `keyboard-complexity` }),
                              h(ot, { store: t }),
                            ],
                          }),
                          j.value && h($t, { store: t }),
                          o,
                        ],
                      }),
                    r && h(Gt, { store: t }),
                    !r && h(gt, { store: t }),
                    !r &&
                      t.instrument.value !== `bass` &&
                      t.progression.value === null &&
                      h(rt, { store: t }),
                    !i && h(`div`, { class: `keyboard-right`, children: o }),
                  ],
                }),
            ],
          }),
          !n && a.value && !r && h(M, { store: t, load: Wt }),
        ],
      });
}
var Yt = e(null),
  Xt = e(null);
function Zt(e) {
  let t = e.autoPattern.value;
  if (!t && se(e)) {
    let t = e.drumStyle.value ?? ``;
    return Xt.value?.style === t
      ? E(Xt.value.name).split(` · `)[0]
      : (Promise.all([
          r(
            () => import(`./meter-Dap1HIOi.js`).then((e) => e.a),
            __vite__mapDeps([
              53, 2, 1, 3, 4, 5, 21, 9, 22, 23, 11, 24, 12, 25, 8, 7, 6, 26, 27, 28, 29, 10,
            ]),
          ),
          r(
            () => import(`./catalog-CrWjazFb.js`).then((e) => e.y),
            __vite__mapDeps([1, 2, 3, 4, 5]),
          ),
        ]).then(([n, r]) => {
          let i = n.freePlayPattern(e);
          i &&
            (e.drumStyle.peek() ?? ``) === t &&
            (Xt.value = { style: t, name: r.guitarPatternByRef(i)?.name ?? `Pattern` });
        }),
        E(`Pattern`));
  }
  if (!t)
    return E(
      e.strikeStyle.value === `KeyY`
        ? `arp`
        : e.strikeStyle.value === `KeyK`
          ? `down/up`
          : e.strikeStyle.value === `KeyJ`
            ? `up`
            : `down`,
    );
  let n = t.kind + `:` + t.id;
  return Yt.value?.id === n
    ? E(Yt.value.name).split(` · `)[0]
    : (r(
        () =>
          import(`./catalog-CrWjazFb.js`)
            .then((e) => e.y)
            .then((r) => {
              e.autoPattern.peek() === t &&
                (Yt.value = { id: n, name: r.guitarPatternByRef(t)?.name ?? `Pattern` });
            }),
        __vite__mapDeps([1, 2, 3, 4, 5]),
      ),
      E(`Pattern`));
}
var j = e(!1),
  Qt = () =>
    r(
      () => import(`./StylePopover-V5J2l0fs.js`),
      __vite__mapDeps([
        58, 1, 2, 3, 4, 5, 8, 9, 21, 22, 23, 11, 24, 12, 25, 7, 6, 26, 27, 28, 29, 10, 31, 13, 14,
        53, 40, 59, 60, 19,
      ]),
    );
function $t({ store: e }) {
  let t = p(null);
  return (
    m(() => {
      let e = (e) => {
          let n = e.target;
          t.current?.contains(n) || n.closest(`.keyboard-style`) || (j.value = !1);
        },
        n = (e) => {
          e.key === `Escape` &&
            (t.current?.querySelector(`.sp-expanded`) || (e.preventDefault(), (j.value = !1)));
        },
        r = () => {
          let e = t.current,
            n = document.querySelector(`.keyboard-modes`)?.getBoundingClientRect();
          if (!e || !n) return;
          let r = Math.min(850, window.innerWidth - 24),
            i = Math.min(680, window.innerHeight - 24);
          ((e.style.width = `${r}px`),
            (e.style.height = `${i}px`),
            (e.style.maxHeight = `${i}px`),
            (e.style.left = `${Math.max(12, Math.min(n.left, window.innerWidth - r - 12))}px`),
            (e.style.top = `${Math.max(12, n.top - i - 8)}px`));
        };
      r();
      let i = new ResizeObserver(r);
      return (
        t.current && i.observe(t.current),
        window.addEventListener(`resize`, r),
        document.addEventListener(`pointerdown`, e, !0),
        document.addEventListener(`keydown`, n, !0),
        () => {
          (i.disconnect(),
            window.removeEventListener(`resize`, r),
            document.removeEventListener(`pointerdown`, e, !0),
            document.removeEventListener(`keydown`, n, !0));
        }
      );
    }, []),
    y(
      h(`div`, {
        ref: t,
        class: `style-pop`,
        role: `dialog`,
        'aria-label': E(`Strum patterns`),
        children: [
          h(`div`, {
            class: `sp-heading`,
            children: [
              h(`strong`, { children: [h(he, {}), E(`Strumming`)] }),
              h(`div`, {
                class: `sp-heading-actions`,
                children: [
                  h(We, { store: e }),
                  h(`button`, {
                    type: `button`,
                    'aria-label': E(`Close`),
                    onClick: () => (j.value = !1),
                    children: `×`,
                  }),
                ],
              }),
            ],
          }),
          h(M, { store: e, load: Qt }),
        ],
      }),
      document.body,
    )
  );
}
function en({ store: e }) {
  return e.playMode.value === `solo` ? h(M, { store: e, load: tn }) : null;
}
var tn = () =>
  r(
    () => import(`./SoloLegend-CArlAji0.js`),
    __vite__mapDeps([
      61, 9, 4, 5, 6, 7, 8, 21, 3, 22, 23, 11, 1, 2, 24, 12, 25, 26, 27, 28, 29, 10, 18, 59, 60,
    ]),
  );
function nn(e) {
  let [t, n] = v(null);
  return (
    m(() => {
      let t = !0;
      return (
        e().then(
          (e) => t && n(() => e.default),
          () => {},
        ),
        () => {
          t = !1;
        }
      );
    }, []),
    t
  );
}
function M({ store: e, load: t }) {
  let n = nn(t);
  return n ? h(n, { store: e }) : null;
}
function N({ deps: e, load: t }) {
  let n = nn(t);
  return n ? h(n, { deps: e }) : null;
}
function rn({ deps: e }) {
  let { store: t, engine: r } = e,
    i = Ge(t.engineState.value, t.loadProgress.value);
  if (t.recorderState.value === `replaying`)
    return h(`p`, {
      class: `foot-note`,
      'data-phase': `replay`,
      children: h(`span`, {
        children: t.originalReplayRequested.value
          ? E(`Listening to the original recorded audio.`)
          : E(`Replaying with your current sound. Change the preset to hear it differently.`),
      }),
    });
  if (i.phase === `busy`)
    return h(`p`, {
      class: `foot-note`,
      'data-phase': `busy`,
      children: [
        h(`span`, { class: `spinner`, 'aria-hidden': `true` }),
        h(`span`, { children: i.text }),
        i.progress > 0 &&
          h(`span`, {
            class: `load-bar`,
            'aria-hidden': `true`,
            children: h(`i`, { style: { transform: `scaleX(${i.progress})` } }),
          }),
      ],
    });
  if (i.phase === `error`)
    return h(`p`, {
      class: `foot-note`,
      'data-phase': `error`,
      children: [
        h(`span`, { children: i.text }),
        h(`button`, {
          type: `button`,
          class: `btn`,
          onClick: () => void r.setInstrument(t.instrument.value),
          children: E(`Try again`),
        }),
      ],
    });
  if (i.phase === `basic`)
    return h(`p`, {
      class: `foot-note`,
      'data-phase': `basic`,
      children: h(`span`, { children: i.text }),
    });
  let a =
    t.playMode.value === `solo`
      ? n(`Solo mode`)
      : t.instrument.value === `bass`
        ? n(`Root notes`)
        : t.chordMode.value === `pro`
          ? n(`Chord keys only change the chord`)
          : n(`Chord keys strum`);
  return h(`p`, {
    class: `foot-note`,
    children: [
      h(`span`, { class: `note-default`, children: E(`A good idea starts with a single chord.`) }),
      h(`span`, {
        class: `note-portrait`,
        children:
          t.playMode.value === `solo`
            ? E(`Tap the neck above; swipe the body strings.`)
            : E(`Choose a chord, then swipe the strings. {mode}.`, { mode: E(a) }),
      }),
    ],
  });
}
function an({ deps: e }) {
  let { store: t } = e,
    n = Ge(t.engineState.value, t.loadProgress.value).phase === `done`;
  return h(d, {
    children: [
      x.drums && h(ut, { deps: e }),
      h(rn, { deps: e }),
      h(`span`, { class: `sr-only`, role: `status`, children: n ? E(`Sounds ready`) : `` }),
    ],
  });
}
function on(e, t, n, r, i, a = 0) {
  let o = [
      r.top,
      ...i.map((e) => e.bottom + 12),
      r.bottom - t,
      ...i.map((e) => e.top - t - 12),
    ].map((e) => Math.max(n.top, Math.min(e, n.bottom - t))),
    s = [r.left, ...i.map((e) => e.right + 12), r.right - e, ...i.map((t) => t.left - e - 12)].map(
      (t) => Math.max(n.left, Math.min(t, n.right - e)),
    ),
    c = [
      r.bottom + 12,
      ...i
        .filter(
          (e) => e.top < r.bottom + 12 + t && e.bottom > r.bottom && e.bottom - r.bottom <= 80,
        )
        .map((e) => e.bottom + 12),
    ],
    l = [
      r.top - t - 12,
      ...i
        .filter((e) => e.bottom > r.top - 12 - t && e.top < r.top && r.top - e.top <= 80)
        .map((e) => e.top - t - 12),
    ];
  return (
    [
      ...[r.right + 12, r.left - e - 12].flatMap((e) =>
        o
          .filter(
            (e) => Math.min(e + t, r.bottom) - Math.max(e, r.top) >= Math.min(24, r.bottom - r.top),
          )
          .map((t) => ({ x: e, y: t })),
      ),
      ...[c[0], l[0], ...c.slice(1), ...l.slice(1)].flatMap((t) =>
        s
          .filter(
            (t) =>
              Math.min(t + e, r.right) - Math.max(t, r.left) >= Math.min(24, r.right - r.left) - a,
          )
          .map((e) => ({ x: e, y: t })),
      ),
    ].find(({ x: a, y: o }) => {
      let s = { left: a, right: a + e, top: o, bottom: o + t };
      return (
        s.left >= n.left &&
        s.right <= n.right &&
        s.top >= n.top &&
        s.bottom <= n.bottom &&
        ![r, ...i].some((e) => k(s, e))
      );
    }) ?? null
  );
}
function P(e, t, n, r) {
  if (e > n.right - n.left - 8 || t > n.bottom - n.top - 8) return null;
  let i = [(n.left + n.right - e) / 2, n.left + 4, n.right - e - 4],
    a = [
      n.top + 4,
      ...r.map((e) => e.bottom + 4),
      n.bottom - t - 4,
      ...r.map((e) => e.top - t - 4),
    ];
  for (let o of a)
    for (let a of i) {
      let i = { left: a, top: o, right: a + e, bottom: o + t };
      if (!(i.top < n.top + 4 || i.bottom > n.bottom - 4 || r.some((e) => k(i, e))))
        return { x: a, y: o };
    }
  return null;
}
function sn(e, t) {
  let n = Math.max(0, e.left - t.right, t.left - e.right),
    r = Math.max(0, e.top - t.bottom, t.top - e.bottom);
  return Math.hypot(n, r);
}
function F(e, t, n, r, i, a = [12], o = !1) {
  let s = o ? i : [r, ...i],
    c = [
      r.left,
      r.right - e,
      (r.left + r.right - e) / 2,
      n.left,
      n.right - e,
      ...a.flatMap((t) => [
        r.right + t,
        r.left - e - t,
        ...i.flatMap((n) => [n.right + t, n.left - e - t]),
      ]),
    ],
    l = [
      r.top,
      r.bottom - t,
      (r.top + r.bottom - t) / 2,
      n.top,
      n.bottom - t,
      ...a.flatMap((e) => [
        r.bottom + e,
        r.top - t - e,
        ...i.flatMap((n) => [n.bottom + e, n.top - t - e]),
      ]),
    ],
    u = null;
  for (let i of l)
    if (!(i < n.top || i + t > n.bottom))
      for (let a of c) {
        if (a < n.left || a + e > n.right) continue;
        let o = { left: a, right: a + e, top: i, bottom: i + t },
          c =
            sn(o, r) +
            ((o.left < r.right && o.right > r.left) || (o.top < r.bottom && o.bottom > r.top)
              ? 0
              : 24);
        (u && c >= u.score - 0.01) ||
          s.some((e) => k(o, e)) ||
          (u = { x: Math.round(a), y: Math.round(i), score: c });
      }
  return u;
}
function cn(e, t) {
  if (k(e, t)) return null;
  let n = Math.max(e.left, t.left),
    r = Math.min(e.right, t.right),
    i = Math.max(e.top, t.top),
    a = Math.min(e.bottom, t.bottom);
  if (r - n >= 8) {
    let i = Math.round((n + r) / 2);
    return e.bottom <= t.top
      ? { x1: i, y1: e.bottom, x2: i, y2: t.top }
      : { x1: i, y1: e.top, x2: i, y2: t.bottom };
  }
  if (a - i >= 8) {
    let n = Math.round((i + a) / 2);
    return e.right <= t.left
      ? { x1: e.right, y1: n, x2: t.left, y2: n }
      : { x1: e.left, y1: n, x2: t.right, y2: n };
  }
  let o = (e.left + e.right) / 2,
    s = (e.top + e.bottom) / 2,
    c = (t.left + t.right) / 2,
    l = (t.top + t.bottom) / 2,
    u = c - o,
    d = l - s,
    f = (e) =>
      Math.min(
        u ? (e.right - e.left) / 2 / Math.abs(u) : 1 / 0,
        d ? (e.bottom - e.top) / 2 / Math.abs(d) : 1 / 0,
      ),
    p = f(e),
    m = 1 - f(t);
  return {
    x1: Math.round(o + u * p),
    y1: Math.round(s + d * p),
    x2: Math.round(o + u * m),
    y2: Math.round(s + d * m),
  };
}
function ln(e, t, n) {
  let r = 0,
    i = 1,
    a = t.x - e.x,
    o = t.y - e.y;
  for (let [t, s] of [
    [-a, e.x - n.left],
    [a, n.right - e.x],
    [-o, e.y - n.top],
    [o, n.bottom - e.y],
  ]) {
    if (t === 0) {
      if (s <= 0) return !1;
      continue;
    }
    let e = s / t;
    if (t < 0) {
      if (e > i) return !1;
      e > r && (r = e);
    } else {
      if (e < r) return !1;
      e < i && (i = e);
    }
  }
  return i - r > 1e-6;
}
function un(e, t, n, r, i = []) {
  let a = cn(e, t);
  if (!a) return null;
  let o = (t.left + t.right) / 2,
    s = (t.top + t.bottom) / 2,
    c = (e, t, n) => (t > n ? (t + n) / 2 : Math.max(t, Math.min(n, e))),
    l = [
      [
        { x: a.x1, y: a.y1 },
        { x: a.x2, y: a.y2 },
      ],
    ],
    u = [
      [
        { x: o, y: t.top },
        { x: o, y: t.top - 10 },
      ],
      [
        { x: o, y: t.bottom },
        { x: o, y: t.bottom + 10 },
      ],
      [
        { x: t.left, y: s },
        { x: t.left - 10, y: s },
      ],
      [
        { x: t.right, y: s },
        { x: t.right + 10, y: s },
      ],
    ];
  for (let [t, n] of u) {
    for (let r of [`top`, `bottom`]) {
      let i = e[r];
      if (r === `top` ? n.y >= i : n.y <= i) continue;
      let a = { x: c(n.x, e.left + 14, e.right - 14), y: i };
      l.push([a, { x: a.x, y: n.y }, n, t]);
    }
    for (let r of [`left`, `right`]) {
      let i = e[r];
      if (r === `left` ? n.x >= i : n.x <= i) continue;
      let a = { x: i, y: c(n.y, e.top + 14, e.bottom - 14) };
      l.push([a, { x: n.x, y: a.y }, n, t]);
    }
  }
  for (let n of i) {
    let r = n < e.left;
    if (!r && n < e.right) continue;
    let i = c(s, e.top + 14, e.bottom - 14),
      a = r ? e.left + 14 : e.right - 14,
      o = [
        [
          { x: r ? e.left : e.right, y: i },
          { x: n, y: i },
        ],
        ...[
          [e.bottom, e.bottom + 10],
          [e.top, e.top - 10],
        ].map(([e, t]) => [
          { x: a, y: e },
          { x: a, y: t },
          { x: n, y: t },
        ]),
      ],
      d = n < t.left ? t.left : n > t.right ? t.right : null;
    for (let e of o) {
      let r = e[e.length - 1].y;
      if (d !== null) {
        let i = c(r, t.top + 7, t.bottom - 7);
        l.push([...e, { x: n, y: i }, { x: d, y: i }]);
      }
      for (let [t, r] of u.slice(0, 2)) l.push([...e, { x: n, y: r.y }, r, t]);
    }
  }
  let d = null;
  for (let i of l) {
    let a = i
        .filter((e, t) => t === 0 || Math.hypot(e.x - i[t - 1].x, e.y - i[t - 1].y) > 0.5)
        .filter(
          (e, t, n) =>
            t === 0 ||
            t === n.length - 1 ||
            !(
              (n[t - 1].x === e.x && e.x === n[t + 1].x) ||
              (n[t - 1].y === e.y && e.y === n[t + 1].y)
            ),
        ),
      o = 0;
    for (let r = 1; r < a.length; r++) {
      let i = a[r - 1],
        s = a[r];
      ((o += Math.hypot(s.x - i.x, s.y - i.y)),
        r > 1 && ln(i, s, e) && (o += 1e4),
        r < a.length - 1 && ln(i, s, t) && (o += 1e4));
      for (let e of n) ln(i, s, e.rect) && (o += e.weight);
    }
    if (
      ((o += (a.length - 2) * 30),
      r &&
        a.some((e) => e.x < r.left || e.x > r.right || e.y < r.top || e.y > r.bottom) &&
        (o += 1e5),
      !d || o < d.score)
    ) {
      let e = a.map((e) => ({ x: Math.round(e.x), y: Math.round(e.y) }));
      for (let t = 1; t < e.length; t++) {
        let n = e[t - 1],
          r = e[t];
        Math.abs(r.x - n.x) <= 1 && r.y !== n.y
          ? (r.x = n.x)
          : Math.abs(r.y - n.y) <= 1 && r.x !== n.x && (r.y = n.y);
      }
      d = { points: e, score: o };
    }
  }
  return d;
}
function dn(e) {
  let t = e.context(),
    n = e.auxBus();
  if (!t || t.state !== `running` || !n) return;
  let r = t.currentTime;
  for (let [e, i] of [
    [0, 659.25],
    [0.085, 880],
  ]) {
    let a = t.createOscillator(),
      o = t.createGain();
    ((a.type = `sine`),
      (a.frequency.value = i),
      o.gain.setValueAtTime(0, r + e),
      o.gain.linearRampToValueAtTime(0.035, r + e + 0.012),
      o.gain.exponentialRampToValueAtTime(1e-4, r + e + 0.23),
      a.connect(o),
      o.connect(n),
      (a.onended = () => {
        (a.disconnect(), o.disconnect());
      }),
      a.start(r + e),
      a.stop(r + e + 0.25));
  }
}
function I(e, { opacity: t = !1 } = {}) {
  let n = new Map(),
    r = (e) => {
      if (!e) return !1;
      let t = n.get(e);
      return (
        t === void 0 &&
          ((t = getComputedStyle(e).opacity === `0` || r(e.parentElement)), n.set(e, t)),
        t
      );
    };
  return [...document.querySelectorAll(e)].filter((e) => {
    if (e.hidden) return !1;
    let n = e.getBoundingClientRect();
    return (
      n.width > 0 &&
      n.height > 0 &&
      n.bottom > 0 &&
      n.top < innerHeight &&
      n.right > 0 &&
      n.left < innerWidth &&
      getComputedStyle(e).visibility !== `hidden` &&
      (!t || !r(e))
    );
  });
}
var L = (e) =>
    e.progression.value !== null &&
    !!e.sessionSong.value?.song &&
    e.songMode.value !== `practice` &&
    e.playMode.value === `chord` &&
    e.instrument.value !== `bass` &&
    e.chordLead.value &&
    !e.playRequested.value &&
    !!e.leadWant.value,
  R = (e) => I(e, { opacity: !0 });
function fn({ store: e }) {
  let t = L(e),
    n = O.value,
    r = !n && !we.value,
    i = e.stageView.value,
    a = e.leftHanded.value,
    o = e.instrument.value,
    s = e.leadWant.value?.name ?? ``,
    c = _({ want: ``, chord: ``, key: `` });
  g(() => {
    if (!t) return;
    let e = document.getElementById(`pads`);
    if (!e) return;
    let n = () => {
        let e = R(`.gs-pad.is-cue`)[0],
          t = e?.querySelector(`.gs-pad-name`)?.textContent?.trim() || s,
          n =
            R(`.gs-pad.is-cue .gs-pad-key`)
              .find((t) => e?.contains(t))
              ?.textContent?.trim() ?? ``,
          r = c.peek();
        (r.want !== s || r.chord !== t || r.key !== n) && (c.value = { want: s, chord: t, key: n });
      },
      r = 0,
      i = () => {
        r ||= requestAnimationFrame(() => {
          ((r = 0), n());
        });
      };
    n();
    let a = new MutationObserver(i);
    return (
      a.observe(e, {
        subtree: !0,
        childList: !0,
        characterData: !0,
        attributes: !0,
        attributeFilter: [`class`],
      }),
      window.addEventListener(`resize`, i),
      () => {
        (a.disconnect(), cancelAnimationFrame(r), window.removeEventListener(`resize`, i));
      }
    );
  }, [t, s, n, r, i, a, o]);
  let l = c.value,
    u = (l.want === s && l.chord) || s,
    d = l.want === s ? l.key : ``,
    f = { chord: `\u2066${u}\u2069`, key: `\u2066${d}\u2069` },
    m =
      d && d.toLowerCase() !== u.toLowerCase()
        ? E(`Hold the green chord, {chord} (key {key}), to go on. Play gives the chords back.`, f)
        : E(`Hold the green chord, {chord}, to go on. Play gives the chords back.`, f),
    v = p(null);
  return (
    g(() => {
      if (!t) return;
      let e = v.current;
      if (!e) return;
      let i = r ? document.querySelector(`.pads-col`) : null,
        a = () => {
          delete e.dataset.placement;
          let t = R(n ? `.short-pad-list .gs-pad.is-cue, .gs-pad.is-cue` : `.pads-col`)[0];
          if (!t) {
            e.style.visibility = `hidden`;
            return;
          }
          let i = t.closest(`.short-pad-list`)?.getBoundingClientRect(),
            a = n && innerHeight > innerWidth ? i : null,
            o = a ?? t.getBoundingClientRect(),
            s = R(
              `.gs-pad, .pads-col, .song-box-grip, .topbar, .guitar-toolbar, .guitar-tools, .gs-stage-tools, .gs-touch-zoom, .gs-touch-view, .short-header, .new-toolbar, .new-toolbar-meta, .new-song-rhythm, .new-song-identity, .new-guitar-zoom, .new-chord-types, .song-pattern, .mobile-pattern, .neck-chord, .guitar-view-switch, .song-style-switch, .guitar-song-title, .count-in-number, .brand-title, [role="dialog"], dialog[open], [popover]:popover-open:not([role="tooltip"])`,
            )
              .filter((e) => (!e.contains(t) || e === t) && (!r || !t.contains(e)))
              .map((e) => {
                let t = e.getBoundingClientRect();
                return {
                  left: t.left - 8,
                  right: t.right + 8,
                  top: t.top - 8,
                  bottom: t.bottom + 8,
                };
              });
          s.push(
            ...R(`.guitar-view-heading, .song-style-heading`).map((e) => {
              let t = e.getBoundingClientRect();
              return { left: t.left - 8, right: t.right + 8, top: t.top - 8, bottom: t.bottom + 8 };
            }),
          );
          let c = n && document.documentElement.dataset.mobileLayout === `new`,
            l = document.querySelector(c ? `.short-guitar` : `#stage`)?.getBoundingClientRect(),
            u = document
              .querySelector(c ? `.short-strum-zone` : `.gs-hint`)
              ?.getBoundingClientRect();
          l &&
            u &&
            s.push(
              n && innerHeight > innerWidth
                ? u
                : {
                    left: l.left,
                    right: l.right,
                    top: u.top + (n ? 0 : 12),
                    bottom: u.bottom - (n ? 0 : 12),
                  },
            );
          let d = getComputedStyle(e),
            f = (e) => 8 + (Number.parseFloat(d.getPropertyValue(`--song-lead-safe-${e}`)) || 0),
            p = {
              left: f(`left`),
              top: f(`top`),
              right: innerWidth - f(`right`),
              bottom: innerHeight - f(`bottom`),
            },
            m = null;
          if (r) {
            let n = document.documentElement.dataset.neck === `right`,
              r = {
                ...p,
                ...(n ? { left: Math.max(p.left, o.left) } : { right: Math.min(p.right, o.right) }),
              },
              i = (e, t = s) =>
                e.left >= p.left &&
                e.right <= p.right &&
                e.top >= p.top &&
                e.bottom <= p.bottom &&
                !t.some(
                  (t) =>
                    e.left < t.right && e.right > t.left && e.top < t.bottom && e.bottom > t.top,
                );
            e.dataset.placement = `above`;
            let a = Math.max(1, Math.min(480, o.width, p.right - o.left));
            e.style.width = `${a}px`;
            let c = Math.ceil(e.getBoundingClientRect().height);
            for (let [t, n] of [
              [`above`, o.top - c - 8],
              [`below`, o.bottom + 8],
            ])
              if (i({ left: o.left, right: o.left + a, top: n, bottom: n + c })) {
                ((e.dataset.placement = t), (m = { x: o.left, y: n, width: a, score: 0 }));
                break;
              }
            if (!m) {
              let n = t.querySelector(`.section-label`)?.getBoundingClientRect(),
                r = R(`.pads-col .keyboard-modes > *`)
                  .filter((e) => t.contains(e))
                  .map((e) => e.getBoundingClientRect()),
                a = getComputedStyle(t).direction === `rtl`;
              if (n && r.length) {
                let c = a ? o.left + 8 : Math.max(...r.map((e) => e.right)) + 8,
                  l = a ? Math.min(...r.map((e) => e.left)) - 8 : o.right - 8,
                  u = Math.floor(Math.min(480, l - c));
                if (u > 0) {
                  ((e.dataset.placement = `header`), (e.style.width = `${u}px`));
                  let a = Math.ceil(e.getBoundingClientRect().height),
                    o = n.top + (n.height - a) / 2,
                    l = { left: c, right: c + u, top: o, bottom: o + a },
                    d = R(`.gs-pad`)
                      .filter((e) => t.contains(e))
                      .map((e) => {
                        let t = e.getBoundingClientRect();
                        return {
                          left: t.left - 8,
                          right: t.right + 8,
                          top: t.top - 8,
                          bottom: t.bottom + 8,
                        };
                      });
                  l.top >= n.top &&
                    l.bottom <= n.bottom &&
                    i(l, [...s, ...r, ...d]) &&
                    (m = { x: c, y: o, width: u, score: 0 });
                }
              }
            }
            if (!m) {
              e.dataset.placement = `beside`;
              let t = {
                left: o.left - 8,
                right: o.right + 8,
                top: o.top - 8,
                bottom: o.bottom + 8,
              };
              for (let n of [480, 370, 300, 220]) {
                let i = Math.floor(Math.min(n, r.right - r.left));
                if (i <= 0) continue;
                e.style.width = `${i}px`;
                let a = F(i, Math.ceil(e.getBoundingClientRect().height), r, o, [...s, t], [8]);
                a && (!m || a.score < m.score - 24) && (m = { ...a, width: i });
              }
            }
          } else {
            let t = a
              ? { ...p, left: Math.max(p.left, a.left), right: Math.min(p.right, a.right) }
              : null;
            for (let n of [...(t ? [t] : []), p]) {
              for (let t of [480, 370, 300, 220, ...(i ? [Math.max(100, i.width)] : [])]) {
                let r = Math.floor(Math.min(t, n.right - n.left));
                e.style.width = `${r}px`;
                let i = F(e.offsetWidth, e.offsetHeight, n, o, s, [8]);
                i && (!m || i.score < m.score - 24) && (m = { ...i, width: r });
              }
              if (m) break;
            }
          }
          ((e.style.visibility = m ? `visible` : `hidden`),
            m &&
              ((e.style.width = `${m.width}px`),
              (e.style.left = `${m.x}px`),
              (e.style.top = `${m.y}px`)));
        },
        o = 0,
        s = () => {
          o ||= requestAnimationFrame(() => {
            ((o = 0), a());
          });
        };
      a();
      let c = new ResizeObserver(s);
      c.observe(document.body);
      let l = new MutationObserver(a);
      r && i && (c.observe(i), l.observe(i, { attributes: !0, attributeFilter: [`style`] }));
      let u = setInterval(s, 300);
      return (
        window.addEventListener(`resize`, s),
        window.addEventListener(`scroll`, s, !0),
        () => {
          (c.disconnect(),
            l.disconnect(),
            clearInterval(u),
            cancelAnimationFrame(o),
            window.removeEventListener(`resize`, s),
            window.removeEventListener(`scroll`, s, !0));
        }
      );
    }, [t, n, r, i, a, o, m]),
    t
      ? y(
          h(`p`, {
            ref: v,
            class: `song-lead-status`,
            role: `status`,
            style: { visibility: `hidden` },
            children: [h(me, {}), h(`span`, { children: m })],
          }),
          document.body,
        )
      : null
  );
}
function pn(e, t) {
  let r = (t, n, r) => ({ step: e, title: t, copy: n, symbol: r });
  if (O.peek() || Te()) {
    let t = {
      strings: n(`Swipe across the strings.`),
      'chord-touch': n(`Tap a highlighted pad to choose a chord.`),
      'chord-change': n(`Choose a chord, then swipe the strings.`),
      pattern: n(`D: down · U: up. Gaps: rest.`),
      'pattern-discover': n(`Open Strum to try a rhythm.`),
      'songs-discover': n(`Open Songs to play along with a song.`),
      'pattern-change': n(`Hold a chord pad to repeat the rhythm.`),
      instrument: n(`Try acoustic, classic, electric or bass.`),
      'song-style': n(`Playing style changes the arrangement.`),
      'song-speed': n(`Lower Speed in playback controls to practise slowly.`),
      band: n(`Add drums, bass and strings here.`),
      'song-chord': n(`Tap the highlighted chord pads. The song follows your chord changes.`),
    };
    if (t[e]) return r(E(`Playing assistant`), E(t[e]), ``);
  }
  switch (e) {
    case `strings`:
      return r(
        E(`Try your first strum`),
        O.peek()
          ? E(`Swipe across the strings to hear a full strum.`)
          : E(`Click and drag across the strings to hear a full strum.`),
        `↕`,
      );
    case `chord-touch`:
      return r(
        E(`Tap a pad to choose a chord`),
        E(`The highlighted pads choose chords. Tap a different pad to change the sound.`),
        `G`,
      );
    case `chord-change`:
      return r(
        E(`Choose a chord, then strum`),
        E(`Tap a chord pad, then swipe across the guitar strings. Your chord stays selected.`),
        `↕`,
      );
    case `chord-key`:
      return r(
        E(`Play with your keyboard`),
        t.chordLayout.peek() === `letters` && t.progression.peek() === null
          ? E(`Use your computer keyboard or the on-screen keys.
[C] [G] [D] play those chords: each key plays its letter.
[H] strums down; [J] strums up.`)
          : E(`Use your computer keyboard or the on-screen keys.
[A] [S] [D] choose chords.
[H] strums down; [J] strums up.`),
        `⌨`,
      );
    case `strum-down`:
    case `strum-up`:
      return r(
        E(`Strum down and up`),
        E(`On your computer keyboard or on screen:
[H] strums down; [J] strums up. Try alternating them.`),
        `↓↑`,
      );
    case `pattern`:
      return r(
        E(`Read a strum pattern`),
        E(`D is a downstroke, U an upstroke, and x a muted strum. Gaps are pauses.`),
        `♫`,
      );
    case `pattern-discover`:
      return r(E(`Try a strum pattern`), E(`Open Strum to choose a rhythm for your chords.`), `♫`);
    case `songs-discover`:
      return r(
        E(`Play along with a song`),
        E(`Open Songs and pick one. Its chords show on your keys, and the song plays with you.`),
        `♪`,
      );
    case `pattern-change`:
      return r(
        E(`Keep that rhythm going`),
        O.value
          ? E(`Holding a chord pad plays its pattern. Changing pads changes the chord.`)
          : E(
              `Hold a chord key on your computer keyboard to repeat the pattern. Press another chord key to change chords.`,
            ),
        `♫`,
      );
    case `instrument`:
      return r(
        E(`Try another guitar sound`),
        E(`The guitar selector switches between acoustic, classic, electric and bass.`),
        `♪`,
      );
    case `song-style`:
      return r(
        E(`Try another song style`),
        E(`Use Playing style to hear a different arrangement of this song.`),
        `♫`,
      );
    case `song-speed`:
      return r(
        E(`Slow the song down`),
        t.songMode.peek() === `practice`
          ? E(`Use Speed in the song panel to slow playback while you practise on your guitar.`)
          : E(`Open the tempo control and lower Speed below 100% to make chord changes easier.`),
        `◷`,
      );
    case `song-chord`:
      return r(
        E(`You can lead the song`),
        t.songAutoPlay.peek()
          ? E(
              `Press the chord keys shown on screen using your computer keyboard. The song follows your chord changes.`,
            )
          : E(
              `Turn on Auto play, then press the chord keys shown on screen using your computer keyboard to lead the song.`,
            ),
        `⌨`,
      );
    case `band`:
      return r(
        E(`Add a backing band`),
        E(`Band lets you add drums, bass and strings. They play at your chosen tempo.`),
        `♫`,
      );
  }
}
var z = () => document.documentElement.dataset.mobileLayout === `new`,
  mn = [`chord-touch`, `chord-change`, `pattern-change`, `song-chord`],
  hn = `.gs-pad:not(.gs-pad--action):not([aria-disabled="true"]):not(.is-off)`;
function gn(e) {
  switch (e) {
    case `strings`:
      return `.short-first-strum[data-active="true"]`;
    case `chord-touch`:
    case `chord-change`:
    case `pattern-change`:
    case `song-chord`:
      return `.short-pad-list ${hn}`;
    case `pattern-discover`:
      return `[data-learning-control="strum"]`;
    case `songs-discover`:
      return `[data-learning-control="songs"]`;
    case `instrument`:
      return `[data-learning-control="instrument"]`;
    case `band`:
      return `[data-learning-control="band"]`;
    case `song-style`:
      return `.new-song-style`;
    case `song-speed`:
      return `[popovertarget="new-tempo"]`;
    default:
      return _n(e, !1);
  }
}
function _n(e, t = z()) {
  if (t) return gn(e);
  switch (e) {
    case `strings`:
      return ``;
    case `chord-key`:
      return `.gs-pads--letters .gs-pad:is([data-code="KeyC"], [data-code="KeyG"], [data-code="KeyD"], [data-code="KeyH"], [data-code="KeyJ"]), .gs-pads:not(.gs-pads--letters) .gs-pad:is([data-code="KeyA"], [data-code="KeyS"], [data-code="KeyD"], [data-code="KeyH"], [data-code="KeyJ"])`;
    case `strum-down`:
    case `strum-up`:
      return `.gs-pad:is([data-code="KeyH"], [data-code="KeyJ"])`;
    case `chord-touch`:
    case `chord-change`:
    case `pattern-change`:
    case `song-chord`:
      return hn;
    case `pattern`:
      return `.style-pop`;
    case `pattern-discover`:
      return `.keyboard-style, .mobile-dock button[aria-haspopup="dialog"]`;
    case `songs-discover`:
      return `.session-pick, [data-learning-control="songs"]`;
    case `instrument`:
      return `.instrument-cards, .tb-inst, .tb-inst-menu, .mobile-instrument`;
    case `song-style`:
      return `.song-style-switch, .mobile-song-style`;
    case `song-speed`:
      return `.practice-speed, [popovertarget="speed-top"], [popovertarget="speed-mobile"], .song-speed, .mobile-dock-handle`;
    case `band`:
      return `.rb-band, [data-learning-control="band"]`;
  }
}
function vn({ text: e }) {
  return h(d, {
    children: e.split(/(\[[A-Z]\]|\n)/).map((e, t) =>
      e ===
      `
`
        ? h(`br`, {}, t)
        : /^\[[A-Z]\]$/.test(e)
          ? h(
              `kbd`,
              { 'data-strum': e === `[H]` || e === `[J]` || void 0, children: e.slice(1, -1) },
              t,
            )
          : e,
    ),
  });
}
var B = (e) =>
    [...document.querySelectorAll(e)]
      .filter((e) => !e.hidden && getComputedStyle(e).visibility !== `hidden`)
      .map((e) => e.getBoundingClientRect())
      .filter((e) => e.width > 0 && e.height > 0),
  yn = `button, a[href], input, select, summary, label, [role="button"], [role="switch"], [role="tab"], .gs-pad`,
  bn = `.brand-title, .mobile-pattern-title, .guitar-song-title, .song-style-heading, .guitar-view-heading, .new-song-copy`,
  xn = `.short-first-strum[data-active="true"], .new-toolbar .new-key-row, .new-toolbar-meta, .new-chord-types, .new-guitar-zoom, .short-header, .new-song-rhythm, .short-pad-list > :is(.gs-pad, .mobile-chord-edit, .short-chords-toggle)`;
function Sn(e) {
  let t = I(
      `[role="dialog"], dialog[open], [popover]:popover-open:not([role="tooltip"]), details[open]`,
    ),
    n = t.filter((e) => !t.some((t) => t !== e && t.contains(e))),
    r =
      e === `pattern`
        ? `.style-pop, .mobile-sheet[data-kind="strum"]`
        : e === `instrument`
          ? `#panel-sound`
          : e === `band`
            ? `#panel-rhythm`
            : e === `song-speed`
              ? `.speed-menu`
              : e === `song-style`
                ? `.mobile-song-style, #new-song-arrangement`
                : ``,
    i = r ? (n.find((e) => e.matches(r)) ?? null) : null,
    a =
      n.some((e) => e !== i) ||
      (e === `pattern` && !!i?.querySelector(`[data-kind="pick"][aria-selected="true"]`)),
    o = _n(e),
    s = e === `song-speed` ? I(`.practice-speed`)[0] : null,
    c = i ? [i] : s ? [s] : o ? I(o) : [],
    l = z();
  l && !i && mn.includes(e) && !c.length && (c = I(`.new-chords-trigger`));
  let u =
      i ??
      s?.closest(`.pads-col`) ??
      (e === `pattern-discover` && !O.peek()
        ? I(`.pads-col`)[0]
        : e === `chord-key` || e === `strum-down` || e === `strum-up` || mn.includes(e)
          ? l
            ? (c[0]?.closest(`.short-pad-list`) ?? c[0])
            : I(`.gs-pads`)[0]
          : e === `strings` && l
            ? I(`.short-strum-zone`)[0]
            : c[0]) ??
      null,
    d = O.peek() ? (i?.querySelector(`.learning-slot`) ?? null) : null;
  return { menu: i, blocked: a, targets: c, anchor: u, slot: d };
}
function Cn(e, t) {
  delete e.dataset.over;
  let n = Tn(e, t);
  if (
    n ||
    t.blocked ||
    t.slot ||
    (e.dataset.step !== `strings` && !t.anchor) ||
    (e.dataset.step === `pattern` && !t.menu)
  )
    return n;
  let r = t.menu ? wn(e, t.menu) : null;
  if (r?.position) return r.position;
  let i = document.querySelector(`.topbar`)?.getBoundingClientRect();
  if (!i?.height) return null;
  let a =
    O.peek() && innerWidth > innerHeight ? I(`.mobile-pattern`)[0]?.getBoundingClientRect() : null;
  if (a) {
    e.style.width = `${Math.floor(Math.min(370, a.width - 16))}px`;
    let t = P(
      e.offsetWidth,
      e.offsetHeight,
      { left: a.left + 4, right: a.right - 4, top: a.top + 4, bottom: a.bottom - 4 },
      B(
        `.mobile-pattern-heading, .mobile-pattern button, .mobile-pattern input, .mobile-pattern select`,
      ),
    );
    if (t) return t;
  }
  (delete e.dataset.compact,
    (e.dataset.over = ``),
    (e.style.width = `${Math.floor(Math.min(O.peek() ? 370 : 480, innerWidth - 16))}px`));
  let o = {
      x: Math.round((innerWidth - e.offsetWidth) / 2),
      y: Math.max(4, Math.round(i.top + (i.height - e.offsetHeight) / 2)),
    },
    s = { left: o.x, right: o.x + e.offsetWidth, top: o.y, bottom: o.y + e.offsetHeight };
  return r?.blockers.some((e) => k(s, e)) ? (delete e.dataset.over, null) : o;
}
function wn(e, t) {
  let n = t.getBoundingClientRect(),
    r = (e) => e.left >= n.left && e.right <= n.right && e.top >= n.top && e.bottom <= n.bottom,
    i = [],
    a = [];
  for (let e of I(
    `${yn}, .instrument-cards, .brand-title, .sp-heading, .sp-toolbar, .sp-tabs, [role="tablist"]`,
  )) {
    if (e.closest(`.learning-card`)) continue;
    let n = e.getBoundingClientRect();
    t.contains(e) ? (e.matches(`.sp-row`) ? a : i).push(n) : r(n) || i.push(n);
  }
  let o = document.querySelector(`#stage`)?.getBoundingClientRect(),
    s = document.querySelector(`.gs-hint`)?.getBoundingClientRect();
  o && s && i.push({ left: o.left, right: o.right, top: s.top + 12, bottom: s.bottom - 12 });
  let c = t.querySelector(`.sp-note`)?.getBoundingClientRect(),
    l = c?.height ? c : n,
    u = { left: 8, top: 8, right: innerWidth - 8, bottom: innerHeight - 8 };
  delete e.dataset.compact;
  for (let t of [[...i, ...a], i]) {
    let n = null;
    for (let r of O.peek() ? [370, 300, 260] : [480, 400, 320]) {
      let i = Math.floor(Math.min(r, innerWidth - 16));
      if (n && i >= n.width) continue;
      e.style.width = `${i}px`;
      let a = F(e.offsetWidth, e.offsetHeight, u, l, t, [12], !0);
      a && (!n || a.score < n.score - 24) && (n = { ...a, width: i });
    }
    if (n) return ((e.style.width = `${n.width}px`), { position: { x: n.x, y: n.y }, blockers: i });
  }
  return { position: null, blockers: i };
}
function Tn(e, t) {
  if (t.blocked) return null;
  if (t.slot) {
    let n = t.slot.getBoundingClientRect(),
      r = getComputedStyle(t.slot).direction === `rtl`,
      i = t.slot.previousElementSibling,
      a = i
        ? [...i.querySelectorAll(`button`)]
            .map((e) => e.getBoundingClientRect())
            .filter(
              (e) =>
                e.width &&
                e.top < n.bottom &&
                e.bottom > n.top &&
                (r ? e.right < n.right : e.left > n.left),
            )
        : [],
      o = r
        ? n.right - Math.max(n.left, ...a.map((e) => e.right + 8))
        : Math.min(n.right, ...a.map((e) => e.left - 8)) - n.left;
    return (
      (e.style.width = `${Math.floor(o)}px`),
      delete e.dataset.compact,
      n.width && n.height ? { x: n.left, y: n.top } : null
    );
  }
  let n = z(),
    r = document.querySelector(n ? `.short-guitar` : `#stage`)?.getBoundingClientRect(),
    i = document.querySelector(n ? `.short-strum-zone` : `.gs-hint`)?.getBoundingClientRect();
  if (!r || !i) return null;
  let a = {
    left: Math.max(4, r.left),
    right: Math.min(innerWidth - 4, r.right),
    top: Math.max(4, r.top),
    bottom: Math.min(innerHeight - 4, r.bottom),
  };
  e.style.width = `${Math.min(O.peek() ? 370 : 480, a.right - a.left - 8)}px`;
  let o = [
      n && r.height > r.width
        ? { left: i.left, right: i.right, top: i.top, bottom: i.bottom }
        : {
            left: r.left,
            right: r.right,
            top: i.top + (n ? 0 : 12),
            bottom: i.bottom - (n ? 0 : 12),
          },
      ...(n ? B(xn) : []),
      ...B(
        `.topbar, .gs-portrait-neck, .pads-col, .mobile-dock, .guitar-toolbar, .guitar-tools, .gs-stage-tools, .gs-touch-zoom, .gs-touch-zoom-panel, .gs-touch-zoom-reset, .gs-touch-view, .sheet, .style-pop, .song-pattern, .mobile-pattern, .song-style-switch, .neck-chord, .free-chord-box, .guitar-view-switch, .qamp, [popover]:popover-open, .mobile-song-style[open]`,
      ),
    ],
    s = B(n ? `.guitar-song-title, .new-song-identity` : `.guitar-song-title`);
  if (
    (n && o.push(...B(`.new-song-exit`)),
    delete e.dataset.compact,
    e.dataset.step !== `strings` || (n && t.anchor))
  ) {
    if (!t.anchor || (e.dataset.step === `pattern` && !t.menu)) return null;
    let i = t.anchor.getBoundingClientRect(),
      a = { left: i.left, right: i.right, top: i.top, bottom: i.bottom },
      c = t.anchor.querySelector(`.song-style-heading`)?.getBoundingClientRect();
    c?.height && ((a.top = Math.min(a.top, c.top)), o.push(c));
    let l = t.menu ? null : t.anchor.closest(`.guitar-toolbar`)?.getBoundingClientRect();
    if (
      (l && ((a.top = Math.min(a.top, l.top)), (a.bottom = Math.max(a.bottom, l.bottom))),
      e.dataset.step === `instrument` && !t.menu)
    )
      for (let e of B(`.topbar, .guitar-toolbar`)) a.bottom = Math.max(a.bottom, e.bottom);
    let u = { left: 8, top: 8, right: innerWidth - 8, bottom: innerHeight - 8 },
      d = O.peek() ? 370 : 480,
      f = [
        Math.min(d, innerWidth - 16),
        Math.min(d, Math.max(u.right - a.right - 12, a.left - u.left - 12)),
      ];
    for (let t of [[...o, ...s], o])
      for (let n of f) {
        if (n < 280) continue;
        e.style.width = `${Math.floor(n)}px`;
        let r = on(e.offsetWidth, e.offsetHeight, u, a, t, l ? 120 : 0);
        if (r) return r;
      }
    let p = null,
      m = n && r.height > r.width ? o[0] : null,
      h = n ? [[...o, ...s], o, ...(m ? [o.filter((e) => e !== m)] : [])] : [[...o, ...s]];
    for (let t of h) {
      for (let r of O.peek() ? (n ? [370, 300, 260, 220] : [370, 300, 260]) : [480, 400, 320]) {
        let n = Math.floor(Math.min(r, innerWidth - 16));
        if (p && n >= p.width) continue;
        e.style.width = `${n}px`;
        let i = F(e.offsetWidth, e.offsetHeight, u, a, t, O.peek() ? [12, 4] : [12]);
        i && (!p || i.score < p.score - 24) && (p = { ...i, width: n });
      }
      if (p) break;
    }
    if (p) return ((e.style.width = `${p.width}px`), p);
    if (e.dataset.step === `strings` && m) {
      let t = {
        left: u.left,
        right: u.right,
        top: a.top + (a.bottom - a.top) * 0.4,
        bottom: Math.min(u.bottom, a.bottom),
      };
      for (let n of [370, 300, 260, 220]) {
        e.style.width = `${Math.floor(Math.min(n, innerWidth - 16))}px`;
        let r = P(e.offsetWidth, e.offsetHeight, t, h.at(-1));
        if (r) return r;
      }
    }
    return null;
  }
  (o.push(...s),
    O.peek() && (e.style.width = `${Math.floor(Math.min(300, a.right - a.left - 8))}px`));
  let c = P(e.offsetWidth, e.offsetHeight, a, o);
  return c || O.peek() ? c : ((e.dataset.compact = ``), P(e.offsetWidth, e.offsetHeight, a, o));
}
function En({ cue: e, done: t, hold: n, waiting: r, onShown: i, onClose: a }) {
  let o = p(null),
    s = p(null),
    c = p(!1),
    [l, u] = v(!1),
    [d, f] = v(() => Sn(e.step).slot ?? document.body);
  return (
    g(() => {
      let l = [],
        p = null,
        m = !1,
        h = () => {
          (l.forEach((e) => e.removeAttribute(`data-learning-target`)), (l = []));
        },
        g = (e) => {
          (e.length === l.length && e.every((e, t) => e === l[t])) ||
            (h(),
            (l = e),
            l.forEach((e) => {
              e.dataset.learningTarget = [`KeyH`, `KeyJ`].includes(e.dataset.code ?? ``)
                ? `strum`
                : `control`;
            }));
        },
        _ = (e, t) => {
          let n = s.current;
          if (!n) return;
          let r = e.getBoundingClientRect(),
            i = t.anchor?.matches(`.gs-pads, .short-pad-list`) ? t.anchor : null,
            a = t.slot
              ? []
              : t.targets.length
                ? [
                    ...t.targets.map((e) => ({ t: e, penalty: 0 })),
                    ...(i ? [{ t: i, penalty: 200 }] : []),
                  ]
                : t.anchor
                  ? [{ t: t.anchor, penalty: 0 }]
                  : [],
            o = (e) => {
              let t = e.getBoundingClientRect(),
                n = (t.left + t.right) / 2,
                i = (t.top + t.bottom) / 2;
              return n > r.left && n < r.right && i > r.top && i < r.bottom;
            },
            c = a.length
              ? I(yn).filter(
                  (t) =>
                    !e.contains(t) && !t.closest(`details:not([open]) > :not(summary)`) && !o(t),
                )
              : [],
            l = document
              .querySelector(z() ? `.short-strum-zone` : `.gs-hint`)
              ?.getBoundingClientRect(),
            u = I(`.gs-portrait-neck`).map((e) => ({
              rect: e.getBoundingClientRect(),
              weight: 200,
            })),
            d = a.length ? I(bn).map((e) => ({ rect: e.getBoundingClientRect(), weight: 80 })) : [],
            f = i && t.targets.length ? t.targets.map((e) => e.getBoundingClientRect()) : [],
            p = [];
          if (i && f.length) {
            let e = i.getBoundingClientRect(),
              t = {
                left: Math.min(...f.map((e) => e.left)),
                right: Math.max(...f.map((e) => e.right)),
                top: Math.min(...f.map((e) => e.top)),
                bottom: Math.max(...f.map((e) => e.bottom)),
              };
            p.push(
              { left: t.left, right: t.right, top: e.top - 1, bottom: e.top },
              { left: t.left, right: t.right, top: e.bottom, bottom: e.bottom + 1 },
              { left: e.left - 1, right: e.left, top: t.top, bottom: t.bottom },
              { left: e.right, right: e.right + 1, top: t.top, bottom: t.bottom },
            );
          }
          let m = { left: 2, top: 2, right: innerWidth - 2, bottom: innerHeight - 2 },
            h = null;
          for (let { t: e, penalty: t } of a) {
            let n = c
              .filter((t) => (e === i || !e.contains(t)) && !t.contains(e))
              .map((e) => e.getBoundingClientRect())
              .map((e) => ({
                rect: {
                  left: e.left - 4,
                  right: e.right + 4,
                  top: e.top - 4,
                  bottom: e.bottom + 4,
                },
                weight: 400,
              }));
            (l?.height &&
              !e.matches(`.short-strum-zone`) &&
              n.push({
                rect: { left: l.left, right: l.right, top: l.top + 12, bottom: l.bottom - 12 },
                weight: 250,
              }),
              n.push(...u.filter((t) => !e.closest(`.gs-portrait-neck`)), ...d));
            let a = O.peek() ? [5, innerWidth - 5] : [];
            for (let [o, s] of [
              [e.getBoundingClientRect(), 0],
              ...(e === i ? p.map((e) => [e, -50]) : []),
            ]) {
              let i = un(r, o, n, m, a);
              i &&
                (!h || i.score + t + s < h.score) &&
                (h = { t: e, points: i.points, score: i.score + t + s });
            }
          }
          if (((n.style.display = h ? `` : `none`), !h)) return;
          n.dataset.kind = h.t.dataset.learningTarget === `strum` ? `strum` : `control`;
          let g = h.points.map((e) => `${e.x},${e.y}`).join(` `);
          n.querySelectorAll(`polyline`).forEach((e) => e.setAttribute(`points`, g));
          let [_, v] = n.querySelectorAll(`circle`),
            y = h.points[0],
            b = h.points[h.points.length - 1];
          (_.setAttribute(`cx`, `${y.x}`),
            _.setAttribute(`cy`, `${y.y}`),
            v.setAttribute(`cx`, `${b.x}`),
            v.setAttribute(`cy`, `${b.y}`));
        },
        v = () => {
          let l = o.current;
          if (!l || m) return;
          if (r()) {
            ((l.style.visibility = `hidden`),
              g([]),
              s.current && (s.current.style.display = `none`));
            return;
          }
          let v = Sn(e.step);
          if ((p && p !== v.menu) || (c.current && v.blocked)) {
            ((m = !0), (l.style.visibility = `hidden`), h(), a());
            return;
          }
          if (!c.current && t()) {
            ((m = !0), (l.style.visibility = `hidden`), h(), a());
            return;
          }
          if (!c.current && n()) {
            ((l.style.visibility = `hidden`), g([]));
            return;
          }
          if (v.menu) p = v.menu;
          else if (e.menuOnly && !c.current) {
            ((m = !0), (l.style.visibility = `hidden`), h(), a());
            return;
          }
          let y = v.slot ?? document.body;
          if (d !== y) {
            f(y);
            return;
          }
          u(mn.includes(e.step) && !!v.targets[0]?.matches(`.new-chords-trigger`));
          let b = Cn(l, v);
          ((l.style.visibility = b ? `visible` : `hidden`),
            g(b ? v.targets : []),
            b &&
              ((l.style.left = `${b.x}px`),
              (l.style.top = `${b.y}px`),
              _(l, v),
              c.current || ((c.current = !0), (l.dataset.revealed = ``), i())));
        },
        y = 0,
        b = () => {
          y ||= requestAnimationFrame(() => {
            ((y = 0), v());
          });
        };
      v();
      let x = setInterval(b, 300),
        S = new MutationObserver(b);
      return (
        S.observe(document.body, {
          subtree: !0,
          childList: !0,
          attributes: !0,
          attributeFilter: [`open`, `aria-expanded`, `aria-selected`],
        }),
        window.addEventListener(`resize`, b),
        window.addEventListener(`scroll`, b, !0),
        () => {
          (S.disconnect(),
            cancelAnimationFrame(y),
            h(),
            clearInterval(x),
            window.removeEventListener(`resize`, b),
            window.removeEventListener(`scroll`, b, !0));
        }
      );
    }, [e, d]),
    y(
      h(`aside`, {
        class: `learning-card`,
        'data-step': e.step,
        'data-desktop': !O.value || void 0,
        'data-phone-title': (O.value && z()) || void 0,
        ref: o,
        style: { visibility: `hidden` },
        'aria-label': E(`Playing assistant`),
        children: [
          h(`div`, {
            class: `learning-heading`,
            children: [
              h(`strong`, {
                children: [
                  h(`span`, { class: `learning-assistant-title`, children: E(`Assistant`) }),
                  h(`span`, { class: `learning-title`, children: e.title }),
                  h(`span`, {
                    class: `learning-compact-title`,
                    children: O.value ? E(`Swipe the strings`) : E(`Drag across the strings`),
                  }),
                ],
              }),
              h(`button`, {
                type: `button`,
                role: `switch`,
                'aria-checked': `true`,
                'aria-label': E(`Assistant`),
                class: `learning-toggle`,
                onClick: te,
                title: E(`Turn off the assistant`),
                children: [
                  h(`span`, { children: E(`Assistant`) }),
                  h(`i`, { 'aria-hidden': `true` }),
                ],
              }),
              h(`button`, {
                type: `button`,
                class: `learning-close`,
                'aria-label': E(`Dismiss this tip`),
                onClick: a,
                children: `×`,
              }),
            ],
          }),
          h(`div`, {
            class: `learning-message`,
            role: `status`,
            'aria-live': `polite`,
            'aria-atomic': `true`,
            children: [
              h(`span`, { class: `learning-emblem`, 'aria-hidden': `true`, children: e.symbol }),
              h(`p`, {
                children: h(vn, { text: l ? E(`Tap Chords to show the chord pads.`) : e.copy }),
              }),
            ],
          }),
          h(`svg`, {
            ref: s,
            class: `learning-link`,
            'aria-hidden': `true`,
            style: { display: `none` },
            children: [
              h(`polyline`, { class: `learning-link-halo` }),
              h(`polyline`, { class: `learning-link-line` }),
              h(`circle`, { class: `learning-link-start`, r: `3` }),
              h(`circle`, { class: `learning-link-end`, r: `5` }),
            ],
          }),
        ],
      }),
      d,
    )
  );
}
function Dn({ deps: e }) {
  let { store: n } = e,
    [i, a] = v(null),
    o = ee.value,
    s = p(new T()),
    c = p(null),
    u = p(null),
    d = p(Date.now()),
    f = p(new Set()),
    g = () => {
      let e = n.progression.peek() !== null && !!n.sessionSong.peek()?.song,
        t = n.sessionDefaults.peek()?.bpm;
      return {
        mobile: O.peek() || Te(),
        song: e,
        hasStyles: u.current?.id === n.progression.peek() && u.current.multiple,
        practice: n.songMode.peek() === `practice`,
        bass: n.instrument.peek() === `bass`,
        pattern: n.autoPattern.peek() !== null,
        slowed: e && t != null && n.bpm.peek() < t,
      };
    },
    _ = p(null),
    y = (e = null) => {
      (s.current.current || e ? s.current.dismiss(Date.now(), e) : s.current.cancel(),
        (c.current = null),
        (ie.value = null),
        a(null));
    },
    b = () => {
      s.current.current ? y() : (s.current.cancel(), (c.current = null), a(null));
    };
  return (
    m(() => {
      ((s.current = new T()), (c.current = null), a(null));
      let e = !1,
        i = 0,
        o = n.progression.peek(),
        p = l(n),
        m = !1,
        h = ue.peek()?.serial,
        v = (t) => {
          let a = ++i,
            o = n.sessionSong.peek();
          ((u.current = null),
            t &&
              o?.song &&
              Promise.all([
                r(
                  () => import(`./songPattern-Cmf_14U1.js`).then((e) => e.r),
                  __vite__mapDeps([
                    38, 2, 1, 3, 4, 5, 10, 9, 11, 12, 14, 13, 37, 7, 6, 21, 22, 23, 24, 25, 8, 26,
                    27, 28, 29,
                  ]),
                ),
                r(
                  () => import(`./catalog-CrWjazFb.js`).then((e) => e.y),
                  __vite__mapDeps([1, 2, 3, 4, 5]),
                ),
              ])
                .then(([n, r]) => {
                  e ||
                    a !== i ||
                    ((u.current = {
                      id: t,
                      multiple: n.songVersions(o, r.PROGRESSIONS).length > 1,
                    }),
                    w(`song`));
                })
                .catch(() => {}));
        };
      v(o);
      let x = t(() => {
          let e = n.progression.value,
            t = l(n),
            r = C.value.paused,
            i =
              !!e &&
              !!n.sessionSong.value?.song &&
              n.transport.value === `playing` &&
              (n.songMode.value !== null || O.value),
            a = i && !m;
          ((m = i),
            e !== o && ((o = e), b(), v(o)),
            t !== p &&
              ((p = t),
              p &&
                (b(),
                p === `rhythm` && w(`band-open`),
                p === `songs` && w(`songs-open`),
                (p === `sound` || p === `fx`) && w(`sound-open`))),
            a && !r && w(`song-start`));
          let u = ue.value;
          if (r) {
            y();
            return;
          }
          if (u && u.serial !== h) {
            h = u.serial;
            let e = g(),
              t =
                [`pattern-open`, `band-open`, `sound-open`, `song-start`, `song`].includes(
                  u.action,
                ) ||
                (u.action === `tempo-open` && e.song),
              n =
                u.action === `pattern-open`
                  ? [`pattern`]
                  : u.action === `band-open`
                    ? [`band`]
                    : u.action === `sound-open`
                      ? [`instrument`]
                      : u.action === `tempo-open`
                        ? [`song-speed`]
                        : u.action === `song`
                          ? [`song-style`]
                          : [`song-style`, `song-speed`, `song-chord`],
              r = c.current?.step ?? s.current.pendingStep,
              i = t && !!r && n.includes(r);
            t && !i && y();
            let a = re(u.action, C.peek(), e),
              o = de(u.action, C.peek(), e);
            if (
              (s.current.observe(u.action), s.current.current && oe(s.current.current, u.action))
            ) {
              y(a);
              return;
            }
            (!i || r === (a ?? o)) &&
              (s.current.offer(a ?? o, u.at, a !== null || t, a ? T.FOLLOW_UP_MS : T.IDLE_MS),
              s.current.pendingStep === (a ?? o) && (_.current = a ? null : u.action));
          }
        }),
        ee = (e) => {
          if (!e.target?.closest?.(`.learning-card`)) {
            if (((d.current = Date.now()), e instanceof PointerEvent)) {
              let t = `p:${e.pointerId}`;
              e.type === `pointerdown` ? f.current.add(t) : f.current.delete(t);
            } else if (e instanceof KeyboardEvent) {
              let t = `k:${e.code}`;
              e.type === `keydown` ? f.current.add(t) : f.current.delete(t);
            }
          }
        },
        te = (e) => {
          let t = e.target;
          (t?.closest(
            `.keyboard-style, .mobile-dock button[aria-haspopup="dialog"], [data-learning-control="strum"]`,
          ) && w(`pattern-open`),
            t?.closest(
              `[popovertarget="speed-top"], [popovertarget="speed-mobile"], [popovertarget="new-tempo"], [popovertarget="new-more-tempo"]`,
            ) && w(`tempo-open`));
        },
        se = () => {
          (f.current.clear(), y());
        },
        ce = [`pointerdown`, `pointerup`, `pointercancel`, `keydown`, `keyup`];
      (ce.forEach((e) => window.addEventListener(e, ee, !0)),
        window.addEventListener(`click`, te, !0),
        window.addEventListener(`blur`, se));
      let le = setInterval(() => {
        let e = Date.now();
        if (
          document.documentElement.hasAttribute(`data-riff-quiz`) ||
          C.peek().paused ||
          document.hidden ||
          n.recorderState.peek() !== `idle` ||
          n.playMode.peek() !== `chord` ||
          [`help`, `settings`, `songEditor`].includes(l(n) ?? ``)
        ) {
          c.current || s.current.current ? y() : s.current.cancel();
          return;
        }
        if ((c.current?.step === `strings` || s.current.current === `strings`) && !ne(n)) {
          b();
          return;
        }
        let t = n.loadProgress.peek().tier >= 1 || n.engineState.peek() === `ready`,
          r = O.peek() ? A.peek() : !n.started.peek();
        if (!t || r) return;
        if (L(n)) {
          (c.current && (c.current.at = e), s.current.hold(e));
          return;
        }
        !s.current.hasPending &&
          !s.current.current &&
          !c.current &&
          !l(n) &&
          ne(n) &&
          ae(C.peek()) &&
          s.current.offer(`strings`, e);
        let i =
          matchMedia(`(hover: hover)`).matches && !!document.querySelector(`.learning-card:hover`);
        s.current.expired(e) &&
          !document.activeElement?.closest(`.learning-card`) &&
          !i &&
          y(
            s.current.current === `song-style` && g().song ? de(`song-start`, C.peek(), g()) : null,
          );
        let o = s.current.current ?? c.current?.step;
        if (o && !c.current?.forced && S(o, C.peek(), g())) {
          y();
          return;
        }
        if (c.current) {
          (!s.current.current &&
            (Sn(c.current.step).blocked || n.transport.peek() === `countIn` || L(n)) &&
            (c.current.at = e),
            !s.current.current && e - c.current.at > 15e3 && y());
          return;
        }
        if (f.current.size) return;
        let u = s.current.candidate(e, d.current);
        if (!u || (!n.started.peek() && u !== `strings`)) return;
        if (S(u, C.peek(), g())) {
          s.current.cancel();
          return;
        }
        c.current = { step: u, at: e };
        let p = pn(u, n);
        ((p.menuOnly =
          [`pattern`, `band`, `instrument`].includes(u) ||
          (u === `song-speed` && _.current === `tempo-open`)),
          a(p));
      }, 250);
      return () => {
        ((e = !0),
          x(),
          clearInterval(le),
          ce.forEach((e) => window.removeEventListener(e, ee, !0)),
          window.removeEventListener(`click`, te, !0),
          window.removeEventListener(`blur`, se),
          (ie.value = null));
      };
    }, [n, o]),
    i
      ? h(
          En,
          {
            cue: i,
            done: () => !i.forced && S(i.step, C.peek(), g()),
            hold: () => !i.forced && n.transport.peek() === `countIn`,
            waiting: () => L(n),
            onShown: () => {
              if (!c.current || C.peek().paused) return;
              let { step: t } = c.current;
              (s.current.shown(t, Date.now()),
                le(t),
                (ie.value = t),
                n.volume.peek() > 0 && n.recorderState.peek() === `idle` && dn(e.engine));
            },
            onClose: () => y(),
          },
          i.step,
        )
      : null
  );
}
function On({ id: e, deps: t }) {
  let [n, r] = v(() => Fe[e]);
  return (
    g(() => {
      if (n) return;
      let i = !0;
      return (
        ze(e).then(
          (e) => i && r(() => e),
          () => i && o(t.store, !1),
        ),
        () => {
          i = !1;
        }
      );
    }, [e]),
    n ? h(n, { deps: t, onClose: (e) => o(t.store, e) }) : null
  );
}
var kn = `vg-latency-hint`,
  An = 80;
function jn() {
  try {
    return sessionStorage.getItem(kn) === `1`;
  } catch {
    return !1;
  }
}
function Mn({ store: e }) {
  let t = _(jn());
  return t.value || e.outputLatencyMs.value <= An
    ? null
    : h(`div`, {
        class: `toast`,
        role: `status`,
        children: [
          h(`span`, {
            children: E(`Your audio output adds delay. Wired headphones or speakers feel instant.`),
          }),
          h(`button`, {
            type: `button`,
            'aria-label': E(`Dismiss`),
            title: E(`Dismiss · Hide this for the rest of the visit`),
            onClick: () => {
              t.value = !0;
              try {
                sessionStorage.setItem(kn, `1`);
              } catch {}
            },
            children: `×`,
          }),
        ],
      });
}
var V = e(null),
  Nn = 0;
function Pn() {
  window.addEventListener(`guitarru:recorder-error`, (e) => {
    let t = e.detail;
    ((V.value = De(t?.code, t?.message)),
      clearTimeout(Nn),
      (Nn = window.setTimeout(() => (V.value = null), 7e3)));
  });
}
function Fn() {
  let e = V.value;
  return e
    ? h(`div`, {
        class: `toast toast--error`,
        role: `alert`,
        children: [
          h(`span`, { children: e }),
          h(`button`, {
            type: `button`,
            'aria-label': E(`Dismiss`),
            title: E(`Dismiss`),
            onClick: () => (V.value = null),
            children: `×`,
          }),
        ],
      })
    : null;
}
var In = e(null);
function Ln(e) {
  let t = e.loadProgress.value;
  return t.tier === 0 && t.unavailable && e.engineState.value !== `loading` ? t.unavailable : null;
}
function Rn({ store: e, reason: t }) {
  let n = `${e.instrument.value}:${t}`;
  return In.value === n
    ? null
    : h(`div`, {
        class: `toast toast--error toast--top`,
        role: `alert`,
        children: [
          h(`span`, { children: $e(t) }),
          t === `network` &&
            h(`button`, {
              type: `button`,
              class: `btn toast-action`,
              onClick: () => location.reload(),
              children: E(`Reload`),
            }),
          h(`button`, {
            type: `button`,
            'aria-label': E(`Dismiss`),
            title: E(`Dismiss · Hide this until the page reloads`),
            onClick: () => (In.value = n),
            children: `×`,
          }),
        ],
      });
}
function zn({ deps: e }) {
  let t = l(e.store),
    n = Ln(e.store);
  return h(d, {
    children: [
      t && h(On, { id: t, deps: e }, t),
      n ? h(Rn, { store: e.store, reason: n }) : h(Mn, { store: e.store }),
      h(Fn, {}),
      e.store.sessionNotice.value &&
        h(`div`, {
          class: `toast session-toast`,
          role: `status`,
          children: [
            h(`span`, { children: e.store.sessionNotice.value }),
            h(`button`, {
              type: `button`,
              'aria-label': E(`Dismiss session update`),
              title: E(`Dismiss`),
              onClick: () => (e.store.sessionNotice.value = null),
              children: `×`,
            }),
          ],
        }),
    ],
  });
}
function Bn({ store: e }) {
  let t = e.bandOn.value,
    r = [
      e.drumStyle.value ? n(`drums`) : ``,
      e.bassPattern.value ? n(`bass`) : ``,
      e.keysPatch.value ? n(`strings`) : ``,
    ].filter(Boolean),
    i =
      t && r.length
        ? E(`Backing band: {parts}`, { parts: r.map((e) => E(e)).join(` + `) })
        : E(`Backing band: off`),
    a = l(e) === `rhythm`;
  return h(`span`, {
    class: `btn rb-band`,
    'data-on': t || void 0,
    'data-open': a || void 0,
    children: [
      h(`button`, {
        type: `button`,
        class: `rb-band-toggle`,
        role: `switch`,
        'aria-checked': t,
        'aria-label': E(`Backing band`),
        title: t
          ? E(`{summary} · Click to turn the band off`, { summary: i })
          : E(`Backing band: off · Click for drums, bass and strings`),
        onClick: () => (e.bandOn.value = !t),
        children: [
          h(yt, { id: `rhythm` }),
          h(`span`, { class: `rb-band-label`, children: E(`Band`) }),
          h(`span`, { class: `rb-band-track`, 'aria-hidden': `true`, children: h(`i`, {}) }),
        ],
      }),
      h(`button`, {
        type: `button`,
        class: `rb-band-edit`,
        'aria-label': E(`Edit backing band`),
        title: E(`Edit backing band · Drums, bass, strings and guitar`),
        'aria-expanded': a,
        onClick: (t) => u(e, `rhythm`, t),
        children: h(ve, {}),
      }),
    ],
  });
}
var Vn = () =>
    r(
      () => import(`./SongPlayback--5Fl8F-7.js`),
      __vite__mapDeps([
        62, 1, 2, 3, 4, 5, 8, 9, 28, 30, 22, 11, 21, 23, 24, 12, 25, 7, 6, 26, 27, 29, 10, 31, 32,
        33, 34, 35, 15, 63, 47,
      ]),
    ),
  Hn = () =>
    r(
      () => import(`./SongPlayback--5Fl8F-7.js`).then((e) => ({ default: e.SongTimeline })),
      __vite__mapDeps([
        62, 1, 2, 3, 4, 5, 8, 9, 28, 30, 22, 11, 21, 23, 24, 12, 25, 7, 6, 26, 27, 29, 10, 31, 32,
        33, 34, 35, 15, 63, 47,
      ]),
    );
function Un({ deps: e }) {
  let { store: t } = e;
  return t.progression.value !== null && t.sessionSong.value?.song
    ? h(N, { deps: e, load: Hn })
    : null;
}
function Wn({ deps: e }) {
  let { store: t } = e,
    n = t.progression.value !== null && !!t.sessionSong.value?.song,
    r = n && !t.holdLoop.value;
  return h(d, {
    children: [
      h(pt, { store: t }),
      h(`div`, {
        class: `playback-dock`,
        'data-free-play': t.progression.value === null || void 0,
        'data-song': n || void 0,
        children: [
          h(`span`, {
            class: `rb studio-rec`,
            role: `group`,
            'aria-label': E(`Playback and recording`),
            children: [
              h(ke, { deps: e, label: !0 }),
              h(Ve, { store: t }),
              x.record && !r && h(Be, { deps: e, activeOnly: !0, brief: !0 }),
              !(n && t.songMode.value === `practice`) && h(He, { store: t, id: `speed-top` }),
              h(Bn, { store: t }),
            ],
          }),
          t.progression.value !== null && t.sessionSong.value?.song && h(N, { deps: e, load: Vn }),
        ],
      }),
      h(`div`, {
        class: `guitar-tools`,
        role: `group`,
        'aria-label': E(`Guitar`),
        children: [
          h(`button`, {
            type: `button`,
            class: `btn guitar-tool`,
            title: E(`Sound · {instrument}`, { instrument: Ze(t.instrument.value) }),
            'aria-label': E(`Sound`),
            'aria-expanded': l(t) === `sound`,
            onClick: (e) => u(t, `sound`, e),
            children: [h(ge, {}), h(`span`, { children: E(`Sound`) })],
          }),
          h(`button`, {
            type: `button`,
            class: `btn guitar-tool guitar-settings`,
            'aria-label': E(`Guitar settings`),
            title: E(`Settings · Key, capo, tuning, strumming and look`),
            'aria-expanded': l(t) === `settings`,
            onClick: (e) => u(t, `settings`, e),
            children: [h(ye, {}), h(`span`, { children: E(`Settings`) })],
          }),
          h(Ue, { deps: e, id: `metro-top`, corner: !0 }),
        ],
      }),
    ],
  });
}
function Gn({ store: e }) {
  if (!e.bandOn.value) return null;
  let t = [
      { id: `drums`, active: !!e.drumStyle.value },
      { id: `bass`, active: !!e.bassPattern.value },
      { id: `strings`, active: !!e.keysPatch.value },
    ],
    n = (e.stageView.value === `front`) !== e.leftHanded.value;
  return h(`div`, {
    class: `band-backdrop`,
    'data-side': n ? `right` : `left`,
    'aria-hidden': `true`,
    children: t
      .filter((e) => e.active)
      .map((e) =>
        h(
          `img`,
          {
            class: `band-backdrop-art band-backdrop-${e.id}`,
            src: `/band/${e.id === `strings` ? `strings-synth` : e.id}.webp`,
            alt: ``,
            draggable: !1,
            decoding: `async`,
          },
          e.id,
        ),
      ),
  });
}
var Kn = `vg-song-box-position-v1`,
  H = 8,
  qn = 4,
  Jn = `button, a, input, select, textarea, label, kbd, summary, [contenteditable], [role="button"], [role="slider"], [role="radio"], [role="switch"], [role="checkbox"], [role="tab"], [role="menuitem"], .gs-pad, .gs-key-blank, .solo-cap, .chord-box, .step`;
function Yn() {
  try {
    let e = JSON.parse(localStorage.getItem(Kn) ?? `{}`),
      t = {};
    for (let n of [`keys`, `practice`, `tablet`]) {
      let r = e?.[n];
      r && Number.isFinite(r.x) && Number.isFinite(r.y) && (t[n] = { x: r.x, y: r.y });
    }
    return t;
  } catch {
    return {};
  }
}
function Xn(e) {
  let n = document.querySelector(`.pads-col`),
    r = n?.closest(`.stage-card`) ?? document.querySelector(`.stage-card`);
  if (!n || !r) return () => {};
  let i = Yn(),
    a = () =>
      e.progression.peek() !== null && e.songMode.peek() === `practice`
        ? `practice`
        : matchMedia(
              `(min-width: 768px) and (max-width: 1279px) and (min-height: 551px), (min-width: 768px) and (min-height: 551px) and (pointer: coarse)`,
            ).matches
          ? `tablet`
          : `keys`,
    o = () => {
      try {
        localStorage.setItem(Kn, JSON.stringify(i));
      } catch {}
    },
    s = document.createElement(`button`);
  ((s.type = `button`),
    (s.className = `song-box-grip`),
    (s.innerHTML = `<svg viewBox="0 0 8 20" aria-hidden="true"><circle cx="2" cy="4" r="1.2"/><circle cx="6" cy="4" r="1.2"/><circle cx="2" cy="10" r="1.2"/><circle cx="6" cy="10" r="1.2"/><circle cx="2" cy="16" r="1.2"/><circle cx="6" cy="16" r="1.2"/></svg>`),
    n.append(s));
  let c = () => {
      (s.setAttribute(`aria-label`, E(`Move box`)),
        (s.title = E(`Drag to move · Double-click to put it back`)));
    },
    l = () => getComputedStyle(n).gridRowStart === `stage`,
    u = !1,
    d = { x: 0, y: 0 },
    f = () => {
      let e = l();
      if ((e !== u && ((u = e), n.toggleAttribute(`data-movable`, e)), !e)) {
        (n.style.removeProperty(`translate`), (d = { x: 0, y: 0 }));
        return;
      }
      let t = i[a()] ?? { x: 0, y: 0 },
        o = n.currentCSSZoom || 1;
      n.style.removeProperty(`translate`);
      let s = n.getBoundingClientRect(),
        c = r.getBoundingClientRect(),
        f = r.querySelector(`.guitar-toolbar`)?.getBoundingClientRect(),
        p = Math.max(c.top, f?.height ? f.bottom : c.top) + H,
        m = Math.min(Math.max(t.x, c.left + H - s.left), c.right - H - s.right),
        h = Math.min(Math.max(t.y, p - s.top), c.bottom - H - s.bottom);
      ((d = { x: m, y: h }), (m || h) && (n.style.translate = `${m / o}px ${h / o}px`));
    },
    p = (e) => {
      ((i[a()] = e), f());
    },
    m = () => {
      (delete i[a()], f(), o());
    },
    h = null,
    g = !1,
    _ = (e) => {
      if (!u || e.button !== 0 || h) return;
      let t = e.target;
      ((g = t.closest(`.song-box-grip`) === s),
        (g || !t.closest(Jn)) &&
          ((h = { id: e.pointerId, x: e.clientX, y: e.clientY, from: d, moved: !1 }),
          n.setPointerCapture(e.pointerId),
          g && e.preventDefault()));
    },
    v = (e) => {
      if (!h || h.id !== e.pointerId) return;
      let t = e.clientX - h.x,
        r = e.clientY - h.y;
      if (!h.moved) {
        if (Math.hypot(t, r) < qn) return;
        ((h.moved = !0), n.setAttribute(`data-dragging`, ``));
      }
      (e.preventDefault(), p({ x: h.from.x + t, y: h.from.y + r }));
    },
    y = (e) => {
      if (!h || h.id !== e.pointerId) return;
      let t = h.moved;
      ((h = null),
        n.removeAttribute(`data-dragging`),
        n.hasPointerCapture(e.pointerId) && n.releasePointerCapture(e.pointerId),
        t && ((i[a()] = d), o()));
    };
  (n.addEventListener(`pointerdown`, _, !0),
    n.addEventListener(`pointermove`, v, !0),
    n.addEventListener(`pointerup`, y),
    n.addEventListener(`pointercancel`, y),
    n.addEventListener(`lostpointercapture`, y),
    n.addEventListener(`dblclick`, () => {
      g && m();
    }),
    s.addEventListener(`keydown`, (e) => {
      if (e.key === `Home`) {
        (e.preventDefault(), e.stopPropagation(), m());
        return;
      }
      let t = e.shiftKey ? 1 : 10,
        n = {
          ArrowLeft: { x: -t, y: 0 },
          ArrowRight: { x: t, y: 0 },
          ArrowUp: { x: 0, y: -t },
          ArrowDown: { x: 0, y: t },
        }[e.key];
      n &&
        (e.preventDefault(),
        e.stopPropagation(),
        p({ x: d.x + n.x, y: d.y + n.y }),
        (i[a()] = d),
        o());
    }),
    s.addEventListener(`keyup`, (e) => {
      (e.key.startsWith(`Arrow`) || e.key === `Home`) && e.stopPropagation();
    }),
    window.addEventListener(_t, m),
    window.addEventListener(`resize`, f));
  let b = new ResizeObserver(() => {
    h || f();
  });
  (b.observe(n), b.observe(r));
  let x = t(() => {
    (e.progression.value, e.songMode.value, pe.value, c(), requestAnimationFrame(f));
  });
  return () => {
    (x(),
      b.disconnect(),
      s.remove(),
      window.removeEventListener(_t, m),
      window.removeEventListener(`resize`, f));
  };
}
var Zn = null;
function Qn({ store: e }) {
  let t = e.instrument.value === `electric` && !D(),
    [n, i] = v(Zn);
  return (
    m(() => {
      if (!t || n) return;
      let e = !0;
      return (
        r(
          () =>
            import(`./QuickAmp-uuc3jbyg.js`).then(
              (t) => {
                ((Zn = t.default), e && i(() => t.default));
              },
              () => {},
            ),
          __vite__mapDeps([
            64, 3, 25, 9, 11, 8, 21, 22, 4, 23, 1, 2, 5, 24, 12, 7, 6, 26, 27, 28, 29, 10, 34, 36,
            65, 66, 67, 68,
          ]),
        ),
        () => {
          e = !1;
        }
      );
    }, [t, n]),
    t && n ? h(n, { store: e }) : null
  );
}
function $n(e) {
  let t = document.querySelector(`.pads-col`);
  if (!t) return () => {};
  let n = null,
    r = (e) => {
      if (n || e.button !== 0 || !e.isPrimary) return;
      let t = e.target,
        r = t.closest(`.practice-panel`);
      r &&
        !t.closest(
          `button, a, input, select, textarea, [contenteditable], [role="button"], [role="slider"], .practice-speed, .chord-strip, .song-box-grip, .step[data-detail]`,
        ) &&
        (n = { id: e.pointerId, x: e.clientX, y: e.clientY, panel: r, moved: !1 });
    },
    i = (e) => {
      n?.id === e.pointerId && Math.hypot(e.clientX - n.x, e.clientY - n.y) >= 4 && (n.moved = !0);
    },
    a = (t) => {
      if (n?.id !== t.pointerId) return;
      let r = n;
      n = null;
      let i = r.panel.getBoundingClientRect();
      r.moved ||
        Math.hypot(t.clientX - r.x, t.clientY - r.y) >= 4 ||
        !r.panel.isConnected ||
        t.clientX < i.left ||
        t.clientX > i.right ||
        t.clientY < i.top ||
        t.clientY > i.bottom ||
        (Oe(e), document.activeElement === r.panel && r.panel.blur());
    },
    o = (e) => {
      n?.id === e.pointerId && (n = null);
    },
    s = (t) => {
      !t.target.matches(`.practice-panel:focus-visible`) ||
        (t.key !== `Enter` && t.key !== ` `) ||
        (t.preventDefault(), t.stopPropagation(), t.repeat || Oe(e));
    },
    c = (e) => {
      e.target.matches(`.practice-panel:focus-visible`) &&
        (e.key === `Enter` || e.key === ` `) &&
        e.stopPropagation();
    };
  return (
    t.addEventListener(`pointerdown`, r, !0),
    window.addEventListener(`pointermove`, i, !0),
    window.addEventListener(`pointerup`, a, !0),
    window.addEventListener(`pointercancel`, o, !0),
    t.addEventListener(`lostpointercapture`, o, !0),
    t.addEventListener(`keydown`, s),
    t.addEventListener(`keyup`, c),
    () => {
      (t.removeEventListener(`pointerdown`, r, !0),
        window.removeEventListener(`pointermove`, i, !0),
        window.removeEventListener(`pointerup`, a, !0),
        window.removeEventListener(`pointercancel`, o, !0),
        t.removeEventListener(`lostpointercapture`, o, !0),
        t.removeEventListener(`keydown`, s),
        t.removeEventListener(`keyup`, c));
    }
  );
}
var U = `data-hint`,
  er = `[${U}]`,
  tr = new Set([`option`, `optgroup`]),
  nr = 380,
  rr = 500,
  W = 8,
  G = 8,
  ir = !1;
function ar() {
  let e = f.vnode;
  f.vnode = (t) => {
    let n = t.props;
    if (typeof t.type == `string` && n && n.title != null && !tr.has(t.type)) {
      let e = String(n.title);
      (delete n.title,
        (n[U] = e || void 0),
        e &&
          !(`aria-describedby` in n) &&
          !(`aria-description` in n) &&
          (n[`aria-description`] = e));
    }
    e?.(t);
  };
}
var K = null,
  q = null,
  J = 0,
  Y = !1,
  or = -1e9,
  X = null,
  Z = (e) => (e instanceof Element ? e.closest(er) : null);
function sr() {
  return (
    K ||
    ((K = document.createElement(`div`)),
    (K.className = `hint`),
    K.setAttribute(`role`, `tooltip`),
    K.setAttribute(`aria-hidden`, `true`),
    K.setAttribute(`popover`, `manual`),
    document.body.append(K),
    K)
  );
}
function cr(e, t) {
  e.replaceChildren();
  let [n, ...r] = t.split(/\s·\s|\n/),
    i = document.createElement(`span`);
  ((i.className = `hint-main`), (i.textContent = n ?? ``), e.append(i));
  let a = r.map((e) => e.trim()).filter(Boolean);
  if (a.length) {
    let t = document.createElement(`span`);
    ((t.className = `hint-sub`), (t.textContent = a.join(` · `)), e.append(t));
  }
}
function lr(e, t) {
  let n = t.getBoundingClientRect(),
    r = e.currentCSSZoom || 1,
    i = e.offsetWidth * r,
    a = e.offsetHeight * r,
    o = window.innerWidth,
    s = window.innerHeight - G - n.bottom - W,
    c = n.top - W - G,
    l = s >= a || s >= c,
    u = n.left + n.width / 2,
    d = Math.min(Math.max(G, u - i / 2), Math.max(G, o - i - G)),
    f = l ? n.bottom + W : Math.max(G, n.top - W - a),
    p = Math.min(Math.max(14, u - d), Math.max(14, i - 14));
  ((e.dataset.side = l ? `bottom` : `top`),
    (e.style.left = `${Math.round(d / r)}px`),
    (e.style.top = `${Math.round(f / r)}px`),
    e.style.setProperty(`--arrow-x`, `${Math.round(p / r)}px`));
}
function Q() {
  (window.clearTimeout(J), (J = 0));
  let e = q,
    t = e?.getAttribute(U)?.trim();
  if (!e || !t || !e.isConnected) return $();
  let n = sr();
  if ((cr(n, t), !Y)) {
    if (typeof n.showPopover == `function`)
      try {
        n.showPopover();
      } catch {}
    ((n.dataset.open = ``), (Y = !0));
  }
  lr(n, e);
}
function $() {
  if (
    (window.clearTimeout(J),
    (J = 0),
    (q = null),
    Y &&
      K &&
      ((Y = !1),
      (or = performance.now()),
      delete K.dataset.open,
      typeof K.hidePopover == `function`))
  )
    try {
      K.hidePopover();
    } catch {}
}
function ur(e) {
  if (e !== q) {
    if (!e || e === X) {
      e !== q && $();
      return;
    }
    (window.clearTimeout(J),
      (q = e),
      Y || performance.now() - or < rr ? Q() : (J = window.setTimeout(Q, nr)));
  }
}
function dr() {
  (document.addEventListener(
    `pointerover`,
    (e) => {
      e.pointerType !== `touch` && ur(Z(e.target));
    },
    !0,
  ),
    document.addEventListener(
      `pointerout`,
      (e) => {
        let t = Z(e.target);
        t && (t.contains(e.relatedTarget) || (t === X && (X = null), t === q && $()));
      },
      !0,
    ),
    document.addEventListener(
      `pointerdown`,
      (e) => {
        ((X = Z(e.target)), $());
      },
      !0,
    ),
    document.addEventListener(
      `focusin`,
      (e) => {
        let t = Z(e.target);
        t && t.matches(`:focus-visible`) && (window.clearTimeout(J), (q = t), Q());
      },
      !0,
    ),
    document.addEventListener(
      `focusout`,
      (e) => {
        Z(e.target) === q && $();
      },
      !0,
    ),
    document.addEventListener(
      `keydown`,
      (e) => {
        e.key === `Escape` && $();
      },
      !0,
    ),
    document.addEventListener(
      `keyup`,
      () => {
        Y &&
          window.setTimeout(() => {
            Y && Q();
          }, 60);
      },
      !0,
    ),
    document.addEventListener(`scroll`, () => $(), { capture: !0, passive: !0 }),
    window.addEventListener(`resize`, $),
    window.addEventListener(`blur`, $),
    document.addEventListener(`visibilitychange`, () => {
      document.hidden && $();
    }),
    new MutationObserver((e) => {
      if (Y && q)
        for (let t of e) {
          if (t.target === q) {
            Q();
            return;
          }
          if (t.type === `childList` && !q.isConnected) {
            $();
            return;
          }
        }
    }).observe(document.body, {
      subtree: !0,
      attributes: !0,
      attributeFilter: [U],
      childList: !0,
    }));
}
function fr() {
  ir || ((ir = !0), ar(), dr());
}
var pr = () =>
  r(
    () => import(`./KeyboardGame-BsMgQNXt.js`),
    __vite__mapDeps([
      69, 9, 1, 2, 3, 4, 5, 25, 11, 8, 21, 22, 23, 24, 12, 7, 6, 26, 27, 28, 29, 10, 70, 71, 14, 37,
      72, 59, 60, 73,
    ]),
  );
function mr({ deps: e }) {
  let t = e.store;
  return t.keyboardGame.value &&
    t.progression.value !== null &&
    t.songMode.value !== `practice` &&
    t.instrument.value !== `bass`
    ? h(N, { deps: e, load: pr })
    : null;
}
function hr({ store: e }) {
  let t = e.started.value,
    [n, i] = v(null);
  return (
    m(() => {
      if (!t || n) return;
      let e = !0;
      return (
        r(
          () =>
            import(`./InstallNudge-DguN0oqY.js`).then(
              (t) => {
                e && i(() => t.InstallNudge);
              },
              () => {},
            ),
          __vite__mapDeps([
            74, 3, 11, 25, 9, 8, 21, 22, 4, 23, 1, 2, 5, 24, 12, 7, 6, 26, 27, 28, 29, 10, 31, 32,
            33, 75, 76,
          ]),
        ),
        () => {
          e = !1;
        }
      );
    }, [t, n]),
    n ? h(n, { store: e }) : null
  );
}
function gr({ store: e }) {
  let t = e.started.value,
    [n, i] = v(null);
  return (
    m(() => {
      if (!t || n) return;
      let e = !0;
      return (
        r(
          () =>
            import(`./FeedbackNudge-D3tCo2Pf.js`).then(
              (t) => {
                e && i(() => t.FeedbackNudge);
              },
              () => {},
            ),
          __vite__mapDeps([
            77, 9, 11, 25, 8, 21, 3, 22, 4, 23, 1, 2, 5, 24, 12, 7, 6, 26, 27, 28, 29, 10, 32, 33,
            31, 78, 75, 79,
          ]),
        ),
        () => {
          e = !1;
        }
      );
    }, [t, n]),
    n ? h(n, { store: e }) : null
  );
}
function _r(e) {
  let n;
  n = t(() => {
    (e.started.value || l(e)) &&
      (r(
        async () => {
          let { loadUserSongs: e } = await import(`./library-C_Gm9zW1.js`);
          return { loadUserSongs: e };
        },
        __vite__mapDeps([80, 9, 4, 1, 2, 3, 5, 6, 7, 10, 11, 12, 56, 81, 70, 35, 82, 83]),
      ).then(({ loadUserSongs: t }) => t(e)),
      r(
        async () => {
          let { syncSongUrl: e } = await import(`./deepLink-BG-hDR8J.js`);
          return { syncSongUrl: e };
        },
        __vite__mapDeps([
          84, 9, 1, 2, 3, 4, 5, 10, 11, 12, 36, 22, 21, 23, 24, 25, 8, 7, 6, 26, 27, 28, 29, 34, 85,
          86, 37,
        ]),
      ).then(({ syncSongUrl: t }) => t(e)),
      r(
        async () => {
          let { syncBelowFold: e } = await import(`./belowFold-DcC_t_OZ.js`);
          return { syncBelowFold: e };
        },
        __vite__mapDeps([
          87, 9, 1, 2, 3, 4, 5, 10, 11, 12, 85, 6, 7, 86, 37, 21, 22, 23, 24, 25, 8, 26, 27, 28, 29,
        ]),
      ).then(({ syncBelowFold: t }) => t(e)),
      Le(),
      tn().catch(() => {}),
      queueMicrotask(() => n?.()));
  });
}
function vr(e) {
  let { store: t } = e,
    n = (e) => document.getElementById(e),
    i = n(`ui-layer`);
  (i || ((i = document.createElement(`div`)), (i.id = `ui-layer`), document.body.append(i)),
    fr(),
    xe(t),
    s(t),
    Ne(t),
    Xn(t),
    $n(e),
    Pn());
  let a = document.createElement(`div`);
  ((a.id = `keyboard-game-root`), n(`stage`)?.parentElement?.append(a));
  let o = document.createElement(`div`);
  o.id = `band-backdrop-root`;
  let l = n(`stage`);
  l?.parentElement?.insertBefore(o, l);
  let u = document.createElement(`div`);
  ((u.id = `song-progress-root`), l?.parentElement?.append(u));
  let f = document.createElement(`div`);
  ((f.id = `mobile-session-root`), document.querySelector(`.play`)?.prepend(f));
  let p = document.createElement(`div`);
  ((p.id = `mobile-reading-root`), document.body.append(p));
  let m = document.createElement(`div`);
  ((m.id = `phone-start-root`), document.body.append(m));
  let g = document.createElement(`div`);
  ((g.id = `quick-amp-root`), l?.parentElement?.append(g));
  let _ = [
    [`mobile-reading-root`, () => h(Se, {})],
    [`phone-start-root`, () => h(Et, { deps: e })],
    [`mobile-session-root`, () => h(Ht, { deps: e })],
    [`topbar-root`, () => h(mt, { store: t, deps: e })],
    [`guitar-toolbar`, () => h(Wn, { deps: e })],
    [`song-progress-root`, () => h(Un, { deps: e })],
    [`studio-root`, () => h(vt, { deps: e })],
    [`stage-overlay-root`, () => h(Ut, { deps: e })],
    [`quick-amp-root`, () => h(Qn, { store: t })],
    [`band-backdrop-root`, () => h(Gn, { store: t })],
    [`pads-head-root`, () => h(Jt, { deps: e })],
    [`solo-root`, () => h(en, { store: t })],
    [`practice-root`, () => h(Lt, { store: t })],
    [`keyboard-game-root`, () => h(mr, { deps: e })],
    [`footer-root`, () => h(an, { deps: e })],
  ];
  for (let [e, t] of _) {
    let r = n(e);
    r && (c(r), b(t(), r));
  }
  (c(i),
    tt(),
    nt(),
    b(
      h(d, {
        children: [
          h(zn, { deps: e }),
          h(fn, { store: t }),
          h(Dn, { deps: e }),
          h(hr, { store: t }),
          h(gr, { store: t }),
        ],
      }),
      i,
    ),
    _r(t),
    r(
      async () => {
        let { loadAssignments: e } = await import(`./assignmentsStore-BVILrhEb.js`);
        return { loadAssignments: e };
      },
      __vite__mapDeps([88, 9, 11, 82]),
    ).then(({ loadAssignments: e }) => e(t)));
}
export { lt as loadMobileControls, vr as mountChrome, i as requestPanel };
