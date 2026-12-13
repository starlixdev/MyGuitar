var e = (function () {
    let e = typeof document < `u` && document.createElement(`link`).relList;
    return e && e.supports && e.supports(`modulepreload`) ? `modulepreload` : `preload`;
  })(),
  t = function (e) {
    return "/MyGuitar/" + e;
  },
  n = {},
  r = function (r, i, a) {
    let o = Promise.resolve();
    if (i && i.length > 0) {
      let r = document.getElementsByTagName(`link`),
        s = document.querySelector(`meta[property=csp-nonce]`),
        c = s?.nonce || s?.getAttribute(`nonce`);
      function l(e) {
        return Promise.all(
          e.map((e) =>
            Promise.resolve(e).then(
              (e) => ({ status: `fulfilled`, value: e }),
              (e) => ({ status: `rejected`, reason: e }),
            ),
          ),
        );
      }
      function u(e) {
        return import.meta.resolve ? import.meta.resolve(e) : new URL(e, import.meta.url).href;
      }
      o = l(
        i
          .map((i) => {
            if (((i = t(i, a)), (i = u(i)), i in n)) return;
            n[i] = !0;
            let o = i.endsWith(`.css`);
            for (let e = r.length - 1; e >= 0; e--) {
              let t = r[e];
              if (t.href === i && (!o || t.rel === `stylesheet`)) return;
            }
            let s = document.createElement(`link`);
            if (
              ((s.rel = o ? `stylesheet` : e),
              o || (s.as = `script`),
              (s.crossOrigin = ``),
              (s.href = i),
              c && s.setAttribute(`nonce`, c),
              document.head.appendChild(s),
              o)
            )
              return new Promise((e, t) => {
                (s.addEventListener(`load`, e),
                  s.addEventListener(`error`, () => t(Error(`Unable to preload CSS for ${i}`))));
              });
          })
          .filter((e) => e !== void 0),
      );
    }
    function s(e) {
      let t = new Event(`vite:preloadError`, { cancelable: !0 });
      if (((t.payload = e), window.dispatchEvent(t), !t.defaultPrevented)) throw e;
    }
    return o.then((e) => {
      for (let t of e || []) t.status === `rejected` && s(t.reason);
      return r().catch(s);
    });
  },
  i = !1,
  a = `G-QZE6PR2Z84`,
  o = `gs-analytics-off`,
  s =
    `AT.BE.BG.HR.CY.CZ.DK.EE.FI.FR.DE.GR.HU.IE.IT.LV.LT.LU.MT.NL.PL.PT.RO.SK.SI.ES.SE.IS.LI.NO.GB.CH`.split(
      `.`,
    ),
  c = [
    [30, `30s`],
    [120, `2m`],
    [300, `5m`],
    [900, `15m`],
    [1800, `30m`],
  ],
  l = { strum: [1, 25, 100, 500], note: [1, 50, 250, 1e3] },
  u = 5,
  d = 3e4,
  f = !1,
  p = null,
  m,
  h = new Set(),
  g = { strum: 0, note: 0 },
  _ = `mouse`,
  v = -1 / 0;
function y(e) {
  return e.startsWith(`/songs/`)
    ? `song`
    : e.startsWith(`/guitar-chords/`)
      ? `chord`
      : /^\/(guitar|bass|ukulele)-tuner(\/|$)/.test(e)
        ? `tuner`
        : /^\/requests(\/|$)/.test(e)
          ? `requests`
          : /^\/account(\/|$)/.test(e)
            ? `account`
            : `play`;
}
function b(e, t) {
  return c.filter(([n]) => e < n && t >= n).map(([, e]) => e);
}
function x(e) {
  return e.replace(/-/g, `_`);
}
function S() {
  return matchMedia(`(display-mode: standalone)`).matches || navigator.standalone === !0;
}
function C(e, t) {
  let n = new URL(t).hostname.replace(/^www\./, ``);
  return e.replace(/^www\./, ``) === n;
}
function w(e, t) {
  if (!e) return `direct`;
  let n;
  try {
    let t = new URL(e);
    n = t.hostname || t.protocol.replace(/:$/, ``);
  } catch {
    return `unknown`;
  }
  return C(n, t) ? null : n.replace(/^www\./, ``).slice(0, 100);
}
function T() {
  try {
    let e = new URLSearchParams(location.search).get(`analytics`);
    return (
      e === `off` ? localStorage.setItem(o, `1`) : e === `on` && localStorage.removeItem(o),
      localStorage.getItem(o) === `1`
    );
  } catch {
    return !1;
  }
}
function E() {
  v = performance.now();
}
function D(e) {
  (E(), (_ = e.type === `keydown` ? `keyboard` : e.pointerType || `mouse`));
}
function O() {
  return p !== null;
}
function k() {
  return performance.now() - v <= d;
}
function A(e, t = {}) {
  p?.(e, t);
}
function j(e, t = {}, n = e) {
  p && !h.has(n) && (h.add(n), p(e, t));
}
function M(e) {
  if (!p) return;
  let t = ++g[e];
  l[e].includes(t) && p(`${e}-${t}`, { input: _, ...m?.() });
}
function N(e) {
  let { strum: t, pluck: n } = e;
  ((e.strum = (e) => {
    (t(e), M(e.strings?.length === 1 ? `note` : `strum`));
  }),
    (e.pluck = (e, t, r) => {
      (n(e, t, r), M(`note`));
    }));
}
function P(e = {}) {
  if (f || typeof window > `u`) return;
  f = !0;
  let t = new URLSearchParams(location.search),
    n = t.get(`consent`) === `ask`;
  if (!C(location.hostname, `https://guitoro.com`) || T()) return;
  let o = S(),
    s = F(a, { app_mode: o ? `app` : `browser` }),
    l = s?.gtag;
  m = e.props;
  let h = (e, t) => {
    if (!l) {
      console.info(`[analytics] ${x(e)}`, t);
      return;
    }
    l(`event`, x(e), t);
  };
  p = h;
  for (let e of [`pointerdown`, `keydown`, `wheel`])
    addEventListener(e, D, { capture: !0, passive: !0 });
  o && h(`app-open`, { area: y(location.pathname) });
  let g = w(document.referrer, `https://guitoro.com`),
    _ = o && g === `direct` ? `installed-app` : g;
  if (_) {
    let e = t.get(`utm_source`);
    h(`visit-from`, { from: _, ...(e ? { utm: e.slice(0, 100) } : {}) });
  }
  Promise.resolve(e.after)
    .then(() => r(() => import(`./consentFlow-B-BJlm3t.js`), []))
    .then((t) => t.decide(s, n, i, e.text));
  let E = 0,
    O = setInterval(() => {
      if (document.visibilityState !== `visible` || (performance.now() - v > d && !e.busy?.()))
        return;
      let t = E;
      E += u;
      for (let e of b(t, E)) h(`engaged-${e}`, { area: y(location.pathname), ...m?.() });
      E >= c[c.length - 1][0] && clearInterval(O);
    }, u * 1e3);
}
function F(e, t) {
  let n = window,
    r = (n.dataLayer ??= []),
    i = function () {
      return arguments;
    },
    a = (n.gtag ??= function () {
      r.push(arguments);
    });
  (a(`consent`, `default`, {
    analytics_storage: `granted`,
    ad_storage: `denied`,
    ad_user_data: `denied`,
    ad_personalization: `denied`,
  }),
    a(`consent`, `default`, { analytics_storage: `denied`, region: s }));
  let o = r.length,
    c = !1;
  return (
    a(`set`, `user_properties`, t),
    a(`js`, new Date()),
    a(`config`, e, { allow_google_signals: !1, allow_ad_personalization_signals: !1 }),
    {
      gtag: a,
      grant: () => {
        let e = [`consent`, `update`, { analytics_storage: `granted` }];
        c ? a(...e) : r.splice(o, 0, i(...e));
      },
      load: () => {
        if (c) return;
        c = !0;
        let t = document.createElement(`script`);
        ((t.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(e)}`),
          (t.async = !0),
          document.head.append(t));
      },
    }
  );
}
export { P as a, r as c, k as i, N as n, A as o, E as r, j as s, O as t };
