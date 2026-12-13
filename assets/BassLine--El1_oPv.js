import { i as e, n as t, o as n } from './preact-DQLwzdTU.js';
import { n as r, r as i, t as a } from './rhythmView-DyJQIrJ4.js';
import { t as o } from './StepGrid-n6Tcx1wl.js';
function s({ bass: i, lit: a, preview: s = !1 }) {
  let c = i.stepsPerBeat * i.beatsPerBar,
    { rows: l, rowOf: u } = r(i),
    d = a >= 0 ? (u[Math.floor(a / c)] ?? -1) : -1,
    f = e(null);
  return (
    n(() => {
      if (s) return;
      let e = f.current,
        t = d >= 0 ? e?.children[d] : void 0;
      e &&
        t &&
        (t.offsetTop < e.scrollTop ||
          t.offsetTop + t.offsetHeight > e.scrollTop + e.clientHeight) &&
        (e.scrollTop = t.offsetTop);
    }, [d, s]),
    t(`span`, {
      ref: f,
      class: `bass-rows`,
      'data-more': (!s && l.length > 2) || void 0,
      'data-preview': s || void 0,
      style: s ? { '--bass-preview-columns': c > 8 ? Math.ceil(c / 2) : c } : void 0,
      children: l.map(
        (e, n) =>
          (!s || n === Math.max(0, d)) &&
          t(o, { cells: e, stepsPerBeat: i.stepsPerBeat, lit: n === d ? a % c : -1 }, n),
      ),
    })
  );
}
function c({ bass: e, pos: n, header: r }) {
  let s = e.stepsPerBeat * e.beatsPerBar,
    c = i(n, e),
    l = c >= 0 ? Math.floor(c / s) : 0,
    u = e.steps.slice(l * s, (l + 1) * s).map(a);
  return t(`div`, {
    class: `song-pattern`,
    'data-one-row': !0,
    style: { '--tab-columns': u.length },
    children: [
      r,
      t(`span`, { class: `sr-only`, children: u.join(` `) }),
      t(o, { cells: u, stepsPerBeat: e.stepsPerBeat, lit: c < 0 ? -1 : c - l * s }),
    ],
  });
}
export { c as n, s as t };
