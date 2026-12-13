import { P as e, _ as t, a as n, o as r, s as i, u as a } from './catalog-CrWjazFb.js';
import { d as o, i as s, l as c, n as l, r as u } from './preact-DQLwzdTU.js';
import { Et as d, F as f, _ as p, b as m } from './main-BBPtJzU8.js';
import { u as h } from './i18n-S-B_ADX3.js';
import { g } from './icons-YXUXUp2S.js';
import { o as _ } from './rhythmView-DyJQIrJ4.js';
import { r as v, t as y } from './meter-Dap1HIOi.js';
import { t as b } from './StepGrid-n6Tcx1wl.js';
/* empty css               */ import { t as x } from './Tip-BQ3fVUSQ.js';
var S = (e, t, n) => !!e && e.kind === t && e.id === n,
  C = (e) => e.steps.map((e) => (e === `-` ? `-` : e.replace(/\s+/g, `+`)));
function w({ store: w, touch: T = !1, lead: E }) {
  let D = w.autoPattern.value,
    O = u(null),
    k = s(null),
    A = s(null);
  c(() => {
    O.value ? k.current?.querySelector(`button`)?.focus() : A.current?.focus();
  }, [O.value]);
  let j = u(D?.kind === `pick` ? `pick` : `strum`),
    M = (e) => {
      let t = y(w);
      ((w.autoPattern.value = e),
        v(w, e, t),
        e && w.chordMode.peek() === `pro` && f !== `pattern` && d(w, !0),
        w.patternPreview.value++,
        e && w.progression.peek() === null && p(w) && m(e.kind, e.id));
    },
    N = e(w.progression.value),
    P = N?.id.startsWith(`user:`) ? N.song : void 0,
    F = !!P && !S(D, P.pattern.kind, P.pattern.id),
    I = (e, t, n, r, i) =>
      l(
        `button`,
        {
          type: `button`,
          class: `sp-row`,
          'aria-pressed': n,
          onClick: r,
          title: h(
            n
              ? `Selected pattern · Use Reset to return to the default down strum`
              : `Use this pattern · Hold a chord key to loop it`,
          ),
          children: [l(`span`, { class: `sp-name`, children: h(t).replace(/ ·/g, `\xA0·`) }), i],
        },
        e,
      ),
    L = (e) =>
      I(
        `s:` + e.id,
        e.name,
        S(D, `strum`, e.id),
        () => M({ kind: `strum`, id: e.id }),
        l(b, { cells: _(e.steps), stepsPerBeat: e.stepsPerBeat, lit: -1 }),
      ),
    R = (e) =>
      I(
        `p:` + e.id,
        e.name,
        S(D, `pick`, e.id),
        () => M({ kind: `pick`, id: e.id }),
        l(b, { cells: C(e), stepsPerBeat: e.stepsPerBeat, lit: -1 }),
      ),
    z =
      w.chordMode.value === `pro` ? ` ` + h(`Choosing one turns Strum on chord key back on.`) : ``,
    B = l(x, {
      class: `sp-note`,
      heading: h(`Try a pattern`),
      icon: `music`,
      children:
        h(
          T
            ? `Choose a pattern to hear it once, then hold a chord pad to loop it.`
            : `Choose a pattern to hear it once, then hold a chord key to loop it.`,
        ) + z,
    }),
    V =
      j.value === `strum`
        ? [
            { id: `essentials`, name: h(`Essentials`), icon: `↕`, cards: [...a, ...r].map(L) },
            { id: `styles`, name: h(`Styles`), icon: `✦`, cards: t.map(L) },
            { id: `rhythms`, name: h(`More rhythms`), icon: `♪`, cards: n.map(L) },
          ]
        : [{ id: `picking`, name: h(`Picking patterns`), icon: `♫`, cards: i.map(R) }];
  return l(`div`, {
    class: `sp`,
    role: `group`,
    'aria-label': h(`Strum pattern`),
    children: [
      l(`div`, {
        class: `sp-overview`,
        inert: O.value ? !0 : void 0,
        children: [
          E && l(`div`, { class: `mobile-sheet-controls sp-top`, children: E }),
          F &&
            l(`button`, {
              type: `button`,
              class: `sp-song`,
              title: h(`The pattern written in the song`),
              onClick: () => M(P.pattern),
              children: h(`Back to my song's pattern`),
            }),
          l(`div`, {
            class: `sp-toolbar`,
            children: l(`div`, {
              class: `sp-tabs`,
              role: `tablist`,
              'aria-label': h(`Pattern kind`),
              children: [`strum`, `pick`].map((e) =>
                l(
                  `button`,
                  {
                    type: `button`,
                    role: `tab`,
                    'data-kind': e,
                    'aria-selected': j.value === e,
                    onClick: () => {
                      ((j.value = e), (O.value = null));
                    },
                    children: [
                      l(`span`, {
                        class: `sp-tab-icon`,
                        'aria-hidden': `true`,
                        children: l(g, {
                          children:
                            e === `strum`
                              ? l(o, {
                                  children: l(`path`, {
                                    d: `M8 4v16m-4-4 4 4 4-4M17 20V4m-4 4 4-4 4 4`,
                                  }),
                                })
                              : l(o, {
                                  children: [
                                    l(`path`, { d: `M9 18V5l11-2v13M9 9l11-2` }),
                                    l(`ellipse`, { cx: `6`, cy: `18`, rx: `3`, ry: `2.5` }),
                                    l(`ellipse`, { cx: `17`, cy: `16`, rx: `3`, ry: `2.5` }),
                                  ],
                                }),
                        }),
                      }),
                      l(`span`, {
                        class: `sp-tab-label`,
                        children: h(e === `strum` ? `Strum patterns` : `Picking patterns`),
                      }),
                      l(`span`, {
                        class: `sp-tab-check`,
                        'aria-hidden': `true`,
                        children: l(g, { children: l(`path`, { d: `m5 12 4 4L19 6` }) }),
                      }),
                    ],
                  },
                  e,
                ),
              ),
            }),
          }),
          l(`div`, {
            class: `sp-sections`,
            children: V.map((e) =>
              l(
                `section`,
                {
                  class: `sp-section`,
                  'data-tone': e.id,
                  children: [
                    l(`div`, {
                      class: `sp-section-heading`,
                      children: [
                        l(`h3`, {
                          children: [
                            l(`span`, { 'aria-hidden': `true`, children: e.icon }),
                            ` `,
                            h(e.name),
                          ],
                        }),
                        !T &&
                          j.value !== `pick` &&
                          e.cards.length > 4 &&
                          l(`button`, {
                            type: `button`,
                            class: `sp-more`,
                            'aria-expanded': O.value === e.id,
                            onClick: (t) => {
                              ((A.current = t.currentTarget), (O.value = e.id));
                            },
                            children: [
                              h(`View all`),
                              ` · `,
                              e.cards.length,
                              ` `,
                              l(`span`, { 'aria-hidden': `true`, children: `↗` }),
                            ],
                          }),
                      ],
                    }),
                    l(`div`, {
                      class: `sp-patterns`,
                      children: T || j.value === `pick` ? e.cards : e.cards.slice(0, 4),
                    }),
                  ],
                },
                e.id,
              ),
            ),
          }),
          B,
        ],
      }),
      O.value &&
        V.filter((e) => e.id === O.value).map((e) =>
          l(
            `div`,
            {
              ref: k,
              class: `sp-expanded`,
              role: `group`,
              'aria-label': h(e.name),
              'data-tone': e.id,
              onKeyDown: (e) => {
                e.key === `Escape` && (e.stopPropagation(), (O.value = null));
              },
              children: [
                l(`div`, {
                  class: `sp-section-heading`,
                  children: [
                    l(`h3`, {
                      children: [
                        l(`span`, { 'aria-hidden': `true`, children: e.icon }),
                        ` `,
                        h(e.name),
                      ],
                    }),
                    l(`button`, {
                      type: `button`,
                      class: `sp-more`,
                      autoFocus: !0,
                      onClick: () => (O.value = null),
                      children: [`← `, h(`Back`)],
                    }),
                  ],
                }),
                l(`div`, { class: `sp-patterns`, children: e.cards }),
              ],
            },
            e.id,
          ),
        ),
    ],
  });
}
export { w as default };
