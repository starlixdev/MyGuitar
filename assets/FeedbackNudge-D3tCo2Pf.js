import { r as e } from './signals-CSqnLZAQ.js';
import { s as t } from './analytics-BOt-bZiq.js';
import { h as n, n as r, u as i } from './register-BTPuKY8-.js';
import { i as a, l as o, n as s, s as c } from './preact-DQLwzdTU.js';
import { h as l } from './main-BBPtJzU8.js';
import { u } from './i18n-S-B_ADX3.js';
import { d, f } from './instrumentTiles-CL1DGNNo.js';
import { finished as p } from './features-DrJErSTo.js';
import {
  a as m,
  c as h,
  d as g,
  i as _,
  l as v,
  o as y,
  t as b,
  u as x,
} from './nudge-DyMlV1YB.js';
var S = 5e3,
  C = 3e4,
  w = 10;
function T({ store: T }) {
  let [E, D] = c(!1),
    [O, k] = c(`time`),
    [A, j] = c(!1),
    M = a(null);
  if (
    (o(() => {
      let n = 0,
        r = !1,
        a = T.started.peek() ? performance.now() : -1 / 0,
        o = () => {
          a = performance.now();
        },
        s = [`pointerdown`, `keydown`];
      for (let e of s) addEventListener(e, o, { capture: !0, passive: !0 });
      let c = null,
        u = new Set(),
        d = -1,
        f = 0,
        m = e(() => {
          let e = T.position.value,
            t = T.progression.value,
            n = T.sessionSong.peek()?.bars.length ?? 0;
          (t !== c && ((c = t), u.clear(), (d = -1), (f = 0)),
            e &&
              t &&
              n &&
              T.transport.peek() === `playing` &&
              e.bar !== d &&
              ((d = e.bar), f++, u.add(e.bar % n), p(u.size, f, n) && (r = !0)));
        }),
        g = S,
        _ = () => {
          (clearInterval(v), m());
          for (let e of s) removeEventListener(e, o, { capture: !0 });
        },
        v = setInterval(() => {
          let e = performance.now(),
            o = T.transport.peek() !== `stopped`;
          (document.visibilityState === `visible` && (o || e - a < C) && (n += g / 1e3),
            h(x(), n, r, Date.now()) &&
              (o ||
                e - a < 4e3 ||
                T.recorderState.peek() !== `idle` ||
                l.peek() ||
                i(T) ||
                document.querySelector(`.install-modal[open]`) ||
                (_(),
                k(r ? `song` : `time`),
                D(!0),
                t(`feedback-hint-shown`, { reason: r ? `song` : `time` }))));
        }, g);
      return _;
    }, []),
    o(() => {
      let e = M.current;
      if (!E || !e) return;
      y.value = !0;
      let t = (t) =>
          [
            [t.left + 2, t.top + 2],
            [t.right - 2, t.top + 2],
            [t.left + 2, t.bottom - 2],
            [t.right - 2, t.bottom - 2],
            [(t.left + t.right) / 2, t.top + 2],
            [(t.left + t.right) / 2, t.bottom - 2],
          ].every(([t, n]) => {
            let r = document.elementFromPoint(t, n);
            return (
              !r ||
              r === document.body ||
              r.tagName === `MAIN` ||
              e.contains(r) ||
              !!r.closest(`#stage`)
            );
          }),
        n = () => {
          let n = document.querySelector(`.topbar`)?.getBoundingClientRect(),
            r = document.querySelector(`.topbar .brand`)?.getBoundingClientRect();
          if (!n || !r || n.height === 0) {
            e.style.visibility = `hidden`;
            return;
          }
          let i = getComputedStyle(document.documentElement).direction === `rtl`,
            a = e.offsetWidth,
            o = e.offsetHeight,
            s = document.documentElement.getBoundingClientRect().width,
            c = Math.max(w, Math.min(s - a - w, i ? r.right - a : r.left)),
            l = i ? w : s - a - w,
            u = (s - a) / 2,
            p = n.bottom + w,
            m = document.querySelector(`#stage`)?.getBoundingClientRect(),
            h = m && m.top > p ? m.top + w : p,
            g = f.peek() && !d.peek() ? [u, c, l] : [c, l, u],
            _ = [
              ...g.map((e) => [e, p]),
              ...g.map((e) => [e, h]),
              [c, p + 2 * o],
              [l, p + 2 * o],
              [g[0], p],
            ];
          e.style.visibility = `hidden`;
          for (let [n, r] of _)
            if (
              ((e.style.left = `${n}px`),
              (e.style.top = `${r}px`),
              t({ left: n, top: r, right: n + a, bottom: r + o }))
            )
              break;
          e.style.visibility = ``;
        };
      (n(), addEventListener(`resize`, n));
      let r = setTimeout(() => j(!0), b);
      return () => {
        ((y.value = !1), removeEventListener(`resize`, n), clearTimeout(r));
      };
    }, [E]),
    !E || (r.value && document.querySelector(`.install-modal[open]`)))
  )
    return null;
  let N = () => {
      (g(_(x(), Date.now())), t(`feedback-hint-later`, { reason: O }), D(!1));
    },
    P = (e) => {
      (g(v(x())),
        t(`feedback-hint-open`, { reason: O }),
        D(!1),
        (m.value = !0),
        n(T, `feedback`, { opener: document.body, viaKeyboard: e.detail === 0 }));
    },
    F = (e) => e.stopPropagation();
  return s(`div`, {
    ref: M,
    class: `feedback-hint`,
    role: `status`,
    'data-leaving': A || void 0,
    style: { visibility: `hidden` },
    onKeyDown: F,
    onKeyUp: F,
    onAnimationEnd: () => {
      A && D(!1);
    },
    children: [
      s(`span`, { class: `feedback-hint-emblem`, 'aria-hidden': `true`, children: `♪` }),
      s(`span`, {
        class: `feedback-hint-copy`,
        children: [
          u(`Enjoying Guitoro?`),
          ` `,
          s(`button`, {
            type: `button`,
            class: `feedback-hint-open`,
            onClick: P,
            children: u(`Tell us what you think`),
          }),
        ],
      }),
      s(`button`, {
        type: `button`,
        class: `feedback-hint-close`,
        'aria-label': u(`Dismiss`),
        title: u(`Dismiss`),
        onClick: N,
        children: `×`,
      }),
    ],
  });
}
export { T as FeedbackNudge };
