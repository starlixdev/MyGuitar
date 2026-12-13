import { n as e } from './music-B3Lp4KF_.js';
import { o as t, r as n, u as r } from './notes-B0u1JHH8.js';
import { c as i, l as a, n as o, p as s, r as c, t as l } from './levels-D14XIcuv.js';
import { a as u, c as d, i as f, l as p, n as m, o as h } from './chordSymbol-BUnYjfCz.js';
import { o as g, t as _ } from './chords-DJx-6loC.js';
var v = [`C`, `C#`, `D`, `Eb`, `E`, `F`, `F#`, `G`, `Ab`, `A`, `Bb`, `B`],
  y = [
    { kind: `maj`, label: `Major` },
    { kind: `min`, label: `Minor` },
    { kind: `7`, label: `7` },
    { kind: `maj7`, label: `maj7` },
    { kind: `m7`, label: `m7` },
    { kind: `sus2`, label: `sus2` },
    { kind: `sus4`, label: `sus4` },
    { kind: `add9`, label: `add9` },
    { kind: `5`, label: `5 (power)` },
    { kind: `dim`, label: `dim` },
    { kind: `aug`, label: `aug` },
    { kind: `6`, label: `6` },
    { kind: `m6`, label: `m6` },
    { kind: `9`, label: `9` },
    { kind: `7sus4`, label: `7sus4` },
    { kind: `m7b5`, label: `m7b5` },
    { kind: `dim7`, label: `dim7` },
    { kind: `m9`, label: `m9` },
    { kind: `maj9`, label: `maj9` },
    { kind: `madd9`, label: `madd9` },
    { kind: `mmaj7`, label: `m(maj7)` },
    { kind: `69`, label: `6/9` },
    { kind: `13`, label: `13` },
    { kind: `7#9`, label: `7#9` },
    { kind: `7#5`, label: `7#5` },
  ],
  ee = {
    ...m,
    '7b9': `7b9`,
    11: `11`,
    m11: `m11`,
    m13: `m13`,
    maj13: `maj13`,
    '9sus4': `9sus4`,
    '7sus2': `7sus2`,
    add11: `add11`,
    madd11: `madd11`,
    'maj7#11': `maj7#11`,
    m69: `m6/9`,
  },
  b = {
    maj: `major`,
    min: `minor`,
    7: `dominant seventh`,
    maj7: `major seventh`,
    m7: `minor seventh`,
    sus4: `suspended fourth`,
    sus2: `suspended second`,
    add9: `added ninth`,
    5: `power chord`,
    dim: `diminished`,
    dim7: `diminished seventh`,
    aug: `augmented`,
    6: `major sixth`,
    m6: `minor sixth`,
    9: `dominant ninth`,
    '7sus4': `seventh, suspended fourth`,
    m7b5: `half diminished`,
    m9: `minor ninth`,
    maj9: `major ninth`,
    madd9: `minor, added ninth`,
    '7#9': `seventh, sharp ninth`,
    69: `six nine`,
    mmaj7: `minor major seventh`,
    13: `dominant thirteenth`,
    '7#5': `seventh, sharp fifth`,
    '7b9': `seventh, flat ninth`,
    11: `dominant eleventh`,
    m11: `minor eleventh`,
    m13: `minor thirteenth`,
    maj13: `major thirteenth`,
    '9sus4': `ninth, suspended fourth`,
    '7sus2': `seventh, suspended second`,
    add11: `added eleventh`,
    madd11: `minor, added eleventh`,
    'maj7#11': `major seventh, sharp eleventh`,
    m69: `minor six nine`,
  },
  x = [0, 0],
  S = [2, 4],
  C = [2, 3],
  w = [4, 7],
  T = [6, 10],
  E = [6, 11],
  D = [1, 2],
  O = [3, 5],
  k = [5, 9],
  A = {
    maj: [x, S, w],
    min: [x, C, w],
    7: [x, S, w, T],
    maj7: [x, S, w, E],
    m7: [x, C, w, T],
    sus4: [x, O, w],
    sus2: [x, D, w],
    add9: [x, S, w, D],
    5: [x, w],
    dim: [x, C, [4, 6]],
    dim7: [x, C, [4, 6], [6, 9]],
    aug: [x, S, [4, 8]],
    6: [x, S, w, k],
    m6: [x, C, w, k],
    9: [x, S, w, T, D],
    '7sus4': [x, O, w, T],
    m7b5: [x, C, [4, 6], T],
    m9: [x, C, w, T, D],
    maj9: [x, S, w, E, D],
    madd9: [x, C, w, D],
    '7#9': [x, S, w, T, [1, 3]],
    69: [x, S, w, k, D],
    mmaj7: [x, C, w, E],
    13: [x, S, w, T, k],
    '7#5': [x, S, [4, 8], T],
    '7b9': [x, S, w, T, [1, 1]],
    11: [x, S, w, T, D, O],
    m11: [x, C, w, T, D, O],
    m13: [x, C, w, T, D, k],
    maj13: [x, S, w, E, D, k],
    '9sus4': [x, O, w, T, D],
    '7sus2': [x, D, w, T],
    add11: [x, S, w, O],
    madd11: [x, C, w, O],
    'maj7#11': [x, S, w, E, [3, 6]],
    m69: [x, C, w, k, D],
  };
function j(e, t, n) {
  let r = [`9`, `7b9`, `11`, `m11`, `m13`, `maj13`, `9sus4`, `m9`, `maj9`, `7#9`, `13`].includes(n);
  switch (`${e}|${t}`) {
    case `0|0`:
      return `root`;
    case `1|1`:
      return `flat 9th`;
    case `1|2`:
      return n === `sus2` || n === `7sus2` ? `2nd` : `9th`;
    case `1|3`:
      return `sharp 9th`;
    case `2|3`:
      return `minor 3rd`;
    case `2|4`:
      return `major 3rd`;
    case `3|5`:
      return r || n === `add11` || n === `madd11` ? `11th` : `4th`;
    case `3|6`:
      return `sharp 11th`;
    case `4|6`:
      return `flat 5th`;
    case `4|7`:
      return `5th`;
    case `4|8`:
      return `sharp 5th`;
    case `5|9`:
      return r ? `13th` : `6th`;
    case `6|9`:
      return `double flat 7th`;
    case `6|10`:
      return `flat 7th`;
    case `6|11`:
      return `major 7th`;
    default:
      return ``;
  }
}
var M = [`C`, `D`, `E`, `F`, `G`, `A`, `B`],
  N = [0, 2, 4, 5, 7, 9, 11];
function P(e, n, i) {
  let a = (M.indexOf(e[0]) + n) % 7,
    o = t(r(e) + i - N[a]);
  return (o > 6 && (o -= 12), M[a] + (o > 0 ? `#`.repeat(o) : `b`.repeat(-o)));
}
function F(e) {
  let n = A[e.kind].map(([n, i]) => ({
    name: P(e.root, n, i),
    role: j(n, i, e.kind),
    pc: t(r(e.root) + i),
  }));
  return (
    e.bass &&
      r(e.bass) !== r(e.root) &&
      !n.some((t) => t.pc === r(e.bass)) &&
      n.push({ name: e.bass, role: `bass`, pc: r(e.bass) }),
    n
  );
}
function I(e) {
  let t = e.kind === `5` ? `${e.root} power chord` : `${e.root} ${b[e.kind]}`;
  return e.bass && r(e.bass) !== r(e.root) ? `${t} over ${e.bass}` : t;
}
function L(e, t, n = null) {
  return e + ee[t] + (n ? `/${n}` : ``);
}
function R(e, t, n = null) {
  return { name: L(e, t, n), root: e, kind: t, bass: n };
}
function z(e) {
  let t = e
    .trim()
    .replace(/\s*\bsharp\b/gi, `#`)
    .replace(/\s*\bflat\b/gi, `b`)
    .replace(/\s*\bmajor\b(?=\s*\d)/gi, `maj`)
    .replace(/\s*\bmajor\b/gi, ``)
    .replace(/\s*\bminor\b/gi, `m`)
    .replace(/\s*\bdiminished\b/gi, `dim`)
    .replace(/\s*\baugmented\b/gi, `aug`)
    .replace(/\s*\bseventh\b/gi, `7`)
    .replace(/\s*\bsuspended\b/gi, `sus`)
    .replace(/\s*\bchord\b/gi, ``)
    .replace(/\s+/g, ``);
  if (!t) return null;
  let n = t[0].toUpperCase() + t.slice(1),
    r = p(t) ?? p(n) ?? p(n.slice(0, 1) + n.slice(1).toLowerCase());
  return r ? R(r.root, r.kind, r.bass) : null;
}
function B(e, t = 8) {
  let n = [],
    i = z(e);
  i && n.push(i);
  let a = e.trim().replace(/\s+/g, ``),
    o = /^([A-Ga-g])([#b]?)(.*)$/.exec(a.replace(/♯/g, `#`).replace(/♭/g, `b`));
  if (o) {
    let e = o[1].toUpperCase() + o[2];
    if (!Number.isNaN(r(e))) {
      let t = o[3].toLowerCase();
      for (let { kind: r } of y) {
        let i = L(e, r);
        i.slice(e.length).toLowerCase().startsWith(t) &&
          !n.some((e) => e.name === i) &&
          n.push(R(e, r));
      }
    }
  }
  return n.slice(0, t);
}
var V = (e) =>
  `${e}${e % 10 == 1 && e !== 11 ? `st` : e % 10 == 2 && e !== 12 ? `nd` : e % 10 == 3 && e !== 13 ? `rd` : `th`}`;
function H(e, t) {
  let n = e.filter((e) => e !== null && e > 0),
    r = n.length ? Math.min(...n) : 0,
    i = n.length ? Math.max(...n) - r + 1 : 0;
  return e.some((e) => e === 0) && i <= 4
    ? `Open`
    : t && o({ frets: e, barre: t })
      ? `Barre, ${V(t.fret)} fret`
      : `${V(r)} fret`;
}
function U(e, t, n, r) {
  let i = n ? null : s(e),
    a = r ?? i?.barre;
  return {
    label: t ?? H(e, a),
    frets: e,
    fingers: [...(n ?? i?.fingers ?? e.map(() => null))],
    ...(a ? { barre: a } : {}),
  };
}
function W(e, t = 6) {
  let n = [],
    o = (e) => {
      if (!n.some((t) => t.frets.join() === e.frets.join())) {
        if (n.some((t) => t.label === e.label)) {
          let t = e.frets.findIndex((e) => e !== null);
          e = {
            ...e,
            label: `${e.label}, from the ${[`low E`, `A`, `D`, `G`, `B`, `high E`][t]} string`,
          };
        }
        n.push(e);
      }
    },
    s = u(e),
    p = d(e.kind) ? f[e.kind] : e.kind;
  if (e.bass && r(e.bass) !== r(e.root)) return (o(U(s.frets, void 0, s.fingers, s.barre)), n);
  if (K(p)) {
    let t = i(e.root, p);
    o(U([...t.frets], void 0, t.fingers ?? null, t.barre));
    let n = l(t);
    n.frets.join() !== t.frets.join() && o(U([...n.frets], `Easy`, n.fingers ?? null, n.barre));
    let r = c(t);
    r.frets.join() !== t.frets.join() &&
      o(
        U(
          [...r.frets],
          `Up the neck, ${H(r.frets, r.barre).replace(/^Barre, /, ``)}`,
          r.fingers ?? null,
          r.barre,
        ),
      );
    for (let t of a(e.root, p).sort((e, t) => q(e.frets) - q(t.frets)))
      o(U([...t.frets], void 0, t.fingers ?? null, t.barre));
  } else {
    o(U(s.frets, void 0, s.fingers, s.barre));
    for (let t of h(e.root, p)) o(U(t));
  }
  return n.slice(0, t);
}
var G = [`maj`, `min`, `7`, `maj7`, `m7`, `sus4`, `sus2`, `add9`, `5`],
  K = (e) => G.includes(e),
  q = (e) => Math.min(...e.map((e) => (e === null || e === 0 ? 99 : e)));
function J(e) {
  return d(e.kind) ? L(e.root, f[e.kind], e.bass) : null;
}
function Y(t) {
  return t.map((t, n) => (t === null ? null : e[n] + t));
}
function X(e, r) {
  let i = F(e);
  return Y(r).map((e) => (e === null ? null : (i.find((n) => n.pc === t(e))?.name ?? n[t(e)])));
}
function Z(e) {
  let t = [`E`, `A`, `D`, `G`, `B`, `e`],
    n = Math.max(1, ...e.map((e) => (e === null ? 1 : String(e).length)));
  return e
    .map((e, r) => {
      let i = (e === null ? `x` : String(e)).padStart(n, `-`);
      return `${t[r]}|--${i}--|`;
    })
    .reverse();
}
var Q = [`min`, `m7`, `m6`, `m9`, `madd9`, `mmaj7`, `m11`, `m13`, `madd11`, `m69`],
  te = [`dim`, `m7b5`];
function ne(e) {
  if (te.includes(e.kind) || e.kind === `dim7`) {
    let t = P(e.root, 1, 1);
    return (
      e.kind === `dim7`
        ? [
            [0, 0, `min`],
            [2, 3, `maj`],
            [3, 5, `min`],
            [4, 7, `maj`],
            [5, 8, `maj`],
          ]
        : [
            [0, 0, `maj`],
            [1, 2, `min`],
            [2, 4, `min`],
            [3, 5, `maj`],
            [4, 7, `maj`],
            [5, 9, `min`],
          ]
    ).map(([e, n, r]) => R(P(t, e, n), r));
  }
  return (
    Q.includes(e.kind)
      ? [
          [2, 3, `maj`],
          [3, 5, `min`],
          [4, 7, `min`],
          [5, 8, `maj`],
          [6, 10, `maj`],
        ]
      : [
          [1, 2, `min`],
          [2, 4, `min`],
          [3, 5, `maj`],
          [4, 7, `maj`],
          [5, 9, `min`],
        ]
  ).map(([t, n, r]) => R(P(e.root, t, n), r));
}
function $(e) {
  if (e.bass && r(e.bass) !== r(e.root)) return;
  let t = r(e.root);
  return g().find((n) => n.quality === e.kind && r(n.root) === t);
}
function re(e) {
  let t = $(e);
  return t ? `${_}${t.slug}/` : `${_}?c=${encodeURIComponent(e.name)}`;
}
function ie(e, t) {
  return `/MyGuitar/?chord=${encodeURIComponent(e.name)}&frets=${t.map((e) => (e === null ? `x` : e.toString(16))).join(``)}`;
}
function ae(e) {
  return !e || !/^[x0-9a-f]{6}$/i.test(e)
    ? null
    : [...e.toLowerCase()].map((e) => (e === `x` ? null : parseInt(e, 16)));
}
function oe(e, t, n, r, i = 12) {
  return Math.max(0, Math.min(t, n) - Math.max(e, 0)) * 2 >= Math.min(t - e, n)
    ? null
    : Math.max(0, Math.round(r + e - i));
}
export {
  B as _,
  re as a,
  F as c,
  J as d,
  z as f,
  X as g,
  W as h,
  L as i,
  $ as l,
  Y as m,
  y as n,
  ie as o,
  ne as p,
  oe as r,
  I as s,
  v as t,
  ae as u,
  R as v,
  Z as y,
};
