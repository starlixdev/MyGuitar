import { r as e } from './signals-CSqnLZAQ.js';
import { P as t } from './catalog-CrWjazFb.js';
import { _ as n, g as r, h as i, n as a, o, v as s } from './i18n-S-B_ADX3.js';
import { n as c, r as l } from './pages-BcWw82Rz.js';
var u = `home`;
function d(e) {
  let t = e.endsWith(`/`) ? e : `${e}/`;
  return (t.startsWith(`/songs/`) && t.length > 7) || s(t) ? t : u;
}
function f(e, t, r) {
  if (e) return `${c}${e}/`;
  let i = n(t);
  return i ? `${r.slice(0, -1)}${i}` : u;
}
var p = (e, t) => (e === `home` ? `${u}:${t}` : e),
  m = (e) => e.startsWith(`${u}:`);
function h(e) {
  let t = [...e.body.childNodes],
    n = (e) => t.findIndex((t) => t.nodeType === 8 && t.data.trim() === e);
  for (let e of [`home-guide`, `song-page`]) {
    let r = n(e),
      i = n(`/${e}`);
    if (r >= 0 && i > r) return { nodes: t.slice(r, i + 1) };
  }
  return null;
}
async function g(e) {
  let t = await fetch(e, { credentials: `same-origin`, headers: { Accept: `text/html` } });
  if (!t.ok) return null;
  let n = h(new DOMParser().parseFromString(await t.text(), `text/html`));
  return n
    ? n.nodes
        .map((e) => {
          let t = document.adoptNode(e);
          if (t.nodeType === 1) for (let e of [...t.querySelectorAll(`script`)]) e.remove();
          return t;
        })
        .filter((e) => e.nodeType !== 1 || e.tagName !== `SCRIPT`)
    : null;
}
var _ = 250,
  v = !1;
function y(n) {
  if (v || typeof document > `u`) return;
  v = !0;
  let s = p(d(r), a(o.peek())),
    c = new Map(),
    u = 0,
    y,
    b = (e, t) => {
      let n = h(document),
        r = n?.nodes[0];
      if (!n || !r?.parentNode) return !1;
      let a = r.parentNode,
        o = n.nodes[n.nodes.length - 1].nextSibling;
      c.set(s, n.nodes);
      for (let e of n.nodes) e.remove();
      for (let e of t) a.insertBefore(e, o);
      return (c.delete(e), (s = e), i(), !0);
    };
  e(() => {
    let e = a(o.value),
      r = f(l(t(n.progression.value))?.slug, n.instrument.value, e),
      i = p(r, e);
    clearTimeout(y);
    let h = ++u;
    (m(s) && m(i) && d(location.pathname) === `home` && (s = i),
      i !== s &&
        (y = setTimeout(() => {
          let t = c.get(i);
          if (t) {
            b(i, t);
            return;
          }
          g(r === `home` ? e : r)
            .then((e) => {
              e && h === u && b(i, e);
            })
            .catch(() => {});
        }, _)));
  });
}
export { y as syncBelowFold };
