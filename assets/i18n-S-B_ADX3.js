const pagesPath = p => p.startsWith("/MyGuitar/") ? '/' + p.slice(10) : p;
import { t as e } from './rolldown-runtime-DK3Fl9T5.js';
import { a as t, o as n } from './signals-CSqnLZAQ.js';
import { c as r } from './analytics-BOt-bZiq.js';
import { n as i, r as a, t as o } from './early-F-7VY4IS.js';
var s = [`/electric-guitar/`, `/bass-guitar/`],
  c = (e) => (e === `electric` ? s[0] : e === `bass` ? s[1] : null),
  l = /^(?:\/([a-z]{2}(?:-[A-Za-z]{2,4})?))?(\/(?:electric|bass)-guitar\/)$/;
function u(e) { e = pagesPath(e);
  let t = l.exec(e);
  return t ? { code: t[1] ?? ``, page: t[2] } : null;
}
var d = (e) => l.test(pagesPath(e)),
  f = typeof location < `u` ? location.pathname : `/`,
  p = `guide:swap`;
function m() {
  document.dispatchEvent(new Event(p));
}
var h = e({
    LOCALES: () => x,
    PSEUDO: () => g,
    PSEUDO_RTL: () => _,
    SOURCE_LOCALE: () => `en`,
    applyLocale: () => H,
    homePath: () => R,
    initI18n: () => q,
    isRtl: () => I,
    languageName: () => B,
    locale: () => S,
    localeFromPath: () => z,
    pickerLocales: () => V,
    pseudo: () => E,
    resolveLocale: () => L,
    setLocale: () => W,
    t: () => O,
    tLabels: () => P,
    tn: () => M,
    tx: () => N,
  }),
  g = `en-XA`,
  _ = `ar-XB`,
  v = `vg-lang`,
  y = Object.assign({
    './locales/ar.json': () => r(() => import(`./ar-BW9aV0Lt.js`).then((e) => e.default), []),
    './locales/cs.json': () => r(() => import(`./cs-gJf2uzyQ.js`).then((e) => e.default), []),
    './locales/da.json': () => r(() => import(`./da-MhyejoUT.js`).then((e) => e.default), []),
    './locales/de.json': () => r(() => import(`./de-DNCQCXXr.js`).then((e) => e.default), []),
    './locales/es.json': () => r(() => import(`./es-By8_hT1U.js`).then((e) => e.default), []),
    './locales/fr.json': () => r(() => import(`./fr-Db4-SaFy.js`).then((e) => e.default), []),
    './locales/he.json': () => r(() => import(`./he-Cn5erh6Q.js`).then((e) => e.default), []),
    './locales/id.json': () => r(() => import(`./id-CTVUxfJN.js`).then((e) => e.default), []),
    './locales/it.json': () => r(() => import(`./it-B2AuOTyl.js`).then((e) => e.default), []),
    './locales/ja.json': () => r(() => import(`./ja-DFpZ_rVF.js`).then((e) => e.default), []),
    './locales/ko.json': () => r(() => import(`./ko-DHxOADoT.js`).then((e) => e.default), []),
    './locales/nl.json': () => r(() => import(`./nl-BMLq579L.js`).then((e) => e.default), []),
    './locales/pl.json': () => r(() => import(`./pl-w-8OrJg7.js`).then((e) => e.default), []),
    './locales/pt-BR.json': () => r(() => import(`./pt-BR-DRY74TO1.js`).then((e) => e.default), []),
    './locales/ru.json': () => r(() => import(`./ru-BtxZ3RA_.js`).then((e) => e.default), []),
    './locales/sv.json': () => r(() => import(`./sv-LXAU8vAh.js`).then((e) => e.default), []),
    './locales/th.json': () => r(() => import(`./th-CMeYk0zI.js`).then((e) => e.default), []),
    './locales/tr.json': () => r(() => import(`./tr-DQ85FvZc.js`).then((e) => e.default), []),
    './locales/uk.json': () => r(() => import(`./uk-DCglwRZs.js`).then((e) => e.default), []),
    './locales/vi.json': () => r(() => import(`./vi-BxW2j477.js`).then((e) => e.default), []),
    './locales/zh-CN.json': () => r(() => import(`./zh-CN-B2o_P0_4.js`).then((e) => e.default), []),
    './locales/zh-TW.json': () => r(() => import(`./zh-TW-DBvUrnbM.js`).then((e) => e.default), []),
  }),
  b = (e) => y[`./locales/${e}.json`],
  x = [
    `en`,
    ...Object.keys(y)
      .map((e) => e.slice(10, -5))
      .sort(),
  ],
  S = n(`en`),
  C = n({}),
  w = `abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ`,
  T = [...`ȧƀƈḓḗƒɠħīĵķŀḿƞǿƥɋřşŧŭṽẇẋẏẑȦƁƇḒḖƑƓĦĪĴĶĿḾȠǾƤɊŘŞŦŬṼẆẊẎẐ`];
function E(e) {
  return `[${e.replace(/\{\w+\}|[a-zA-Z]/g, (e) => (e.length > 1 ? e : (T[w.indexOf(e)] ?? e)))}${`~`.repeat(Math.ceil(e.length * 0.3))}]`;
}
var D = (e) => e === `en-XA` || e === `ar-XB`;
function O(e, t) {
  let n = C.value[e],
    r = typeof n == `string` && n ? n : o(e);
  return i(D(S.value) ? E(r) : r, t);
}
var k,
  A = ``;
function j(e) {
  return (
    A !== S.value && ((A = S.value), (k = new Intl.PluralRules(D(A) ? `en` : A))),
    k.select(e)
  );
}
function M(e, t, n, r) {
  let a = C.value[n],
    o = typeof a == `object` ? a[j(e)] || a.other : void 0;
  return ((o ||= e === 1 ? t : n), D(S.value) && (o = E(o)), i(o, { n: e, ...r }));
}
function N(e, t) {
  let n = [];
  for (let r of O(e).split(/(\{\w+\})/)) {
    let e = /^\{(\w+)\}$/.exec(r)?.[1],
      i = e !== void 0 && e in t ? t[e] : r;
    i !== `` && n.push(typeof i == `number` ? String(i) : i);
  }
  return n;
}
a(O);
var P = (e) =>
    e.map((e) =>
      e.title === void 0
        ? { ...e, label: O(e.label) }
        : { ...e, label: O(e.label), title: O(e.title) },
    ),
  F = /^(ar|arc|ckb|dv|fa|he|iw|ps|sd|ug|ur|yi)(-|$)/i,
  I = (e) => F.test(e);
function L(e, t, n, r, i = !1) {
  let a = (t) => {
      if (!t) return;
      let n = t.toLowerCase().replace(/^iw\b/, `he`);
      if (n === `pseudo` || n === `en-xa`) return g;
      if (n === `pseudo-rtl` || n === `ar-xb`) return _;
      let r = n.split(`-`)[0];
      return (
        e.find((e) => e.toLowerCase() === n) ??
        e.find((e) => e.toLowerCase() === r) ??
        e.find((e) => e.toLowerCase().split(`-`)[0] === r)
      );
    },
    o = a(n);
  return a(t) ?? (o && (i || !D(o)) ? o : void 0) ?? r.map(a).find((e) => e && !D(e)) ?? `en`;
}
var R = (e) => (e === `en` || D(e) ? "/MyGuitar/" : "/MyGuitar/" + e + '/');
function z(e, t) { t = pagesPath(t);
  let n = /^\/([^/]+)\/?$/.exec(t);
  if (!n) return;
  let r = n[1].toLowerCase();
  return e.find((e) => e !== `en` && e.toLowerCase() === r);
}
function B(e) {
  if (e === `en-XA`) return `Pseudo (accents)`;
  if (e === `ar-XB`) return `Pseudo (right to left)`;
  if (e === `zh-TW`) return `繁體中文`;
  if (e === `zh-CN`) return `简体中文`;
  if (e === `pt-BR`) return `Português`;
  try {
    let t = new Intl.DisplayNames([e], { type: `language` }).of(e) ?? e;
    return t.charAt(0).toLocaleUpperCase(e) + t.slice(1);
  } catch {
    return e;
  }
}
function V() {
  return D(S.value) ? [...x, S.value] : [...x];
}
function H(e, n) {
  if (
    (t(() => {
      ((C.value = n), (S.value = e));
    }),
    typeof document < `u`)
  ) {
    let t = document.documentElement;
    ((t.lang = e), (t.dir = I(e) ? `rtl` : `ltr`));
  }
}
var U = 0;
async function W(e, t = !1) {
  let n = ++U,
    r = b(e),
    i = {};
  if (r)
    try {
      i = await r();
    } catch {
      return;
    }
  if (n !== U) return;
  if ((H(e, i), !t)) {
    e !== `en` && !D(e) && typeof location < `u` && location.pathname === "/MyGuitar/" && G(R(e), `/`, n);
    return;
  }
  try {
    localStorage.setItem(v, e);
  } catch {}
  let a = typeof location < `u` ? u(location.pathname) : null;
  if (a) {
    let t = new URL(location.href);
    ((t.pathname = `${R(e).slice(0, -1)}${a.page}`),
      t.href !== location.href && (history.replaceState(history.state, ``, t), K(t.pathname, n)));
    return;
  }
  if (typeof location < `u` && (location.pathname === "/MyGuitar/" || z(x, location.pathname))) {
    let t = new URL(location.href);
    ((t.pathname = R(e)),
      t.href !== location.href &&
        (history.replaceState(history.state, ``, t), G(t.pathname, t.pathname, n)));
  }
}
async function G(e, t, n) {
  let r = document.getElementById(`guide-root`);
  if (r)
    try {
      let i = await fetch(e, { credentials: `same-origin`, headers: { Accept: `text/html` } });
      if (!i.ok) return;
      let a = new DOMParser()
        .parseFromString(await i.text(), `text/html`)
        .getElementById(`guide-root`);
      a && n === U && location.pathname === t && ((r.innerHTML = a.innerHTML), m());
    } catch {}
}
async function K(e, t) {
  try {
    let n = await fetch(e, { credentials: `same-origin`, headers: { Accept: `text/html` } });
    if (!n.ok) return;
    let r = new DOMParser().parseFromString(await n.text(), `text/html`).title;
    r && t === U && location.pathname === e && (document.title = r);
  } catch {}
}
function q() {
  let e = null;
  try {
    e = localStorage.getItem(v);
  } catch {}
  let t = z(x, location.pathname) ?? z(x, `/${u(location.pathname)?.code ?? ``}/`);
  if (t) return W(t, !0);
  if (location.pathname === "/MyGuitar/") return W(document.documentElement.lang || 'pt-BR');
  let n = new URLSearchParams(location.search).get(`lang`),
    r = navigator.languages ?? [navigator.language],
    i = L(x, n, e, r, !1);
  return i === `en` ? (H(i, {}), Promise.resolve()) : W(i);
}
export {
  c as _,
  B as a,
  V as c,
  P as d,
  M as f,
  f as g,
  m as h,
  q as i,
  W as l,
  p as m,
  R as n,
  S as o,
  N as p,
  h as r,
  z as s,
  x as t,
  O as u,
  d as v,
};
