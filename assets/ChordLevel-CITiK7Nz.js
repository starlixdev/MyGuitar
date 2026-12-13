import { t as e } from './msg-Dfvzj6n2.js';
import { c as t, f as n, r, t as i } from './levels-D14XIcuv.js';
import { d as a, i as o, n as s } from './preact-DQLwzdTU.js';
import { Ct as c } from './main-BBPtJzU8.js';
import { u as l } from './i18n-S-B_ADX3.js';
import { p as u } from './lazy-DAs_55i4.js';
var d = {
    easy: e(`No barre chords`),
    full: e(`The usual shapes`),
    up: e(`Same chords, higher up the neck`),
  },
  f = {
    easy: e(`Chords: no barre chords`),
    full: e(`Chords: the usual shapes`),
    up: e(`Chords: same chords, higher up the neck`),
  },
  p = e(`Songs keep their own chords`),
  m = e(`This tuning keeps its own chords`);
function h(e) {
  if (!e) return { easy: !0, up: !0 };
  if (e.quality === `5`) return { easy: !1, up: !1 };
  let n;
  try {
    n = t(e.root, e.quality);
  } catch {
    return { easy: !0, up: !0 };
  }
  let a = (e) => e.frets.join() === n.frets.join();
  return { easy: !a(i(n)), up: !a(r(n)) };
}
function g(e, t) {
  let r = e.progression.value !== null,
    i = n(e.tuning.value).retuned.length > 0,
    a = i ? { easy: !1, up: !1 } : h(t),
    o = e.chordLevel.value,
    s = { easy: !a.easy, full: !1, up: r || !a.up },
    u = s[o] ? `full` : o,
    f = (t) => {
      ((e.chordLevel.value = t), c(t));
    },
    g = t?.name ?? ``,
    _ = (e) =>
      e === `up` && r
        ? l(p)
        : i
          ? l(m)
          : l(e === `easy` ? `{chord} has no easier shape` : `{chord} has no shape higher up`, {
              chord: g,
            });
  return {
    shown: u,
    set: f,
    options: [
      { value: `easy`, label: l(`Easy`), title: s.easy ? _(`easy`) : l(d.easy), disabled: s.easy },
      { value: `full`, label: l(`Standard`), title: l(d.full) },
      { value: `up`, label: l(`Up`), title: s.up ? _(`up`) : l(d.up), disabled: s.up },
    ],
  };
}
function _(e) {
  let t = o(null),
    n = e.activeChord.value;
  return (n && (t.current = n), t.current);
}
function v({ store: e, chord: t }) {
  let { shown: n, set: r, options: i } = g(e, t),
    a = (e) => [...e].reduce((e, t) => e + (t.charCodeAt(0) >= 11904 ? 2 : 1), 0),
    o = i.reduce((e, t) => e + a(t.label), 0) > 14;
  return s(u, {
    class: o ? `chord-level chord-level--long` : `chord-level`,
    label: l(`Chord level`),
    options: i,
    value: n,
    onChange: r,
  });
}
function y({ store: e }) {
  let { shown: t, set: n, options: r } = g(e, _(e));
  return s(a, {
    children: s(`select`, {
      class: `sel chord-level-sel`,
      'aria-label': l(`Chord level`),
      title: l(f[t]),
      value: t,
      onChange: (e) => n(e.currentTarget.value),
      children: r.map((e) =>
        s(
          `option`,
          { value: e.value, disabled: e.disabled, title: e.title, children: e.label },
          e.value,
        ),
      ),
    }),
  });
}
export { v as n, y as t };
