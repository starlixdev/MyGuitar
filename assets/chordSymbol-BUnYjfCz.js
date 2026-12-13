import { n as e } from './music-B3Lp4KF_.js';
import { o as t, u as n } from './notes-B0u1JHH8.js';
import { a as r, c as i, f as a, m as o, o as s, p as c, u as l } from './levels-D14XIcuv.js';
var u = {
    '': `maj`,
    M: `maj`,
    maj: `maj`,
    major: `maj`,
    m: `min`,
    min: `min`,
    mi: `min`,
    '-': `min`,
    minor: `min`,
    7: `7`,
    dom7: `7`,
    maj7: `maj7`,
    M7: `maj7`,
    ma7: `maj7`,
    Δ: `maj7`,
    Δ7: `maj7`,
    j7: `maj7`,
    '7M': `maj7`,
    m7: `m7`,
    min7: `m7`,
    mi7: `m7`,
    '-7': `m7`,
    '7#9': `7#9`,
    '7+9': `7#9`,
    '7b9': `7b9`,
    '7-9': `7b9`,
    69: `69`,
    '6add9': `69`,
    m69: `m69`,
    '-69': `m69`,
    mmaj7: `mmaj7`,
    mMaj7: `mmaj7`,
    mM7: `mmaj7`,
    mMa7: `mmaj7`,
    minmaj7: `mmaj7`,
    '-maj7': `mmaj7`,
    mΔ7: `mmaj7`,
    mΔ: `mmaj7`,
    '-Δ7': `mmaj7`,
    11: `11`,
    dom11: `11`,
    m11: `m11`,
    min11: `m11`,
    '-11': `m11`,
    13: `13`,
    dom13: `13`,
    m13: `m13`,
    min13: `m13`,
    '-13': `m13`,
    maj13: `maj13`,
    M13: `maj13`,
    '7#5': `7#5`,
    '7+5': `7#5`,
    '+7': `7#5`,
    aug7: `7#5`,
    '7aug': `7#5`,
    '7+': `7#5`,
    '9sus4': `9sus4`,
    '9sus': `9sus4`,
    '7sus2': `7sus2`,
    add11: `add11`,
    add4: `add11`,
    madd11: `madd11`,
    madd4: `madd11`,
    'maj7#11': `maj7#11`,
    'M7#11': `maj7#11`,
    'maj7+11': `maj7#11`,
    'Δ#11': `maj7#11`,
    sus4: `sus4`,
    sus: `sus4`,
    sus2: `sus2`,
    2: `sus2`,
    add9: `add9`,
    add2: `add9`,
    5: `5`,
    dim: `dim`,
    '°': `dim`,
    o: `dim`,
    dim7: `dim7`,
    '°7': `dim7`,
    o7: `dim7`,
    aug: `aug`,
    '+': `aug`,
    '+5': `aug`,
    '#5': `aug`,
    6: `6`,
    maj6: `6`,
    M6: `6`,
    m6: `m6`,
    min6: `m6`,
    '-6': `m6`,
    9: `9`,
    dom9: `9`,
    '7sus4': `7sus4`,
    '7sus': `7sus4`,
    sus7: `7sus4`,
    m7b5: `m7b5`,
    'm7-5': `m7b5`,
    min7b5: `m7b5`,
    ø: `m7b5`,
    ø7: `m7b5`,
    m9: `m9`,
    min9: `m9`,
    '-9': `m9`,
    maj9: `maj9`,
    M9: `maj9`,
    madd9: `madd9`,
    minadd9: `madd9`,
    madd2: `madd9`,
  },
  d = (e, t) => (/[hH]/.test(e) ? `B` : e.toUpperCase()) + t;
function f(e) {
  let t = e.trim().replace(/♭/g, `b`).replace(/♯/g, `#`).replace(/6\/9/g, `69`),
    n = /^([A-Ha-h])([#b]?)([^/\s]*)(?:\/([A-Ha-h])([#b]?))?$/.exec(t);
  return n
    ? { root: d(n[1], n[2]), suffix: n[3].replace(/[()]/g, ``), bass: n[4] ? d(n[4], n[5]) : null }
    : null;
}
function p(e) {
  let t = e.trim(),
    n = f(t);
  if (!n) return null;
  let r = u[n.suffix];
  return r === void 0 ? null : { name: t, root: n.root, kind: r, bass: n.bass };
}
function m(e) {
  let t = f(e);
  if (
    !t ||
    !/^[A-Ha-h][#b♭♯]?([^A-Za-z]|m|M|maj|min|dim|aug|sus|add|dom|$)/.test(e.trim()) ||
    t.suffix.length > 12 ||
    !/^[\w#+\-°øΔ^,.]*$/.test(t.suffix) ||
    /--/.test(t.suffix)
  )
    return null;
  let n = /^(m(?!aj)|min|-)/.test(t.suffix),
    r = t.suffix
      .replace(/^(min|-)/, `m`)
      .replace(/add\d+/g, ``)
      .replace(/[#b+-]\d+/g, ``),
    i = /^(maj|M|Δ|j)/.test(r),
    a = /7|9|11|13/.test(r),
    o = /sus2/.test(r) ? `sus2` : /sus/.test(r) ? `sus4` : null,
    s = n
      ? a
        ? `m7`
        : `min`
      : i && a
        ? `maj7`
        : o === `sus4` && a
          ? `7sus4`
          : (o ?? (a ? `7` : `maj`));
  return {
    name: t.root + v[s] + (t.bass ? `/` + t.bass : ``),
    root: t.root,
    kind: s,
    bass: t.bass,
  };
}
var h = {
    '7b9': `7`,
    11: `7sus4`,
    m11: `m7`,
    m13: `m7`,
    maj13: `maj7`,
    '9sus4': `7sus4`,
    '7sus2': `sus2`,
    add11: `maj`,
    madd11: `min`,
    'maj7#11': `maj7`,
    m69: `m6`,
  },
  g = (e) => e in h,
  _ = {
    maj: `maj`,
    min: `min`,
    7: `7`,
    maj7: `maj7`,
    m7: `m7`,
    sus4: `sus4`,
    sus2: `sus2`,
    add9: `add9`,
    5: `5`,
    dim: `min`,
    dim7: `min`,
    aug: `maj`,
    6: `maj`,
    m6: `min`,
    9: `7`,
    '7sus4': `sus4`,
    m7b5: `m7`,
    m9: `m7`,
    maj9: `maj7`,
    madd9: `min`,
    '7#9': `7`,
    69: `maj`,
    mmaj7: `min`,
    13: `7`,
    '7#5': `7`,
    '7b9': `7`,
    11: `sus4`,
    m11: `m7`,
    m13: `m7`,
    maj13: `maj7`,
    '9sus4': `sus4`,
    '7sus2': `sus2`,
    add11: `maj`,
    madd11: `min`,
    'maj7#11': `maj7`,
    m69: `min`,
  },
  v = {
    ...s,
    dim: `dim`,
    dim7: `dim7`,
    aug: `aug`,
    6: `6`,
    m6: `m6`,
    9: `9`,
    '7sus4': `7sus4`,
    m7b5: `m7b5`,
    m9: `m9`,
    maj9: `maj9`,
    madd9: `madd9`,
    '7#9': `7#9`,
    69: `6/9`,
    mmaj7: `m(maj7)`,
    13: `13`,
    '7#5': `7#5`,
  },
  y = {
    ...r,
    dim: { required: [0, 3, 6], optional: [] },
    dim7: { required: [0, 3, 6, 9], optional: [] },
    aug: { required: [0, 4, 8], optional: [] },
    6: { required: [0, 4, 9], optional: [7] },
    m6: { required: [0, 3, 9], optional: [7] },
    9: { required: [0, 4, 10, 2], optional: [7] },
    '7sus4': { required: [0, 5, 10], optional: [7] },
    m7b5: { required: [0, 3, 6, 10], optional: [] },
    m9: { required: [0, 3, 10, 2], optional: [7] },
    maj9: { required: [0, 4, 11, 2], optional: [7] },
    madd9: { required: [0, 3, 2], optional: [7] },
    '7#9': { required: [0, 4, 10, 3], optional: [7] },
    69: { required: [0, 4, 9, 2], optional: [7] },
    mmaj7: { required: [0, 3, 11], optional: [7] },
    13: { required: [0, 4, 10, 9], optional: [7, 2] },
    '7#5': { required: [0, 4, 8, 10], optional: [] },
  },
  b = null,
  x = [
    { root: `D`, kind: `6`, frets: [b, b, 0, 2, 0, 2] },
    { root: `E`, kind: `6`, frets: [0, 2, 2, 1, 2, 0] },
    { root: `C`, kind: `6`, frets: [b, 3, 2, 2, 1, 0] },
    { root: `G`, kind: `6`, frets: [3, 2, 0, 0, 0, 0] },
    { root: `A`, kind: `6`, frets: [b, 0, 2, 2, 2, 2] },
    { root: `D`, kind: `m6`, frets: [b, b, 0, 2, 0, 1] },
    { root: `E`, kind: `m6`, frets: [0, 2, 2, 0, 2, 0] },
    { root: `A`, kind: `m6`, frets: [b, 0, 2, 2, 1, 2] },
    { root: `D`, kind: `7sus4`, frets: [b, b, 0, 2, 1, 3] },
    { root: `A`, kind: `7sus4`, frets: [b, 0, 2, 0, 3, 0] },
    { root: `E`, kind: `7sus4`, frets: [0, 2, 0, 2, 0, 0] },
    { root: `E`, kind: `9`, frets: [0, 2, 0, 1, 3, 2] },
    { root: `A`, kind: `9`, frets: [b, 0, 2, 4, 2, 3] },
    { root: `G`, kind: `9`, frets: [3, b, 0, 2, 0, 1] },
    { root: `C`, kind: `9`, frets: [b, 3, 2, 3, 3, 3] },
    { root: `C`, kind: `madd9`, frets: [b, 3, 1, 0, 3, 3] },
    { root: `A`, kind: `madd9`, frets: [b, 0, 2, 4, 1, 0] },
    { root: `E`, kind: `madd9`, frets: [0, 2, 4, 0, 0, 0] },
    { root: `E`, kind: `dim7`, frets: [0, 1, 2, 0, 2, 0] },
    { root: `D`, kind: `dim`, frets: [b, b, 0, 1, 3, 1] },
    { root: `B`, kind: `dim`, frets: [b, 2, 3, 4, 3, b] },
    { root: `C`, kind: `aug`, frets: [b, 3, 2, 1, 1, b] },
    { root: `E`, kind: `aug`, frets: [0, 3, 2, 1, 1, 0] },
    { root: `A`, kind: `m7b5`, frets: [b, 0, 1, 0, 1, b] },
    { root: `A`, kind: `mmaj7`, frets: [b, 0, 2, 1, 1, 0] },
    { root: `E`, kind: `mmaj7`, frets: [0, 2, 1, 0, 0, 0] },
    { root: `D`, kind: `mmaj7`, frets: [b, b, 0, 2, 2, 1] },
    { root: `E`, kind: `13`, frets: [0, 2, 0, 1, 2, 0] },
    { root: `C`, kind: `69`, frets: [b, 3, 2, 2, 3, b] },
  ],
  S = {
    dim: [
      { rootString: 1, offsets: [b, 0, 1, 2, 1, b] },
      { rootString: 0, offsets: [0, 1, 2, 0, b, b] },
    ],
    dim7: [
      { rootString: 1, offsets: [b, 0, 1, -1, 1, b] },
      { rootString: 0, offsets: [0, b, -1, 0, -1, b] },
    ],
    aug: [
      { rootString: 1, offsets: [b, 0, -1, -2, -2, b] },
      { rootString: 0, offsets: [0, b, 2, 1, 1, b] },
    ],
    6: [
      { rootString: 1, offsets: [b, 0, 2, 2, 2, 2] },
      { rootString: 0, offsets: [0, b, -1, 1, 0, b] },
    ],
    m6: [
      { rootString: 1, offsets: [b, 0, 2, -1, 1, b] },
      { rootString: 0, offsets: [0, b, -1, 0, 0, b] },
    ],
    9: [
      { rootString: 1, offsets: [b, 0, -1, 0, 0, 0] },
      { rootString: 0, offsets: [0, b, 0, 1, 0, 2] },
    ],
    '7sus4': [
      { rootString: 1, offsets: [b, 0, 2, 0, 3, 0] },
      { rootString: 0, offsets: [0, 2, 0, 2, 0, 0] },
    ],
    m7b5: [
      { rootString: 1, offsets: [b, 0, 1, 0, 1, b] },
      { rootString: 0, offsets: [0, b, 0, 0, -1, b] },
    ],
    m9: [
      { rootString: 1, offsets: [b, 0, -2, 0, 0, b] },
      { rootString: 0, offsets: [0, b, 0, 0, 0, 2] },
    ],
    maj9: [
      { rootString: 1, offsets: [b, 0, -1, 1, 0, b] },
      { rootString: 0, offsets: [0, b, 1, 1, 0, 2] },
    ],
    madd9: [
      { rootString: 1, offsets: [b, 0, 2, 4, 1, 0] },
      { rootString: 0, offsets: [0, 2, 4, 0, 0, 0] },
    ],
    '7#9': [{ rootString: 1, offsets: [b, 0, -1, 0, 1, b] }],
    69: [
      { rootString: 1, offsets: [b, 0, -1, -1, 0, b] },
      { rootString: 0, offsets: [0, -1, -1, -1, 0, 0] },
    ],
    mmaj7: [
      { rootString: 1, offsets: [b, 0, 2, 1, 1, 0] },
      { rootString: 0, offsets: [0, 2, 1, 0, 0, 0] },
    ],
    13: [
      { rootString: 0, offsets: [0, b, 0, 1, 2, b] },
      { rootString: 1, offsets: [b, 0, -1, 0, 2, 2] },
    ],
    '7#5': [
      { rootString: 0, offsets: [0, b, 0, 1, 1, b] },
      { rootString: 1, offsets: [b, 0, b, 0, 2, 1] },
    ],
  },
  C = 15;
function w(r, i) {
  let a = x.find((e) => e.kind === i && n(e.root) === r);
  if (a) return [...a.frets];
  let s = null;
  for (let n of S[i])
    for (let i = t(r - e[n.rootString]); i <= C; i += 12) {
      let e = n.offsets.map((e) => (e === null ? null : e + i));
      if (e.some((e) => e !== null && (e < 0 || e > C))) continue;
      let t = Math.max(...e.map((e) => e ?? 0));
      (!s || t < s.top) && (s = { frets: e, top: t });
      break;
    }
  if (s && s.top <= 12) return s.frets;
  let c = y[i],
    l = o({
      tuning: e,
      required: c.required.map((e) => r + e),
      optional: c.optional.map((e) => r + e),
      bass: r,
    });
  return l ? l.frets : s.frets;
}
function T(r, i) {
  let a = n(r),
    o = x.filter((e) => e.kind === i && n(e.root) === a).map((e) => [...e.frets]);
  for (let n of S[i])
    for (let r = t(a - e[n.rootString]); r <= C; r += 12) {
      let e = n.offsets.map((e) => (e === null ? null : e + r));
      e.some((e) => e !== null && (e < 0 || e > C)) || o.push(e);
    }
  let s = (e) => Math.min(...e.map((e) => (e === null ? 99 : e)));
  return [...new Map(o.map((e) => [e.join(), e])).values()].sort((e, t) => s(e) - s(t));
}
var E = {
  '3|maj|7': [3, b, 1, 3, 4, 3],
  '8|maj|0': [b, 3, 1, 1, 1, b],
  '10|maj|2': [b, 5, 3, 3, 3, b],
  '5|maj|7': [3, b, 3, 2, 1, 1],
};
function D(n, r, i = e, a, o) {
  let s = n.findIndex((e) => e !== null);
  if (s < 0) return null;
  let l = (e) => new Set(e.flatMap((e, n) => (e === null ? [] : [t(i[n] + e)]))),
    u = (a ?? [...l(n)]).map(t),
    d = o ?? c(n)?.barre,
    f = n.filter((e) => e !== null).length,
    p = (e) => {
      if (e.filter((e) => e !== null).length < Math.min(4, f)) return !1;
      let n = l(e);
      if (u.some((e) => e !== t(r) && !n.has(e))) return !1;
      let i = e.findIndex((e) => e !== null),
        a = e.length - 1;
      for (; e[a] === null;) a--;
      let o = 0;
      for (let t = i; t <= a; t++) e[t] === null && o++;
      if (o > 1) return !1;
      let s = e.filter((e) => e !== null && e > 0);
      return s.length && Math.max(...s) - Math.min(...s) > 3 ? !1 : c(e) !== null;
    },
    m = (e, t) => n.map((n, r) => (r < e ? null : r === e ? t : n));
  for (let e = 0; e <= 3; e++) {
    if (t(i[e]) !== t(r)) continue;
    let n = m(e, 0);
    if (p(n)) return n;
  }
  for (let e = 0; e <= Math.min(3, s + 1); e++)
    if (!(d && e >= d.from && e <= d.to))
      for (let n = 1; n <= 12; n++) {
        if (t(i[e] + n) !== t(r)) continue;
        let a = m(e, n);
        if (p(a)) return a;
      }
  return null;
}
function O(r, o = {}) {
  let s = a(o.tuning ?? e),
    u = s.retuned.length ? o.tuning : e,
    d = s.retuned.length ? s : { offset: 0, retuned: [] },
    f = n(r.root),
    p = _[r.kind],
    m = g(r.kind) ? h[r.kind] : r.kind,
    b = m === r.kind ? void 0 : r.root + v[m] + (r.bass ? `/` + r.bass : ``),
    x = y[m],
    S,
    C;
  if (A(m)) {
    let e = i(r.root, m, { tuning: u });
    ((S = [...e.frets]), (C = e.barre));
  } else S = d.retuned.length ? l(f, x, w(t(f - d.offset), m), u, d).frets : w(f, m);
  let T, E;
  if (r.bass) {
    let e = n(r.bass);
    if (e !== f) {
      let t = k(f, m, e, S, C, u, d);
      t
        ? ((S = t), (E = r.bass), (C = void 0))
        : (T = `${r.name}: no string reaches ${r.bass} near this shape, so the bass plays ${r.root}. Add a {define} line for your own shape.`);
    }
  }
  let D = c(S),
    O = { frets: S, quality: p, fingers: D?.fingers ?? S.map(() => null) },
    j = C ?? D?.barre;
  return (j && (O.barre = j), E && (O.bass = E), b && (O.simplified = b), T && (O.warning = T), O);
}
function k(e, t, n, r, i, a, s) {
  let c = y[t],
    l = s.retuned.length ? void 0 : E[`${e}|${t}|${n}`];
  if (l) return [...l];
  let u = c.required.map((t) => e + t),
    d = D(r, n, a, u, i);
  if (d) return d;
  let f = o({
    tuning: a,
    required: [...u, n],
    optional: c.optional.map((t) => e + t),
    bass: n,
    prefer: r,
    preferWeights: a.map(() => 0.3),
  });
  return f ? f.frets : null;
}
var A = (e) => _[e] === e && e in r;
export { O as a, g as c, h as i, p as l, v as n, T as o, _ as r, m as s, y as t };
