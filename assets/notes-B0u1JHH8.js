var e = [`C`, `C#`, `D`, `D#`, `E`, `F`, `F#`, `G`, `G#`, `A`, `A#`, `B`],
  t = [`C`, `Db`, `D`, `Eb`, `E`, `F`, `Gb`, `G`, `Ab`, `A`, `Bb`, `B`],
  n = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
function r(e) {
  return ((e % 12) + 12) % 12;
}
function i(e, t) {
  let n = r(e - t);
  return (n > 6 && (n -= 12), t + n);
}
function a(e) {
  let t = /^([A-Ga-g])([#b]*)$/.exec(e.trim());
  if (!t) return NaN;
  let i = n[t[1].toUpperCase()],
    a = 0;
  for (let e of t[2]) a += e === `#` ? 1 : -1;
  return r(i + a);
}
function o(e, t) {
  let r = /^([A-Ga-g])([#b]*)$/.exec(e.trim());
  if (!r) return NaN;
  let i = 0;
  for (let e of r[2]) i += e === `#` ? 1 : -1;
  return (t + 1) * 12 + n[r[1].toUpperCase()] + i;
}
function s(n, i) {
  return (i ? t : e)[r(n)];
}
var c = [`C`, `C#`, `D`, `Eb`, `E`, `F`, `F#`, `G`, `Ab`, `A`, `Bb`, `B`];
function l(e, t) {
  if (!t) return e;
  let n = a(e);
  return Number.isNaN(n) ? e : c[r(n + t)];
}
function u(e) {
  return r(e);
}
function d(e) {
  let t = 0;
  for (let n of e) {
    if (n === 0) return !1;
    typeof n == `number` && n > 0 && t++;
  }
  return t >= 4;
}
var f = typeof location < `u` && new URLSearchParams(location.search).get(`barremute`) === `on`;
export { u as a, o as c, l as d, d as i, s as l, t as n, r as o, e as r, i as s, f as t, a as u };
