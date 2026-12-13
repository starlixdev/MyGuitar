// Edição local: Catálogo dos bancos de amostras, timbres e parâmetros de áudio padrão.
// Caminhos originais preservados. Consulte docs/ARQUITETURA.md antes de renomear módulos.
import { t as e } from './msg-Dfvzj6n2.js';
var t = { p: 0.125, mp: 0.375, mf: 0.625, f: 0.875 },
  n = { songs: `mp`, player: `mf` },
  r = `original`,
  i = { label: e(`Natural`), detail: e(`Plainer, more pluck`) },
  a = {
    acoustic: [
      {
        id: `seagull`,
        label: e(`Warm`),
        detail: e(`Follows how hard you play`),
        dir: `acoustic-seagull`,
      },
      {
        id: `ibanez`,
        label: e(`Bright`),
        detail: e(`Crisp, a touch of fret buzz`),
        dir: `acoustic-ibanez`,
      },
      { id: `sf`, label: e(`Mellow`), detail: e(`Soft attack, long ring`), dir: `acoustic-sf` },
    ],
    nylon: [
      { id: `tyros`, label: e(`Concert`), detail: e(`Even and polished`), dir: `nylon-sf-tyros` },
    ],
    electric: [
      {
        id: `tele-neck`,
        label: e(`Single-coil, neck`),
        detail: e(`Warm and clear`),
        dir: `electric-tele-neck`,
      },
      {
        id: `tele-bridge`,
        label: e(`Single-coil, bridge`),
        detail: e(`Bright, with bite`),
        dir: `electric-tele-bridge`,
      },
      {
        id: `lp-neck`,
        label: e(`Humbucker, neck`),
        detail: e(`Thick and round`),
        dir: `electric-lp-neck`,
      },
      {
        id: `lp-bridge`,
        label: e(`Humbucker, bridge`),
        detail: e(`Thick, with bite`),
        dir: `electric-lp-bridge`,
      },
    ],
  },
  o = {
    parse: (e) => ({
      guitar: e.startsWith(`lp`) ? `humbucker` : `single`,
      pickup: e.endsWith(`bridge`) ? `bridge` : `neck`,
    }),
    id: (e, t) => `${e === `humbucker` ? `lp` : `tele`}-${t}`,
  },
  s = { acoustic: `seagull`, nylon: `tyros`, electric: `tele-neck` },
  c = [`acoustic`, `electric`],
  l = (e) => !c.includes(e),
  u = Object.fromEntries(Object.keys(a).map((e) => [e, r]));
function d(e, t) {
  let n = t[e] ?? s[e] ?? `original`;
  return a[e]?.some((e) => e.id === n) ? n : l(e) ? r : (s[e] ?? `original`);
}
function f(e, t) {
  let n = d(e, t),
    r = a[e]?.find((e) => e.id === n)?.dir ?? e;
  return e === `electric` && p ? `${r}-orig` : r;
}
var p = !1,
  m = { acoustic: 6, nylon: 6, electric: 6, bass: 4 },
  h = {
    drive: { type: `off`, gain: 0.5, tone: 0.5, level: 0.7 },
    eq: { low: 0, mid: 0, high: 0 },
    reverb: { mix: 0.15, type: `room` },
    delay: { mix: 0, timeMs: 350, feedback: 0.3 },
    master: 0.8,
  },
  g = {
    drive: { type: `off`, gain: 0.3, tone: 0.65, level: 0.7 },
    eq: { low: -1, mid: 0, high: 2 },
    reverb: { mix: 0.3, type: `hall` },
    delay: { mix: 0.29, timeMs: 380, feedback: 0.3 },
    master: 0.8,
  },
  _ = `tele-bridge`;
export {
  _ as a,
  r as c,
  m as d,
  l as f,
  o as i,
  i as l,
  d as m,
  t as n,
  g as o,
  f as p,
  h as r,
  u as s,
  n as t,
  a as u,
};
