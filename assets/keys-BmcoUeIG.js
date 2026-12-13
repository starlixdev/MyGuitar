import { n as e } from './music-B3Lp4KF_.js';
import { l as t, o as n, u as r } from './notes-B0u1JHH8.js';
import { c as i, f as a, p as o, r as s, t as c } from './levels-D14XIcuv.js';
var l = [`C`, `G`, `D`, `A`, `E`, `B`, `F#`, `Db`, `Ab`, `Eb`, `Bb`, `F`],
  u = [`Am`, `Em`, `Bm`, `F#m`, `C#m`, `G#m`, `Ebm`, `Bbm`, `Fm`, `Cm`, `Gm`, `Dm`],
  d = [...l, ...u],
  f = new Set([5, 10, 3, 8, 1, 6]),
  p = [
    { code: `KeyA`, degree: `I`, interval: 0, quality: `maj` },
    { code: `KeyS`, degree: `IV`, interval: 5, quality: `maj` },
    { code: `KeyD`, degree: `V`, interval: 7, quality: `maj` },
    { code: `KeyF`, degree: `vi`, interval: 9, quality: `min` },
    { code: `KeyG`, degree: `ii`, interval: 2, quality: `min` },
    { code: `KeyQ`, degree: `Imaj7`, interval: 0, quality: `maj7` },
    { code: `KeyW`, degree: `IVmaj7`, interval: 5, quality: `maj7` },
    { code: `KeyE`, degree: `V7`, interval: 7, quality: `7` },
    { code: `KeyR`, degree: `vi7`, interval: 9, quality: `m7` },
    { code: `KeyT`, degree: `ii7`, interval: 2, quality: `m7` },
    { code: `KeyZ`, degree: `iii`, interval: 4, quality: `min` },
    { code: `KeyX`, degree: `bVII`, interval: 10, quality: `maj` },
    { code: `KeyC`, degree: `II`, interval: 2, quality: `maj` },
    { code: `KeyV`, degree: `Isus4`, interval: 0, quality: `sus4` },
    { code: `KeyB`, degree: `Iadd9`, interval: 0, quality: `add9` },
  ],
  m = [
    { code: `KeyA`, degree: `i`, interval: 0, quality: `min` },
    { code: `KeyS`, degree: `iv`, interval: 5, quality: `min` },
    { code: `KeyD`, degree: `V`, interval: 7, quality: `maj` },
    { code: `KeyF`, degree: `VI`, interval: 8, quality: `maj` },
    { code: `KeyG`, degree: `III`, interval: 3, quality: `maj` },
    { code: `KeyQ`, degree: `i7`, interval: 0, quality: `m7` },
    { code: `KeyW`, degree: `iv7`, interval: 5, quality: `m7` },
    { code: `KeyE`, degree: `V7`, interval: 7, quality: `7` },
    { code: `KeyR`, degree: `VImaj7`, interval: 8, quality: `maj7` },
    { code: `KeyT`, degree: `IIImaj7`, interval: 3, quality: `maj7` },
    { code: `KeyZ`, degree: `VII`, interval: 10, quality: `maj` },
    { code: `KeyX`, degree: `v`, interval: 7, quality: `min` },
    { code: `KeyC`, degree: `IV`, interval: 5, quality: `maj` },
    { code: `KeyV`, degree: `isus4`, interval: 0, quality: `sus4` },
    { code: `KeyB`, degree: `isus2`, interval: 0, quality: `sus2` },
  ],
  h = [
    [`KeyQ`, `KeyW`, `KeyE`, `KeyR`, `KeyT`],
    [`KeyA`, `KeyS`, `KeyD`, `KeyF`, `KeyG`],
    [`KeyZ`, `KeyX`, `KeyC`, `KeyV`, `KeyB`],
  ],
  g = [`Digit1`, `Digit2`, `Digit3`, `Digit4`, `Digit5`, `Digit6`, `Digit7`],
  _ = [`Period`, `Slash`],
  ee = new Set([...p.map((e) => e.code), ...g, ..._]),
  v = {
    a: { root: `A`, quality: `maj` },
    b: { root: `B`, quality: `maj` },
    c: { root: `C`, quality: `maj` },
    d: { root: `D`, quality: `maj` },
    e: { root: `E`, quality: `maj` },
    f: { root: `F`, quality: `maj` },
    g: { root: `G`, quality: `maj` },
    v: { root: `C#`, quality: `maj` },
    w: { root: `Eb`, quality: `maj` },
    r: { root: `F#`, quality: `maj` },
    t: { root: `Ab`, quality: `maj` },
    s: { root: `Bb`, quality: `maj` },
    q: { root: `A`, quality: `min` },
    z: { root: `E`, quality: `min` },
    x: { root: `D`, quality: `min` },
    y: { root: `E`, quality: `min` },
    1: { root: `B`, quality: `min` },
    2: { root: `F#`, quality: `min` },
    3: { root: `C#`, quality: `min` },
    4: { root: `C`, quality: `min` },
    5: { root: `F`, quality: `min` },
    6: { root: `G`, quality: `min` },
    7: { root: `G#`, quality: `min` },
  },
  y = [...g, ...h[0], ...h[1], ...h[2]],
  b = [
    `c`,
    `g`,
    `d`,
    `a`,
    `e`,
    `f`,
    `b`,
    `s`,
    `w`,
    `r`,
    `t`,
    `v`,
    `z`,
    `y`,
    `q`,
    `x`,
    `1`,
    `2`,
    `3`,
    `4`,
    `5`,
    `6`,
    `7`,
  ],
  x = { minor: !1, seventh: !1, sus: !1, maj7: !1, add9: !1, bass3: !1 },
  S = {
    minor: [`sus`],
    seventh: [`maj7`],
    maj7: [`seventh`, `sus`, `add9`],
    add9: [`sus`, `maj7`],
    sus: [`minor`, `maj7`, `add9`, `bass3`],
    bass3: [`sus`],
  };
function C(e, t) {
  let n = { ...e, [t]: !0 };
  for (let e of S[t]) n[e] = !1;
  return n;
}
var w = (e) => e.minor || e.seventh || e.sus || e.maj7 || e.add9 || e.bass3,
  T = new Set([`maj`, `min`, `7`, `maj7`, `m7`, `sus4`, `sus2`, `add9`, `5`]),
  E = { '7sus4': `sus4`, 9: `7`, m9: `m7`, maj9: `maj7`, madd9: `min`, mmaj7: `m7` };
function D(e, t) {
  if (e === `sus2` || e === `5`) return e;
  let n = t.sus || e === `sus4`,
    r = !n && (t.minor || e === `min` || e === `m7`),
    i = t.seventh || e === `7` || e === `m7`,
    a = !i && (t.maj7 || e === `maj7`),
    o = t.add9 || e === `add9`;
  return n
    ? i
      ? `7sus4`
      : `sus4`
    : r
      ? i
        ? o
          ? `m9`
          : `m7`
        : a
          ? `mmaj7`
          : o
            ? `madd9`
            : `min`
      : i
        ? o
          ? `9`
          : `7`
        : a
          ? o
            ? `maj9`
            : `maj7`
          : o
            ? `add9`
            : `maj`;
}
var O = (e) => !T.has(e);
function k(e) {
  return /^[A-Ga-g][#b]*m$/.test(e.trim());
}
function A(e) {
  let t = e.trim(),
    i = k(t),
    a = r(i ? t.slice(0, -1) : t);
  if (Number.isNaN(a)) return { tonic: 7, minor: !1, preferFlats: !1 };
  let o = i ? n(a + 3) : a,
    s = i ? t.slice(1, -1) : t.slice(1),
    c = f.has(o);
  return (
    s.includes(`b`) && (c = !0),
    s.includes(`#`) && (c = !1),
    { tonic: a, minor: i, preferFlats: c }
  );
}
var j = null,
  M = (e, t, n, r, i) => ({
    id: `${n}-held`,
    name: n,
    root: e,
    quality: t,
    frets: r,
    fingers: i,
    rootString: r.findIndex((e) => e !== null),
  }),
  N = {
    'G|maj': M(`G`, `maj`, `G`, [3, 2, 0, 0, 3, 3], [2, 1, 0, 0, 3, 4]),
    'C|maj': M(`C`, `add9`, `Cadd9`, [j, 3, 2, 0, 3, 3], [j, 2, 1, 0, 3, 4]),
    'D|maj': M(`D`, `sus4`, `Dsus4`, [j, j, 0, 2, 3, 3], [j, j, 0, 1, 3, 4]),
    'E|min': M(`E`, `m7`, `Em7`, [0, 2, 2, 0, 3, 3], [0, 1, 2, 0, 3, 4]),
  },
  P = new Map(),
  F = {};
function I(e) {
  F = e;
}
var L = () => (typeof F == `function` ? F() : F),
  R = L;
function z(e, t) {
  let n = F;
  F = e;
  try {
    return t();
  } finally {
    F = n;
  }
}
function B(e) {
  let t = a(e.tuning).retuned.length > 0 || (e.song && e.level === `up`) ? `full` : e.level;
  return { tuning: e.tuning, level: t, power: e.powerChords && e.electricDrive };
}
var V = [`C`, `D`, `E`, `F`, `G`, `A`, `B`],
  H = [0, 2, 4, 5, 7, 9, 11];
function U(e) {
  let t = /^[b#]?(VII|VI|IV|V|III|II|I)/i.exec(e);
  return t ? [`I`, `II`, `III`, `IV`, `V`, `VI`, `VII`].indexOf(t[1].toUpperCase()) + 1 : 1;
}
function W(e, i, a, o = !1) {
  let s = V.indexOf(e.charAt(0).toUpperCase()),
    c = n(r(e) + i);
  if (s < 0 || Number.isNaN(c)) return t(c, o);
  let l = (s + a - 1) % 7,
    u = n(c - H[l] + 6) - 6;
  return Math.abs(u) > 1 ? t(c, o) : V[l] + (u > 0 ? `#` : u < 0 ? `b` : ``);
}
function G(e, n = !1, i = L()) {
  let o = i.tuning && a(i.tuning).retuned.length ? i.tuning : void 0,
    s = o ? `full` : (i.level ?? `full`),
    c = [e, n ? `held` : ``, o ? o.join(`,`) : ``, s, i.power ? `power` : ``].join(`|`),
    l = P.get(c);
  if (l) return l;
  let { tonic: u, minor: d, preferFlats: f } = A(e),
    h = e.trim(),
    g = d ? h.slice(0, -1) : h,
    _ = (d ? m : p).map((e) => {
      let a = Number.isNaN(r(g)) ? t(u + e.interval, f) : W(g, e.interval, U(e.degree), f);
      return { code: e.code, degree: e.degree, chord: K(a, e.quality, n, o, s, !!i.power) };
    });
  return (P.set(c, _), _);
}
function K(e, t, n, r, a, o) {
  let l = r ? { tuning: r } : {};
  if (o && (t === `maj` || t === `min`)) return i(e, `5`, l);
  let u = n && !r ? N[`${e}|${t}`] : void 0;
  if (u) return u;
  let d = i(e, t, l);
  return a === `up` ? s(d) : a === `easy` ? c(d) : d;
}
function q(e) {
  let t = e.tuning && a(e.tuning).retuned.length ? e.tuning : void 0;
  return { tuning: t, level: t ? `full` : (e.level ?? `full`) };
}
function J(e, t = !1, n = L()) {
  let { tuning: r, level: a } = q(n),
    o = y.map((t) => e(t).toLowerCase()),
    s = [
      `letters`,
      o.join(``),
      t ? `held` : ``,
      r ? r.join(`,`) : ``,
      a,
      n.power ? `power` : ``,
    ].join(`|`),
    c = P.get(s);
  if (c) return c;
  let l = y.map((e, s) => {
    let c = v[o[s]];
    return c
      ? { code: e, degree: `letter`, chord: K(c.root, c.quality, t, r, a, !!n.power) }
      : { code: e, degree: `letter`, chord: i(`C`, `maj`), disabled: !0, step: -1 };
  });
  return (P.set(s, l), l);
}
function Y(t, n, r = !1, i = L(), a = null) {
  if (!w(n)) return t;
  let { tuning: o, level: s } = q(i);
  return t.map((t) => {
    if (t.disabled || t.degree === `song` || t.chord.built) return t;
    let i = D(t.chord.quality, n),
      c = O(i) ? (a?.(t.chord.root, i, o) ?? null) : null,
      l = O(i) ? E[i] : i,
      u = c ?? (l === t.chord.quality ? t.chord : K(t.chord.root, l, r, o, s, !1)),
      d = n.bass3 ? Z(u, o ?? e) : u;
    return d === t.chord ? t : { ...t, chord: d, label: t.label ?? t.chord.name };
  });
}
var X = { maj: 4, 7: 4, maj7: 4, add9: 4, min: 3, m7: 3 };
function Z(t, i = e) {
  let a = X[t.quality];
  if (!a || t.bass) return t;
  let s = /b/.test(t.root.slice(1)),
    c = W(t.root, a, 3, s),
    l = n(r(t.root) + a),
    u = t.frets.filter((e) => typeof e == `number` && e > 0),
    d = u.length ? Math.min(...u) : 0,
    f = u.length ? Math.max(...u) : 0;
  for (let e of [1, 2])
    for (let r = 0; r < t.frets.length; r++) {
      let a = i[r];
      if (a === void 0) continue;
      let s = n(l - a),
        u = [s, s + 12].find((t) => t === 0 || (t >= Math.max(1, d - 1) && t <= f + e));
      if (u === void 0) continue;
      let p = t.frets.map((e, t) => (t < r ? null : t === r ? u : e));
      if (p.filter((e) => e !== null).length < 4) continue;
      let m = o(p),
        h = `${t.name}/${c}`,
        g = p.findIndex((e) => e !== null),
        { barre: _, fingers: ee, ...v } = t;
      return {
        ...v,
        id: h,
        name: h,
        frets: p,
        rootString: g,
        bass: c,
        ...(m ? { fingers: m.fingers, ...(m.barre ? { barre: m.barre } : {}) } : {}),
      };
    }
  return t;
}
var Q = [...h[1], ...h[2], ...h[0]];
function te(e, t) {
  if (!t || t.length === 0) return e;
  let n = new Map();
  return (
    t.slice(0, Q.length).forEach((e, t) => n.set(Q[t], e)),
    e.map((e) => {
      let t = n.get(e.code);
      return t ? { code: e.code, degree: `song`, chord: t } : { ...e, disabled: !0 };
    })
  );
}
var $ = [...h[0], ...h[1], ...h[2]],
  ne = $.length;
function re(e, t) {
  return t > $.length ? Math.max(0, Math.floor(e / $.length)) : 0;
}
function ie(e, t, n = 0) {
  if (!t || t.length === 0) return e;
  let r = n * $.length;
  return e.map((e) => {
    let n = $.indexOf(e.code);
    if (n < 0) return e;
    let i = r + n;
    return i < t.length
      ? { code: e.code, degree: `song`, chord: t[i], step: i }
      : { ...e, disabled: !0, step: -1 };
  });
}
function ae(e) {
  return e.startsWith(`Key`)
    ? e.slice(3)
    : e.startsWith(`Digit`)
      ? e.slice(5)
      : ({ Semicolon: `;`, Comma: `,`, Period: `.`, Slash: `/`, Space: `Space`, Backquote: `~` }[
          e
        ] ?? e);
}
export {
  ie as A,
  B as C,
  C as D,
  Y as E,
  z as O,
  R as S,
  re as T,
  O as _,
  y as a,
  A as b,
  S as c,
  ne as d,
  _ as f,
  ae as g,
  J as h,
  b as i,
  te as k,
  x as l,
  G as m,
  ee as n,
  l as o,
  w as p,
  g as r,
  u as s,
  d as t,
  Q as u,
  k as v,
  W as w,
  I as x,
  D as y,
};
