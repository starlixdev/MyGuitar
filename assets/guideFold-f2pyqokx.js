import { r as e } from './signals-CSqnLZAQ.js';
import { m as t, o as n, u as r } from './i18n-S-B_ADX3.js';
var i = [
    [`.guide-cards`, 3],
    [`.guide-steps`, 3],
    [`.song-links`, 8],
  ],
  a = 3,
  o = `.guide-faq-grid > div, .ip-faq > div`,
  s = `guide-fold-hide`,
  c = `data-guide-fold`,
  l = 0,
  u = (e) => (e.id ||= `guide-fold-${++l}`);
function d(e, t, n) {
  let i = Number(e.getAttribute(c));
  ([...e.children].forEach((e, t) => e.classList.toggle(s, !n && t >= i)),
    t.setAttribute(`aria-expanded`, String(n)),
    (t.textContent = n ? r(`Show less`) : r(`Show all {n}`, { n: e.children.length })));
}
function f(e, t) {
  if (e.hasAttribute(c) || e.children.length - t < a) return;
  e.setAttribute(c, String(t));
  let n = document.createElement(`button`);
  ((n.type = `button`),
    (n.className = `guide-more`),
    n.setAttribute(`aria-controls`, u(e)),
    d(e, n, !1),
    e.after(n));
}
function p(e) {
  let t = e.querySelector(`:scope > h3`),
    n = e.querySelector(`:scope > p`);
  if (e.hasAttribute(c) || !t || !n) return;
  e.setAttribute(c, ``);
  let r = document.createElement(`button`);
  ((r.type = `button`),
    (r.className = `guide-q`),
    r.setAttribute(`aria-controls`, u(n)),
    r.setAttribute(`aria-expanded`, `false`),
    r.append(...t.childNodes),
    t.append(r),
    n.classList.add(s));
}
function m() {
  for (let [e, t] of i) for (let n of document.querySelectorAll(e)) f(n, t);
  for (let e of document.querySelectorAll(o)) p(e);
}
function h() {
  for (let e of document.querySelectorAll(`.guide-more`)) {
    let t = document.getElementById(e.getAttribute(`aria-controls`) ?? ``);
    t && d(t, e, e.getAttribute(`aria-expanded`) === `true`);
  }
}
function g(e) {
  let t = e.target?.closest?.(`.guide-more, .guide-q`),
    n = t && document.getElementById(t.getAttribute(`aria-controls`) ?? ``);
  if (!t || !n) return;
  let r = t.getAttribute(`aria-expanded`) !== `true`;
  if (t.classList.contains(`guide-q`)) {
    (t.setAttribute(`aria-expanded`, String(r)), n.classList.toggle(s, !r));
    return;
  }
  (d(n, t, r), !r && n.getBoundingClientRect().top < 0 && n.scrollIntoView({ block: `start` }));
}
function _() {
  (document.addEventListener(`click`, g),
    document.addEventListener(t, m),
    m(),
    e(() => {
      n.value && h();
    }),
    (location.hash.length > 1
      ? document.getElementById(location.hash.slice(1))
      : null
    )?.scrollIntoView());
}
export { _ as startGuideFold };
