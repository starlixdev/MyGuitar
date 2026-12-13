import { d as e, n as t } from './preact-DQLwzdTU.js';
import { u as n } from './i18n-S-B_ADX3.js';
function r({
  children: r,
  heading: i = n(`Try this`),
  icon: a = `idea`,
  compact: o = !1,
  class: s = ``,
  onDismiss: c,
}) {
  return t(`div`, {
    class: `app-tip ${o ? `app-tip--compact` : ``} ${s}`,
    role: `note`,
    'data-icon': a,
    children: [
      c &&
        t(`button`, {
          type: `button`,
          class: `app-tip-dismiss`,
          'aria-label': n(`Dismiss tip`),
          title: n(`Dismiss tip`),
          onClick: c,
          children: `×`,
        }),
      t(`span`, {
        class: `app-tip-inner`,
        children: [
          t(`span`, {
            class: `app-tip-icon`,
            'aria-hidden': `true`,
            children: t(`svg`, {
              viewBox: `0 0 24 24`,
              fill: `none`,
              stroke: `currentColor`,
              'stroke-width': `1.7`,
              'stroke-linecap': `round`,
              'stroke-linejoin': `round`,
              children:
                a === `music`
                  ? t(e, {
                      children: [
                        t(`path`, { d: `M10 17V5l10-2v12M10 9l10-2` }),
                        t(`ellipse`, { cx: `7`, cy: `18`, rx: `3`, ry: `2.5` }),
                        t(`ellipse`, { cx: `17`, cy: `16`, rx: `3`, ry: `2.5` }),
                      ],
                    })
                  : a === `keys`
                    ? t(e, {
                        children: [
                          t(`rect`, { x: `2`, y: `5`, width: `20`, height: `14`, rx: `3` }),
                          t(`path`, {
                            d: `M6 9h.01M10 9h.01M14 9h.01M18 9h.01M6 12h.01M10 12h.01M14 12h.01M18 12h.01M7 16h10`,
                          }),
                        ],
                      })
                    : a === `info`
                      ? t(e, {
                          children: [
                            t(`circle`, { cx: `12`, cy: `12`, r: `9` }),
                            t(`path`, { d: `M12 11v6M12 7h.01` }),
                          ],
                        })
                      : t(e, {
                          children: [
                            t(`path`, {
                              d: `M9 18h6M10 21h4M8.5 15.5a6 6 0 1 1 7 0c-.8.6-1.2 1.5-1.2 2.5H9.7c0-1-.4-1.9-1.2-2.5Z`,
                            }),
                            t(`path`, { d: `M12 1v1M3 5l1 1M20 6l1-1` }),
                          ],
                        }),
            }),
          }),
          t(`span`, {
            class: `app-tip-copy`,
            children: [
              t(`strong`, { class: `app-tip-heading`, children: i }),
              t(`span`, { class: `app-tip-text`, children: r }),
            ],
          }),
        ],
      }),
    ],
  });
}
export { r as t };
