import { et as e, it as t } from './catalog-CrWjazFb.js';
var n = {
    [e.Rest]: 0,
    [e.Down]: 0.78,
    [e.LightDown]: 0.48,
    [e.Up]: 0.68,
    [e.LightUp]: 0.42,
    [e.Chuck]: 0.7,
  },
  r = { backbeat: 0.2, downbeat: 0.08, late: 0.2, even: 0 };
(r.backbeat, r.downbeat);
var i = 0.03,
  a = 0.95,
  o = 0.82,
  s = 0.12,
  c = 0.4,
  l = 0.32,
  u = 0.14,
  d = 0.3,
  f = 0.25,
  p = { beat: 10, eighth: 11, sixteenth: 13 },
  m = 0.045,
  h = 0.03,
  g = 0.07,
  _ = 0.35,
  v = 0.65;
function y() {
  return {
    action: 0,
    direction: `down`,
    velocity: 0,
    gapMs: 0,
    lo: 0,
    hi: 5,
    single: -1,
    offsetSec: 0,
    palmMute: !1,
    followSec: 0,
    followVelocity: 0,
    chokeSec: 0,
    chokeLo: 0,
    chokeBassTc: 0,
  };
}
function b(e, t, n) {
  return n === 3 && t === 4
    ? e === 0 || e === 6
      ? `full`
      : `off`
    : e % t === 0
      ? e === 0 || (e * 4) / t == n * 2
        ? `full`
        : `beat`
      : `off`;
}
var x = 1;
function S() {
  x = (x + 1831565813) >>> 0;
  let e = x;
  return (
    (e = Math.imul(e ^ (e >>> 15), e | 1)),
    (e ^= e + Math.imul(e ^ (e >>> 7), e | 61)),
    ((e ^ (e >>> 14)) >>> 0) / 4294967296
  );
}
function C() {
  let e = Math.sqrt(-2 * Math.log(Math.max(1e-12, S()))) * Math.cos(2 * Math.PI * S());
  return e < -2.5 ? -2.5 : e > 2.5 ? 2.5 : e;
}
var w = (e, t) => e[t] !== null && e[t] !== void 0;
function T(t, n, r) {
  let i = 0;
  for (let a = n - (n % r); a < n; a++) (t[a] === e.Down || t[a] === e.LightDown) && i++;
  return i;
}
function E(e, t) {
  let n = 0;
  for (let r = Math.max(0, t); r < 6; r++) w(e, r) && n++;
  return n;
}
function D(e, t, n) {
  let r = 0,
    i = 5;
  for (let a = 5; a >= Math.max(0, t) && !(w(e, a) && ((i = a), ++r >= n)); a--);
  return i;
}
function O(e, t, n) {
  let r = 0,
    i = Math.max(0, t);
  for (let a = Math.max(0, t); a < 6 && !(w(e, a) && ((i = a), ++r >= n)); a++);
  return i;
}
var k = typeof location < `u` && new URLSearchParams(location.search).get(`rootskip`) === `old`;
function A(e, t) {
  let n = Math.max(0, t);
  return k ? n : E(e, n + 1) > 0 ? n + 1 : n;
}
function j(e, t) {
  return e === 0 || (t === 4 && e === 2);
}
function M(e, t, n, i) {
  if (t % n !== 0) return -(e.offbeatTrim ?? 0.12);
  let a = Math.floor(t / n),
    o = e.accentAmount ?? r[e.accent];
  switch (e.accent) {
    case `backbeat`:
      return i === 4 && a % 2 == 1 ? o : 0;
    case `downbeat`:
      return a === 0 ? o : j(a, i) ? o / 2 : 0;
    case `late`:
      return i === 4 && a >= 2 ? o : 0;
    default:
      return 0;
  }
}
function N(e, t, n, r = `down`) {
  let i = Math.max(1, t - 1),
    a = (e.gapMs ?? 8) * (r === `up` ? (e.upGapFactor ?? 1) : 1),
    o = Math.min(e.maxSpreadMs ?? 30, (n * 1e3) / 3) / i;
  return Math.max(1.5, Math.min(a, o));
}
function P(e, t) {
  let n = e % t;
  return n === 0 ? p.beat : t === 4 && n % 2 == 1 ? p.sixteenth : p.eighth;
}
function F(e, t) {
  return e === `all` || (e === `verse` && Math.floor(Math.max(0, t) / 2) % 2 == 0);
}
function I(e, t, n, r, i, a = 0) {
  let o = e.phraseBars ?? 0;
  return o <= 0 || t === void 0 || t < 0 || a > (e.phraseMaxBpm ?? 1 / 0) || t % o !== o - 1
    ? !1
    : Math.floor(n / r) === i - 1;
}
function L(t, n, r) {
  for (let i = n - (n % r); i < n; i++) if (t[i] !== e.Rest) return !1;
  return !0;
}
function R(t, n) {
  let r = t.length,
    i = 0;
  for (; i < r - 1 && t[(n + 1 + i) % r] === e.Rest;) i++;
  return i;
}
function z(t, n, r, i) {
  return (t.choke ?? 0) <= 0 || !r || r.length === 0 || r[(i + 1) % r.length] !== e.Rest
    ? !1
    : n <= (t.chokeMaxBpm ?? 1 / 0);
}
function B(e, t) {
  return t || e >= 0.25 ? g : _;
}
function V(t, n, r) {
  if (r % 2 != 0 || n % 2 != 1 || t[n] !== e.Rest) return !1;
  let i = t[(n + t.length - 1) % t.length];
  return i === e.Down || i === e.LightDown;
}
function H(e, t, n, r, i, a, o, s, c) {
  let l;
  return (
    (l = e
      ? n && r === 0
        ? a
        : n && i >= 0.9
          ? s < 0.5
            ? a
            : a - 1
          : n && i >= 0.7
            ? 4 + +(s < 0.3)
            : t
              ? 3 + +(s < 0.5)
              : 3 + +(s < 0.3)
      : (t ? 3 : 2 + +(s < 0.6)) + +(c < o)),
    Math.max(1, Math.min(a, l))
  );
}
function U(r, p) {
  ((r.action = 0),
    (r.single = -1),
    (r.offsetSec = 0),
    (r.hi = 5),
    (r.palmMute = !1),
    (r.followSec = 0),
    (r.followVelocity = 0),
    (r.chokeSec = 0),
    (r.chokeLo = 0),
    (r.chokeBassTc = 0));
  let h = p.stroke,
    g = p.stepsPerBeat,
    _ = 60 / p.bpm / g;
  if (p.feel.clean) {
    if (h === e.Rest) return;
    let n = p.feel.levels,
      i = n?.length ? n[p.step % n.length] : void 0;
    if (h === e.Chuck) {
      ((r.action = 2),
        (r.direction = t(p.step, g)),
        (r.velocity = K(i ?? 0.54, f, 1)),
        (r.gapMs = 0));
      return;
    }
    let a = h === e.Down || h === e.LightDown,
      o = h === e.LightDown || h === e.LightUp,
      s = E(p.frets, p.root);
    if (s === 0) return;
    ((r.action = 1), (r.direction = a ? `down` : `up`));
    let c = p.feel.boom === !0;
    if (c && a && p.step % g === 0) {
      let e = p.step / g;
      if (e === 0 || (p.beats === 4 && e === 2)) {
        ((r.single = e === 0 && (p.beats !== 3 || (p.bar ?? 0) % 2 == 0) ? p.root : p.altBass),
          (r.lo = r.single),
          (r.hi = r.single),
          (r.velocity = K(i ?? 0.8, f, 1)),
          (r.gapMs = 0));
        return;
      }
    }
    let l;
    if (a && !c && p.feel.offDowns === `bass` && b(p.step, g, p.beats) === `off`)
      ((l = Math.min(2, s)), (r.lo = Math.max(0, p.root)), (r.hi = O(p.frets, p.root, l)));
    else if (a && p.full !== !1 && !c) ((r.lo = Math.max(0, p.root)), (l = s));
    else {
      let e = A(p.frets, p.root);
      ((l = Math.min(4, E(p.frets, e))), (r.lo = D(p.frets, e, l)));
    }
    ((r.velocity = K(
      (i ??
        (a ? 0.76 : 0.7) - (o ? 0.1 : 0) + (p.step === 0 ? (p.feel.accentAmount ?? 0.035) : 0)) *
        (a ? 1 : (p.feel.upScale ?? 1)),
      f,
      1,
    )),
      (r.gapMs = N(p.feel, l, _, r.direction)));
    return;
  }
  if (h === e.Rest) {
    let e = p.feel.ghosts ?? 0;
    if (
      e <= 0 ||
      !p.steps ||
      !V(p.steps, p.step, g) ||
      ((x = (p.rand * 4294967296) >>> 0), S() >= e) ||
      I(p.feel, p.bar, p.step, g, p.beats, p.bpm)
    )
      return;
    let t = A(p.frets, p.root),
      n = Math.max(1, E(p.frets, t)),
      i = Math.min(n, 2 + +(S() < 0.5));
    ((r.action = 1),
      (r.direction = `up`),
      (r.lo = D(p.frets, t, i)),
      (r.velocity = K(l + C() * (p.feel.velocitySd ?? 0.13) * 0.5, 0.2, 0.45)),
      (r.gapMs = N(p.feel, i, _, `up`)));
    let a = (C() * P(p.step, g) * (p.feel.timingScale ?? 1)) / 1e3;
    r.offsetSec = K((p.feel.laidBackMs ?? 3) / 1e3 + a + (p.wanderSec ?? 0), -0.03, m);
    return;
  }
  x = (p.rand * 4294967296) >>> 0;
  let v = p.step % g === 0,
    y = Math.floor(p.step / g),
    w = p.wanderSec ?? 0,
    T = (C() * P(p.step, g) * (p.feel.timingScale ?? 1)) / 1e3,
    R = C() * (p.feel.velocitySd ?? 0.13),
    z = p.steps !== void 0 && I(p.feel, p.bar, p.step, g, p.beats, p.bpm);
  if (z && !L(p.steps, p.step, g)) return;
  if (h === e.Chuck) {
    ((r.action = 2),
      (r.direction = g % 2 == 0 && p.step % 2 == 1 ? `up` : `down`),
      (r.velocity =
        p.prev !== e.Rest && p.prev !== e.Chuck && g === 4 && !v
          ? d
          : n[h] + (v ? M(p.feel, p.step, g, p.beats) : -0.15)),
      (r.velocity = K(r.velocity + R * 0.5, 0.1, 1)),
      (r.offsetSec = K(T * 0.5 + w, -0.03, m)));
    return;
  }
  let B = h === e.Down || h === e.LightDown,
    U = h === e.Down || h === e.Up;
  ((r.action = 1), (r.direction = B ? `down` : `up`));
  let q = n[h] + (U || v ? M(p.feel, p.step, g, p.beats) : 0);
  (!B && p.prev === e.Rest && (q += i),
    (r.palmMute = F(p.feel.palmMute, p.bar ?? 0)),
    r.palmMute && v && (q += u));
  let J = Math.max(1, E(p.frets, p.root)),
    Y = 0;
  if (B && v && j(y, p.beats)) {
    let e = p.feel.boom === !0,
      t = e ? 1 : Math.min(1, (p.feel.bassNotes ?? 0) / 2);
    if (t > 0 && S() < t) {
      if (
        ((r.single = y === 0 ? p.root : p.altBass),
        (r.velocity = K((e ? a : o) + R * 0.5, 0.3, 1)),
        (r.gapMs = 0),
        (r.offsetSec = K(T + w, -0.03, m)),
        e || J < 3)
      )
        return;
      let t = p.steps ? W(p.steps, p.step, g) : !1;
      (t && (Y = 1), (r.followSec = g === 4 ? (t ? _ : c * _) : _ / 2));
      let n = Math.max(2, Math.min(J - 1, 3 + +(S() < 0.4)));
      ((r.lo = D(p.frets, p.root, n)),
        (r.hi = 5),
        (r.followVelocity = K(q - s + C() * (p.feel.velocitySd ?? 0.13), f, 1)),
        (r.gapMs = N(p.feel, n, _, `down`)),
        G(r, p, z, Y, r.followSec, _));
      return;
    }
  }
  G(r, p, z, 0, 0, _);
  let X = H(B, U, v, y, q, J, p.feel.upReach ?? 0.35, S(), S());
  if ((p.feel.boom && (X = Math.min(X, 4)), r.palmMute))
    ((r.lo = Math.max(0, p.root)), (r.hi = O(p.frets, p.root, Math.min(X, 4))));
  else if (U && v && (!p.feel.boom || k))
    ((r.lo = Math.max(0, p.root)), (r.hi = O(p.frets, p.root, X)));
  else {
    let e =
      B && v && (y === 0 || q >= 0.9) && !p.feel.boom ? Math.max(0, p.root) : A(p.frets, p.root);
    if (
      ((X = Math.max(1, Math.min(X, E(p.frets, e)))),
      (r.lo = D(p.frets, e, X)),
      B && (!U || !v) && X >= 3 && S() < (p.feel.skipHighE ?? 0.45))
    ) {
      r.hi = 4;
      let t = D(p.frets, e, X + 1);
      t < r.lo ? (r.lo = t) : X--;
    }
  }
  ((r.velocity = K(q + R, f, 1)), (r.gapMs = N(p.feel, X, _, r.direction)));
  let Z = ((X - 1) * r.gapMs) / 1e3,
    Q = B ? 0 : (p.feel.laidBackMs ?? 3) / 1e3;
  r.offsetSec = K(-0.1 * Z + Q + T + w, -0.03, m);
}
function W(t, n, r) {
  return r === 4 && t[(n + 1) % t.length] === e.Rest;
}
function G(e, t, n, r, i, a) {
  let o = t.step + r,
    s = 0;
  (n
    ? (s = v)
    : z(t.feel, t.bpm, t.steps, o) && S() < (t.feel.chokeChance ?? 1) && (s = t.feel.choke ?? 0),
    !(s <= 0) &&
      ((e.chokeSec = (r > 0 ? r * a : i) + s * a),
      (e.chokeLo = Math.min(5, Math.max(0, t.root) + 2)),
      (e.chokeBassTc = B((t.steps ? R(t.steps, o) : 0) * a, n))));
}
function K(e, t, n) {
  return e < t ? t : e > n ? n : e;
}
export { N as a, U as i, T as n, y as r, h as t };
