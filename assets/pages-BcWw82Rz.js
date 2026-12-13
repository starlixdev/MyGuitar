import { n as e } from './music-B3Lp4KF_.js';
import { C as t, dt as n, l as r, mt as i } from './catalog-CrWjazFb.js';
import { o as a } from './notes-B0u1JHH8.js';
import { b as o } from './keys-BmcoUeIG.js';
import { n as s, r as c } from './chords-DJx-6loC.js';
import './progression-pvLVE0Eh.js';
var l = `/songs/`,
  u = `Guitoro`,
  d = `Virtual Guitar: Play Guitar Online Free | ${u}`;
function f(e) {
  return e
    .normalize(`NFKD`)
    .replace(/[̀-ͯ]/g, ``)
    .toLowerCase()
    .replace(/['’]/g, ``)
    .replace(/[^a-z0-9]+/g, `-`)
    .replace(/^-+|-+$/g, ``);
}
var p = null;
function m() {
  if (p) return p;
  let e = new Map();
  for (let t of r) {
    if (!t.song) continue;
    let n = t.song.group ?? t.name;
    e.set(n, [...(e.get(n) ?? []), t]);
  }
  let t = [];
  for (let [n, r] of e) {
    let e = r.filter((e) => !e.song.hidden);
    if (!e.length) continue;
    let i = f(n);
    if (t.some((e) => e.slug === i)) throw Error(`song pages: two songs share the slug "${i}"`);
    t.push({ slug: i, title: n, versions: [...e, ...r.filter((e) => e.song.hidden)], main: e[0] });
  }
  return (p = t);
}
function h(e) {
  return m().find((t) => t.slug === e);
}
function g(e) {
  return e ? m().find((t) => t.versions.includes(e)) : void 0;
}
function _(e, t) {
  return `${l}${e.slug}/${t === e.main ? `` : `?v=${encodeURIComponent(t.id)}`}`;
}
function v(e) {
  let t = g(e);
  return t ? _(t, e) : null;
}
function y(e, t) {
  let n = /^\/songs\/([^/]+)\/?$/.exec(e);
  if (!n) return;
  let r;
  try {
    r = decodeURIComponent(n[1]);
  } catch {
    return;
  }
  let i = h(r);
  if (!i) return;
  let a = new URLSearchParams(t).get(`v`);
  return (a && i.versions.find((e) => e.id === a)) || i.main;
}
function b(t) {
  if (!t) return 0;
  let n = t.map((t, n) => t - (e[n] ?? t));
  return n.every((e) => e === n[0]) ? (n[0] ?? 0) : 0;
}
function x(e, t, n) {
  let r = (t ?? 0) + b(n);
  if (a(r) === 0) return e;
  let { tonic: i, minor: l } = o(e);
  return (l ? c : s)[a(i + r)];
}
function S(e) {
  let r = e.song.pattern;
  if (r.kind === `strum`) return `strum`;
  let a = t(r);
  if (!a) return `pick`;
  let o = n(a);
  return i(o.byChord ? [o.steps, ...o.byChord.values()] : [o.steps]) ? `strum` : `pick`;
}
function C(e) {
  let t = /^(.*) \(([^()]+)\)$/.exec(e.title);
  return t ? { name: t[1], artist: t[2] } : { name: e.title, artist: `` };
}
function w(e) {
  return e.versions.some((e) => !e.song.hidden && S(e) === `strum`);
}
var T = new Set([
  `anonymous`,
  `Bach`,
  `Beethoven`,
  `Bizet`,
  `Grieg`,
  `Handel`,
  `Mozart`,
  `Pachelbel`,
  `Petzold`,
  `Satie`,
  `Tárrega`,
  `Tchaikovsky`,
  `Vivaldi`,
  `traditional`,
]);
function E(e) {
  return T.has(C(e).artist);
}
new Set(
  `4-non-blondes america anonymous bach beethoven ben-e-king bizet bob-dylan chet-atkins coldplay creedence-clearwater-revival dolly-parton eagles ed-sheeran elvis-presley eric-clapton erik-satie fleetwood-mac goo-goo-dolls green-day grieg guns-n-roses handel jason-mraz jeff-buckley johann-pachelbel john-denver justin-bieber kansas lady-gaga-bradley-cooper led-zeppelin lies lynyrd-skynyrd metallica mozart nirvana noah-kahan oasis paramore passenger petzold pink-floyd plain-white-ts radiohead rush-e tarrega tchaikovsky the-animals the-beatles the-cranberries the-white-stripes tom-petty tracy-chapman traditional van-morrison vance-joy vivaldi yiruma`.split(
    ` `,
  ),
);
function D(e) {
  let { name: t, artist: n } = C(e),
    r = n ? ` (${n[0].toUpperCase()}${n.slice(1)})` : ``,
    i = E(e) ? `${t} on Guitar` : `${t} Chords`;
  return `${[`${i}${r}: ${w(e) ? `Strumming Pattern` : `Picking Pattern`}`, `${i}${r}`, i].find((e) => `${e} | ${u}`.length <= 65) ?? i} | ${u}`;
}
var O = `:is(.song-page[aria-labelledby="song-page-title"], .song-page.chord-page)`,
  k = `.song-page.chord-page`;
`${O}${O}${O}${O}${O}${O}${O}${O}${O}${O}${O}${O}${O}${O}${O}${O}${O}${O}${O}${O}${O}${O}${O}${O}${O}${O}${O}${O}${O}${O}${O}${O}${O}${O}${O}${O}${O}${O}${O}${O}${O}${O}${O}${O}${O}${O}${O}${O}${O}${O}${O}${O}${O}${O}${O}${O}${O}${O}${O}${O}${O}${O}${O}${O}${O}${O}${O}${O}${O}${O}${O}${O}${O}${O}${O}${O}${O}${O}${O}${O}${k}${k}${k}${k}${k}${k}${k}${k}${k}${k}${k}${k}${k}${k}${k}${k}${k}${k}${k}${k}${k}${k}${k}${k}${k}${k}${k}${k}${k}${k}${k}${k}${k}${k}${k}${k}${k}${k}${k}${k}${k}${k}${k}${k}${k}${k}${k}${k}${k}${k}${k}${k}${k}${k}${k}${k}${k}${k}`;
export { y as a, D as i, l as n, v as o, g as r, x as s, d as t };
