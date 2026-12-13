import { C as e, P as t, l as n } from './catalog-CrWjazFb.js';
import { i as r, l as i, n as a, s as o } from './preact-DQLwzdTU.js';
import { v as s } from './main-BBPtJzU8.js';
import { u as c } from './i18n-S-B_ADX3.js';
import { g as l } from './icons-YXUXUp2S.js';
import { g as u, x as d } from './presets-DyRXxPv2.js';
import { _ as f, g as p } from './lazy-DAs_55i4.js';
import { i as m } from './song-session-CYsYccO8.js';
import { l as h, s as g } from './status-BTZgs2Pd.js';
import { i as _, t as v } from './songPattern-Cmf_14U1.js';
import './catalog-Q5EUlSOY.js';
import { n as y } from './meter-Dap1HIOi.js';
import { r as b } from './FreeChordBox-BKVrb7pf.js';
import { SongPattern as x } from './SongPattern-Bqnb8WQu.js';
function S({ deps: e, song: t, versions: n }) {
  let o = r(null),
    u = (e) => v(c(e.song.variant ?? (e.song.pattern.kind === `strum` ? `Strum` : `Picking`)));
  return (
    i(() => {
      let e = (e) => {
        o.current && !o.current.contains(e.target) && (o.current.open = !1);
      };
      return (
        document.addEventListener(`pointerdown`, e),
        () => document.removeEventListener(`pointerdown`, e)
      );
    }, []),
    a(`details`, {
      ref: o,
      class: `mobile-song-style`,
      onKeyDown: (e) => {
        e.key === `Escape` &&
          o.current?.open &&
          ((o.current.open = !1), o.current.querySelector(`summary`)?.focus(), e.stopPropagation());
      },
      children: [
        a(`summary`, {
          'aria-label': `${c(`Playing style`)}: ${u(t)}`,
          children: [
            a(`span`, { children: u(t) }),
            a(l, { children: a(`path`, { d: `m6 9 6 6 6-6` }) }),
          ],
        }),
        a(`div`, {
          class: `mobile-song-style-options`,
          role: `group`,
          'aria-label': c(`Playing style`),
          children: [
            a(p, {}),
            n.map((n) =>
              a(
                `button`,
                {
                  type: `button`,
                  'aria-pressed': n.id === t.id,
                  onClick: () => {
                    (m(e.store, n),
                      n.id !== t.id && s(`song-style`),
                      o.current &&
                        ((o.current.open = !1), o.current.querySelector(`summary`)?.focus()));
                  },
                  children: [
                    a(`span`, { children: u(n) }),
                    n.id === t.id && a(l, { children: a(`path`, { d: `m5 12 4 4 10-10` }) }),
                  ],
                },
                n.id,
              ),
            ),
          ],
        }),
      ],
    })
  );
}
function C({ deps: r }) {
  let { store: i } = r,
    [s, p] = o(!1),
    m = t(i.progression.value),
    v = y(i);
  if (!m?.song && !v) return null;
  let C = (m ? d(i) : c(e(v)?.name ?? `Strumming`).split(` · `)[0]) ?? ``,
    { title: w, artist: T } = m ? g(C, m.id.startsWith(`user:`)) : { title: C, artist: void 0 },
    E = h(T, w),
    D = m?.song ? _(m, n) : [],
    O = !m && s;
  return a(`aside`, {
    class: `mobile-pattern`,
    'data-song': !!m || void 0,
    'data-collapsed': O || void 0,
    'aria-label': c(`Playing pattern`),
    children: [
      a(`div`, {
        class: `mobile-pattern-heading`,
        children: [
          E &&
            a(`img`, {
              class: `mobile-song-cover`,
              src: `/MyGuitar/artists/${E}-100.png`,
              width: 44,
              height: 44,
              alt: ``,
            }),
          a(`div`, {
            class: `mobile-pattern-title`,
            children: [
              a(`div`, {
                class: `mobile-pattern-title-line`,
                children: [
                  a(`strong`, { title: C, children: w }),
                  !m && a(`span`, { class: `mobile-pattern-key`, children: i.musicalKey.value }),
                ],
              }),
              m &&
                a(`small`, {
                  class: `mobile-song-artist`,
                  children: [
                    a(`span`, { children: T }),
                    ` `,
                    a(`span`, {
                      class: `mobile-pattern-key`,
                      children: [
                        `(`,
                        i.musicalKey.value,
                        `)`,
                        i.capo.value ? ` · ${c(`Capo`)} ${i.capo.value}` : ``,
                      ],
                    }),
                  ],
                }),
            ],
          }),
          !m &&
            a(`button`, {
              type: `button`,
              class: `mobile-pattern-toggle`,
              'aria-label': c(s ? `Show pattern` : `Hide pattern`),
              'aria-expanded': !s,
              onClick: () => p(!s),
              children: a(l, { children: a(`path`, { d: s ? `m6 9 6 6 6-6` : `m6 15 6-6 6 6` }) }),
            }),
          m &&
            a(`button`, {
              type: `button`,
              class: `mobile-pattern-exit`,
              'aria-label': c(`Back to free play`),
              onClick: () => u(i),
              children: a(l, { children: a(`path`, { d: `m6 6 12 12M6 18 18 6` }) }),
            }),
          m &&
            a(`div`, {
              class: `mobile-song-play`,
              children: [
                a(f, { deps: r }),
                D.length > 1 && a(S, { deps: r, song: m, versions: D }),
              ],
            }),
        ],
      }),
      !O &&
        (m?.song
          ? a(x, { store: i, p: m, compact: !0, maxSteps: 8, waveAmplitude: 12 })
          : a(b, { store: i, maxSteps: 8, waveAmplitude: 12 })),
    ],
  });
}
export { C as default };
