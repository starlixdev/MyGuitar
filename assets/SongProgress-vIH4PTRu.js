import { F as e, i as t } from './catalog-CrWjazFb.js';
import { i as n, n as r, s as i } from './preact-DQLwzdTU.js';
import { u as a } from './i18n-S-B_ADX3.js';
import './catalog-Q5EUlSOY.js';
/* empty css                     */ function o({ store: o, p: s }) {
  let c = n(0),
    l = n(null),
    [u, d] = i(null),
    f = s.bars.length;
  if (f === 0) return null;
  let p = o.progression.value === s.id && o.transport.value === `playing`,
    m =
      (o.keyboardGame.value && o.songMode.value !== `practice` && o.instrument.value !== `bass`) ||
      o.recorderState.value !== `idle` ||
      o.recordRequested.value,
    h = p ? o.position.value : null,
    g = (h ? Math.max(0, h.bar) : o.resumeBar.value) % f,
    _ = Math.floor(g),
    v = h?.stepsPerBar ?? 0,
    y = t.find((e) => e.id === o.drumStyle.value),
    b = y ? e(y.meter) : 4,
    x = v > 0 ? ((60 / Math.max(1, o.bpm.value)) * b) / v : 0,
    S = h && v > 0 ? (_ + (h.step + 1) / v) / f : g / f,
    C = Math.abs(S - c.current) > 1.5 / f,
    w = p && x > 0 && S >= c.current && !C && u === null;
  c.current = S;
  let T = (e) => {
      m || (o.seekBar.value = Math.max(0, Math.min(f - 1 / 96, Math.round(e * 96) / 96)));
    },
    E = (e) => {
      let t = e.currentTarget.getBoundingClientRect();
      return t.width > 0 ? Math.max(0, Math.min(1, (e.clientX - t.left) / t.width)) : 0;
    },
    D = u ?? S;
  return r(`div`, {
    class: `song-progress`,
    role: `slider`,
    tabIndex: m ? -1 : 0,
    'aria-label': a(`Song position`),
    'aria-valuemin': 0,
    'aria-valuemax': 100,
    'aria-valuenow': Math.round(D * 1e3) / 10,
    'aria-valuetext': a(`Bar {bar} of {total}, {percent}%`, {
      bar: Math.min(f, Math.floor(D * f) + 1),
      total: f,
      percent: Math.round(D * 100),
    }),
    'aria-disabled': m || void 0,
    'data-scrub': u !== null || void 0,
    'aria-description': a(
      m
        ? `Song position · Seeking is off during a recording or a replay`
        : `Song position · Click or drag to seek, arrow keys to adjust`,
    ),
    onPointerDown: (e) => {
      e.button === 0 &&
        (e.stopPropagation(),
        !m &&
          (e.preventDefault(),
          (l.current = e.pointerId),
          e.currentTarget.focus({ preventScroll: !0 }),
          e.currentTarget.setPointerCapture(e.pointerId),
          d(E(e))));
    },
    onPointerMove: (e) => {
      l.current === e.pointerId && d(E(e));
    },
    onPointerUp: (e) => {
      l.current === e.pointerId && ((l.current = null), T(E(e) * f), d(null));
    },
    onPointerCancel: () => {
      ((l.current = null), d(null));
    },
    onLostPointerCapture: () => {
      ((l.current = null), d(null));
    },
    onDblClick: (e) => e.stopPropagation(),
    onKeyDown: (e) => {
      let t = e.key === `ArrowLeft` ? -1 : +(e.key === `ArrowRight`);
      if (t) T((h && v > 0 ? _ + h.step / v : g) + t * (e.shiftKey ? 1 : 1 / 16));
      else if (e.key === `Home`) T(0);
      else if (e.key === `End`) T(f);
      else return;
      (e.preventDefault(), e.stopPropagation());
    },
    children: r(`span`, {
      class: `song-progress-bars`,
      'aria-hidden': `true`,
      style: { gridTemplateColumns: `repeat(${f}, minmax(0, 1fr))` },
      children: Array.from({ length: f }, (e, t) => {
        let n = Math.max(0, Math.min(1, D * f - t));
        return r(
          `span`,
          {
            class: `song-progress-bar`,
            'data-played': n >= 0.5 || void 0,
            'data-current': Math.floor(D * f) === t || void 0,
            children: [
              r(`i`, {
                style: {
                  transform: `scaleX(${n})`,
                  transition: w ? `transform ${x.toFixed(3)}s linear` : `none`,
                },
              }),
              r(`span`, { class: `song-progress-number`, children: t + 1 }),
            ],
          },
          t,
        );
      }),
    }),
  });
}
export { o as t };
