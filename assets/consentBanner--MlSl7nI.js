import { t as e } from './msg-Dfvzj6n2.js';
var t = {
    label: e(`Cookies`),
    body: e(`Can we use cookies to see how Guitoro is used? It helps us make it better.`),
    policy: e(`Privacy policy`),
    reject: e(`No thanks`),
    accept: e(`OK`),
  },
  n = `(max-height: 460px) and (orientation: landscape)`,
  r = `(max-width: 640px)`,
  i = 16,
  a = 4;
function o(e, t) {
  return (
    Math.max(0, Math.min(e.right, t.right) - Math.max(e.left, t.left)) *
    Math.max(0, Math.min(e.bottom, t.bottom) - Math.max(e.top, t.top))
  );
}
var s = (e, t) => t.reduce((t, n) => t + o(e, n), 0);
function c(e, t, n, r, o) {
  let c = ({ side: r, bottom: o }) => {
      let c = r === `left` ? i : t.width - i - e.width,
        l = t.height - o - e.height;
      return s({ left: c, top: l, right: c + e.width, bottom: l + e.height }, n) + (o - i) * a;
    },
    l = o ?? { side: r, bottom: i },
    u = c(l);
  for (let n of [r, r === `left` ? `right` : `left`])
    for (let r = i; r + e.height <= t.height - i; r += i) {
      let e = c({ side: n, bottom: r });
      e < u && ((u = e), (l = { side: n, bottom: r }));
    }
  return l;
}
function l(e) {
  let t = innerWidth * innerHeight,
    n = [];
  for (let r of document.querySelectorAll(
    `button, a[href], select, input, [role="button"], .gs-neck, .start, .phone-start-card`,
  )) {
    if (e.contains(r)) continue;
    let i = r.getBoundingClientRect();
    if (
      i.width < 4 ||
      i.height < 4 ||
      i.width * i.height > t * 0.4 ||
      i.bottom < 0 ||
      i.top > innerHeight ||
      i.right < 0 ||
      i.left > innerWidth
    )
      continue;
    let a = getComputedStyle(r);
    a.visibility !== `hidden` && a.pointerEvents !== `none` && Number(a.opacity) !== 0 && n.push(i);
  }
  return n;
}
function u(e) {
  let t = (t, n = ``, r = ``) => {
    ((e.dataset.spot = t),
      (e.style.left = n === `left` ? `${i}px` : ``),
      (e.style.right = n === `right` ? `${i}px` : ``),
      (e.style.bottom = r));
  };
  if (matchMedia(r).matches && !matchMedia(n).matches) return t(`bottom`);
  let a = l(e);
  if (matchMedia(n).matches) {
    let n = e.dataset.spot,
      r = ``,
      i = 1 / 0;
    for (let o of n === `bottom` ? [`bottom`, `top`] : [`top`, `bottom`]) {
      t(o);
      let n = s(e.getBoundingClientRect(), a);
      n < i && ((i = n), (r = o));
    }
    return t(r);
  }
  let o =
    e.dataset.spot === `side`
      ? { side: e.style.left ? `left` : `right`, bottom: parseFloat(e.style.bottom) || i }
      : void 0;
  t(`side`, o?.side ?? `left`, `${o?.bottom ?? i}px`);
  let u = e.getBoundingClientRect(),
    d = getComputedStyle(e).direction === `rtl` ? `right` : `left`,
    f = c(u, { width: document.documentElement.clientWidth, height: innerHeight }, a, d, o);
  t(`side`, f.side, `${f.bottom}px`);
}
function d(e = (e) => e) {
  return new Promise((n) => {
    let r = document.createElement(`section`);
    ((r.className = `consent-bar`),
      r.setAttribute(`role`, `region`),
      r.setAttribute(`aria-label`, e(t.label)));
    let i = document.createElement(`p`);
    i.className = `consent-text`;
    let a = document.createElement(`a`);
    ((a.href = `/privacy/#analytics`), (a.textContent = e(t.policy)), i.append(e(t.body), ` `, a));
    let o = () => u(r),
      s = setTimeout(o, 1500),
      c = () => {
        scrollY > 8 || (clearTimeout(s), (s = setTimeout(o, 450)));
      },
      l = document.createElement(`div`);
    l.className = `consent-actions`;
    let d = (t, i) => {
      let a = document.createElement(`button`);
      return (
        (a.type = `button`),
        (a.className = `consent-btn`),
        (a.dataset.choice = i),
        (a.textContent = e(t)),
        a.addEventListener(`click`, () => {
          (clearTimeout(s),
            removeEventListener(`resize`, o),
            removeEventListener(`pointerup`, c, !0),
            r.remove(),
            n(i));
        }),
        a
      );
    };
    (l.append(d(t.accept, `granted`), d(t.reject, `denied`)), r.append(i, l));
    for (let e of [`pointerdown`, `pointerup`, `mousedown`, `touchstart`, `click`, `keydown`])
      r.addEventListener(e, (e) => e.stopPropagation());
    (document.body.append(r),
      o(),
      addEventListener(`resize`, o),
      addEventListener(`pointerup`, c, !0),
      r.classList.add(`is-in`));
  });
}
export { d as askConsent };
