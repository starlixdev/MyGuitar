import { a as e, i as t, l as n, n as r } from './preact-DQLwzdTU.js';
import { u as i } from './i18n-S-B_ADX3.js';
var a = 270,
  o = 180,
  s = (e, t, n) => Math.min(n, Math.max(t, e));
function c(e, t) {
  let n = Math.round((e - t.min) / t.step);
  return s(Number((t.min + n * t.step).toFixed(6)), t.min, t.max);
}
var l = (e, t) => (t.max === t.min ? 0 : s((e - t.min) / (t.max - t.min), 0, 1)),
  u = (e, t) => -135 + l(e, t) * a;
function d(e, t, n, r = !1) {
  return c(e + t * ((n.max - n.min) / (o * (r ? 5 : 1))), n);
}
function f(e, t, n) {
  let r = n.pageStep ?? n.step * 10;
  switch (e) {
    case `ArrowUp`:
    case `ArrowRight`:
      return c(t + n.step, n);
    case `ArrowDown`:
    case `ArrowLeft`:
      return c(t - n.step, n);
    case `PageUp`:
      return c(t + r, n);
    case `PageDown`:
      return c(t - r, n);
    case `Home`:
      return n.min;
    case `End`:
      return n.max;
    default:
      return null;
  }
}
function p(e, t = (e) => requestAnimationFrame(e), n = (e) => cancelAnimationFrame(e)) {
  let r = null,
    i = 0,
    a = () => {
      if (((i = 0), !r)) return;
      let { value: t } = r;
      ((r = null), e(t));
    };
  return {
    push(e) {
      ((r = { value: e }), (i ||= t(a)));
    },
    flush() {
      (i && n(i), a());
    },
    cancel() {
      (i && n(i), (i = 0), (r = null));
    },
  };
}
function m(a) {
  let o = t(a);
  o.current = a;
  let s = t(null),
    c = t(-1e9),
    l = e(() => p((e) => o.current.onChange(e)), []);
  n(() => () => l.cancel(), [l]);
  let m = (e) => {
      if (e.button === 0) {
        if ((e.preventDefault(), e.timeStamp - c.current < 320)) {
          ((c.current = -1e9), (s.current = null), l.cancel(), a.onChange(a.defaultValue));
          return;
        }
        ((c.current = e.timeStamp),
          e.currentTarget.setPointerCapture(e.pointerId),
          (s.current = { y: e.clientY, v: a.value, id: e.pointerId }));
      }
    },
    h = (e) => {
      let t = s.current;
      t && t.id === e.pointerId && l.push(d(t.v, t.y - e.clientY, o.current.range, e.shiftKey));
    },
    g = (e) => {
      s.current?.id === e.pointerId && ((s.current = null), l.flush());
    },
    _ = (e) => {
      let t = f(e.key, a.value, a.range);
      t !== null && (e.preventDefault(), e.stopPropagation(), t !== a.value && a.onChange(t));
    },
    v = a.format(a.value);
  return r(`div`, {
    class: `knob${a.small ? ` knob--sm` : ``}${a.dim ? ` knob--dim` : ``}`,
    children: [
      r(`div`, {
        class: `knob-face`,
        role: `slider`,
        tabIndex: 0,
        'aria-label': a.label,
        'aria-valuemin': a.range.min,
        'aria-valuemax': a.range.max,
        'aria-valuenow': a.value,
        'aria-valuetext': v,
        title: i(`Drag up or down. Double-click to reset.`),
        onPointerDown: m,
        onPointerMove: h,
        onPointerUp: g,
        onPointerCancel: g,
        onLostPointerCapture: g,
        onKeyDown: _,
        children: r(`span`, {
          class: `knob-pointer`,
          style: { transform: `rotate(${u(a.value, a.range)}deg)` },
        }),
      }),
      r(`span`, { class: `knob-label`, 'aria-hidden': `true`, children: a.label }),
      r(`span`, { class: `knob-value`, 'aria-hidden': `true`, children: v }),
    ],
  });
}
export { c as a, f as i, p as n, d as r, m as t };
