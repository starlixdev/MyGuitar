const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      'assets/consentBanner--MlSl7nI.js',
      'assets/msg-Dfvzj6n2.js',
      'assets/consentBanner-D9i-VvdU.css',
    ]),
) => i.map((i) => d[i]);
import { c as e } from './analytics-BOt-bZiq.js';
var t = `gs-consent`;
function n(e, t) {
  if (!e) return null;
  try {
    let { c: n, t: r } = JSON.parse(e);
    return (n !== `granted` && n !== `denied`) || typeof r != `number`
      ? null
      : t - r < 158112e5 && t >= r
        ? n
        : null;
  } catch {
    return null;
  }
}
function r() {
  try {
    return n(localStorage.getItem(t), Date.now());
  } catch {
    return null;
  }
}
function i(e) {
  try {
    localStorage.setItem(t, JSON.stringify({ c: e, t: Date.now() }));
  } catch {}
}
function a(e, t, n) {
  return n ? `ask` : t ? (t === `granted` ? `load` : `off`) : e ? `ask` : `load`;
}
function o(e) {
  return /^(Europe\/|Atlantic\/(Canary|Madeira|Azores|Reykjavik|Faroe)$|Arctic\/Longyearbyen$|Africa\/Ceuta$)/.test(
    e,
  );
}
function s() {
  try {
    let e = location.hostname.replace(/^www\./, ``);
    for (let t of document.cookie.split(`;`)) {
      let n = t.split(`=`)[0].trim();
      if (/^_ga(_|$)/.test(n))
        for (let t of [``, `; domain=${e}`, `; domain=.${e}`])
          document.cookie = `${n}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${t}`;
    }
  } catch {}
}
var c = 5e3;
function l(e) {
  let t = e ? new URLSearchParams(location.search).get(`geo`) : null,
    n = fetch(`/MyGuitar/api/consent${t ? `?geo=${encodeURIComponent(t)}` : ``}`)
      .then((e) => (e.ok ? e.json() : null))
      .then((e) => (typeof e?.consent == `boolean` ? e.consent : null))
      .catch(() => null);
  return Promise.race([n, new Promise((e) => setTimeout(e, c, null))]);
}
async function u(t, n, c, u) {
  let d = r(),
    f = (d || n ? null : await l(c)) ?? o(Intl.DateTimeFormat().resolvedOptions().timeZone ?? ``),
    p = a(f, d, n),
    m = d;
  if (
    p === `ask` &&
    ((m = await (
      await e(
        async () => {
          let { askConsent: e } = await import(`./consentBanner--MlSl7nI.js`);
          return { askConsent: e };
        },
        __vite__mapDeps([0, 1, 2]),
      )
    ).askConsent(u)),
    i(m),
    n)
  ) {
    let e = new URLSearchParams(location.search);
    e.delete(`consent`);
    let t = e.toString();
    history.replaceState(
      history.state,
      ``,
      `${location.pathname}${t ? `?${t}` : ``}${location.hash}`,
    );
  }
  if (!t) {
    console.info(`[analytics] consent`, { needed: f, plan: p, choice: m });
    return;
  }
  if (m === `denied`) {
    s();
    return;
  }
  (m === `granted` && t.grant(), t.load());
}
export { u as decide };
