import { n as e } from './preact-DQLwzdTU.js';
import { d as t, u as n } from './i18n-S-B_ADX3.js';
import { g as r } from './icons-YXUXUp2S.js';
import { h as i, r as a, t as o } from './instrumentTiles-CL1DGNNo.js';
import { N as s, P as c, l, p as u } from './lazy-DAs_55i4.js';
var d = o.map((t) => ({
  value: t.value,
  label: t.sub ?? t.label,
  title: t.title,
  icon: e(a, { id: t.instrument, guitar: t.guitar }),
}));
function f({ id: t }) {
  return t === `songs`
    ? e(r, {
        children: [
          e(`path`, {
            d: `M14 2H5a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V9l-7-7Zm0 0v7h7M7 6h3M7 10h3M14 18v-6l3 1`,
          }),
          e(`ellipse`, { cx: `11.5`, cy: `18`, rx: `2.5`, ry: `2` }),
        ],
      })
    : t === `rhythm`
      ? e(r, {
          children: [
            e(`path`, { d: `m5 2 11 6M19 2 8 8M3 12v7c0 4 18 4 18 0v-7M7 15v5m10-5v5` }),
            e(`ellipse`, { cx: `12`, cy: `12`, rx: `9`, ry: `3` }),
          ],
        })
      : t === `fx`
        ? e(r, {
            children: [
              e(`rect`, { x: `2`, y: `4`, width: `20`, height: `17`, rx: `2` }),
              e(`path`, { d: `M2 9h20M6 6.5h.01M10 6.5h.01M16 6.5h2M5 21v1m14-1v1` }),
              e(`circle`, { cx: `7.5`, cy: `15`, r: `3` }),
              e(`circle`, { cx: `16.5`, cy: `15`, r: `3` }),
            ],
          })
        : e(r, {
            children: [
              e(`rect`, { x: `2`, y: `3`, width: `20`, height: `18`, rx: `3` }),
              e(`circle`, { cx: `6.5`, cy: `7`, r: `1`, fill: `currentColor`, stroke: `none` }),
              e(`path`, { d: `M5 14h2l2-4 3 8 3-10 2 6h2` }),
            ],
          });
}
function p({ deps: r }) {
  return e(`div`, {
    class: `studio-bar`,
    children: [
      e(`div`, {
        class: `studio-selectors`,
        children: [
          r.store.progression.value !== null &&
            r.store.sessionSong.value?.song &&
            e(`div`, {
              class: `studio-group studio-mode`,
              children: [
                e(`span`, {
                  class: `studio-group-title`,
                  'aria-hidden': `true`,
                  children: n(`Play mode`),
                }),
                e(l, { store: r.store, class: `studio-mode-switch`, compact: !0 }),
              ],
            }),
          e(`div`, {
            class: `studio-group studio-instruments`,
            children: e(u, {
              class: `instrument-cards`,
              label: n(`Instrument`),
              options: t(d),
              value: c(r.store),
              onChange: (e) => s(r.store, e),
            }),
          }),
        ],
      }),
      e(i, { store: r.store }),
    ],
  });
}
export { p as n, f as t };
