import { F as e, P as t, b as n, l as r } from './catalog-CrWjazFb.js';
import { d as i } from './notes-B0u1JHH8.js';
import { d as a } from './levels-D14XIcuv.js';
import { d as o, i as s, l as c, n as l, o as u, s as d, t as f } from './preact-DQLwzdTU.js';
import { v as p } from './main-BBPtJzU8.js';
import { u as m } from './i18n-S-B_ADX3.js';
import { f as h } from './lazy-DAs_55i4.js';
import { i as g } from './song-session-CYsYccO8.js';
import { t as _ } from './barStarts-CM_K1JDT.js';
import { n as v, r as y, t as b } from './progression-pvLVE0Eh.js';
import { a as x, i as S, n as C, t as w } from './songPattern-Cmf_14U1.js';
import './catalog-Q5EUlSOY.js';
/* empty css                     */ import {
  a as T,
  i as E,
  n as D,
} from './FreeChordBox-BKVrb7pf.js';
import { t as O } from './StepGrid-n6Tcx1wl.js';
import { t as k } from './songs-strip-B729q7la.js';
import { i as A, t as j } from './SessionBar-DlwPUaVf.js';
function M(e, t) {
  if (e.progression.value !== t.id || !t.song || !t.bars.length) return null;
  let n = e.transport.value === `playing` || e.transport.value === `countIn`,
    r = n ? e.position.value : null,
    i = e.resumeBar.value,
    a = N(e),
    o = e.transport.value === `countIn` || (n && (!r || r.bar < 0)),
    s = Math.floor(o ? i : (r?.bar ?? i)) % t.bars.length,
    c = _(t.bars[s], a),
    l = r && r.stepsPerBar > 0 ? r.step / r.stepsPerBar : i % 1,
    u = o ? 0 : l * a * 4,
    d = 0;
  for (let e = 1; e < c.length; e++) u >= c[e] && (d = e);
  return { bar: s, part: d, countIn: o };
}
function N(t) {
  let r = n(t.drumStyle.value);
  return r ? e(r.meter) : 4;
}
function P(e, t, n) {
  if (n.part === 0) return n.bar;
  let r = N(e);
  return n.bar + (_(t.bars[n.bar], r)[n.part] ?? 0) / (r * 4);
}
function F(e, t) {
  let n = M(e, t);
  if (!n) return { now: null, next: null };
  let r = t.song,
    i = e.musicalKey.value,
    a = e.heldTops.value,
    { bar: o, part: s } = n,
    c = (e, n) => v(t.bars, e, i, a, n, r.voicings)?.name ?? null;
  if (n.countIn) return { now: null, next: c(o, 0) };
  let l = c(o, s);
  for (let e = 0; e < t.bars.length * 4; e++) {
    s + 1 < b(t.bars[o]).length ? s++ : ((o = (o + 1) % t.bars.length), (s = 0));
    let e = c(o, s);
    if (e && e !== l) return { now: l, next: e };
  }
  return { now: l, next: null };
}
function I(e, t, n) {
  let r = [],
    i = e.song?.voicings;
  for (let a = 0; a < e.bars.length; a++)
    for (let o = 0; o < b(e.bars[a]).length; o++) {
      let s = v(e.bars, a, t, n, o, i);
      s && r.at(-1)?.chord.name !== s.name && r.push({ chord: s, bar: a, part: o });
    }
  return r;
}
function L(e, t, n) {
  let r = M(e, t);
  if (!r || !n.length) return { now: -1, next: -1 };
  let i = (e, t) => {
    let r = 0;
    for (let i = 0; i < n.length; i++)
      (n[i].bar < e || (n[i].bar === e && n[i].part <= t)) && (r = i);
    return r;
  };
  if (r.countIn) return { now: -1, next: i(r.bar, 0) };
  let a = i(r.bar, r.part);
  if (n.length < 2) return { now: a, next: -1 };
  let o = (a + 1) % n.length;
  return (
    n[o].chord.name === n[a].chord.name && (o = (o + 1) % n.length),
    { now: a, next: o === a ? -1 : o }
  );
}
function R({ store: e, p: t }) {
  let n = t.song,
    r = s(null);
  e.chordLevel.value;
  let o = n ? I(t, e.musicalKey.value, e.heldTops.value) : [],
    { now: c, next: d } = L(e, t, o);
  if (
    (u(() => {
      let e = 0,
        t = requestAnimationFrame(() => {
          e = window.setTimeout(() => {
            let e = r.current;
            if (!e || e.scrollWidth <= e.clientWidth) return;
            let t = e.querySelector(`[data-next]`) ?? e.querySelector(`[data-now]`);
            if (!t) return;
            let n = t.offsetLeft - e.offsetLeft;
            (n < e.scrollLeft || n + t.offsetWidth > e.scrollLeft + e.clientWidth) &&
              e.scrollTo({
                left: Math.max(0, n - e.clientWidth / 2 + t.offsetWidth / 2),
                behavior: `smooth`,
              });
          }, 0);
        });
      return () => {
        (cancelAnimationFrame(t), clearTimeout(e));
      };
    }, [c, d]),
    !o.length)
  )
    return null;
  let f = e.instrument.value === `bass`,
    p = e.capo.value,
    h = e.tuning.value,
    g = a(p, h),
    _ =
      e.songMode.value === `practice` &&
      e.progression.value === t.id &&
      e.recorderState.value === `idle` &&
      !e.recordRequested.value;
  return l(`div`, {
    ref: r,
    class: `chord-strip`,
    role: `list`,
    'aria-label': m(`Chords in this song`),
    onPointerDown: (e) => e.stopPropagation(),
    children: o.map((n, r) => {
      let a = n.chord,
        o = f
          ? l(`span`, {
              class: `chord-strip-root`,
              'aria-label': m(`{note} root`, { note: i(a.bass ?? a.root, g) }),
              children: [
                l(`b`, { children: i(a.bass ?? a.root, g) }),
                l(`span`, { children: (A(a.name, p, h) ?? a.name).replace(/\/.*$/, ``) }),
              ],
            })
          : l(k, { chord: a, compact: !0 });
      return l(
        `div`,
        {
          role: `listitem`,
          class: `chord-strip-item`,
          'data-now': r === c || void 0,
          'data-next': r === d || void 0,
          'data-seek': _ || void 0,
          children: [
            _
              ? l(`button`, {
                  type: `button`,
                  class: `chord-strip-seek`,
                  'aria-label': m(`Play from {chord}`, { chord: a.name }),
                  'data-hint': m(`Play from {chord}`, { chord: a.name }),
                  onClick: () => (e.seekBar.value = P(e, t, n)),
                  children: o,
                })
              : o,
            r === d && l(`span`, { class: `chord-strip-tag`, children: m(`Next`) }),
          ],
        },
        r,
      );
    }),
  });
}
function z(e, t, n, r = 12) {
  let i = t.left - e.left,
    a = t.right - e.right,
    o = Math.max(i, Math.min(0, a));
  return (
    [o, ...n.flatMap((t) => [t.left - r - e.right, t.right + r - e.left])]
      .filter(
        (t) =>
          t >= i &&
          t <= a &&
          n.every((n) => e.right + t <= n.left - r || e.left + t >= n.right + r),
      )
      .sort((e, t) => Math.abs(e) - Math.abs(t))[0] ?? o
  );
}
function B({
  store: e,
  p: t,
  compact: n = !1,
  header: r,
  maxSteps: i,
  waveAmplitude: a,
  strokeGuide: u = !1,
}) {
  let f = e.progression.value === t.id,
    p = f && e.transport.value === `playing` ? e.position.value : null,
    m = C(t, p, f ? e.resumeBar.value : 0, u),
    [h, g] = d(null),
    [_, v] = d(null),
    y = Math.max(0, p?.bar ?? Math.floor(f ? e.resumeBar.value : 0)),
    b = h?.song === t.id ? h.at : -1,
    S = _ ?? (b >= 0 ? b : null),
    w = m ? (m.lit >= 0 ? m.lit : m.rest) : -1,
    D = (e) =>
      !m || w < 0 ? y : Math.max(0, y + Math.floor(e / m.perBar) - Math.floor(w / m.perBar)),
    k = m?.details && S !== null ? x(t, D(S), S, e.tuning.value) : null,
    A = k?.strings.join(`,`) ?? ``,
    j = s(null);
  if (
    (c(() => {
      if (f)
        return (
          (e.strokePreview.value = A ? A.split(`,`).map(Number) : null),
          () => {
            e.strokePreview.value = null;
          }
        );
    }, [A, f]),
    !m)
  )
    return null;
  let M = !p && f && n && e.transport.value === `stopped` ? m.rest : m.lit,
    N = n ? (m.strum ? T(m.perBar, i) : E(m.perBar, i)) : m.perBar,
    P = m.strum ? m.cells.length > N : n && m.cells.length > (i ?? 16),
    F = (P ? Math.floor(Math.max(0, m.lit >= 0 ? m.lit : m.rest) / N) : 0) * N,
    I = P ? m.cells.slice(F, F + N) : m.cells,
    L = m.details && (P ? m.details.slice(F, F + N) : m.details),
    R = b >= 0 ? b - F : -1,
    z = S === null ? -1 : S - F;
  return l(`div`, {
    class: `song-pattern`,
    ref: j,
    'data-one-row': m.strum || void 0,
    style: { '--tab-columns': m.strum ? I.length : Math.min(I.length, 16) || 8 },
    children: [
      r ?? l(`span`, { class: `song-pattern-name`, title: m.name, children: m.name }),
      I.length > 0 &&
        l(o, {
          children: [
            l(`span`, { class: `sr-only`, children: I.join(` `) }),
            l(O, {
              cells: I,
              stepsPerBeat: m.stepsPerBeat,
              lit: M < 0 ? -1 : M - F,
              details: L,
              picked: R,
              onPick: (n) => {
                if (R === n) return g(null);
                let r = n + F;
                (g({ song: t.id, at: r }),
                  f && (e.seekBar.value = D(r) + (r % m.perBar) / m.perBar));
              },
              onHover: (e) => v(e === null ? null : e + F),
              wave: m.strum
                ? {
                    cells: m.cells,
                    stepsPerBeat: m.stepsPerBeat,
                    offset: F,
                    lit: m.lit,
                    at: p?.at ?? null,
                    stepMs: 6e4 / Math.max(1, e.bpm.value) / m.stepsPerBeat,
                    maxAmplitude: a,
                  }
                : void 0,
            }),
            k &&
              z >= 0 &&
              z < I.length &&
              l(V, {
                notes: k,
                anchor: () =>
                  j.current?.querySelectorAll(`.steps:not(.steps--count) .step`)[z] ?? null,
              }),
          ],
        }),
    ],
  });
}
function V({ notes: e, anchor: t }) {
  let n = s(null);
  u(() => {
    let e = n.current,
      r = t();
    if (!e || !r) return;
    try {
      e.matches(`:popover-open`) || e.showPopover();
    } catch {}
    let i = r.getBoundingClientRect(),
      a = e.currentCSSZoom || 1,
      o = e.offsetWidth * a,
      s = e.offsetHeight * a,
      c = Math.min(
        Math.max(8, i.left + i.width / 2 - o / 2),
        Math.max(8, window.innerWidth - o - 8),
      ),
      l = i.top - 8 - s >= 8 ? i.top - 8 - s : i.bottom + 8;
    ((e.style.left = `${Math.round(c / a)}px`), (e.style.top = `${Math.round(l / a)}px`));
  });
  let [r, ...i] = e.title.split(` · `);
  return f(
    l(`div`, {
      ref: n,
      class: `stroke-card`,
      popover: `manual`,
      role: `status`,
      children: [
        l(`b`, { children: r }),
        i.length > 0 && l(`span`, { class: `stroke-card-sub`, children: i.join(` · `) }),
        l(`span`, {
          class: `stroke-card-tab`,
          children: e.lines.map((e, t) =>
            l(
              `span`,
              {
                class: `stroke-card-line`,
                'data-hit': e.fret !== null || void 0,
                children: [
                  l(`span`, { class: `stroke-card-name`, children: e.name }),
                  l(`span`, {
                    class: `stroke-card-fret`,
                    children: e.fret !== null && l(`b`, { children: e.fret }),
                  }),
                ],
              },
              t,
            ),
          ),
        }),
      ],
    }),
    document.body,
  );
}
function H({ store: e, p: t, versions: n }) {
  let r = [
      ...n.filter((e) => e.song.pattern.kind === `strum`),
      ...n.filter((e) => e.song.pattern.kind !== `strum`),
    ],
    i = Math.max(
      0,
      r.findIndex((e) => e.id === t.id),
    ),
    a = (t) => {
      (g(e, r[(i + t + r.length) % r.length]), p(`song-style`));
    },
    o = w(t.song.variant ? m(t.song.variant) : t.name),
    c = s(null);
  return (
    u(() => {
      let e = c.current;
      if (!e) return;
      let t = e.closest(`.play`),
        n = `.practice-panel, #pads .gs-pads`,
        r = (e, n) =>
          [...(t?.querySelectorAll(n) ?? [])].some((t) => {
            let n = t.getBoundingClientRect();
            return (
              n.height > 0 &&
              e.top < n.bottom + 4 &&
              e.bottom > n.top - 4 &&
              e.right > n.left - 4 &&
              e.left < n.right + 4
            );
          }),
        i = () => {
          let i = t?.querySelector(`.guitar-view-switch`);
          (e.style.removeProperty(`translate`),
            e.removeAttribute(`data-shifted`),
            i?.style.removeProperty(`translate`),
            e.removeAttribute(`data-below`),
            e.removeAttribute(`data-up`));
          let a = !1;
          if (
            (r(e.getBoundingClientRect(), `.playback-dock, .stage-head > *`)
              ? e.setAttribute(`data-below`, ``)
              : e.closest(`[data-style-low]`) &&
                r(e.getBoundingClientRect(), n) &&
                ((a =
                  !!i &&
                  o(i) &&
                  !r(e.getBoundingClientRect(), n) &&
                  !r(i.getBoundingClientRect(), n)),
                a ||
                  (e.style.removeProperty(`translate`),
                  e.removeAttribute(`data-shifted`),
                  i?.style.removeProperty(`translate`),
                  e.setAttribute(`data-up`, ``))),
            !i || !(a || o(i)) || e.hasAttribute(`data-below`))
          )
            return;
          let s = e.getBoundingClientRect(),
            c = i.getBoundingClientRect(),
            l = new DOMRect(
              Math.min(s.left, c.left),
              Math.min(s.top, c.top) - 24,
              Math.max(s.right, c.right) - Math.min(s.left, c.left),
              Math.max(s.bottom, c.bottom) - Math.min(s.top, c.top) + 24,
            );
          r(l, `.playback-dock, .stage-head > *`) &&
            (e.style.removeProperty(`translate`),
            e.removeAttribute(`data-shifted`),
            i.style.removeProperty(`translate`),
            e.removeAttribute(`data-up`),
            e.setAttribute(`data-below`, ``),
            o(i));
        },
        a = () => {
          if (getComputedStyle(e).display === `none`) return;
          i();
          let n = t?.querySelector(`.guitar-song-title`);
          if (!n) return;
          (n.removeAttribute(`data-covered`), n.removeAttribute(`data-details-covered`));
          let r = t?.querySelector(`.guitar-view-switch`);
          if (
            ((t) =>
              [e, r].some((e) => {
                let n = e?.getBoundingClientRect();
                return (
                  !!n &&
                  n.width > 0 &&
                  t.width > 0 &&
                  n.left < t.right &&
                  t.left < n.right &&
                  n.top - 24 < t.bottom &&
                  t.top < n.bottom
                );
              }))(n.querySelector(`strong`)?.getBoundingClientRect() ?? n.getBoundingClientRect())
          ) {
            n.setAttribute(`data-covered`, ``);
            return;
          }
          let a = n.querySelector(`.guitar-song-details`);
          if (!a) return;
          let o = document.createRange();
          o.selectNodeContents(a);
          let s = o.getBoundingClientRect();
          s.width > 0 &&
            [
              e,
              r,
              e.querySelector(`.song-style-heading`),
              r?.querySelector(`.guitar-view-heading`),
            ].some((e) => {
              let t = e?.getBoundingClientRect();
              return (
                !!t &&
                t.width > 0 &&
                t.left < s.right &&
                s.left < t.right &&
                t.top < s.bottom &&
                s.top < t.bottom
              );
            }) &&
            n.setAttribute(`data-details-covered`, ``);
        },
        o = (n) => {
          let r = e.getBoundingClientRect(),
            i = n.getBoundingClientRect();
          if (!r.width || !i.width) return !1;
          let a = Math.min(r.left, i.left),
            o = Math.max(r.right, i.right),
            s = Math.min(r.top, i.top) - 24,
            c = Math.max(r.bottom, i.bottom),
            l = t.getBoundingClientRect(),
            u = Math.max(0, l.left) + 12,
            d = Math.min(document.documentElement.clientWidth, l.right) - 12,
            f = [];
          for (let e of t.querySelectorAll(`.guitar-tools, .gs-zoom-toggle, .pads-col`)) {
            let t = e.getBoundingClientRect();
            !t.width || s >= t.bottom + 12 || c <= t.top - 12 || f.push(t);
          }
          let p = z({ left: a, right: o }, { left: u, right: d }, f);
          return p
            ? (e.setAttribute(`data-shifted`, ``),
              (e.style.translate = `${p / (r.width / e.offsetWidth)}px 0`),
              (n.style.translate = `${p / (i.width / n.offsetWidth)}px 0`),
              !0)
            : !1;
        };
      a();
      let s = new MutationObserver(a);
      for (let t = e.parentElement; t; t = t.parentElement)
        s.observe(t, { attributes: !0, attributeFilter: [`style`, `data-style-low`] });
      let l = t?.querySelector(`.pads-col`);
      return (
        l && s.observe(l, { attributes: !0, attributeFilter: [`style`] }),
        window.addEventListener(`resize`, a),
        () => {
          (s.disconnect(),
            window.removeEventListener(`resize`, a),
            t?.querySelector(`.guitar-view-switch`)?.style.removeProperty(`translate`),
            t?.querySelector(`.guitar-song-title`)?.removeAttribute(`data-covered`),
            t?.querySelector(`.guitar-song-title`)?.removeAttribute(`data-details-covered`));
        }
      );
    }, []),
    l(`div`, {
      ref: c,
      class: `song-style-switch`,
      role: `group`,
      'aria-label': m(`Song style`),
      'data-instrument': e.instrument.value,
      onPointerDown: (e) => e.stopPropagation(),
      children: [
        l(`span`, {
          class: `song-style-heading`,
          'aria-hidden': `true`,
          children: m(`Playing style`),
        }),
        l(`button`, {
          type: `button`,
          'aria-label': m(`Previous style`),
          title: m(`Previous style`),
          onClick: () => a(-1),
          children: l(`svg`, {
            viewBox: `0 0 12 12`,
            'aria-hidden': `true`,
            children: l(`path`, { d: `M7.5 3 4.5 6l3 3` }),
          }),
        }),
        l(`button`, {
          type: `button`,
          class: `song-style-label`,
          'aria-label': m(`{style}: switch to next style`, { style: o }),
          title: m(`Switch to next style`),
          onClick: () => a(1),
          children: l(`span`, { 'aria-live': `polite`, children: o }),
        }),
        l(`button`, {
          type: `button`,
          'aria-label': m(`Next style`),
          title: m(`Next style`),
          onClick: () => a(1),
          children: l(`svg`, {
            viewBox: `0 0 12 12`,
            'aria-hidden': `true`,
            children: l(`path`, { d: `m4.5 3 3 3-3 3` }),
          }),
        }),
      ],
    })
  );
}
function U({ store: e, p: t }) {
  let n = s(null),
    r = e.instrument.value !== `bass`,
    i = null;
  if (h(e)) {
    let n = !e.holdLoop.value && r ? F(e, t) : null,
      a = n?.now ?? n?.next;
    i = a
      ? y(t.bars, e.musicalKey.value, e.heldTops.value, t.song?.voicings).find((e) => e.name === a)
      : null;
  } else r && e.playMode.value === `chord` && (i = e.activeChord.value);
  i
    ? (n.current = { song: t.id, chord: i })
    : (n.current?.song !== t.id || !r || e.playMode.value !== `chord`) && (n.current = null);
  let a = i ?? n.current?.chord ?? null;
  if (!a) return null;
  let c = A(a.name, e.capo.value, e.tuning.value);
  return l(o, {
    children: [
      l(D, { shown: a, idle: !i, sounds: c, pattern: void 0 }),
      i && l(j, { store: e, chord: i }),
    ],
  });
}
function W({ store: e }) {
  let n = t(e.progression.value);
  if (!n?.song) return null;
  let i = S(n, r);
  return (
    e.chordLevel.value,
    l(o, {
      children: [
        l(U, { store: e, p: n }),
        i.length > 1 && l(H, { store: e, p: n, versions: i }),
        !e.holdLoop.value &&
          l(`div`, { class: `stage-chord-strip`, children: l(R, { store: e, p: n }) }),
      ],
    })
  );
}
export { B as SongPattern, W as default, R as t };
