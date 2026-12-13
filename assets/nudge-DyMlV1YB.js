import { o as e } from './signals-CSqnLZAQ.js';
var t = 12096e5,
  n = 4e3,
  r = `gs-install-nudge`,
  i = () => ({ visits: 0, dismissals: 0, snoozeUntil: 0 });
function a(e, t, n) {
  return e.dismissals >= 2 || n < e.snoozeUntil ? !1 : t >= (e.visits > 1 ? 120 : 300);
}
function o(e, n) {
  return { ...e, dismissals: e.dismissals + 1, snoozeUntil: n + t };
}
var { read: s, save: c, countVisit: l } = u(r, i);
function u(e, t) {
  let n = () => {
      try {
        let n = JSON.parse(localStorage.getItem(e) ?? `null`);
        return { ...t(), ...(n && typeof n == `object` ? n : {}) };
      } catch {
        return t();
      }
    },
    r = (t) => {
      try {
        localStorage.setItem(e, JSON.stringify(t));
      } catch {}
    };
  return {
    read: n,
    save: r,
    countVisit: () => {
      let e = n();
      return ((e.visits += 1), r(e), e);
    },
  };
}
var d = 2592e6,
  f = 4e3,
  p = 25e3,
  m = e(!1),
  h = e(!1),
  g = `gs-feedback-nudge`,
  _ = () => ({ visits: 0, dismissals: 0, snoozeUntil: 0, opened: !1 });
function v(e, t) {
  return !e.opened && e.dismissals < 2 && t >= e.snoozeUntil;
}
function y(e, t, n, r) {
  return v(e, r) ? n || t >= (e.visits > 1 ? 120 : 240) : !1;
}
function b(e, t) {
  return { ...e, dismissals: e.dismissals + 1, snoozeUntil: t + d };
}
function x(e) {
  return { ...e, opened: !0 };
}
var { read: S, save: C, countVisit: w } = u(g, _);
export {
  c as _,
  h as a,
  y as c,
  C as d,
  n as f,
  s as g,
  a as h,
  b as i,
  x as l,
  o as m,
  f as n,
  m as o,
  l as p,
  w as r,
  v as s,
  p as t,
  S as u,
};
