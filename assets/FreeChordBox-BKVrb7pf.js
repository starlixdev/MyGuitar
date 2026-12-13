const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      'assets/catalog-CrWjazFb.js',
      'assets/rolldown-runtime-DK3Fl9T5.js',
      'assets/msg-Dfvzj6n2.js',
      'assets/music-B3Lp4KF_.js',
      'assets/notes-B0u1JHH8.js',
      'assets/meter-Dap1HIOi.js',
      'assets/main-BBPtJzU8.js',
      'assets/signals-CSqnLZAQ.js',
      'assets/audio-CMaXBdLq.js',
      'assets/notes-BHX5YtbP.js',
      'assets/analytics-BOt-bZiq.js',
      'assets/hold-CZC4kSUp.js',
      'assets/early-F-7VY4IS.js',
      'assets/register-BTPuKY8-.js',
      'assets/preact-DQLwzdTU.js',
      'assets/levels-D14XIcuv.js',
      'assets/keys-BmcoUeIG.js',
      'assets/headstock-orientation-DAqq-aBx.js',
      'assets/acoustic-art-BB5Lb9jE.js',
      'assets/brand-kbYwbHc1.js',
      'assets/main-X2IgubV8.css',
      'assets/i18n-S-B_ADX3.js',
    ]),
) => i.map((i) => d[i]);
import { t as e } from './rolldown-runtime-DK3Fl9T5.js';
import { o as t } from './signals-CSqnLZAQ.js';
import { c as n } from './analytics-BOt-bZiq.js';
import { c as r, f as i } from './register-BTPuKY8-.js';
import { i as a, n as o, o as s } from './preact-DQLwzdTU.js';
import { tt as c } from './main-BBPtJzU8.js';
import { u as l } from './i18n-S-B_ADX3.js';
import { o as u } from './rhythmView-DyJQIrJ4.js';
import { t as d } from './StepGrid-n6Tcx1wl.js';
import { t as f } from './songs-strip-B729q7la.js';
import { n as p } from './ChordLevel-CITiK7Nz.js';
/* empty css               */ function m(e, t) {
  return !t || e <= Math.max(t, 12) ? e : Math.ceil(e / Math.ceil(e / t));
}
function h(e, t) {
  return t ? Math.ceil(e / Math.ceil(e / t)) : e;
}
var g = (e, t, n = 0) =>
  t.right > e.left - n && t.left < e.right + n && t.bottom > e.top - n && t.top < e.bottom + n;
function _(e, t, n, r, i = 4) {
  let a = (r) =>
    e.every((e) => {
      let i = { left: e.left + r, right: e.right + r, top: e.top, bottom: e.bottom };
      return n && (i.left < n.left + 6 || i.right > n.right - 6 || i.top < n.top)
        ? !1
        : !t.some((e) => g(i, e, 6));
    });
  for (let e = 0; e <= r; e += i) {
    if (a(-e)) return e === 0 ? 0 : -e;
    if (e && a(e)) return e;
  }
  return null;
}
var v = e({ NeckChordCard: () => O, PatternCard: () => T, default: () => k }),
  y = 0.6,
  b = (e) =>
    typeof e.steps == `string`
      ? u(e.steps)
      : e.steps.map((e) => (e === `-` ? `-` : e.replace(/\s+/g, `+`))),
  x = t(null),
  S = !1;
function C() {
  S ||
    ((S = !0),
    Promise.all([
      n(() => import(`./catalog-CrWjazFb.js`).then((e) => e.y), __vite__mapDeps([0, 1, 2, 3, 4])),
      n(
        () => import(`./meter-Dap1HIOi.js`).then((e) => e.a),
        __vite__mapDeps([
          5, 1, 0, 2, 3, 4, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21,
        ]),
      ),
    ]).then(
      ([e, t]) => {
        x.value = { byRef: e.guitarPatternByRef, freePlayPattern: t.freePlayPattern };
      },
      () => {
        S = !1;
      },
    ));
}
var w = (e) => !e.patternByHand.value && (e.autoPattern.value !== null || c(e, !1));
function T({ store: e, maxSteps: t, waveAmplitude: n }) {
  let r = x.value;
  if (!r) return (w(e) && C(), null);
  let i = r.byRef(r.freePlayPattern(e));
  if (!i) return null;
  let a = b(i),
    s = e.patternByHand.value,
    c = !s && (e.holdLoop.value || e.transport.value === `playing`) ? e.position.value : null,
    u = s ? e.strumStep.value : c && a.length ? (c.bar * c.stepsPerBar + c.step) % a.length : -1,
    f = Math.max(1, m(a.length, t)),
    p = Math.floor(Math.max(0, u) / f) * f,
    h = a.slice(p, p + f),
    g = l(i.name).split(` · `)[0];
  return o(`div`, {
    class: `neck-pattern`,
    'data-idle': u < 0 ? `` : void 0,
    children: [
      o(`span`, { class: `neck-pattern-name`, title: l(i.name), children: g }),
      o(`span`, { class: `sr-only`, children: h.join(` `) }),
      o(d, {
        cells: h,
        stepsPerBeat: i.stepsPerBeat,
        lit: u < 0 ? -1 : u - p,
        wave:
          typeof i.steps == `string`
            ? {
                cells: a,
                stepsPerBeat: i.stepsPerBeat,
                offset: p,
                lit: u,
                at: c?.at ?? null,
                stepMs: 6e4 / Math.max(1, e.bpm.value) / i.stepsPerBeat,
                maxAmplitude: n,
              }
            : void 0,
      }),
    ],
  });
}
var E = `.pads-col, .stage-bottom, .studio-rec, .session-card, .guitar-tools, .guitar-view-switch, .song-style-switch, .qamp, .gs-stage-tools`;
function D(e, t) {
  e.setAttribute(`data-below`, ``);
  let n = [e, e.querySelector(`.neck-pattern`)]
      .filter((e) => !!e)
      .map((e) => e.getBoundingClientRect()),
    r = e.closest(`.stage-card`)?.getBoundingClientRect();
  if (r && n.some((e) => e.bottom > r.bottom - 4 || e.left < r.left || e.right > r.right))
    return !1;
  let i = [...(t?.querySelectorAll(E) ?? [])]
    .filter((t) => !e.contains(t))
    .map((e) => e.getBoundingClientRect())
    .filter((e) => e.width > 0 && e.height > 0);
  return !n.some((e) => i.some((t) => g(e, t, 6)));
}
function O({ shown: e, idle: t, sounds: n, children: r, pattern: i }) {
  let c = a(null);
  return (
    s(() => {
      let e = c.current;
      if (!e) return;
      let t = (t, n) => {
          e.style.getPropertyValue(t) !== (n ?? ``) &&
            (n === null ? e.style.removeProperty(t) : e.style.setProperty(t, n));
        },
        n = () => {
          if (matchMedia(`(max-width: 767px), (max-height: 550px)`).matches) return;
          let n = e.querySelector(`.neck-pattern`);
          (t(`--neck-pattern-lift`, `${Math.max(0, (n?.offsetHeight ?? 0) - e.offsetHeight)}px`),
            t(`--neck-chord-scale`, null),
            t(`--neck-chord-shift`, null),
            e.hasAttribute(`data-below`) && e.removeAttribute(`data-below`));
          let r = e.getBoundingClientRect(),
            i = e.closest(`.play`),
            a = [
              ...(i?.querySelectorAll(
                `.studio-rec, .session-card, .guitar-tools, .stage-head > *`,
              ) ?? []),
            ]
              .map((e) => e.getBoundingClientRect())
              .filter((e) => e.width > 0 && e.height > 0),
            o = a.filter((e) => e.right > r.left && e.left < r.right && e.top < r.bottom),
            s = Math.max(0, ...o.map((e) => e.bottom + 6));
          if (!s || r.top >= s) return;
          let c = [e, n].filter((e) => !!e).map((e) => e.getBoundingClientRect()),
            l = [
              ...(i?.querySelectorAll(
                `.qamp, .gs-stage-tools, .guitar-view-switch, .song-style-switch`,
              ) ?? []),
            ]
              .filter((t) => !e.contains(t))
              .map((e) => e.getBoundingClientRect())
              .filter((e) => e.width > 0 && e.height > 0),
            u = e.closest(`.stage-card`)?.getBoundingClientRect() ?? null,
            d = _(c, [...a, ...l], u, r.width * 1.2);
          if (d !== null) {
            t(`--neck-chord-shift`, `${d}px`);
            return;
          }
          if (D(e, i)) return;
          e.removeAttribute(`data-below`);
          let f = (r.bottom - s) / r.height;
          f >= y ? t(`--neck-chord-scale`, f.toFixed(3)) : e.setAttribute(`data-below`, ``);
        };
      n();
      let r = new ResizeObserver(n);
      r.observe(e);
      let i = e.querySelector(`.neck-pattern`);
      i && r.observe(i);
      let a = new MutationObserver(n);
      for (let t = e.parentElement; t; t = t.parentElement)
        a.observe(t, { attributes: !0, attributeFilter: [`style`] });
      return (
        window.addEventListener(`resize`, n),
        () => {
          (r.disconnect(), a.disconnect(), window.removeEventListener(`resize`, n));
        }
      );
    }, [!!e, !!n, !!i]),
    o(`div`, {
      ref: c,
      class: `neck-chord`,
      'data-idle': t ? `` : void 0,
      'data-empty': e ? void 0 : ``,
      children: [
        i,
        o(`div`, {
          class: `neck-chord-col`,
          children: [
            e && o(f, { chord: e }),
            e &&
              n &&
              o(`span`, {
                class: `neck-chord-sounds`,
                children: l(`sounds {chord}`, { chord: n }),
              }),
            e && r,
          ],
        }),
      ],
    })
  );
}
function k({ store: e }) {
  let t = a(null),
    n = e.chordReset.value,
    s = a(n);
  n !== s.current && ((s.current = n), (t.current = null));
  let c = e.activeChord.value;
  c &&
    (t.current = c.id === `manual-frets` && !c.frets.some((e) => e !== null && e > 0) ? null : c);
  let u = t.current,
    d = w(e);
  return !u && !d
    ? null
    : o(O, {
        shown: u,
        idle: !c,
        pattern: d && o(T, { store: e }),
        children: u?.built
          ? o(`button`, {
              type: `button`,
              class: `btn neck-chord-save`,
              title: l(`Put this chord on a chord key`),
              onClick: () => {
                ((r.value = u), (i.value = !0));
              },
              children: l(`Put on a key`),
            })
          : o(p, { store: e, chord: u }),
      });
}
export { m as a, h as i, O as n, T as r, v as t };
