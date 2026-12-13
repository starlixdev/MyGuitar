const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      'assets/guideFold-f2pyqokx.js',
      'assets/signals-CSqnLZAQ.js',
      'assets/i18n-S-B_ADX3.js',
      'assets/rolldown-runtime-DK3Fl9T5.js',
      'assets/analytics-BOt-bZiq.js',
      'assets/early-F-7VY4IS.js',
      'assets/guideFold-DNBQiBjv.css',
    ]),
) => i.map((i) => d[i]);
import { a as e, o as t, r as n } from './signals-CSqnLZAQ.js';
import { t as r } from './msg-Dfvzj6n2.js';
import { c as i } from './analytics-BOt-bZiq.js';
import {
  C as a,
  a as o,
  h as s,
  n as c,
  o as l,
  r as u,
  s as d,
  v as f,
  w as ee,
} from './register-BTPuKY8-.js';
import { d as p, i as m, l as h, n as g, s as _ } from './preact-DQLwzdTU.js';
import { t as v } from './acoustic-art-BB5Lb9jE.js';
import { n as y } from './brand-kbYwbHc1.js';
import { a as te, n as b, o as x, t as S } from './link-BcVYThMr.js';
import { a as C, c as w, l as T, o as E, u as D } from './i18n-S-B_ADX3.js';
import { g as O } from './icons-YXUXUp2S.js';
function k() {
  let e = w();
  return e.length < 2
    ? null
    : g(`label`, {
        class: `mm-lang`,
        title: D(`Language · For the whole app`),
        onClick: (e) => e.stopPropagation(),
        children: [
          g(`span`, {
            class: `mm-ico`,
            children: g(O, {
              children: [
                g(`circle`, { cx: `12`, cy: `12`, r: `9` }),
                g(`path`, { d: `M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18` }),
              ],
            }),
          }),
          g(`span`, { class: `mm-lang-label`, children: D(`Language`) }),
          g(`select`, {
            class: `sel`,
            'aria-label': D(`Language`),
            value: E.value,
            onChange: (e) => void T(e.currentTarget.value, !0),
            children: e.map((e) => g(`option`, { value: e, lang: e, children: C(e) }, e)),
          }),
        ],
      });
}
var A = {
    account: g(p, {
      children: [
        g(`circle`, { cx: `12`, cy: `8`, r: `4` }),
        g(`path`, { d: `M4 21a8 8 0 0 1 16 0` }),
      ],
    }),
    logout: g(`path`, { d: `M10 4H5v16h5m-1-8h12m-5-5 5 5-5 5` }),
    songs: g(p, {
      children: [
        g(`path`, { d: `M9 18V5l11-2v13` }),
        g(`circle`, { cx: `6`, cy: `18`, r: `3` }),
        g(`circle`, { cx: `17`, cy: `16`, r: `3` }),
      ],
    }),
    settings: g(p, {
      children: [
        g(`path`, { d: `M4 7h16M4 17h16` }),
        g(`circle`, { cx: `9`, cy: `7`, r: `3` }),
        g(`circle`, { cx: `15`, cy: `17`, r: `3` }),
      ],
    }),
    help: g(p, {
      children: [
        g(`circle`, { cx: `12`, cy: `12`, r: `9` }),
        g(`path`, { d: `M12 11v6m0-10h.01` }),
      ],
    }),
    feedback: g(p, {
      children: [
        g(`path`, { d: `M21 11a8 8 0 0 1-8 8H7l-4 3V6a3 3 0 0 1 3-3h7a8 8 0 0 1 8 8Z` }),
        g(`path`, { d: `M7 8h9M7 12h6` }),
      ],
    }),
    hub: g(p, {
      children: [
        g(`path`, { d: `M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3Z` }),
        g(`path`, { d: `M5 17a3 3 0 0 1 3-3h11` }),
      ],
    }),
    chords: g(p, {
      children: [
        g(`rect`, { x: `3`, y: `3`, width: `18`, height: `18`, rx: `3` }),
        g(`path`, { d: `M9 3v18m6-18v18M3 9h18M3 15h18` }),
      ],
    }),
    tuner: g(`path`, { d: `M7 3v7a5 5 0 0 0 10 0V3M12 15v6` }),
    install: g(p, {
      children: [g(`path`, { d: `M12 4v11m-5-5 5 5 5-5` }), g(`path`, { d: `M5 20h14` })],
    }),
  },
  j = [
    { id: `play`, label: r(`Play`), items: [{ id: `songs`, label: r(`Songs & recordings`) }] },
    {
      id: `setup`,
      label: r(`Help & setup`),
      items: [
        { id: `settings`, label: r(`Settings`) },
        { id: `help`, label: r(`Quick tour & help`) },
        { id: `feedback`, label: r(`Feedback`) },
      ],
    },
  ],
  ne = [
    ...(y.accounts
      ? [{ href: `/requests/`, icon: `feedback`, label: r(`Song request wall`) }]
      : []),
    { href: `/songs/`, icon: `hub`, label: r(`Easy guitar songs`) },
    { href: `/guitar-chords/`, icon: `chords`, label: r(`Guitar chord chart`) },
    { href: `/guitar-tuner/`, icon: `tuner`, label: r(`Guitar tuner`) },
    { href: `/ukulele-tuner/`, icon: `tuner`, label: r(`Ukulele tuner`) },
  ],
  M = ({ name: e }) => g(`span`, { class: `mm-ico`, children: g(O, { children: A[e] }) });
function re() {
  let [e, t] = _(null),
    [n, r] = _(!1),
    [i, a] = _(!1);
  return (
    h(() => {
      let e = !0,
        n = x.peek();
      return (
        b(`get-session`)
          .then((r) => {
            e && r?.user && t(n);
          })
          .catch(() => {}),
        () => {
          e = !1;
        }
      );
    }, []),
    e === x.value
      ? g(p, {
          children: [
            g(`button`, {
              type: `button`,
              disabled: n,
              onClick: async (e) => {
                let t = e.currentTarget.parentElement?.querySelector(`a`);
                (r(!0), a(!1));
                try {
                  (await te(),
                    t?.getClientRects().length &&
                      document.activeElement === document.body &&
                      t.focus());
                } catch {
                  a(!0);
                } finally {
                  r(!1);
                }
              },
              children: [g(M, { name: `logout` }), D(`Log out`)],
            }),
            i && g(`span`, { role: `alert`, children: D(`Could not log out. Please try again.`) }),
          ],
        })
      : null
  );
}
function N({ idPrefix: e, open: t, store: n, dismiss: r }) {
  return g(p, {
    children: [
      y.accounts &&
        g(`div`, {
          class: `mm-group mm-group--account`,
          role: `group`,
          'aria-labelledby': `${e}-account`,
          children: [
            g(`p`, { class: `mm-head`, id: `${e}-account`, children: D(`Account`) }),
            g(`a`, {
              href: S(location.pathname + location.search + location.hash),
              children: [g(M, { name: `account` }), D(`Your account`)],
            }),
            g(`a`, {
              href:
                `/MyGuitar/?library=1` + (E.value === `en` ? `` : `&lang=` + encodeURIComponent(E.value)),
              onClick: (e) => {
                !n ||
                  e.metaKey ||
                  e.ctrlKey ||
                  e.altKey ||
                  e.shiftKey ||
                  (e.preventDefault(),
                  r?.(),
                  (n.showLibrary.value = !1),
                  (f.value = `mine`),
                  s(n, `songs`));
              },
              children: [g(M, { name: `songs` }), D(`My Library`)],
            }),
            t && g(re, {}),
          ],
        }),
      g(`div`, {
        class: `mm-group mm-group--pages`,
        role: `group`,
        'aria-labelledby': `${e}-pages`,
        children: [
          g(`p`, { class: `mm-head`, id: `${e}-pages`, children: D(`More pages`) }),
          ne.map((e) =>
            g(
              `a`,
              {
                href: e.href,
                children: [
                  g(M, { name: e.icon }),
                  D(e.label),
                  g(`svg`, {
                    class: `mm-out`,
                    viewBox: `0 0 24 24`,
                    'aria-hidden': `true`,
                    children: g(`path`, { d: `M7 17 17 7M9 7h8v8` }),
                  }),
                ],
              },
              e.href,
            ),
          ),
        ],
      }),
    ],
  });
}
function P({ store: e, idPrefix: t = `mm`, mobile: n = !1, playExtra: r, onExplore: i }) {
  let a = m(null),
    [o, l] = _(!1);
  return (
    h(() => {
      let e = (e) => {
        a.current && !a.current.contains(e.target) && (a.current.open = !1);
      };
      return (
        document.addEventListener(`pointerdown`, e),
        () => document.removeEventListener(`pointerdown`, e)
      );
    }, []),
    g(`details`, {
      class: `main-menu`,
      ref: a,
      onToggle: (e) => l(e.currentTarget.open),
      onKeyDown: (e) => {
        e.key === `Escape` &&
          (e.preventDefault(),
          e.stopPropagation(),
          a.current && ((a.current.open = !1), a.current.querySelector(`summary`)?.focus()));
      },
      children: [
        g(`summary`, {
          class: `btn btn--icon`,
          'aria-label': D(`Main menu`),
          title: D(`Main menu`),
          children: g(O, { children: g(`path`, { d: `M4 6h16M4 12h16M4 18h16` }) }),
        }),
        g(`nav`, {
          class: `main-menu-list`,
          'aria-label': D(`Main navigation`),
          children: [
            j.map((o) =>
              g(
                `div`,
                {
                  class: `mm-group mm-group--${o.id}`,
                  role: `group`,
                  'aria-labelledby': `${t}-${o.id}`,
                  children: [
                    g(`p`, { class: `mm-head`, id: `${t}-${o.id}`, children: D(o.label) }),
                    o.items
                      .filter((e) => !n || e.id !== `settings`)
                      .map((t) =>
                        e
                          ? g(
                              `button`,
                              {
                                type: `button`,
                                onClick: (n) => {
                                  a.current && (a.current.open = !1);
                                  let r = a.current?.querySelector(`summary`);
                                  s(
                                    e,
                                    t.id,
                                    r ? { opener: r, viaKeyboard: n.detail === 0 } : void 0,
                                  );
                                },
                                children: [g(M, { name: t.id }), D(t.label)],
                              },
                              t.id,
                            )
                          : g(
                              `a`,
                              {
                                href: `/MyGuitar/?panel=` + t.id,
                                children: [g(M, { name: t.id }), D(t.label)],
                              },
                              t.id,
                            ),
                      ),
                    o.id === `play` && r,
                    o.id === `setup` &&
                      i &&
                      g(`button`, {
                        type: `button`,
                        onClick: () => {
                          (a.current && (a.current.open = !1), i());
                        },
                        children: [g(M, { name: `hub` }), D(`Explore & learn`)],
                      }),
                    o.id === `setup` &&
                      c.value &&
                      g(`button`, {
                        type: `button`,
                        onClick: () => {
                          (a.current && (a.current.open = !1), u(`menu`));
                        },
                        children: [g(M, { name: `install` }), D(`Install app`)],
                      }),
                  ],
                },
                o.id,
              ),
            ),
            g(N, {
              idPrefix: t,
              open: o,
              store: e,
              dismiss: () => {
                a.current && (a.current.open = !1);
              },
            }),
            g(`div`, { class: `mm-group mm-group--lang`, children: g(k, {}) }),
          ],
        }),
      ],
    })
  );
}
function F(e, t, n, r, i, a) {
  let o = Math.min(Math.max(12, e.left), r - t - 12),
    s = e.bottom + 8 + n <= i - 8;
  if (a && !s && e.top - 8 - n < 8) {
    let a = e.right + 8 + t <= r - 12 ? e.right + 8 : e.left - 8 - t >= 12 ? e.left - 8 - t : null;
    if (a !== null) return { left: a, top: Math.max(8, Math.min(e.top, i - n - 8)) };
    let s = i - e.bottom - 16,
      c = e.top - 16,
      l = s >= c;
    return { left: o, top: l ? e.bottom + 8 : 8, maxHeight: Math.max(0, l ? s : c) };
  }
  return { left: o, top: s ? e.bottom + 8 : Math.max(8, e.top - 8 - n) };
}
function I(e, t, n, r) {
  let i = () => {
    let i = e.current,
      a = t.current;
    if (!i || !a || !n) return;
    let o = r ? (i.closest(r.anchorSelector) ?? i) : i,
      s = [
        o.getBoundingClientRect(),
        ...(r?.include
          ? [...o.querySelectorAll(r.include)]
              .map((e) => e.getBoundingClientRect())
              .filter((e) => e.width && e.height)
          : []),
      ],
      c = {
        left: Math.min(...s.map((e) => e.left)),
        right: Math.max(...s.map((e) => e.right)),
        top: Math.min(...s.map((e) => e.top)),
        bottom: Math.max(...s.map((e) => e.bottom)),
      },
      l = a.currentCSSZoom || 1;
    r && (a.style.maxHeight = `${(window.innerHeight - 24) / l}px`);
    let u = F(c, a.offsetWidth * l, a.offsetHeight * l, window.innerWidth, window.innerHeight, !!r);
    (u.maxHeight !== void 0 && (a.style.maxHeight = `${u.maxHeight / l}px`),
      (a.style.left = `${Math.round(u.left / l)}px`),
      (a.style.top = `${Math.round(u.top / l)}px`));
  };
  h(() => {
    i();
    let n = 0,
      a = () => {
        (cancelAnimationFrame(n), (n = requestAnimationFrame(i)));
      },
      o = new ResizeObserver(a);
    if ((t.current && o.observe(t.current), r && e.current)) {
      let t = e.current.closest(r.anchorSelector) ?? e.current;
      (o.observe(t), r.include && t.querySelectorAll(r.include).forEach((e) => o.observe(e)));
    }
    return (
      window.addEventListener(`resize`, a),
      () => {
        (o.disconnect(), cancelAnimationFrame(n), window.removeEventListener(`resize`, a));
      }
    );
  });
}
var L = `(pointer: coarse)`;
function R(n) {
  let r = n(a),
    i = n(ee),
    o = n(`(orientation: landscape)`),
    s = n(L),
    c = t(r.matches),
    l = t(i.matches),
    u = t(o.matches),
    d = t(s.matches),
    f = () =>
      e(() => {
        ((c.value = r.matches),
          (l.value = i.matches),
          (u.value = o.matches),
          (d.value = s.matches));
      });
  return (
    r.addEventListener(`change`, f),
    i.addEventListener(`change`, f),
    o.addEventListener(`change`, f),
    s.addEventListener(`change`, f),
    {
      mobile: c,
      tablet: l,
      landscape: u,
      coarse: d,
      dispose: () => {
        (r.removeEventListener(`change`, f),
          i.removeEventListener(`change`, f),
          o.removeEventListener(`change`, f),
          s.removeEventListener(`change`, f));
      },
    }
  );
}
var z = R(
    typeof window > `u`
      ? () => ({ matches: !1, addEventListener() {}, removeEventListener() {} })
      : window.matchMedia.bind(window),
  ),
  B = z.mobile,
  V = z.tablet,
  H = z.landscape,
  U = () => B.value,
  W = () => V.value,
  G = () => V.value && z.coarse.value,
  K = t(null),
  q = t(!1),
  J = null,
  Y = !1;
function X(e, t) {
  (e && !q.peek() && (J = t ?? document.activeElement),
    e &&
      !Y &&
      ((Y = !0),
      i(
        async () => {
          let { startGuideFold: e } = await import(`./guideFold-f2pyqokx.js`);
          return { startGuideFold: e };
        },
        __vite__mapDeps([0, 1, 2, 3, 4, 5, 6]),
      ).then(
        ({ startGuideFold: e }) => e(),
        () => {
          Y = !1;
        },
      )),
    (q.value = e),
    document.documentElement.toggleAttribute(`data-mobile-reading`, e),
    window.scrollTo({ top: 0, behavior: `instant` }),
    e ||
      requestAnimationFrame(() => {
        !q.peek() && J?.isConnected && J.focus({ preventScroll: !0 });
      }));
}
function ie() {
  return B.value && q.value
    ? g(`button`, {
        class: `btn mobile-reading-back`,
        onClick: () => {
          (X(!1),
            /^#(guide-|song-|version-)/.test(location.hash) &&
              history.replaceState(history.state, ``, location.pathname + location.search));
        },
        children: D(`Back to the guitar`),
      })
    : null;
}
function ae(e) {
  n(() => {
    (document.documentElement.toggleAttribute(`data-mobile-play`, B.value),
      B.value || ((K.value = null), q.peek() && X(!1)));
  });
  let t = () => {
    if (!B.peek()) return;
    let e = location.hash;
    /^#(guide-|song-|version-)/.test(e)
      ? (X(!0),
        requestAnimationFrame(() => {
          let t = document.getElementById(e.slice(1));
          (t?.scrollIntoView(), t && ((t.tabIndex = -1), t.focus({ preventScroll: !0 })));
        }))
      : (!e || e === `#`) && q.peek() && X(!1);
  };
  (window.addEventListener(`hashchange`, t),
    t(),
    document.addEventListener(`keydown`, (e) => {
      q.peek() && e.stopPropagation();
    }),
    n(() => {
      B.value && e.playMode.value === `solo` && (e.playMode.value = `chord`);
    }),
    n(() => {
      B.value && e.songMode.value === `practice` && (e.songMode.value = `play`);
    }));
}
function Z(e, t, n = `single`) {
  if (e === `electric` && n === `humbucker`) return `/MyGuitar/guitar/electric-humbucker-320.${t}?v=${o}`;
  let r = e === `acoustic` ? v : e === `nylon` ? d : e === `electric` ? l : ``;
  return `/MyGuitar/guitar/${e}${e === `acoustic` || e === `nylon` ? `-rebuilt` : ``}-320.${t}${r ? `?v=${r}` : ``}`;
}
function Q({ id: e, guitar: t = `single` }) {
  return g(`picture`, {
    'data-instrument': e,
    'data-guitar': e === `electric` ? t : void 0,
    children: [
      g(`source`, { srcSet: Z(e, `avif`, t), type: `image/avif` }),
      g(`img`, { src: Z(e, `webp`, t), width: `100`, height: `34`, alt: `` }),
    ],
  });
}
var $ = [
    {
      value: `acoustic`,
      instrument: `acoustic`,
      label: r(`Acoustic`),
      title: r(`Steel-string acoustic · Bright, for strumming and picking`),
    },
    {
      value: `nylon`,
      instrument: `nylon`,
      label: r(`Classic`),
      title: r(`Classic guitar · Nylon strings, warm and soft`),
    },
    {
      value: `electric`,
      instrument: `electric`,
      guitar: `single`,
      label: r(`Electric`),
      sub: r(`Single-coil`),
      title: r(`Electric single-coil · Bright and clear`),
    },
    {
      value: `electric-hb`,
      instrument: `electric`,
      guitar: `humbucker`,
      label: r(`Electric`),
      sub: r(`Humbucker`),
      title: r(`Electric humbucker · Thick and warm, for rock`),
    },
    {
      value: `bass`,
      instrument: `bass`,
      label: r(`Bass`),
      title: r(`Electric bass · The keys play root notes`),
    },
  ],
  oe = $.map((e) => ({
    value: e.value,
    label: e.sub ?? e.label,
    title: e.title,
    icon: g(Q, { id: e.instrument, guitar: e.guitar }),
  }));
export {
  k as _,
  ae as a,
  U as c,
  H as d,
  B as f,
  N as g,
  P as h,
  ie as i,
  W as l,
  I as m,
  oe as n,
  X as o,
  V as p,
  Q as r,
  K as s,
  $ as t,
  G as u,
};
