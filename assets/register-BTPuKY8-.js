import { a as e, o as t, r as n } from './signals-CSqnLZAQ.js';
import { s as r } from './analytics-BOt-bZiq.js';
import './preact-DQLwzdTU.js';
var i = `(max-width: 767px), (max-height: 550px)`,
  a = `(min-width: 768px) and (min-height: 551px)`,
  o = `(min-width: 768px) and (max-width: 1279px) and (min-height: 551px), (min-width: 768px) and (min-height: 551px) and (pointer: coarse)`,
  s = t(null),
  c = t(!1),
  l = t(null),
  u = t(null),
  d = t(`songs`),
  f = null,
  p = !1,
  m = !0,
  h = (e) => (e.showLibrary.value ? `songs` : s.value);
function g(e) {
  let t = typeof location < `u` ? new URL(location.href) : null;
  return (
    t &&
      (t.searchParams.get(`library`) === `1` || t.searchParams.has(`librarySave`)) &&
      ((d.value = `mine`),
      (s.value = `songs`),
      t.searchParams.has(`library`) &&
        (t.searchParams.delete(`library`), history.replaceState(history.state, ``, t))),
    n(() => {
      e.showLibrary.value && ((d.value = `recordings`), (s.value = `songs`));
    })
  );
}
function _(t, n) {
  e(() => {
    (n === `library` && (d.value = `recordings`),
      (t.showLibrary.value = n === `library` || (n === `songs` && d.peek() === `recordings`)),
      (s.value = n === `library` ? `songs` : n));
  });
}
function v(e, t, n) {
  let r = n.detail === 0;
  if (h(e) === t) {
    C(e, r);
    return;
  }
  (t === `sound` && (y.value = `sounds`), (f = n.currentTarget), (p = r), _(e, t));
}
var y = t(`sounds`);
function b(e, t, n) {
  let r = t === `fx`;
  (r && (t = `sound`),
    t === `sound` && (y.value = r ? `advanced` : `sounds`),
    h(e) !== t && ((f = n?.opener ?? null), (p = n?.viaKeyboard ?? !1), _(e, t)));
}
var x = [`fx`, `settings`, `rhythm`, `library`, `songs`, `songEditor`, `sound`, `help`, `feedback`];
function S(e, t) {
  let n = t;
  n && x.includes(n) && b(e, n);
}
function C(t, n) {
  (e(() => {
    ((s.value = null), (t.showLibrary.value = !1));
  }),
    n && f?.isConnected && f.focus());
}
var w = () => (f?.isConnected ? f : null);
function T() {
  let e = p;
  return ((p = !1), e);
}
var E = new Set([
    `Enter`,
    ` `,
    `Spacebar`,
    `ArrowUp`,
    `ArrowDown`,
    `ArrowLeft`,
    `ArrowRight`,
    `Home`,
    `End`,
    `PageUp`,
    `PageDown`,
  ]),
  D = `button, summary, select, input, textarea, a[href], [role="slider"], [role="radio"], [role="switch"]`;
function O(e) {
  (e.addEventListener(`pointerdown`, () => (m = !0), { capture: !0, passive: !0 }),
    e.addEventListener(`keydown`, (t) => {
      m = !1;
      let n = t.target;
      n !== e &&
        n.matches(D) &&
        (E.has(t.key)
          ? t.stopPropagation()
          : t.key === `Escape` && !n.closest(`[role="dialog"]`) && n.blur());
    }),
    e.addEventListener(`click`, (t) => {
      if (t.detail === 0) return;
      let n = t.target.closest(`button`);
      n && e.contains(n) && n.blur();
    }),
    e.addEventListener(`change`, (e) => {
      m && e.target.blur();
    }));
}
var k = `a52b3c07c22e`,
  A = `93736684412a`,
  j = `3bdb4c5d7cf4`,
  M = t(null);
function N() {
  (addEventListener(`beforeinstallprompt`, (e) => {
    (e.preventDefault(), (M.value = e));
  }),
    addEventListener(`appinstalled`, () => {
      ((M.value = null), r(`app-install`));
    }));
}
async function P(e) {
  let t = M.value;
  if (!t) return null;
  M.value = null;
  let n;
  try {
    (await t.prompt(), ({ outcome: n } = await t.userChoice));
  } catch {
    return null;
  }
  return (r(`install-click`, { outcome: n, source: e }, `install-click-${e}-${n}`), n);
}
function F() {
  if (!(`serviceWorker` in navigator)) return;
  let e = () => {
      navigator.serviceWorker.register(`/MyGuitar/sw.js`, { updateViaCache: `none` }).catch(() => {});
    },
    t = () => {
      `requestIdleCallback` in window
        ? requestIdleCallback(e, { timeout: 5e3 })
        : setTimeout(e, 1e3);
    };
  document.readyState === `complete` ? t() : window.addEventListener(`load`, t, { once: !0 });
}
export {
  i as C,
  a as S,
  S as _,
  j as a,
  T as b,
  u as c,
  l as d,
  c as f,
  w as g,
  b as h,
  N as i,
  C as l,
  g as m,
  M as n,
  A as o,
  O as p,
  P as r,
  k as s,
  F as t,
  h as u,
  d as v,
  o as w,
  v as x,
  y,
};
