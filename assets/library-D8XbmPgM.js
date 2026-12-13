const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      'assets/library-C_Gm9zW1.js',
      'assets/signals-CSqnLZAQ.js',
      'assets/music-B3Lp4KF_.js',
      'assets/catalog-CrWjazFb.js',
      'assets/rolldown-runtime-DK3Fl9T5.js',
      'assets/msg-Dfvzj6n2.js',
      'assets/notes-B0u1JHH8.js',
      'assets/keys-BmcoUeIG.js',
      'assets/levels-D14XIcuv.js',
      'assets/i18n-S-B_ADX3.js',
      'assets/analytics-BOt-bZiq.js',
      'assets/early-F-7VY4IS.js',
      'assets/chordSymbol-BUnYjfCz.js',
      'assets/keySpellings-MW2UXGVx.js',
      'assets/timing-vFlwY-Gk.js',
      'assets/format-VBfQu45A.js',
      'assets/dist-Cm-Jdib2.js',
      'assets/bass-NOeVxJKt.js',
      'assets/accountSave-BDYbPueD.js',
      'assets/library-KCiM85ux.js',
    ]),
) => i.map((i) => d[i]);
import { o as e } from './signals-CSqnLZAQ.js';
import { t } from './msg-Dfvzj6n2.js';
import { c as n } from './analytics-BOt-bZiq.js';
import { t as r } from './link-BcVYThMr.js';
import { u as i } from './i18n-S-B_ADX3.js';
var a = e(0),
  o = `guitoro.library-save.v1`;
function s(e) {
  let t = e.searchParams.get(`librarySave`);
  if (!t) return null;
  try {
    let e = JSON.parse(sessionStorage.getItem(o) ?? `null`);
    return e?.nonce === t ? e : null;
  } catch {
    return null;
  }
}
function c(e) {
  let t = s(e);
  return t && (`recordingId` in t ? `recording` : t.save?.document.kind);
}
function l(e) {
  let t = crypto.randomUUID();
  sessionStorage.setItem(o, JSON.stringify({ nonce: t, ...e }));
  let n = y(),
    i = n.pathname + n.search + n.hash;
  (n.searchParams.set(`librarySave`, t), location.assign(r(i, n.pathname + n.search + n.hash)));
}
function u(e) {
  l({ recordingId: e });
}
async function d(e) {
  (await (
    await n(
      () => import(`./library-C_Gm9zW1.js`),
      __vite__mapDeps([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17]),
    )
  ).userSongsPersisted,
    l({ save: e }));
}
var f = {
    400: t(`This item contains invalid data.`),
    401: t(`Your sign-in ended. Sign in again to use My Library.`),
    403: t(`My Library only works on guitoro.com.`),
    404: t(`This item is no longer in My Library.`),
    405: t(`This item contains invalid data.`),
    409: t(`This item changed. Reopen it from My Library.`),
    410: t(`This item is no longer in My Library.`),
    413: t(`This item is too large to save.`),
    415: t(`This file format is unsupported.`),
    422: t(`My Library is full. Remove an item to make room.`),
  },
  p = class extends Error {
    status;
    get retryable() {
      return !(this.status in f);
    }
    constructor(e) {
      (super(i(f[e] ?? t(`Could not reach Guitoro. Please try again.`))), (this.status = e));
    }
  };
async function m(e, t) {
  let n = await fetch(e, { credentials: `same-origin`, cache: `no-store`, ...t });
  if (!n.ok) throw new p(n.status);
  return n.json();
}
var h = (e, t) => `/MyGuitar/api/library/` + e + `/` + t,
  g = () => m(`/MyGuitar/api/library`),
  _ = (e) => m(h(e.kind, e.id));
async function v(e) {
  (await m(h(e.kind, e.id), { method: `DELETE`, headers: { 'If-Match': e.revision } }), a.value++);
}
function y() {
  let e = new URL(location.href);
  return (e.searchParams.delete(`librarySave`), e.searchParams.set(`library`, `1`), e);
}
async function b(e, t = !0) {
  let n = h(e.document.kind, e.id),
    r = `guitoro.device-library-base.v2.` + e.document.kind + `.` + e.id,
    i = null;
  if (!e.base)
    try {
      i = localStorage.getItem(r);
    } catch {}
  let o = JSON.stringify(e.document);
  function s(e) {
    return m(n, {
      method: `PUT`,
      headers: { 'Content-Type': `application/json`, ...(e && { 'If-Match': e }) },
      body: o,
    });
  }
  try {
    let t;
    try {
      t = await s(e.base);
    } catch (e) {
      if (!i || !(e instanceof p) || e.status !== 409) throw e;
      t = await s(i);
    }
    if (!e.base)
      try {
        localStorage.setItem(r, t.item.revision);
      } catch {}
    return (a.value++, t.item);
  } catch (n) {
    if (!t || !(n instanceof p) || n.status !== 401) throw n;
    return (e.document.kind === `song` ? await d(e) : u(e.id), null);
  }
}
async function x() {
  let e = s(new URL(location.href));
  if (!e) return null;
  let t = await b(
    `recordingId` in e
      ? await (
          await n(
            async () => {
              let { recordingSave: e } = await import(`./accountSave-BDYbPueD.js`).then((e) => e.t);
              return { recordingSave: e };
            },
            __vite__mapDeps([18, 4, 9, 1, 10, 11, 19, 3, 5, 2, 6, 16]),
          )
        ).recordingSave(e.recordingId)
      : e.save,
    !1,
  );
  if (t) {
    sessionStorage.removeItem(o);
    let e = new URL(location.href);
    (e.searchParams.delete(`library`),
      e.searchParams.delete(`librarySave`),
      history.replaceState(history.state, ``, e));
  }
  return t;
}
export { y as a, x as c, d, c as i, b as l, v as n, g as o, a as r, _ as s, p as t, u };
