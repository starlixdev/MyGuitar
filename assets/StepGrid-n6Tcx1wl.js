import { a as e, i as t, n, o as r, s as i } from './preact-DQLwzdTU.js';
import { M as a, N as o, P as s } from './main-BBPtJzU8.js';
import { u as c } from './i18n-S-B_ADX3.js';
var l = 0.22,
  u = 0.35,
  d = `/MyGuitar/guitar/guitar-pick-guitoro-v2-144.webp?v=charcoal-bull`;
function f({
  cells: c,
  stepsPerBeat: f,
  offset: p,
  count: m,
  lit: h,
  at: g,
  stepMs: _,
  maxAmplitude: v = 20,
}) {
  let y = t(null),
    b = t(null),
    x = c.join(``),
    S = e(() => o(c, f), [x, f]),
    [C, w] = i([]);
  r(() => {
    let e = y.current;
    if (!e) return;
    let t = () => {
      let t = e.parentElement?.querySelector(`.steps`),
        n = t ? [...t.children] : [];
      if (!n.length) return;
      let r = n
        .filter((e) => e.offsetTop === n[0].offsetTop)
        .map((t) => t.offsetLeft + t.offsetWidth / 2 - e.offsetLeft);
      w((e) => (e.length === r.length && e.every((e, t) => Math.abs(e - r[t]) < 0.5) ? e : r));
    };
    t();
    let n = new ResizeObserver(t);
    n.observe(e);
    let r = e.parentElement?.querySelector(`.steps`);
    return (r && n.observe(r), () => n.disconnect());
  }, [m, x, h]);
  let T = c.length,
    E = Math.max(1, C.length),
    D = h >= 0 ? h - p : -1,
    O = D >= 0 ? Math.floor(D / E) : 0,
    k = p + O * E,
    A = Math.min(E, m - O * E),
    j = C.length > 1 ? C[1] - C[0] : 20,
    M = Math.round(Math.max(9, Math.min(v, j * 0.42))),
    N = 2 * M + 12,
    P = N / 2,
    F = (e) => {
      if (!C.length) return 0;
      if (e <= 0) return C[0] + e * j;
      let t = Math.min(A, C.length) - 1;
      if (e >= t) return C[t] + (e - t) * j;
      let n = Math.floor(e);
      return C[n] + (C[n + 1] - C[n]) * (e - n);
    },
    I = ``;
  if (C.length && T)
    for (let e = -0.5; e <= A - 0.5 + 1e-9; e += 0.05)
      I += `${I ? `L` : `M`}${F(e).toFixed(1)} ${(P + M * a(S, k + e)).toFixed(1)}`;
  let L = t({ lit: -1, at: 0, dur: [0, 0] });
  return (
    r(() => {
      let e = L.current;
      if (h >= 0 && g !== null) {
        let t = g - e.at;
        (e.lit >= 0 &&
          h === (e.lit + 1) % T &&
          t > _ * 0.4 &&
          t < _ * 2.5 &&
          (e.dur[e.lit % 2] = t),
          (e.lit = h),
          (e.at = g));
      } else ((e.lit = -1), (e.dur = [0, 0]));
    }, [h, g]),
    r(() => {
      let e = b.current;
      if (!e) return;
      if (
        h < 0 ||
        g === null ||
        !C.length ||
        matchMedia(`(prefers-reduced-motion: reduce)`).matches
      ) {
        e.style.opacity = `0`;
        return;
      }
      let t = (e) => (s(c[((e % T) + T) % T]) ? 1 : u),
        n = 0,
        r = () => {
          let i = L.current.dur[h % 2] || _,
            o =
              h + Math.max(-0.5, Math.min(1, (performance.timeOrigin + performance.now() - g) / i)),
            s = Math.floor(o),
            c = o - s,
            l = c <= 0.3 ? t(s) : t(s) + (t(s + 1) - t(s)) * Math.min(1, (c - 0.3) / 0.5);
          ((e.style.transform = `translate(${F(o - k).toFixed(1)}px, ${(P + M * a(S, o)).toFixed(1)}px)`),
            (e.style.opacity = l.toFixed(2)),
            (n = requestAnimationFrame(r)));
        };
      return (r(), () => cancelAnimationFrame(n));
    }, [h, g, C, k, A, S, _, M]),
    n(`div`, {
      ref: y,
      class: `strum-wave`,
      style: { height: `${N}px` },
      children: [
        n(`svg`, {
          width: `100%`,
          height: N,
          children: [
            C.length > 0 &&
              n(`line`, { class: `strum-wave-line`, x1: F(-0.5), x2: F(A - 0.5), y1: P, y2: P }),
            I && n(`path`, { class: `strum-wave-path`, d: I }),
            C.slice(0, A).map((e, t) => {
              let r = k + t;
              if (!S[r % T]) return null;
              let i = s(c[r % T]),
                o = (e) => P + M * a(S, k + e),
                u = ``;
              for (let e = t - l; e <= t + l + 1e-9; e += 0.02)
                u += `${u ? `L` : `M`}${F(e).toFixed(1)} ${o(e).toFixed(1)}`;
              let d = F(t + l),
                f = o(t + l),
                p = Math.atan2(f - o(t + l - 0.03), d - F(t + l - 0.03)),
                m = Math.cos(p),
                h = Math.sin(p),
                g = `${(d + 3 * m).toFixed(1)},${(f + 3 * h).toFixed(1)} ${(d - 3 * m - 2.6 * h).toFixed(1)},${(f - 3 * h + 2.6 * m).toFixed(1)} ${(d - 3 * m + 2.6 * h).toFixed(1)},${(f - 3 * h - 2.6 * m).toFixed(1)}`;
              return n(
                `g`,
                {
                  children: [
                    n(`g`, {
                      class: `strum-wave-arrow`,
                      'data-dir': S[r % T],
                      'data-air': i ? void 0 : ``,
                      children: [n(`path`, { d: u }), n(`polygon`, { points: g })],
                    }),
                    n(`circle`, {
                      class: `strum-wave-dot`,
                      'data-air': i ? void 0 : ``,
                      cx: e,
                      cy: P,
                      r: i ? 3.2 : 2,
                    }),
                  ],
                },
                t,
              );
            }),
          ],
        }),
        n(`img`, { ref: b, class: `strum-wave-pick`, src: d, alt: `` }),
      ],
    })
  );
}
var p = (e) => (/^[DU]$/.test(e) ? `strong` : /^[du]$/.test(e) ? `soft` : void 0);
function m({
  cells: e,
  stepsPerBeat: t,
  lit: r,
  count: i,
  wave: a,
  details: o,
  picked: s,
  onPick: l,
  onHover: u,
}) {
  return n(`span`, {
    class: `steps-wrap`,
    'aria-hidden': `true`,
    'data-wave': a ? `` : void 0,
    children: [
      a && n(f, { ...a, count: e.length }),
      n(`span`, {
        class: `steps`,
        children: e.map((e, i) =>
          n(
            `span`,
            {
              class: `step`,
              title: o?.[i] ? void 0 : e === `-` ? c(`Rest`) : e,
              'data-beat': i % t === 0 || void 0,
              'data-rest': e === `-` || void 0,
              'data-weight': p(e),
              'data-lit': i === r || void 0,
              'data-detail': o?.[i] ? `` : void 0,
              'data-picked': i === s || void 0,
              onClick: o?.[i] && l ? () => l(i) : void 0,
              onPointerEnter:
                o?.[i] && u
                  ? (e) => {
                      e.pointerType === `mouse` && u(i);
                    }
                  : void 0,
              onPointerLeave: o?.[i] && u ? () => u(null) : void 0,
              children: e === `-` ? `` : e,
            },
            i,
          ),
        ),
      }),
      i &&
        i.length === e.length &&
        n(`span`, {
          class: `steps steps--count`,
          children: i.map((e, r) =>
            n(`span`, { class: `step-count`, 'data-beat': r % t === 0 || void 0, children: e }, r),
          ),
        }),
    ],
  });
}
export { m as t };
