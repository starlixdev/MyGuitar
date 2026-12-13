import { o as e } from './signals-CSqnLZAQ.js';
import { t } from './music-B3Lp4KF_.js';
import { l as n } from './notes-B0u1JHH8.js';
import { b as r } from './keys-BmcoUeIG.js';
import { i, l as a, n as o } from './preact-DQLwzdTU.js';
import { q as s } from './main-BBPtJzU8.js';
import { p as c, u as l } from './i18n-S-B_ADX3.js';
import { r as u } from './solo-COz9wXWL.js';
import { t as d } from './Tip-BQ3fVUSQ.js';
var f = {
    high: [`e`, `B`, `G`, `D`],
    low: [`G`, `D`, `A`, `E`],
    bass: [`G`, `D`, `A`, `E`],
    topLow: [`E`, `A`, `D`, `G`],
    topLowShift: [`D`, `G`, `B`, `e`],
    bassTopLow: [`E`, `A`, `D`, `G`],
  },
  p = (e) => (e === `e` ? l(`high e`) : e === `E` ? l(`low E`) : e),
  m = e(!1);
function h(e, t, n, r) {
  window.dispatchEvent(
    new KeyboardEvent(e, { code: t, key: n, shiftKey: r.shiftKey, altKey: r.altKey }),
  );
}
function g(e, t) {
  let n = (n) => {
    let r = n.currentTarget;
    r.hasAttribute(`data-down`) && (r.removeAttribute(`data-down`), h(`keyup`, e, t, n));
  };
  return {
    onPointerDown: (n) => {
      if (n.button !== 0) return;
      n.preventDefault();
      let r = n.currentTarget;
      (r.setPointerCapture(n.pointerId), r.setAttribute(`data-down`, ``), h(`keydown`, e, t, n));
    },
    onPointerUp: n,
    onPointerCancel: n,
    onLostPointerCapture: n,
    onClick: (n) => {
      n.detail === 0 && (h(`keydown`, e, t, n), h(`keyup`, e, t, n));
    },
  };
}
function _({ store: e }) {
  let h = e.soloPosition.value,
    _ = e.soloLowStrings.value !== e.soloStringsFlip.value,
    v = e.instrument.value === `bass`,
    y = e.stageView.value === `front`,
    b = i(null);
  (a(() => {
    let e = b.current?.closest(`.solo-legend`),
      t = e?.closest(`.pads-col`);
    if (!e || !t) return;
    let n = () => {
        let t = e.getBoundingClientRect();
        if (!t.width) return;
        let n = t.width / e.offsetWidth,
          r = document.documentElement.clientWidth - t.right,
          i = t.left,
          a = r >= 224 * n || r >= i ? `right` : `left`;
        ((e.dataset.tipSide = a),
          e.style.setProperty(
            `--solo-tip-width`,
            `${Math.max(120, Math.min(190, (a === `right` ? r : i) / n - 36))}px`,
          ));
      },
      r = new ResizeObserver(n);
    r.observe(e);
    let i = new MutationObserver(n);
    return (
      i.observe(t, { attributes: !0, attributeFilter: [`style`] }),
      window.addEventListener(`resize`, n),
      n(),
      () => {
        (r.disconnect(), i.disconnect(), window.removeEventListener(`resize`, n));
      }
    );
  }, []),
    a(() => {
      let e = (e) => b.current?.querySelector(`[data-code="${e}"]`),
        t = (t) => {
          t.repeat || e(t.code)?.setAttribute(`data-down`, ``);
        },
        n = (t) => e(t.code)?.removeAttribute(`data-down`),
        r = () =>
          b.current?.querySelectorAll(`[data-down]`).forEach((e) => e.removeAttribute(`data-down`));
      return (
        window.addEventListener(`keydown`, t),
        window.addEventListener(`keyup`, n),
        window.addEventListener(`blur`, r),
        () => {
          (window.removeEventListener(`keydown`, t),
            window.removeEventListener(`keyup`, n),
            window.removeEventListener(`blur`, r));
        }
      );
    }, []));
  let x = v ? t : e.tuning.value,
    S = v ? 0 : e.capo.value,
    C = r(e.musicalKey.value).preferFlats,
    w = (e) => {
      let t = u(e, _, h, x.length, y);
      return t ? n((x[t.string] ?? 40) + S + t.fret, C) : ``;
    },
    T = v ? (y ? f.bassTopLow : f.bass) : y ? (_ ? f.topLowShift : f.topLow) : _ ? f.low : f.high;
  return o(`div`, {
    class: `solo`,
    children: [
      o(`p`, {
        class: `sr-only`,
        children: [
          l(
            `Solo keys: each keyboard row is a string, each column a fret from {from} to {to}. The number row plays the {string} string.`,
            { from: h, to: h + 9, string: p(T[0]) },
          ),
          v
            ? ``
            : y
              ? ` ` + l(`Hold Shift for the high strings.`)
              : ` ` + l(`Hold Shift for the low strings.`),
        ],
      }),
      o(`div`, {
        ref: b,
        class: `only-keys`,
        role: `group`,
        'aria-label': l(`Solo keyboard`),
        children: [
          o(`div`, {
            class: `solo-row solo-row--head`,
            children: [
              o(`span`, {}),
              Array.from({ length: 10 }, (e, t) => o(`span`, { children: h + t }, t)),
            ],
          }),
          s.map((e, t) =>
            o(
              `div`,
              {
                class: `solo-row`,
                style: { '--row': t },
                children: e.map((n) =>
                  o(
                    `button`,
                    {
                      type: `button`,
                      class: `solo-cap`,
                      'data-code': n.code,
                      'aria-label': l(`{key}: {note}, {string} string`, {
                        key: n.legend,
                        note: w(n.code),
                        string: p(T[t]),
                      }),
                      title: l(`{string} string · fret {fret}`, {
                        string: p(T[t]),
                        fret: h + e.indexOf(n),
                      }),
                      ...g(n.code, n.legend.toLowerCase()),
                      children: [
                        o(`span`, { class: `solo-key`, children: n.legend }),
                        o(`b`, { class: `solo-note`, children: w(n.code) }),
                      ],
                    },
                    n.code,
                  ),
                ),
              },
              t,
            ),
          ),
        ],
      }),
      o(d, {
        class: `solo-touch only-touch`,
        heading: l(`Try a note`),
        icon: `music`,
        compact: !0,
        children: l(`Tap a string at a fret on the guitar.`),
      }),
      !m.value &&
        o(d, {
          class: `solo-tips only-keys`,
          heading: l(`Add some expression`),
          icon: `keys`,
          compact: !0,
          onDismiss: () => {
            m.value = !0;
          },
          children: v
            ? c(`While a note rings, hold {up} to bend`, {
                up: o(`kbd`, { 'aria-label': l(`Up arrow`), children: `↑` }),
              })
            : c(`While a note rings, hold {up} to bend, {down} for vibrato`, {
                up: o(`kbd`, { 'aria-label': l(`Up arrow`), children: `↑` }),
                down: o(`kbd`, { 'aria-label': l(`Down arrow`), children: `↓` }),
              }),
        }),
    ],
  });
}
export { _ as default };
