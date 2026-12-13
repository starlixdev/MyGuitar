import { t as e } from './msg-Dfvzj6n2.js';
import { o as t } from './notes-B0u1JHH8.js';
import { a as n } from './levels-D14XIcuv.js';
var r = [{ id: `warm-strings`, name: e(`Warm strings`) }],
  i = 55,
  a = 79,
  o = 71,
  s = 64,
  c = 43,
  l = 54;
function u(e, n) {
  let r = 0;
  for (let i of n) r |= 1 << t(e + i);
  return r;
}
function d(e, t) {
  let r = n[e.quality];
  return u(t, r ? [...r.required, ...r.optional] : [0, 4, 7]);
}
function f(e, n, r) {
  let i = 0,
    a = -1,
    o = Math.min(e.length, n.length);
  for (let s = 0; s < o; s++) {
    let o = e[s];
    if (o == null) continue;
    let c = t(n[s] + r + o);
    (a < 0 && (a = c), (i |= 1 << c));
  }
  return { mask: i, low: a };
}
function p(e) {
  let t = 0;
  for (let n = e; n; n &= n - 1) t++;
  return t;
}
function m(e, n) {
  let r = [];
  for (let i = 0; i < 12; i++) n & (1 << t(e + i)) && r.push(t(e + i));
  return (r.length === 2 && r.push(r[0]), r.slice(0, 4));
}
function h(e) {
  let n = [];
  for (let r = 0; r < e.length; r++)
    for (let o = i; o < 67; o++)
      if (t(o) === e[r])
        for (let i = 0; i <= 12; i += 12) {
          let s = [o + i];
          for (let n = 1; n < e.length; n++) {
            let i = e[(r + n) % e.length],
              a = s[n - 1] + 1;
            for (; t(a) !== i;) a++;
            s.push(a);
          }
          s[s.length - 1] <= a && n.push(s);
        }
  return n;
}
function g(e, t) {
  let n = 0;
  for (let r of e) {
    let e = 99;
    for (let n of t) e = Math.min(e, Math.abs(r - n));
    n += e;
  }
  n += 0.5 * Math.abs(e[e.length - 1] - t[t.length - 1]);
  let r = e.reduce((e, t) => e + t, 0) / e.length;
  return n + 0.25 * Math.abs(r - s);
}
function _(e, n, r, i) {
  if (p(r) < 2) return [];
  let a = h(m(e, r));
  if (!a.length) return [];
  let s = i && i.length > 1 ? i.slice(1) : null,
    u = a[0],
    d = 1 / 0;
  for (let e of a) {
    let t = s ? g(e, s) : Math.abs(e[e.length - 1] - o);
    t < d && ((u = e), (d = t));
  }
  let f = i?.[0] ?? 97 / 2,
    _ = c + t(n - c);
  for (
    Math.abs(_ + 12 - f) < Math.abs(_ - f) && _ + 12 <= l && (_ += 12);
    _ > u[0] - 7 && _ - 12 >= 38;
  )
    _ -= 12;
  return [_, ...u];
}
function v(e, t, n) {
  return (n << 8) | (t << 4) | e;
}
export { d as a, p as i, f as n, _ as o, v as r, r as t };
