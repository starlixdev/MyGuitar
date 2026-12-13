import {
  N as e,
  W as t,
  dt as n,
  gt as r,
  it as i,
  mt as a,
  nt as o,
  rt as s,
  s as c,
  ut as l,
} from './catalog-CrWjazFb.js';
import { l as u } from './notes-B0u1JHH8.js';
import { a as d, d as f, i as p, n as m, o as h, s as g } from './preact-DQLwzdTU.js';
import { u as _ } from './i18n-S-B_ADX3.js';
import { t as ee } from './barStarts-CM_K1JDT.js';
import { n as te } from './progression-pvLVE0Eh.js';
var v =
  typeof navigator < `u` &&
  /Firefox\//.test(navigator.userAgent) &&
  new URLSearchParams(location.search).get(`stripsnap`) !== `old`;
function ne(e, t, n, r) {
  let i = ((e * Math.max(1, t)) / 6e4) * r * n,
    a = Math.round(i);
  return a < 1 || !Number.isFinite(i) || Math.abs(a / i - 1) > 0.2
    ? e
    : (a * 6e4) / (Math.max(1, t) * r * n);
}
function y(e, t, n) {
  let r = e * t * n;
  return (r - Math.floor(r)) / n;
}
var b = 1e3 / 60,
  x = !1,
  re = !1,
  S = new Set();
function ie(e) {
  if ((e && !x && S.add(e), !re && typeof requestAnimationFrame == `function`)) {
    re = !0;
    let e = [],
      t = (n) => {
        if ((e.push(n), e.length < 41)) return void requestAnimationFrame(t);
        let r = e
            .slice(1)
            .map((t, n) => t - e[n])
            .sort((e, t) => e - t),
          i = r[r.length >> 1],
          a = r.filter((e) => Math.abs(e - i) < i * 0.2),
          o = a.reduce((e, t) => e + t, 0) / a.length;
        ((x = !0), o > 3 && o < 50 && (b = o));
        for (let e of S) e(b);
        S.clear();
      };
    requestAnimationFrame(t);
  }
  return b;
}
var C = (e, t) => (t === `x` ? `translate3d(${-e}px, 0, 0)` : `translate3d(0, ${-e}px, 0)`),
  ae = class {
    element;
    animation = null;
    previous = null;
    anchor = null;
    constructor(e) {
      this.element = e;
    }
    update(e, t) {
      let {
        frame: n,
        position: r,
        beat: i,
        endBeat: a,
        beatPixels: o,
        bpm: s,
        enabled: c,
        axis: l = `y`,
        shift: u = 0,
      } = e;
      if (!r || !c || typeof this.element.animate != `function`) {
        (this.stop(), (this.element.style.transform = C(i * o + u, l)));
        return;
      }
      let d = r.at;
      if (r.when !== void 0) {
        let e = this.anchor ? this.anchor.at + (r.when - this.anchor.when) * 1e3 : NaN;
        Number.isFinite(e) && Math.abs(e - r.at) < 250
          ? (d = e)
          : (this.anchor = { when: r.when, at: r.at });
      }
      let f = 6e4 / Math.max(1, s),
        p = d - i * f,
        m = this.previous,
        h = !this.animation || !m || m.bpm !== s || m.beatPixels !== o || m.axis !== l;
      if (
        (h &&
          (this.animation?.cancel(),
          (this.animation = null),
          (this.element.style.transform = C(i * o + u, l)),
          (this.element.style.willChange = `transform`)),
        h || m.frame !== n || m.endBeat !== a || Math.abs(p - m.origin) > 40)
      ) {
        let e = this.animation;
        ((this.animation = this.element.animate(
          [{ transform: C(u, l) }, { transform: C(u + a * o, l) }],
          { duration: Math.max(1, a * f), easing: `linear`, fill: `both` },
        )),
          (this.animation.startTime = p - t),
          e?.cancel(),
          (this.previous = { frame: n, bpm: s, beatPixels: o, endBeat: a, origin: p, axis: l }));
      }
    }
    stop() {
      (this.animation?.cancel(),
        (this.animation = null),
        (this.previous = null),
        (this.anchor = null),
        (this.element.style.willChange = `auto`));
    }
  };
function w(e, t, n, i = !1) {
  let a = [],
    c = [],
    u = l(e, c, a);
  for (let e = 0; e < a.length; e++) a[e] === 1 && c[e] === -1 && (a[e] = 2);
  let d = new Map(),
    f = s(n, t),
    p = u.includes(-3) || u.includes(-4),
    m = (e, t, n = 0, r = -1) => {
      if (e < 0 || e >= 6 || t == null || d.has(e)) return;
      let i = n === 2 ? { string: e, fret: t, mute: p ? `ghost` : `dead` } : { string: e, fret: t };
      (r === 99
        ? (i.slide = { dir: `up`, legato: !0 })
        : r >= 0 && r !== t && (i.slide = { dir: r < t ? `up` : `down` }),
        d.set(e, i));
    };
  if (p && u.length === 1) {
    let e = t
      .map((e, t) => ({ string: t, fret: e }))
      .filter((e) => e.string >= n && e.fret != null);
    for (let t of u[0] === -4 ? e.slice(-4) : e) m(t.string, t.fret);
  } else {
    let e = u.map((e, t) => t).sort((e, t) => Number(u[e] >= 0) - Number(u[t] >= 0));
    for (let s of e) {
      let e = u[s];
      if (e === -1) m(n, t[n], a[s]);
      else if (e === -2) m(f, o(f, t), a[s]);
      else if (e !== -5 && e !== -3 && e !== -4) {
        let { string: o, fret: c } = r(e),
          { slideFrom: l } = r(e);
        (i &&
          c < 0 &&
          (o === n || o === f) &&
          (o = t.findIndex((e, t) => t > o && t !== n && t !== f && e != null)),
          m(o, c >= 0 ? c : t[o], a[s], l));
      }
    }
  }
  return [...d.values()];
}
function T(t, n, r) {
  let i = t.song;
  if (!i) return null;
  let a = ((n % t.bars.length) + t.bars.length) % t.bars.length,
    o = i.barPatterns,
    s = o?.length ? o[((n % o.length) + o.length) % o.length] : void 0,
    l = s === void 0 ? i.pattern : s;
  if (!l || l.kind !== `pick`) return null;
  let u = e(l.id);
  if (!u) return null;
  let d = u.stepsPerBeat * u.beatsPerBar,
    f = ee(t.bars[a] ?? ``, u.beatsPerBar),
    p = (r * 4) / u.stepsPerBeat,
    m = 0;
  f.forEach((e, t) => {
    e <= p && (m = t);
  });
  let h = te(t.bars, a, i.key, i.heldTops, m, i.voicings),
    g = h?.frets ?? [null, null, null, null, null, null],
    _ = (h && u.byChord?.[h.name]) || u.steps,
    v = i.barPatternStart?.length
      ? ((n % i.barPatternStart.length) + i.barPatternStart.length) % i.barPatternStart.length
      : 0,
    ne =
      ((((n - (i.barPatternStart?.length ? n - v + (i.barPatternStart[v] ?? v) : 0)) * d + r) %
        _.length) +
        _.length) %
      _.length,
    y = _[ne] ?? `-`,
    b = c.includes(u) && (u.technique ?? `fingers`) === `fingers`,
    x = w(y, g, h?.rootString ?? 0, b);
  for (let e of x)
    if (e.slide?.legato)
      for (let t = 1; t <= d * 2; t++) {
        let n = _[(((ne - t) % _.length) + _.length) % _.length] ?? `-`,
          r =
            n === `-` ? void 0 : w(n, g, h?.rootString ?? 0, b).find((t) => t.string === e.string);
        if (r) {
          e.slide.dir = r.fret > e.fret ? `down` : `up`;
          break;
        }
      }
  return { notes: x, perBar: d, stepsPerBeat: u.stepsPerBeat, token: y };
}
function E(e) {
  e = e.trim().replace(/^\.(\s+|$)/, ``);
  let t = e.split(/[\s+]/)[0] ?? ``;
  if (!t || t === `-`) return null;
  let n = /^[Dd](?:$|[>~])/.test(t)
      ? `down`
      : /^[Uu](?:$|[>~])/.test(t)
        ? `up`
        : /^x(?:$|[>~])/.test(t)
          ? `mute`
          : `pluck`,
    r = e.includes(`>`);
  return { kind: n, accent: r, soft: !r && (/^[du]$/.test(t) || e.includes(`~`)) };
}
function oe(t) {
  let n = [t.song?.pattern, ...(t.song?.barPatterns ?? [])],
    r = !1,
    i = !1;
  for (let t of new Map(n.filter((e) => e != null).map((e) => [`${e.kind}:${e.id}`, e])).values()) {
    if (t.kind === `strum`) {
      i = !0;
      continue;
    }
    let n = e(t.id);
    if (!n) continue;
    r = !0;
    let a = [n.steps, ...Object.values(n.byChord ?? {})];
    i ||= a.some((e) =>
      e.some((e) => {
        let t = E(e);
        return t && (t.kind !== `pluck` || t.accent);
      }),
    );
  }
  return { tablature: r, techniques: r && i };
}
var D = new WeakMap();
function O(e) {
  let t = D.get(e);
  if (t === void 0) {
    let r = n(e);
    ((t = a(r.byChord ? [r.steps, ...r.byChord.values()] : [r.steps])), D.set(e, t));
  }
  return t;
}
function k(n, r, a) {
  let o = n.song;
  if (!o) return null;
  let s = o.barPatterns,
    c = s?.length ? s[((r % s.length) + s.length) % s.length] : void 0,
    l = c === void 0 ? o.pattern : c;
  if (!l) {
    let n = o.pattern.kind === `pick` ? e(o.pattern.id) : t(o.pattern.id);
    return n
      ? { perBar: n.stepsPerBeat * n.beatsPerBar, stepsPerBeat: n.stepsPerBeat, stroke: null }
      : null;
  }
  if (l.kind === `pick`) {
    let t = T(n, r, a);
    if (!t) return null;
    let o = E(t.token),
      s = e(l.id),
      c = o?.kind === `pluck` && t.notes.length > 1 && !!s && O(s);
    return o?.kind === `mute` &&
      t.notes.some((e) => e.mute === `dead`) &&
      t.notes.some((e) => !e.mute)
      ? { ...t, stroke: { ...o, kind: i(a, t.stepsPerBeat) } }
      : { ...t, stroke: c ? { ...o, kind: `down` } : o };
  }
  let u = t(l.id);
  if (!u) return null;
  let d = u.stepsPerBeat * u.beatsPerBar,
    f = s?.length ? o.barPatternStart : void 0,
    p = f?.length ? ((r % f.length) + f.length) % f.length : 0,
    m =
      ((((r - (f?.length ? r - p + (f[p] ?? p) : 0)) * d + a) % u.steps.length) + u.steps.length) %
      u.steps.length;
  return { perBar: d, stepsPerBeat: u.stepsPerBeat, stroke: E(u.steps[m] ?? `-`) };
}
function se(e, t, n, r, i) {
  if (r < t || (r === t && i < n)) return -1;
  let a = k(e, t, n)?.perBar ?? 8,
    o = i - n;
  for (let n = t; n < r; n++) o += k(e, n, 0)?.perBar ?? a;
  return o;
}
var A = new WeakMap();
function ce(e) {
  let t = A.get(e);
  if (t === void 0) {
    t = 0;
    for (let n = 0; n < Math.max(1, e.bars.length); n++) {
      let r = k(e, n, 0)?.stepsPerBeat;
      r && (t = Math.max(t, r === 8 ? 4 : r === 12 ? 6 : r));
    }
    ((t ||= 2), A.set(e, t));
  }
  return t;
}
function le(e, t, n, r = 24) {
  let i = k(e, t, n);
  if (!i) return [];
  let a = [],
    o = t,
    s = n,
    c = 0;
  for (let t = 0; t < r; t++) {
    let t = k(e, o, s),
      n = t?.perBar ?? i.perBar,
      r = t?.stepsPerBeat ?? i.stepsPerBeat;
    (a.push({
      key: `${o}:${s}`,
      offset: c,
      stroke: t?.stroke ?? null,
      notes: t && `notes` in t ? t.notes : [],
      beat: s % r === 0 ? s / r + 1 : null,
    }),
      (c += 1 / r),
      ++s >= n && (o++, (s = 0)));
  }
  return a;
}
function ue({ cue: e, x: t, y: n, horizontal: r, compact: i = !1, inlineScale: a = 0.7 }) {
  let o =
    e.kind === `down`
      ? `M0 -7V7M-5 2 0 7 5 2`
      : e.kind === `up`
        ? `M0 7V-7M-5 -2 0 -7 5 -2`
        : e.kind === `mute`
          ? `M-5 -5 5 5M-5 5 5 -5`
          : `M2 4V-7L7 -5M2 4a3 2 0 1 1-6 0 3 2 0 1 1 6 0`;
  return m(`g`, {
    class: `new-strum-mark${i ? ` new-strum-mark--inline` : ``}`,
    transform: `translate(${t} ${n})`,
    'data-kind': e.kind,
    'data-accent': e.accent || void 0,
    'data-soft': e.soft || void 0,
    children: [
      !i && m(`rect`, { x: `-15`, y: `-13`, width: `30`, height: `26`, rx: `7` }),
      (!i || e.kind !== `pluck`) &&
        m(`path`, { class: `new-strum-symbol`, d: o, transform: i ? `scale(${a})` : void 0 }),
      e.accent &&
        m(`path`, {
          class: `new-strum-accent`,
          d: i
            ? e.kind === `pluck`
              ? `m-3 -2 4 2-4 2`
              : `m4 -7 3 2-3 2`
            : r
              ? `m10 -10 3 2-3 2`
              : `m20 -3 5 3-5 3`,
        }),
    ],
  });
}
var de = 4096,
  fe = 0.15;
function j({ store: e, song: t, horizontal: n, roomy: r = !1, barShift: i = 0 }) {
  let a = p(null),
    o = p(null),
    s = p(null),
    c = p(null),
    [l, ee] = g({ width: 88, height: 100, scale: 1 }),
    [te, b] = g(() => (v ? ie() : 1e3 / 60)),
    [x, re] = g(!document.hidden),
    [S, C] = g(() => matchMedia(`(prefers-reduced-motion: reduce)`).matches),
    w =
      e.transport.value === `playing` && (e.position.value?.bar ?? -1) >= 0
        ? e.position.value
        : null,
    T = d(
      () => ({
        ...t,
        song: t.song && { ...t.song, key: e.musicalKey.value, heldTops: e.heldTops.value },
      }),
      [t, e.musicalKey.value, e.heldTops.value],
    ),
    { tablature: E, techniques: D } = d(() => oe(t), [t]),
    O = !E,
    A = Math.max(0, (w?.bar ?? Math.floor(e.resumeBar.value)) - i),
    j = d(() => k(T, A, 0), [T, A]),
    M = j?.perBar ?? 8,
    N = j?.stepsPerBeat ?? 2,
    P = w
      ? Math.floor((w.step * M) / Math.max(1, w.stepsPerBar))
      : Math.min(M - 1, Math.floor((e.resumeBar.value % 1) * M + 1e-7)),
    { width: F, height: I, scale: pe } = l,
    L = n && F < 80,
    R = L ? 0 : 21,
    z = Math.max(8, 2 * N),
    B = Math.floor(P / z) * z,
    V = d(() => ce(t), [t]),
    H = O ? 34 : n ? 24 : 20,
    me = (H * V) / N,
    U = Math.min(Math.round(64 * Math.max(1, N / V)), z + Math.ceil((n ? F : I) / me) + 3),
    he = Math.max(16, Math.floor(de / me) - U),
    ge = p(null),
    W = ge.current,
    _e = W && W.song === T && W.ahead === U ? se(T, W.bar, W.step, A, B) : -1;
  (!W || _e < 0 || _e > W.size - U) &&
    ((W = { song: T, bar: A, step: B, ahead: U, size: he + U }), (ge.current = W));
  let { bar: ve, step: ye, size: be } = W,
    G = d(() => {
      if (!x) return [];
      let e = le(T, ve, ye, Math.max(0, _e) + U),
        t = e.findIndex((e) => e.key === `${A}:${B}`);
      return t < 0 ? le(T, A, B, U) : e.slice(t);
    }, [T, ve, ye, A, B, U, x]),
    xe = e.bpm.value,
    K = v ? ne(V * H, xe, pe, te) : V * H,
    q = v ? y((ve * M + ye) / N, K, pe) : 0,
    Se = (G[0]?.offset ?? 0) + ((w ? (w.step * M) / Math.max(1, w.stepsPerBar) : P) - B) / N,
    Ce = (G.at(-1)?.offset ?? 0) + 1 / N,
    J = n ? (L ? 16 : 36) : Math.min(52, Math.max(32, I * 0.3)),
    we = J + q + Math.max(Ce, be / N) * K + 20,
    Y = n ? 4 : D ? 23 : 10,
    Te = r ? 1 : 0.7,
    Ee = 7 * Te + 1,
    De = I - (r ? 3 : 2) - Ee,
    Oe = De - Ee - (r ? 5 : 3),
    ke = Oe - 9 - Y >= 90 ? Oe - 9 : (Oe + Y / 10) / 1.1,
    X = Math.max(Y, n ? (D ? ke : I - 4) : F - 8),
    Z = (e) => Y + ((n ? 5 - e : e) * (X - Y)) / 5,
    Q = n ? Math.min(18, (X - Y) / 5) : 18,
    $ = n ? Math.min(11, Math.max(9, Math.round(Q))) : D ? 10 : 11,
    Ae = n ? $ : Math.max(8, Math.min($, ((X - Y) / 5 - 1.5) / 1.5)),
    je = d(
      () =>
        m(`svg`, {
          width: n ? we : F,
          height: n ? I : we,
          'aria-hidden': `true`,
          children: G.map((e) => {
            let t = J + q + e.offset * K;
            return m(
              `g`,
              {
                class: `new-pattern-event`,
                'data-step': e.key,
                children: [
                  e.beat !== null &&
                    m(`g`, {
                      class: `new-pattern-beat`,
                      children: n
                        ? m(`line`, { x1: t, x2: t, y1: O ? 19 : 4, y2: I - 4 })
                        : m(`line`, { x1: D ? 3 : Y - 5, x2: X + 5, y1: t, y2: t }),
                    }),
                  O &&
                    e.beat !== null &&
                    m(`text`, {
                      class: `new-strum-beat-number`,
                      x: n ? t : 12,
                      y: n ? 9 : t,
                      'text-anchor': `middle`,
                      'dominant-baseline': `central`,
                      children: e.beat,
                    }),
                  e.stroke &&
                    (O || (D && (e.stroke.kind !== `pluck` || e.stroke.accent))) &&
                    m(ue, {
                      cue: e.stroke,
                      x: n ? t : O ? F / 2 + 3 : 8,
                      y: n ? (O ? I / 2 + 7 : De) : t,
                      horizontal: n,
                      compact: !O,
                      inlineScale: Te,
                    }),
                  E &&
                    e.notes.map((e) => {
                      let r = e.mute === `ghost`,
                        i = !r && !!e.slide && e.mute !== `dead`,
                        a = i ? (e.slide.dir === `up` ? `/` : `\\`) : ``,
                        o = i && n,
                        s =
                          e.mute === `dead`
                            ? `x`
                            : r
                              ? `(${e.fret})`
                              : o
                                ? `${a}${e.fret}`
                                : String(e.fret),
                        c = r
                          ? Ae * (e.fret > 9 ? 1.05 : 0.75) + 2
                          : o
                            ? Ae * (e.fret > 9 ? 0.95 : 0.65) + 2
                            : s.length > 1
                              ? 10
                              : 8;
                      return m(
                        `g`,
                        {
                          class: `new-picking-note${e.mute ? ` is-${e.mute}` : ``}${i ? ` is-slide` : ``}`,
                          children: [
                            m(`rect`, {
                              x: (n ? t : Z(e.string)) - c,
                              y: (n ? Z(e.string) : t) - Q / 2,
                              width: c * 2,
                              height: Q,
                              rx: Math.min(5, Q / 3),
                            }),
                            m(`text`, {
                              x: n ? t : Z(e.string),
                              y: n ? Z(e.string) : t,
                              style: { fontSize: `${r || o ? Ae : $}px` },
                              'text-anchor': `middle`,
                              'dominant-baseline': `central`,
                              children: r
                                ? m(f, {
                                    children: [
                                      `(`,
                                      m(`tspan`, {
                                        dx: `-${fe}em`,
                                        'dominant-baseline': `central`,
                                        children: e.fret,
                                      }),
                                      m(`tspan`, {
                                        dx: `-${fe}em`,
                                        'dominant-baseline': `central`,
                                        children: `)`,
                                      }),
                                    ],
                                  })
                                : s,
                            }),
                            i &&
                              !o &&
                              m(`text`, {
                                class: `new-picking-slide`,
                                x: Z(e.string),
                                y: t - Q * 0.62,
                                style: { fontSize: `${Math.round($ * 0.85)}px` },
                                'text-anchor': `middle`,
                                'dominant-baseline': `central`,
                                children: a,
                              }),
                          ],
                        },
                        e.string,
                      );
                    }),
                ],
              },
              e.key,
            );
          }),
        }),
      [G, F, I, we, K, q, E, D, n, r],
    );
  return (
    h(() => {
      let e = a.current;
      if (!e) return;
      let t = () => {
          let t = devicePixelRatio * (e.getBoundingClientRect().width / e.offsetWidth || 1);
          ee((n) =>
            n.width === e.clientWidth &&
            n.height === e.clientHeight &&
            Math.abs(n.scale - t) < 0.001
              ? n
              : { width: e.clientWidth, height: e.clientHeight, scale: t },
          );
        },
        n = new ResizeObserver(t);
      return (n.observe(e), t(), () => n.disconnect());
    }, []),
    h(() => {
      let e = o.current;
      if (!e) return;
      let t = new ae(e);
      (v && ie(b), (s.current = t));
      let n = matchMedia(`(prefers-reduced-motion: reduce)`),
        r = () => {
          (document.hidden && t.stop(), re(!document.hidden));
        },
        i = () => {
          (n.matches && t.stop(), C(n.matches));
        };
      return (
        document.addEventListener(`visibilitychange`, r),
        n.addEventListener(`change`, i),
        () => {
          (t.stop(),
            (s.current = null),
            document.removeEventListener(`visibilitychange`, r),
            n.removeEventListener(`change`, i));
        }
      );
    }, []),
    h(() => {
      let e = o.current?.querySelector(`[data-step="${A}:${P}"]`) ?? null;
      (c.current !== e &&
        (c.current?.removeAttribute(`data-current`),
        e?.setAttribute(`data-current`, ``),
        (c.current = e)),
        s.current?.update(
          {
            frame: G,
            position: w,
            beat: Se,
            endBeat: Ce,
            beatPixels: K,
            shift: q,
            bpm: xe,
            enabled: x && !S,
            axis: n ? `x` : `y`,
          },
          performance.timeOrigin,
        ));
    }, [G, w?.at, w?.when, A, P, Se, Ce, K, q, xe, x, S, n]),
    m(`div`, {
      class: `new-pattern-strip`,
      ref: a,
      style: { '--new-pattern-gutter': `${R}px` },
      'data-axis': n ? `horizontal` : `vertical`,
      'data-strum': O || void 0,
      'data-techniques': D || void 0,
      'data-playing': !!w || void 0,
      role: `img`,
      'aria-label': `${O ? `Strumming timeline: down and up arrows, crosses for muted hits, chevrons for accents.` : `Picking tablature: six strings, fret numbers from the capo, x for a dead note, brackets for a ghost note, down and up arrows for strums, crosses for fully muted strokes, chevrons for accents, a slash before a fret for a slide into it.`} ${n ? `Notes move right to left` : `Notes move up`} toward the gold playhead.`,
      children: [
        m(`svg`, {
          width: `100%`,
          height: `100%`,
          viewBox: `0 0 ${F} ${I}`,
          'aria-hidden': `true`,
          children: O
            ? m(f, {
                children: [
                  !L &&
                    m(`text`, {
                      class: `new-strum-beat-heading`,
                      x: `6`,
                      y: `10`,
                      'dominant-baseline': `central`,
                      children: _(`Beat`),
                    }),
                  n
                    ? m(`line`, {
                        class: `new-strum-guide`,
                        x1: R,
                        x2: F,
                        y1: I / 2 + 7,
                        y2: I / 2 + 7,
                      })
                    : m(`line`, {
                        class: `new-strum-guide`,
                        x1: F / 2 + 3,
                        x2: F / 2 + 3,
                        y1: `21`,
                        y2: I,
                      }),
                ],
              })
            : Array.from({ length: 6 }, (t, r) => {
                let i = Z(r),
                  a = u((e.tuning.value[r] ?? 40) % 12, !1);
                return m(
                  `g`,
                  {
                    children: [
                      m(`line`, {
                        class: `new-picking-string`,
                        'stroke-width': 0.6 + (5 - r) * 0.15,
                        x1: n ? R : i,
                        x2: n ? F : i,
                        y1: n ? i : 21,
                        y2: n ? i : I,
                      }),
                      !L &&
                        m(`text`, {
                          class: `new-picking-string-name`,
                          x: n ? 8 : i,
                          y: n ? i : 10,
                          'text-anchor': `middle`,
                          'dominant-baseline': `central`,
                          children: r === 5 ? a.toLowerCase() : a,
                        }),
                    ],
                  },
                  r,
                );
              }),
        }),
        m(`div`, {
          class: `new-pattern-window`,
          children: m(`div`, { ref: o, class: `new-pattern-track`, children: je }),
        }),
        m(`svg`, {
          class: `new-pattern-overlay`,
          width: `100%`,
          height: `100%`,
          viewBox: `0 0 ${F} ${I}`,
          'aria-hidden': `true`,
          children: n
            ? m(`line`, { class: `new-pattern-playhead`, x1: J, x2: J, y1: O ? 19 : 3, y2: I - 3 })
            : m(`line`, {
                class: `new-pattern-playhead`,
                x1: D ? 2 : Y - 7,
                x2: X + 7,
                y1: J,
                y2: J,
              }),
        }),
      ],
    })
  );
}
export { oe as n, j as t };
