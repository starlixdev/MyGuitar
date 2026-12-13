import { C as e, b as t, g as n } from './register-BTPuKY8-.js';
import { i as r, l as i, n as a, o } from './preact-DQLwzdTU.js';
import { Mt as s } from './main-BBPtJzU8.js';
import { u as c } from './i18n-S-B_ADX3.js';
import { g as l } from './lazy-DAs_55i4.js';
var u = e;
function d(e) {
  o(() => {
    if (s()) return;
    let t = window.matchMedia(u),
      n = () => {
        let n = e.current,
          r = document.getElementById(`footer-root`);
        if (!n) return;
        if (!t.matches || !r) {
          n.style.removeProperty(`--sheet-bottom`);
          return;
        }
        let i = Math.max(0, window.innerHeight - r.getBoundingClientRect().top);
        n.style.setProperty(`--sheet-bottom`, `${Math.round(i)}px`);
      };
    return (
      n(),
      window.addEventListener(`resize`, n),
      t.addEventListener(`change`, n),
      () => {
        (window.removeEventListener(`resize`, n), t.removeEventListener(`change`, n));
      }
    );
  }, []);
}
function f({ id: e, title: f, kind: p, onClose: m, actions: h, learning: g, children: _ }) {
  let v = r(null),
    y = r(null);
  return (
    d(v),
    o(() => {
      if (s() || ![`panel-songs`, `panel-rhythm`, `panel-library`, `panel-song-editor`].includes(e))
        return;
      let t = () => {
          let t = v.current,
            n = document.querySelector(`.stage-card`),
            r = document.getElementById(`pads-head-root`);
          if (!t || !n || !r) return;
          if (matchMedia(`(max-width: 767px), (max-height: 550px)`).matches) {
            delete t.dataset.sessionSheet;
            for (let e of [`top`, `height`, `max-height`]) t.style.removeProperty(e);
            return;
          }
          let i = n.getBoundingClientRect(),
            a = e === `panel-songs` || e === `panel-song-editor`,
            o = a ? document.getElementById(`footer-root`) : null,
            s = a
              ? o
                ? o.getBoundingClientRect().top - 8
                : i.bottom
              : r.getBoundingClientRect().top - 12,
            c = a ? i.top : i.top + 96;
          if ((s - c < 240 && (c = i.top + 8), e === `panel-rhythm` && s - c < 300)) {
            let e = document.getElementById(`footer-root`)?.getBoundingClientRect().top;
            e && (s = Math.max(s, Math.min(e - 8, c + 300)));
          }
          if (e === `panel-rhythm`) {
            let e = document.querySelector(`.playback-dock`)?.getBoundingClientRect();
            c = e && e.height > 0 ? e.bottom + 12 : i.top + 8;
            let n =
              document.getElementById(`footer-root`)?.getBoundingClientRect().top ??
              window.innerHeight;
            ((t.dataset.sessionSheet = ``),
              (t.style.top = `${c}px`),
              (t.style.height = `auto`),
              (t.style.maxHeight = `${Math.max(160, n - 8 - c)}px`));
            return;
          }
          let l = Math.max(160, s - c);
          ((t.dataset.sessionSheet = ``),
            (t.style.top = `${c}px`),
            (t.style.height = `${l}px`),
            (t.style.maxHeight = `${l}px`));
        },
        n = new ResizeObserver(t),
        r = document.querySelector(`.stage-card`);
      return (
        r && n.observe(r),
        t(),
        window.addEventListener(`resize`, t),
        () => {
          (n.disconnect(), window.removeEventListener(`resize`, t));
        }
      );
    }, [e]),
    o(() => {
      if (s() || (e !== `panel-sound` && e !== `panel-settings`)) return;
      let t = n(),
        r = () => {
          let e = v.current;
          if (!e) return;
          let n =
              t?.isConnected && !t.closest(`#topbar-root`) && !matchMedia(u).matches
                ? (t.closest(`.guitar-tools`) ?? t)
                : null,
            r = n?.getBoundingClientRect(),
            i = (e.offsetParent ?? document.documentElement).getBoundingClientRect();
          for (let t of [`--sheet-left`, `--sheet-right`, `--sheet-top`]) e.style.removeProperty(t);
          if (!n || !r || r.width === 0) {
            delete e.dataset.side;
            return;
          }
          let a = r.right < window.innerWidth / 2;
          if (n !== t) {
            let t = document
                .querySelector(`.guitar-toolbar .session-card`)
                ?.getBoundingClientRect(),
              n =
                t && t.height > 0 && t.left + t.right < window.innerWidth === a
                  ? t.bottom + 12
                  : r.top;
            e.style.setProperty(`--sheet-top`, `${Math.round(n - i.top)}px`);
          }
          a
            ? ((e.dataset.side = `left`),
              e.style.setProperty(`--sheet-left`, `${Math.round(r.right - i.left + 12)}px`))
            : ((e.dataset.side = `right`),
              e.style.setProperty(`--sheet-right`, `${Math.round(i.right - r.left + 12)}px`));
        };
      return (
        r(),
        window.addEventListener(`resize`, r),
        () => window.removeEventListener(`resize`, r)
      );
    }, [e]),
    i(() => {
      t() && y.current?.focus();
      let e = (e) => {
        e.key !== `Escape` ||
          e.defaultPrevented ||
          m(!!v.current?.contains(document.activeElement));
      };
      return (
        document.addEventListener(`keydown`, e),
        () => document.removeEventListener(`keydown`, e)
      );
    }, []),
    a(`section`, {
      ref: v,
      id: e,
      class: `sheet sheet--${p}`,
      role: `dialog`,
      'aria-modal': `false`,
      'aria-labelledby': `${e}-title`,
      children: [
        a(`div`, {
          class: `sheet-head`,
          children: [
            a(`h2`, { id: `${e}-title`, ref: y, tabIndex: -1, class: `sheet-title`, children: f }),
            h,
            a(`button`, {
              type: `button`,
              class: `btn btn--icon sheet-close`,
              'aria-label': c(`Close {title}`, { title: f }),
              title: c(`Close · Esc`),
              onClick: (e) => m(e.detail === 0),
              children: a(`span`, { 'aria-hidden': `true`, children: `×` }),
            }),
          ],
        }),
        g && a(l, {}),
        a(`div`, { class: `sheet-body`, children: _ }),
      ],
    })
  );
}
export { f as t };
