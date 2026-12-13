import { c as e } from './levels-D14XIcuv.js';
import { n as t } from './keys-BmcoUeIG.js';
import { U as n } from './main-BBPtJzU8.js';
import { a as r, l as i } from './chordSymbol-BUnYjfCz.js';
var a = [`maj`, `min`, `7`, `maj7`, `m7`, `sus4`, `sus2`, `add9`, `5`],
  o = [
    `C`,
    `C#`,
    `Db`,
    `D`,
    `D#`,
    `Eb`,
    `E`,
    `F`,
    `F#`,
    `Gb`,
    `G`,
    `G#`,
    `Ab`,
    `A`,
    `A#`,
    `Bb`,
    `B`,
  ];
function s(t) {
  let n = i(t.trim());
  if (!n || !o.includes(n.root)) return null;
  if (!n.bass && a.includes(n.kind)) return e(n.root, n.kind);
  let s = r(n),
    c = s.frets.findIndex((e) => e !== null);
  return {
    id: n.name,
    name: n.name,
    root: n.root,
    quality: s.quality,
    frets: s.frets,
    rootString: c,
  };
}
var c = [
  ``,
  `m`,
  `7`,
  `m7`,
  `maj7`,
  `sus4`,
  `sus2`,
  `add9`,
  `5`,
  `6`,
  `m6`,
  `9`,
  `7sus4`,
  `dim`,
  `aug`,
  `m7b5`,
  `dim7`,
  `maj9`,
  `m9`,
];
function l(e, t = 8) {
  let n = e.trim();
  if (!n) return [];
  let r = n.charAt(0).toUpperCase() + n.slice(1),
    a = [];
  i(r) && s(r) && a.push(r);
  let l = /^([A-G][#b]?)/.exec(r),
    u = l ? o.filter((e) => e === l[1] || (r.length === 1 && e.startsWith(r))) : [];
  for (let e of u)
    for (let n of c) {
      let i = e + n,
        o = r.slice(e.length) === `m` && n.startsWith(`maj`);
      if ((i.startsWith(r) && !o && !a.includes(i) && a.push(i), a.length >= t)) return a;
    }
  return a;
}
function u(n) {
  let r = {};
  if (!n || typeof n != `object`) return r;
  for (let i of t) {
    let t = n[i];
    if (!t || typeof t != `object`) continue;
    let { root: c, quality: l, name: u } = t;
    if (t.built === !0) {
      let e = f(t);
      e && (r[i] = e);
      continue;
    }
    let d = typeof u == `string` ? s(u) : null;
    if (d && d.root === c) {
      r[i] = d;
      continue;
    }
    typeof c == `string` && o.includes(c) && a.includes(l) && (r[i] = e(c, l));
  }
  return r;
}
var d = 24;
function f(e) {
  if (!Array.isArray(e.frets) || typeof e.name != `string`) return null;
  let t = e.frets;
  if (
    t.length < 4 ||
    t.length > 6 ||
    !t.every((e) => e === null || (Number.isInteger(e) && e >= 0 && e <= d))
  )
    return null;
  let r = t.findIndex((e) => e !== null),
    i = e.name.trim().slice(0, 24);
  if (r < 0 || !i) return null;
  let { fingers: s, barre: c } = n(t),
    l = typeof e.root == `string` && o.includes(e.root) ? e.root : `C`,
    u = a.includes(e.quality) ? e.quality : `maj`,
    f = typeof e.bass == `string` && o.includes(e.bass) ? e.bass : void 0;
  return {
    id: typeof e.id == `string` ? e.id : `built:` + t.join(`,`),
    name: i,
    root: l,
    quality: u,
    frets: t,
    rootString: r,
    built: !0,
    ...(e.autoName === !0 ? { autoName: !0 } : {}),
    ...(s ? { fingers: s } : {}),
    ...(c ? { barre: c } : {}),
    ...(f ? { bass: f } : {}),
  };
}
export {
  a as CHORD_QUALITIES,
  o as CHORD_ROOTS,
  l as chordSuggestions,
  u as parseAssignments,
  s as shapeForName,
};
