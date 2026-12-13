import { t as e } from './msg-Dfvzj6n2.js';
import { r as t } from './audio-CMaXBdLq.js';
import { a as n, i as r } from './early-F-7VY4IS.js';
var i = (e) => `${e > 0 ? `+` : e < 0 ? `-` : ``}${Math.abs(e).toFixed(1)} dB`,
  a = {
    volume: {
      id: `volume`,
      label: e(`Volume`),
      name: e(`Master volume`),
      min: 0,
      max: 1,
      step: 0.01,
      def: t.master,
      get: (e) => e.master,
      set: (e, t) => ({ ...e, master: t }),
      format: (e) => `${Math.round(e * 100)}%`,
    },
    treble: {
      id: `treble`,
      label: e(`Treble`),
      name: e(`Treble`),
      min: -12,
      max: 12,
      step: 0.5,
      def: t.eq.high,
      get: (e) => e.eq.high,
      set: (e, t) => ({ ...e, eq: { ...e.eq, high: t } }),
      format: i,
    },
    bass: {
      id: `bass`,
      label: e(`Bass`),
      name: e(`Bass`),
      min: -12,
      max: 12,
      step: 0.5,
      def: t.eq.low,
      get: (e) => e.eq.low,
      set: (e, t) => ({ ...e, eq: { ...e.eq, low: t } }),
      format: i,
    },
  };
function o(e, t) {
  let n = Math.min(e.max, Math.max(e.min, t)),
    r = Math.round((n - e.min) / e.step);
  return +(e.min + r * e.step).toFixed(6);
}
var s = [-150, 150];
function c(e, t, n = s) {
  let r = (Math.min(e.max, Math.max(e.min, t)) - e.min) / (e.max - e.min);
  return n[0] + r * (n[1] - n[0]);
}
function l(e, t, n, r) {
  let i = e.max - e.min;
  return o(e, t + (n / (160 * (r ? 5 : 1))) * i);
}
function u(e, t, n) {
  let r = (e.max - e.min) / 10;
  switch (n) {
    case `ArrowUp`:
    case `ArrowRight`:
      return o(e, t + e.step);
    case `ArrowDown`:
    case `ArrowLeft`:
      return o(e, t - e.step);
    case `PageUp`:
      return o(e, t + r);
    case `PageDown`:
      return o(e, t - r);
    case `Home`:
      return e.min;
    case `End`:
      return e.max;
  }
  return null;
}
function d(e, t, n) {
  let r = o(t, n);
  return r === t.get(e) ? null : t.set(e, r);
}
var f = `vg:open-panel`;
function p() {
  window.dispatchEvent(new CustomEvent(f, { detail: { panel: `fx` } }));
}
var m = 6,
  h = 6;
function g(e, t) {
  let n = document.createElement(e);
  return ((n.className = t), n);
}
function _(t, i) {
  let o = [],
    f = [],
    _ = null,
    v = [],
    y = () => {
      for (let [e, t, n] of v) n ? e.setAttribute(n, r(t)) : (e.textContent = r(t));
    },
    b = (e, t) => {
      let n = d(i.fx.peek(), e, t);
      n && ((i.fx.value = n), (i.soundPreset.value = null));
    },
    x = (e) => {
      let n = e.tip;
      if (!n) return;
      (n.classList.remove(`gs-knob-tip--below`), n.style.removeProperty(`--tip-dx`));
      let r = e.el.getBoundingClientRect(),
        i = t.getBoundingClientRect(),
        a = Math.max(0, i.top) + h,
        o = Math.min(window.innerHeight, i.bottom) - h,
        s = Math.max(0, i.left) + h,
        c = Math.min(window.innerWidth, i.right) - h,
        l = n.offsetWidth,
        u = n.offsetHeight;
      r.top - m - u < a && r.bottom + m + u <= o && n.classList.add(`gs-knob-tip--below`);
      let d = r.left + r.width / 2,
        f = d - l / 2 < s ? s - (d - l / 2) : d + l / 2 > c ? c - (d + l / 2) : 0;
      f && n.style.setProperty(`--tip-dx`, `${Math.round(f)}px`);
    },
    S = (e) => e.el === document.activeElement || e.el.matches(`:hover`),
    C = (e) => {
      for (let t of o) {
        let n = t.spec.get(e),
          i = t.spec.format(n);
        (t.el.setAttribute(`aria-valuenow`, String(n)),
          t.el.setAttribute(`aria-valuetext`, i),
          t.el.style.setProperty(`--angle`, `${c(t.spec, n, t.sweep)}deg`),
          t.out && (t.out.textContent = i));
        let a = t.tip ? `${r(t.spec.label)} ${i}` : ``;
        if (t.tip && a !== t.tip.textContent) {
          let e = a.length !== t.tip.textContent?.length;
          ((t.tip.textContent = a), e && S(t) && x(t));
        }
      }
    },
    w = (e, t) => {
      let { el: n, spec: r } = e;
      (n.setAttribute(`role`, `slider`),
        (n.tabIndex = 0),
        v.push([n, r.name, `aria-label`]),
        n.setAttribute(`aria-valuemin`, String(r.min)),
        n.setAttribute(`aria-valuemax`, String(r.max)));
      let a = null,
        o = !1;
      (e.tip &&
        (n.addEventListener(`pointerenter`, () => x(e)), n.addEventListener(`focus`, () => x(e))),
        n.addEventListener(`pointerdown`, (e) => {
          if ((e.stopPropagation(), !(e.button > 0))) {
            if (
              (e.preventDefault(), n.focus({ preventScroll: !0 }), e.pointerType === `touch` && t())
            ) {
              o = !0;
              return;
            }
            (n.setPointerCapture?.(e.pointerId),
              (a = { id: e.pointerId, y: e.clientY, v: r.get(i.fx.peek()) }));
          }
        }),
        n.addEventListener(`pointermove`, (e) => {
          a && e.pointerId === a.id && b(r, l(r, a.v, a.y - e.clientY, e.shiftKey));
        }));
      let s = (e) => {
        (o && e.type === `pointerup` && p(), (o = !1), a && e.pointerId === a.id && (a = null));
      };
      (n.addEventListener(`pointerup`, s),
        n.addEventListener(`pointercancel`, s),
        n.addEventListener(`lostpointercapture`, s),
        n.addEventListener(`dblclick`, (e) => {
          (e.stopPropagation(), b(r, r.def));
        }),
        n.addEventListener(`keydown`, (e) => {
          if (e.ctrlKey || e.metaKey || e.altKey) return;
          let t = u(r, r.get(i.fx.peek()), e.key);
          t !== null && (e.preventDefault(), e.stopPropagation(), b(r, t));
        }),
        n.addEventListener(`contextmenu`, (e) => e.preventDefault()));
    },
    T = () => {
      (f.forEach((e) => e.remove()), (f = []), (o = []), (v = []));
    },
    E = 0,
    D = (n) => {
      (T(), (_ = n));
      for (let e of n.controls ?? []) {
        let r = a[e.id];
        if (!r) continue;
        let i = n.id === `acoustic`,
          c = g(`div`, i ? `gs-knob gs-knob--acoustic` : `gs-knob`);
        c.dataset.control = e.id;
        let l = g(`span`, `gs-knob-tip`);
        if ((l.setAttribute(`aria-hidden`, `true`), i)) {
          let t = g(`img`, `gs-knob-shadow`);
          ((t.src = `/MyGuitar/guitar/knobs/knob-shadow.webp`), (t.alt = ``));
          let n = g(`img`, `gs-knob-cap`);
          ((n.src = `/MyGuitar/guitar/knobs/knob-blank.webp`), (n.alt = ``));
          let r = g(`span`, `gs-knob-label`);
          ((r.textContent = e.id === `volume` ? `VOL` : e.id === `treble` ? `TREB` : `BASS`),
            r.setAttribute(`aria-hidden`, `true`),
            c.append(t, n, r, l));
        } else c.append(g(`span`, `gs-knob-ptr`), l);
        (t.appendChild(c), f.push(c));
        let u = { el: c, spec: r, sweep: e.sweepDeg ?? s, tip: l };
        (w(u, () => E < 44), o.push(u));
      }
      let r = n.controlPanel;
      if (r && !(n.id === `acoustic` && n.controls?.length)) {
        let n = g(`div`, `gs-panel`);
        (n.setAttribute(`role`, `group`), v.push([n, e(`Onboard controls`), `aria-label`]));
        let i = g(`div`, `gs-panel-row`);
        for (let e of r.controls ?? [`volume`, `treble`, `bass`]) {
          let t = a[e],
            n = g(`div`, `gs-panel-ctl`),
            r = g(`div`, `gs-rotary`);
          r.dataset.control = e;
          let c = g(`span`, `gs-dial`);
          ((c.dataset.mark = e === `volume` ? `VOL` : e === `treble` ? `TREB` : `BASS`),
            r.appendChild(c));
          let l = g(`span`, `gs-panel-name`);
          v.push([l, t.label, null]);
          let u = g(`output`, `gs-panel-out`),
            d = g(`span`, `gs-panel-tip`);
          (d.setAttribute(`aria-hidden`, `true`), d.append(l, u), n.append(r, d), i.appendChild(n));
          let f = { el: r, spec: t, sweep: s, out: u };
          (w(f, () => !1), o.push(f));
        }
        (n.append(i),
          n.addEventListener(`pointerdown`, (e) => e.stopPropagation()),
          t.append(n),
          f.push(n));
      }
      if (r) {
        let n = g(`button`, `gs-panel-btn`);
        ((n.type = `button`),
          v.push([n, e(`Controls`), null], [n, e(`Acoustic controls`), `aria-label`]),
          n.addEventListener(`pointerdown`, (e) => e.stopPropagation()),
          n.addEventListener(`click`, p),
          t.append(n),
          f.push(n));
      }
      (C(i.fx.peek()), y());
    },
    O = n(() => {
      (C(i.fx.value), y());
    });
  return {
    layout(e, n, r) {
      if (!e) return;
      e !== _ && D(e);
      let i = n.width,
        a = n.height;
      E = 0;
      for (let o of f)
        if (o.classList.contains(`gs-knob`)) {
          let t = (e.controls ?? []).find((e) => e.id === o.dataset.control);
          if (!t) continue;
          let s =
            e.id === `acoustic`
              ? Math.max(44, t.radius * 2 * i * 1.1)
              : Math.max(16, t.radius * 2 * i * 1.1);
          E = Math.max(E, s);
          let c = n.left + (r.x ? 1 - t.center.x : t.center.x) * i,
            l = n.top + (r.y ? 1 - t.center.y : t.center.y) * a;
          ((o.style.width = `${s}px`),
            (o.style.height = `${s}px`),
            (o.style.transform = `translate(${c - s / 2}px, ${l - s / 2}px)`));
        } else if (e.controlPanel) {
          let s = e.controlPanel,
            c = o.classList.contains(`gs-panel-btn`),
            l = Math.max(130, Math.min(150, s.width * i * 0.9)),
            u = r.x ? n.left + (1 - s.x) * i - l : n.left + s.x * i,
            d = r.y ? n.top + (1 - s.y) * a - o.offsetHeight : n.top + s.y * a;
          (c && (u = Math.max(8, Math.min(t.clientWidth - o.offsetWidth - 8, u))),
            c || (o.style.width = `${l}px`),
            (o.style.transform = `translate(${u}px, ${d}px)`));
        }
    },
    destroy() {
      (O(), T());
    },
  };
}
export { _ as mountControls };
