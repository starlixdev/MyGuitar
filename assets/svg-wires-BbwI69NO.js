import { i as e, t } from './string-image-BMVGmF-q.js';
var n;
function r() {
  return (n ??= fetch(t, { priority: `low` })
    .then(async (e) => {
      if (!e.ok) throw Error(`String texture unavailable`);
      let t = URL.createObjectURL(await e.blob());
      try {
        if (typeof Image < `u`) {
          let e = new Image();
          ((e.decoding = `async`), (e.src = t), await e.decode());
        }
        return t;
      } catch (e) {
        throw (URL.revokeObjectURL(t), e);
      }
    })
    .catch(() => null));
}
var i = `http://www.w3.org/2000/svg`,
  a = new WeakMap();
function o(e, t, n) {
  let r = a.get(e);
  (r || ((r = new Map()), a.set(e, r)), r.get(t) !== n && (r.set(t, n), e.setAttribute(t, n)));
}
var s = { width: 2172, height: 724 },
  c = {
    bronze: { base: `#b18338`, core: `#fbe2a2`, coreRatio: 0.55, opacity: 1 },
    steel: { base: `#aeb7bd`, core: `#ffffff`, coreRatio: 0.55, opacity: 1 },
    silver: { base: `#97a1a7`, core: `#f4f7f9`, coreRatio: 0.55, opacity: 1 },
    nylon: { base: `#eee6d4`, core: `#fffcf4`, coreRatio: 0.3, opacity: 0.5 },
  };
function l(e) {
  let t = ``;
  for (let n = 0; n + 1 < e.length; n += 2)
    t += `${n ? `L` : `M`}${e[n].toFixed(2)} ${e[n + 1].toFixed(2)}`;
  return t;
}
function u(e, t, n = {}) {
  let r = document.createElementNS(i, e);
  for (let [e, t] of Object.entries(n)) o(r, e, t);
  return (t.append(r), r);
}
var d = 0;
function f(t) {
  let n = null,
    i = `gs-wires-${++d}`,
    a = u(`defs`, t);
  a.innerHTML =
    `<filter id="${i}-gamma" color-interpolation-filters="sRGB"><feComponentTransfer><feFuncA type="gamma" amplitude="1" exponent="0.4545" offset="0"/></feComponentTransfer></filter>` +
    [`bronze`, `silver`]
      .map(
        (t) =>
          `<filter id="${i}-${t}" color-interpolation-filters="sRGB">${t === `silver` ? `<feColorMatrix type="saturate" values="0"/>` : ``}<feComponentTransfer>${[`R`, `G`, `B`].map((t) => `<feFunc${t} type="linear" slope="${e.approvedPreset.brightnessPercent / 100}"/>`).join(``)}</feComponentTransfer></filter>`,
      )
      .join(``);
  let f = u(`g`, t),
    p = ``,
    m = [],
    h = ``;
  function g(e) {
    let r = u(`g`, t),
      o = (e, t = {}) => u(`path`, e, { fill: `none`, 'stroke-linejoin': `round`, ...t }),
      s = o(r, { stroke: `#000` }),
      c = [o(r), o(r)],
      l = u(`g`, r, { style: `isolation: isolate` }),
      d = (e) => {
        let t = u(`g`, l, {
          style: `mix-blend-mode: plus-lighter`,
          ...(e ? { filter: `url(#${i}-gamma)` } : {}),
        });
        return { group: t, base: o(t), core: o(t) };
      },
      f = d(!0),
      p = `${i}-coil-${e}`,
      m = u(`pattern`, a, { id: p, patternUnits: `userSpaceOnUse` }),
      h = u(`image`, m, { ...(n ? { href: n } : {}), preserveAspectRatio: `none` }),
      g = d(!1);
    return {
      outer: r,
      shadow: s,
      trails: c,
      still: f,
      coil: u(`g`, r, { fill: `url(#${p})` }),
      strips: [],
      moving: g,
      highlight: [o(t), o(t)],
      pattern: m,
      image: h,
      patternKey: ``,
    };
  }
  function _(t, n) {
    let r = n.pitch,
      a = n.width,
      c = n.kind === `silver` ? `silver` : `bronze`,
      l = `${r},${a},${c}`;
    if (l === t.patternKey) return;
    t.patternKey = l;
    let u = e.sourceCrop,
      d = e.repeatTurns * r,
      f = d / u.width,
      p = a / u.height;
    for (let [e, n] of Object.entries({
      width: d,
      height: a,
      patternTransform: `translate(0 ${-a / 2})`,
    }))
      o(t.pattern, e, String(n));
    for (let [e, n] of Object.entries({
      x: -u.left * f,
      y: -u.top * p,
      width: s.width * f,
      height: s.height * p,
      filter: `url(#${i}-${c})`,
    }))
      o(t.image, e, String(n));
  }
  function v(e, t) {
    let [n, r, i, a] = t.rest,
      s = i - n,
      c = a - r,
      l = Math.hypot(s, c),
      d = t.runs.at(-1),
      f = 0;
    if (l > 0)
      for (let i = 0; i + 3 < d.length; i += 2) {
        let a = d[i],
          p = d[i + 1],
          m = d[i + 2],
          h = d[i + 3],
          g = (e, t) => (Math.abs(s) > 1e-6 ? ((e - n) * l) / s : ((t - r) * l) / c),
          _ = g(a, p),
          v = g(m, h),
          y = v - _;
        if (Math.abs(y) < 1e-6) continue;
        let b = e.strips[f] ?? (e.strips[f] = u(`path`, e.coil)),
          x = (m - a) / y,
          S = (h - p) / y,
          C = Math.max(0, Math.min(_, v) - 0.15),
          w = Math.min(l, Math.max(_, v) + 0.15),
          T = t.width / 2;
        (o(b, `d`, `M${C} ${-T}H${w}V${T}H${C}Z`),
          o(b, `transform`, `matrix(${x} ${S} ${-c / l} ${s / l} ${a - x * _} ${p - S * _})`),
          f++);
      }
    for (; e.strips.length > f;) e.strips.pop().remove();
  }
  function y(e) {
    let t = e ? JSON.stringify(e) : ``;
    if (t !== p && ((p = t), f.replaceChildren(), e)) {
      for (let t of e.rects)
        u(`rect`, f, {
          x: String(t.x),
          y: String(t.y),
          width: String(t.w),
          height: String(t.h),
          fill: t.fill,
        });
      for (let t of e.slots)
        u(`path`, f, {
          d: `M${t.x1} ${t.y1}L${t.x2} ${t.y2}`,
          stroke: `rgba(91, 76, 51, 0.55)`,
          'stroke-width': String(t.width),
          fill: `none`,
        });
    }
  }
  function b(e) {
    let n = `0 0 ${e.w} ${e.h}`;
    for (n !== h && (o(t, `viewBox`, n), (h = n)), y(e.nut); m.length < e.strings.length;)
      m.push(g(m.length));
    for (; m.length > e.strings.length;) {
      let e = m.pop();
      (e.outer.remove(), e.pattern.remove(), e.highlight.forEach((e) => e.remove()));
    }
    e.strings.forEach((e, t) => {
      let n = m[t],
        r = c[e.kind],
        i = e.runs.map(l).join(``),
        a = e.width.toFixed(3);
      (o(n.outer, `opacity`, String(e.opacity * r.opacity)),
        o(n.shadow, `d`, e.shadow ? i : ``),
        e.shadow &&
          (o(n.shadow, `stroke-width`, a),
          o(n.shadow, `opacity`, String(e.shadow.alpha)),
          o(n.shadow, `transform`, `translate(0 ${e.shadow.lift})`)));
      let s = e.motion ?? 0;
      for (let [t, a] of [
        [n.still, 1 - s],
        [n.moving, s],
      ])
        if (
          (o(t.group, `opacity`, a.toFixed(3)),
          o(t.group, `display`, a > 0 ? `inline` : `none`),
          !(a <= 0))
        )
          for (let [n, a, s] of [
            [t.base, r.base, e.width],
            [t.core, r.core, e.width * r.coreRatio],
          ])
            (o(n, `d`, i), o(n, `stroke`, a), o(n, `stroke-width`, s.toFixed(3)));
      let u = e.coils && e.rest && e.pitch ? e.coils : 0;
      (o(n.coil, `display`, u > 0 ? `inline` : `none`),
        u > 0 && (_(n, e), v(n, e), o(n.coil, `opacity`, u.toFixed(3))),
        n.trails.forEach((t, n) => {
          let i = e.ghosts?.[n];
          (o(t, `d`, i ? l(i.run) : ``),
            i &&
              (o(t, `stroke`, r.core), o(t, `stroke-width`, a), o(t, `opacity`, String(i.alpha))));
        }));
      let d = e.highlight;
      n.highlight.forEach((t, n) => {
        (o(t, `d`, d ? l(d.run) : ``),
          d &&
            (o(t, `stroke`, d.color),
            o(t, `stroke-width`, String(n === 0 ? d.glowWidth : d.width)),
            o(t, `opacity`, String(e.opacity * d.alpha * (n === 0 ? 0.22 : 1)))));
      });
    });
  }
  return {
    ready: r().then((e) => {
      if (((n = e), e)) for (let t of m) o(t.image, `href`, e);
    }),
    update(e) {
      b(e);
    },
  };
}
export { f as mountWireLayer };
