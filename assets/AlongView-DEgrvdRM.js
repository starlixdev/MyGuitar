import { F as e, P as t, b as n } from './catalog-CrWjazFb.js';
import { m as r } from './keys-BmcoUeIG.js';
import { n as i } from './preact-DQLwzdTU.js';
import { u as a } from './i18n-S-B_ADX3.js';
import { a as o } from './rhythmView-DyJQIrJ4.js';
import './catalog-Q5EUlSOY.js';
/* empty css               */ import './music-DzviyUy6.js';
function s(e, t, n) {
  try {
    return r(e, n).find((e) => e.degree === t)?.chord.name ?? t;
  } catch {
    return t;
  }
}
function c({ store: r, children: c, chords: l = !0 }) {
  let u = t(r.progression.value);
  if (!u) return null;
  let d =
      r.transport.value === `playing` || r.transport.value === `countIn` ? r.position.value : null,
    f = r.transport.value === `countIn`,
    p = n(r.drumStyle.value),
    m = p ? e(p.meter) : 4,
    h = r.resumeBar.value,
    g = o(
      u.bars,
      f
        ? null
        : (d ??
            (h > 0
              ? { bar: Math.floor(h), beat: 0, step: (h % 1) * 96, stepsPerBar: 96, at: 0 }
              : null)),
      m,
    );
  if (!g) return null;
  let _ = r.musicalKey.value,
    v = r.heldTops.value,
    y = d ? d.beat : -1;
  return i(`span`, {
    class: `along`,
    'aria-live': `off`,
    children: [
      i(`span`, {
        class: `along-label`,
        children: f
          ? a(l ? `Starts on` : `Count-in`)
          : a(`Bar {bar}/{total}`, { bar: g.barIndex + 1, total: u.bars.length }),
      }),
      l && i(`b`, { children: s(_, g.current, v) }),
      l &&
        !f &&
        i(`span`, { class: `along-next`, children: a(`then {chord}`, { chord: s(_, g.next, v) }) }),
      c,
      i(`span`, {
        class: `along-beats`,
        'aria-hidden': `true`,
        children: Array.from({ length: m }, (e, t) => i(`i`, { 'data-on': t === y || void 0 }, t)),
      }),
    ],
  });
}
export { c as default };
