import { l as e } from './register-BTPuKY8-.js';
import { i as t, n, s as r } from './preact-DQLwzdTU.js';
import { u as i } from './i18n-S-B_ADX3.js';
import { g as a } from './icons-YXUXUp2S.js';
import { _ as o, g as s, m as c, o as l, s as u } from './instrumentTiles-CL1DGNNo.js';
function d({ store: d, onOpen: f }) {
  let p = t(null),
    m = t(null),
    [h, g] = r(!1);
  c(p, m, h, { anchorSelector: `.short-header` });
  let _ = document.getElementById(`guide-what`) ?? document.getElementById(`song-page-title`);
  return n(`header`, {
    class: `short-header`,
    children: [
      n(`button`, {
        type: `button`,
        ref: p,
        class: `short-logo new-site-trigger`,
        popovertarget: `new-site-menu`,
        'aria-label': `Guitoro · ${i(`Main menu`)}`,
        title: i(`Main menu`),
        'aria-expanded': h,
        onClick: () => {
          (f?.(), d && (e(d, !1), (u.value = null)));
        },
        children: n(`span`, {
          class: `new-site-brand`,
          children: [
            n(`img`, {
              class: `short-logo-mark`,
              src: `/MyGuitar/brand/guitoro-mark.svg`,
              alt: ``,
              'aria-hidden': `true`,
            }),
            n(`img`, {
              class: `short-logo-wordmark`,
              src: `/MyGuitar/brand/guitoro-wordmark.png`,
              alt: `Guitoro`,
            }),
            n(a, { children: n(`path`, { d: `m6 9 6 6 6-6` }) }),
          ],
        }),
      }),
      n(`nav`, {
        ref: m,
        id: `new-site-menu`,
        class: `new-site-menu`,
        popover: `auto`,
        'aria-label': i(`Main navigation`),
        onToggle: (e) => g(e.newState === `open`),
        onKeyDown: (e) => e.stopPropagation(),
        onClick: (e) => {
          e.target.closest(`a`) && m.current?.hidePopover();
        },
        children: [
          n(s, { idPrefix: `logo-menu`, open: h, store: d }),
          n(o, {}),
          (_ || !d) &&
            n(`a`, {
              class: `new-site-explore`,
              href: _ ? `#${_.id}` : `/#guide-what`,
              onClick: () => {
                _ && l(!0, p.current ?? void 0);
              },
              children: [
                n(`span`, {
                  class: `mm-ico`,
                  children: n(a, {
                    children: n(`path`, {
                      d: `M4 4h6a2 2 0 0 1 2 2v15a3 3 0 0 0-3-3H4Zm16 0h-6a2 2 0 0 0-2 2v15a3 3 0 0 1 3-3h5Z`,
                    }),
                  }),
                }),
                i(`Explore & learn`),
                n(a, { children: n(`path`, { d: `m6 9 6 6 6-6` }) }),
              ],
            }),
        ],
      }),
    ],
  });
}
export { d as t };
