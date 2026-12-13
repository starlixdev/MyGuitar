import { t as e } from './msg-Dfvzj6n2.js';
import { s as t } from './analytics-BOt-bZiq.js';
import { n, r, u as i } from './register-BTPuKY8-.js';
import { i as a, l as o, n as s, s as c } from './preact-DQLwzdTU.js';
import { h as l } from './main-BBPtJzU8.js';
import { u } from './i18n-S-B_ADX3.js';
import { g as d } from './icons-YXUXUp2S.js';
import { f } from './instrumentTiles-CL1DGNNo.js';
import { _ as p, g as m, h, m as g, o as _ } from './nudge-DyMlV1YB.js';
var v = 5e3,
  y = 3e4,
  b = [
    e(`Opens in its own window`),
    e(`One click from your taskbar or dock`),
    e(`More room for the guitar: no tabs or address bar`),
  ];
function x({ store: e }) {
  let [x, S] = c(!1),
    C = a(null);
  o(() => {
    let r = 0,
      a = e.started.peek() ? performance.now() : -1 / 0,
      o = () => {
        a = performance.now();
      },
      s = [`pointerdown`, `keydown`];
    for (let e of s) addEventListener(e, o, { capture: !0, passive: !0 });
    let c = v,
      u = () => {
        clearInterval(d);
        for (let e of s) removeEventListener(e, o, { capture: !0 });
      },
      d = setInterval(() => {
        let o = performance.now(),
          s = e.transport.peek() !== `stopped`;
        (document.visibilityState === `visible` && (s || o - a < y) && (r += c / 1e3),
          n.peek() &&
            !f.peek() &&
            h(m(), r, Date.now()) &&
            (s ||
              o - a < 4e3 ||
              e.recorderState.peek() !== `idle` ||
              l.peek() ||
              i(e) ||
              _.peek() ||
              (u(), S(!0), t(`install-card-shown`))));
      }, c);
    return u;
  }, []);
  let w = x && !!n.value && !f.value;
  if (
    (o(() => {
      x && !w && S(!1);
    }, [x, w]),
    o(() => {
      let e = C.current;
      if (!w || !e) return;
      let t = document.activeElement;
      return (
        e.showModal(),
        () => {
          (e.close(), t?.focus({ preventScroll: !0 }));
        }
      );
    }, [w]),
    !w)
  )
    return null;
  let T = () => {
      (p(g(m(), Date.now())), t(`install-card-later`), S(!1));
    },
    E = async () => {
      (S(!1), (await r(`card`)) === `dismissed` && p(g(m(), Date.now())));
    },
    D = (e) => e.stopPropagation();
  return s(`dialog`, {
    ref: C,
    class: `install-modal`,
    'aria-labelledby': `install-modal-title`,
    'aria-describedby': `install-modal-perks`,
    onCancel: (e) => {
      (e.preventDefault(), T());
    },
    onKeyDown: D,
    onKeyUp: D,
    onClick: (e) => {
      e.target === C.current && T();
    },
    children: s(`div`, {
      class: `install-modal-box`,
      tabIndex: -1,
      autoFocus: !0,
      children: [
        s(`img`, {
          class: `install-modal-icon`,
          src: `/MyGuitar/icons/app-icon-192.png`,
          alt: ``,
          width: `88`,
          height: `88`,
        }),
        s(`h2`, { id: `install-modal-title`, children: u(`Get the Guitoro app`) }),
        s(`p`, {
          class: `install-modal-sub`,
          children: u(`Free, and it installs in seconds from your browser.`),
        }),
        s(`ul`, {
          id: `install-modal-perks`,
          class: `install-modal-perks`,
          children: b.map((e) =>
            s(
              `li`,
              { children: [s(d, { children: s(`path`, { d: `m5 12.5 4.5 4.5L19 7.5` }) }), u(e)] },
              e,
            ),
          ),
        }),
        s(`div`, {
          class: `install-modal-actions`,
          children: [
            s(`button`, {
              type: `button`,
              class: `install-modal-go`,
              onClick: () => void E(),
              children: [
                s(d, {
                  children: [
                    s(`path`, { d: `M12 4v11m-5-5 5 5 5-5` }),
                    s(`path`, { d: `M5 20h14` }),
                  ],
                }),
                u(`Install app`),
              ],
            }),
            s(`button`, {
              type: `button`,
              class: `install-modal-later`,
              onClick: T,
              children: u(`Not now`),
            }),
          ],
        }),
      ],
    }),
  });
}
export { x as InstallNudge };
