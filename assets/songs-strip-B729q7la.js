import { d as e, n as t } from './preact-DQLwzdTU.js';
import { t as n } from './main-BBPtJzU8.js';
import { u as r } from './i18n-S-B_ADX3.js';
var i = 4,
  a = 12,
  o = 11,
  s = 22,
  c = 15;
function l({ chord: l, caption: u = l.name, class: d, compact: f = !1 }) {
  let p = f ? 5.3 : 4.6,
    m = f ? 8.5 : 7,
    h = l.frets.slice(0, 6);
  if (h.length !== 6) return null;
  let g = h.filter((e) => typeof e == `number` && e > 0),
    _ = g.length && Math.max(...g) > 4 ? Math.min(...g) : 1,
    v = n.value,
    y = (e) => a + (v ? 5 - e : e) * o,
    b = (e) => s + (e - _ + 0.5) * c,
    x = l.barre && l.barre.fret >= _ && l.barre.fret < _ + i ? l.barre : null,
    S = x ? l.fingers?.[x.from] : null,
    C = r(`{chord} chord, low E to high e: {frets}`, {
      chord: l.name,
      frets: h.map((e) => e ?? `x`).join(` `),
    });
  return t(`figure`, {
    class: `chord-box${d ? ` ` + d : ``}`,
    children: [
      t(`svg`, {
        viewBox: f ? `${v ? 6 : 1} 9 72 75` : `${v ? -1 : 0} 6 80 86`,
        role: `img`,
        'aria-label': C,
        children: [
          _ === 1
            ? t(`rect`, { x: 11, y: 19.5, width: 57, height: `3`, fill: `currentColor` })
            : t(`text`, {
                x: v ? 71 : 8,
                y: b(_) + 3,
                'font-size': `9`,
                'text-anchor': v ? `start` : `end`,
                fill: `currentColor`,
                children: _,
              }),
          Array.from({ length: 5 }, (e, n) =>
            t(
              `line`,
              {
                x1: a,
                y1: s + n * c,
                x2: 67,
                y2: s + n * c,
                stroke: `currentColor`,
                'stroke-width': `0.8`,
                'stroke-opacity': `.7`,
              },
              `f${n}`,
            ),
          ),
          h.map((e, n) =>
            t(
              `line`,
              {
                x1: y(n),
                y1: s,
                x2: y(n),
                y2: 82,
                stroke: `currentColor`,
                'stroke-width': n < 3 ? 1.2 : 0.8,
                'stroke-opacity': `.7`,
              },
              `s${n}`,
            ),
          ),
          h.map((e, n) =>
            e == null
              ? t(
                  `text`,
                  {
                    x: y(n),
                    y: 16,
                    'font-size': `8`,
                    'text-anchor': `middle`,
                    fill: `currentColor`,
                    children: `x`,
                  },
                  `m${n}`,
                )
              : e === 0
                ? t(
                    `circle`,
                    {
                      cx: y(n),
                      cy: 13,
                      r: `2.6`,
                      fill: `none`,
                      stroke: `currentColor`,
                      'stroke-width': `0.9`,
                    },
                    `m${n}`,
                  )
                : null,
          ),
          x &&
            t(e, {
              children: [
                t(`rect`, {
                  x: Math.min(y(x.from), y(x.to)) - p,
                  y: b(x.fret) - p,
                  width: Math.abs(y(x.to) - y(x.from)) + 2 * p,
                  height: 2 * p,
                  rx: p,
                  fill: `var(--accent)`,
                }),
                S
                  ? t(`text`, {
                      x: y(x.from),
                      y: b(x.fret) + m * 0.37,
                      'font-size': m,
                      'font-weight': `700`,
                      'text-anchor': `middle`,
                      fill: `var(--on-accent)`,
                      children: S,
                    })
                  : null,
              ],
            }),
          h.map((e, n) => {
            if (
              typeof e != `number` ||
              e <= 0 ||
              e < _ ||
              e >= _ + i ||
              (x && e === x.fret && n >= x.from && n <= x.to)
            )
              return null;
            let r = l.fingers?.[n];
            return t(
              `g`,
              {
                children: [
                  t(`circle`, { cx: y(n), cy: b(e), r: p, fill: `var(--accent)` }),
                  r
                    ? t(`text`, {
                        x: y(n),
                        y: b(e) + m * 0.37,
                        'font-size': m,
                        'font-weight': `700`,
                        'text-anchor': `middle`,
                        fill: `var(--on-accent)`,
                        children: r,
                      })
                    : null,
                ],
              },
              `d${n}`,
            );
          }),
        ],
      }),
      t(`figcaption`, { children: u }),
    ],
  });
}
export { l as t };
