import { o as e, r as t } from './signals-CSqnLZAQ.js';
var n = (e, t) => (t ? e.replace(/\{(\w+)\}/g, (e, n) => (n in t ? String(t[n]) : e)) : e),
  r = /^[a-z][\w-]*\|/,
  i = (e) => e.replace(r, ``),
  a = e((e, t) => n(i(e), t)),
  o = (e, t) => a.value(e, t);
function s(e) {
  return t(() => {
    (a.value(``), e());
  });
}
function c(e) {
  a.value = e;
}
export { s as a, o as i, n, c as r, i as t };
