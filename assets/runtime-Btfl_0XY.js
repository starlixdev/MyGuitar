import { o as e } from './signals-CSqnLZAQ.js';
import { t } from './msg-Dfvzj6n2.js';
import {
  C as n,
  D as r,
  F as i,
  P as a,
  _t as o,
  b as s,
  dt as c,
  et as l,
  gt as u,
  nt as d,
  pt as f,
  rt as p,
  st as m,
} from './catalog-CrWjazFb.js';
import { l as h } from './notes-B0u1JHH8.js';
import { g, u as _ } from './keys-BmcoUeIG.js';
import { u as v } from './i18n-S-B_ADX3.js';
import { i as y } from './timing-vFlwY-Gk.js';
import { t as b } from './barStarts-CM_K1JDT.js';
import { n as x, r as S } from './progression-pvLVE0Eh.js';
import { t as C } from './off-shape-fingers-BJ3QR04N.js';
var w = {
    semis: o(`gracest`, 0, 2) ?? 0.8,
    upMs: o(`graceup`, 5, 200) ?? 35,
    downMs: o(`gracedown`, 5, 300) ?? 80,
    spread: 0.12,
  },
  T = 0.9;
function E(e, t, n = 0) {
  if (n > 0 && e.some((e) => e.vib === 3))
    return E(
      e.map((e) => (e.vib === 3 ? { ...e, beatSec: n } : e)),
      t,
    );
  let r = (e) => (e.slow ? 300 : e.quick ? 55 : 160);
  return e.some((e) => e.gap !== void 0)
    ? e.map((e) =>
        e.gap === void 0
          ? e
          : {
              ...e,
              glideMs: Math.min(r(e), e.gap * t * 1e3 * T),
              roomMs: e.gap * t * 1e3,
              ...(e.noteGap === void 0 ? {} : { noteMs: e.noteGap * t * 1e3 }),
            },
      )
    : e.some((e) => e.slow || e.quick)
      ? e.map((e) => (e.slow || e.quick ? { ...e, glideMs: r(e) } : e))
      : e;
}
var D = Math.random,
  O = (e) => 1 + (D() * 2 - 1) * e,
  k = 0.9,
  A = 0.3,
  j = 0.5,
  M = 0.12,
  N = 0.12,
  P = 0.14,
  F = 250,
  I = 0.95,
  L = 1500,
  R = {
    normal: { hz: 6.8, cents: 50, delaySec: 0.14, onsetSec: 0.06 },
    gentle: { hz: 5.2, cents: 28, delaySec: 0.3, onsetSec: 0.45, even: !0 },
    wide: { hz: 6.5, cents: 125, delaySec: 0.03, onsetSec: 0.02 },
    bent: { hz: 6.9, cents: 100, delaySec: 0.03, onsetSec: 0.08, centred: !0 },
  },
  z = 0.3,
  B = new WeakMap(),
  ee = [0, 0, 0, 0, 0, 0];
function V(e) {
  if (!e) return ee.fill(0);
  let t = B.get(e);
  return (t || B.set(e, (t = [0, 0, 0, 0, 0, 0])), t);
}
function te(e) {
  B.get(e)?.fill(0);
}
var ne = 4.4,
  re = 5.8;
function ie(e) {
  let t = R.gentle;
  if (!(e > 0)) return t;
  let n = [3, 2, 4].map((t) => t / e).find((e) => e >= ne && e <= re);
  return {
    ...t,
    hz: n ?? Math.min(re, Math.max(ne, 3 / e)),
    delaySec: Math.min(0.45, Math.max(0.25, e / 2)),
  };
}
var ae = 0.12;
function oe(e, t, n = 0, r = 0) {
  if (e === 3) {
    let e = ie(r);
    return {
      ...e,
      ...(t ? { centred: !0 } : {}),
      cents: e.cents * O(ae),
      delaySec: e.delaySec + n,
    };
  }
  let i = t ? R.bent : e === 2 ? R.wide : R.normal;
  return { ...i, cents: i.cents * O(z), delaySec: i.delaySec + n };
}
function se(e, t, n, r, i, a) {
  let o = r.to - n,
    s = o > i,
    c = o > 0 && o < 1,
    l = s && o > 0 ? o + D() * N * (c ? o : 1) : o,
    u = r.pre ? 0 : c && s && r.noteMs ? Math.min(L, r.noteMs * I) : (r.glideMs ?? 160) * O(M);
  return (
    e.bendAt?.(t, l, u, a, s ? k * O(A) : j),
    s &&
      o > 0 &&
      !c &&
      u > 0 &&
      r.roomMs !== void 0 &&
      r.roomMs > u + F + 60 &&
      e.bendAt?.(t, l + D() * P, F, a + u / 1e3 + 0.03),
    { semis: l, sec: u / 1e3 }
  );
}
function ce(e, t, n, r, i = n) {
  let a = V(i);
  for (let i of t) {
    if (!i.legato) continue;
    let t = i.string,
      o = n?.[t];
    if (o == null) continue;
    let s = 0;
    if (i.to !== void 0) {
      let n = a[t],
        { semis: c, sec: l } = se(e, t, o, i, n, r);
      (n > 0 && c <= 0 && !i.vib && e.vibratoAt?.(t, r, null), (a[t] = c), (s = l));
    }
    i.vib && e.vibratoAt?.(t, r, oe(i.vib, a[t] > 0, s, i.beatSec));
  }
}
var le = 60,
  ue = 0.25,
  de = 0.6,
  fe = 50,
  pe = 0.6;
function me(e, t, n, r) {
  return !(e[t] > 0) ||
    !(n & (1 << t)) ||
    r?.some((e) => !e.legato && e.string === t && e.to !== void 0)
    ? 0
    : Math.min(de, e[t] * ue);
}
function he(e, t, n, r, i, a) {
  if (!a) return;
  let o = V(r);
  for (let r of n) {
    let n = me(o, r, a, t);
    n > 0 && e.bendAt?.(r, n, le, i - le / 1e3, j);
  }
}
function ge(e, t, n, r, i, a, o = 0) {
  let s = V(i);
  for (let r of n) {
    let n = me(s, r, o, t);
    (n > 0 && (e.bendAt?.(r, n, 0, a), e.bendAt?.(r, 0, fe, a + 0.004, j)), (s[r] = 0));
  }
  if (t)
    for (let i of t) {
      if (i.legato || !n.includes(i.string)) continue;
      let t = i.string,
        o = r(t);
      if (o == null) continue;
      if (i.flick && i.to === void 0) {
        let n = w.upMs * O(M);
        (e.bendAt?.(t, w.semis * O(w.spread), n, a, k),
          e.bendAt?.(t, 0, w.downMs * O(M), a + n / 1e3 + 0.005, j));
      }
      let c = 0;
      if (i.to !== void 0) {
        let { semis: n, sec: r } = se(e, t, o, i, 0, a);
        ((s[t] = n), (c = r));
      }
      i.vib && e.vibratoAt?.(t, a, oe(i.vib, s[t] > 0, c, i.beatSec));
    }
}
var H = [[0], [1], [2], [3], [4], [5]],
  U = -1;
function _e(e, t) {
  let n = null;
  for (let r of e) {
    if (r < 512) continue;
    let { string: e, slideFrom: i } = u(r);
    i < 0 ||
      i === 99 ||
      (t && !t.includes(e)) ||
      ((n ??= [null, null, null, null, null, null])[e] = i);
  }
  return n;
}
function W(e, t, n) {
  if (e === -1) return ((U = -1), n);
  if (e === -2) {
    let e = p(n, t);
    return ((U = t[e] === null || t[e] === void 0 ? d(e, t) : -1), e);
  }
  let r = u(e);
  return ((U = r.fret), r.string);
}
function ve(e, t, n, r) {
  for (let i = e + 1; i <= 5; i++)
    if (i !== n && i !== r && t[i] !== null && t[i] !== void 0) return i;
  return -1;
}
var ye = 0.78,
  be = 0.7,
  xe = 0.64,
  G = 5,
  Se = 0.62,
  Ce = 0.8,
  we = 0.7,
  Te = 0.04,
  K = 0.5,
  Ee = 2,
  De = 0.02;
function Oe(e, t, n) {
  let r = 0;
  for (let i = 0; i < e.length; i++)
    n & (1 << i) ||
      e[i] === null ||
      e[i] === void 0 ||
      (t.some((e) => Math.abs(e - i) <= Ee) && (r |= 1 << i));
  return r;
}
function ke(e, t, n, r, i) {
  if (!t || !n.length || !e.damp) return;
  let a = Oe(t, n, r);
  for (let n = 0; n < t.length; n++) a & (1 << n) && (e.damp(H[n], De, i), (t[n] = null));
}
function q(e, t = 0) {
  let n = (e ? Ce : we) + t;
  return n < 0 ? 0 : n > 1 ? 1 : n;
}
function Ae(e, t, n, r, i, a, o, s = 0, c) {
  let l = _e(t),
    u = t[0] === -4 ? `up` : `down`,
    d = [...n],
    f = [],
    p = new Map();
  for (let e = 1; e < t.length; e++) {
    let i = W(t[e], n, r);
    (U >= 0 && (d[i] = U),
      !(d[i] === null || d[i] === void 0 || f.includes(i)) && (f.push(i), p.set(i, c?.[e] ?? 0)));
  }
  if (t.length === 1) {
    for (let e = 0; e < 6; e++)
      d[e] !== null && d[e] !== void 0 && ((u === `down` && e < r) || f.push(e));
    u === `up` && (f = f.slice(-4));
  }
  if (f.length === 0) return 0;
  f.sort((e, t) => (u === `up` ? t - e : e - t));
  let m = u === `up` ? xe : f.length >= 4 ? ye : be,
    h = s ? Math.max(0, Math.min(1, m + s)) : m;
  ke(
    e,
    o,
    f.filter((e) => p.get(e) === 1),
    f.reduce((e, t) => e | (1 << t), 0),
    i,
  );
  for (let t = 0; t < f.length;) {
    let n = p.get(f[t]) ?? 0,
      r = t + 1;
    for (; r < f.length && (p.get(f[r]) ?? 0) === n;) r++;
    (e.strum({
      direction: u,
      strings: f.slice(t, r),
      gapMs: G,
      velocity: h * (n === 2 ? K : 1),
      when: i + (t * G) / 1e3,
      frets: d,
      humanize: !1,
      clean: !0,
      picked: !0,
      song: !0,
      ...(n ? { palmMute: !0 } : {}),
      ...(n === 2 ? { touch: !0 } : {}),
      ...(a ? { fingers: a } : {}),
      ...(l ? { slides: l } : {}),
    }),
      (t = r));
  }
  if (o) {
    let e = X.get(o);
    if (e) for (let t of f) e[t] = f.length === 1;
    Ye(o, f, d, !1);
  }
  return f.length;
}
function je(e, t, n = !1) {
  return t - e <= (e >= 7 || (n && e >= 5) ? 4 : 3);
}
var J = (e, t, n) => {
  ((e.lo = n), (e.hi = n), (e.loString = t), (e.hiString = t));
};
function Me(e, t, n) {
  (n < e.lo ? ((e.lo = n), (e.loString = t)) : n === e.lo && t > e.loString && (e.loString = t),
    n > e.hi ? ((e.hi = n), (e.hiString = t)) : n === e.hi && t < e.hiString && (e.hiString = t));
}
var Ne = (e) => je(e.lo, e.hi, e.loString < e.hiString),
  Y = { lo: 0, hi: 0, loString: 0, hiString: 0 };
function Pe(e, t, n, r) {
  let i = -1;
  J(Y, t, n);
  for (let a = 0; a < e.length; a += 3) {
    if (e[a] !== i) {
      if (!Ne(Y)) return !1;
      ((i = e[a]), J(Y, t, n));
    }
    if (e[a + 1] === t) continue;
    let o = e[a + 2];
    if ((r === 1 && o < n) || (r === 4 && o > n)) return !1;
    Me(Y, e[a + 1], o);
  }
  return Ne(Y);
}
function Fe(e, t) {
  return !e || !t || e[0] !== e[1] || (e[2] ?? 1) !== 1 || t[1] !== e[1] || t[0] >= e[0]
    ? e
    : [t[0], e[1], e[2], t[3], (e[4] ?? 0) | (t[4] ?? 0)];
}
function Ie(e, t, n) {
  if (!e) return null;
  let { from: r, to: i } = e;
  for (; r < i && t[r] !== e.fret;) r++;
  for (; i > r && t[i] !== e.fret;) i--;
  if (r >= i) return null;
  for (let t = r + 1; t < i; t++) {
    let r = n[t];
    if (r != null && r < e.fret) return null;
  }
  return { ...e, from: r, to: i };
}
function Le(e, t, n, r, i, a = !1, o = !1) {
  let s = t.length;
  i && ((i.reach = null), (i.low = Array(s).fill(null)), (i.none = !1));
  let c = Array(s).fill(0),
    l,
    u = Array(s).fill(!1),
    d = Array(s).fill(!1),
    f = Array(s).fill(!1),
    p = [],
    m = 0,
    h = !1,
    g = (e, n) => {
      e < 0 ||
        e >= s ||
        n == null ||
        ((f[e] = !0),
        n === t[e] && (u[e] = !0),
        n > 0 ? p.push(m, e, n) : (d[e] = !0),
        i && (i.low[e] === null || n < i.low[e]) && (i.low[e] = n),
        i &&
          n > 0 &&
          (i.reach = i.reach ? [Math.min(i.reach[0], n), Math.max(i.reach[1], n)] : [n, n]),
        n > c[e] && (c[e] = n),
        n > 0 && r?.[e] !== 1 && (l === void 0 || n < l) && (l = n));
    };
  for (; m < e.length; m++) {
    let r = e[m],
      i = +(r[0] === -5);
    if (i >= r.length) continue;
    let a = r[i] === -3 || r[i] === -4;
    if (a && r.length === i + 1) {
      let e = [];
      for (let r = Math.max(0, n); r < s; r++) typeof t[r] == `number` && e.push(r);
      for (let n of r[i] === -4 ? e.slice(-4) : e) g(n, t[n]);
      continue;
    }
    for (a && i++; i < r.length; i++) {
      let e = r[i],
        a = W(e, t, n);
      (U >= 0 && e >= 0 && (h = !0), g(a, U >= 0 ? U : t[a]));
    }
  }
  if (!h) return !o || f.some(Boolean) ? null : (i && (i.none = !0), t.map(() => 0));
  i?.reach &&
    (i.reach = [
      i.reach[0],
      i.reach[1],
      c.filter((e) => e === i.reach[1]).length,
      l,
      f.reduce((e, t, n) => (t ? e | (1 << n) : e), 0),
    ]);
  let _ = t.map((e, t) =>
    e === null ? (f[t] ? 0 : null) : e > 0 && u[t] && Pe(p, t, e, r?.[t]) ? e : 0,
  );
  if (o) return _;
  let v = new Map();
  for (let e = 0; e < p.length; e += 3) v.set(p[e], [...(v.get(p[e]) ?? []), [p[e + 1], p[e + 2]]]);
  for (let e = 0; e < p.length; e += 3) if (p[e + 2] !== t[p[e + 1]]) return _;
  if ((p.length && f.filter(Boolean).length < 2) || (!p.length && a)) return _;
  let y = _.slice(),
    b = !1;
  if (
    (t.forEach((e, t) => {
      e === null || e <= 0 || f[t] || !Pe(p, t, e, r?.[t]) || ((y[t] = e), (b = !0));
    }),
    !b)
  )
    return _;
  for (let e = 0; e < s; e++)
    for (let t = e + 2; t < s; t++) {
      let n = r?.[e];
      if (n && n === r?.[t] && y[e] === y[t] && y[e]) {
        for (let n = e + 1; n < t; n++) if (d[n]) return _;
      }
    }
  let x = y.map((e) => (e !== null && e > 0 ? e : null));
  for (let e of [...v.keys()].sort((e, t) => e - t)) {
    for (let [t, n] of v.get(e)) x[t] = n;
    let n = new Set();
    if (
      (x.forEach((e, i) => {
        if (e === null) return;
        let a = e === t[i] ? r?.[i] : null;
        n.add(a ? `${a}@${e}` : `s${i}`);
      }),
      n.size > 4)
    )
      return _;
  }
  return y;
}
var Re = 0.015,
  ze = 0.04,
  Be = 0.03,
  X = new WeakMap();
function Ve(e, t, n, r, i) {
  for (let a = t + 1; a < n; a++) {
    let t = e[a];
    if (!(t == null || t === r || (t > r && r === i))) return !1;
  }
  return !0;
}
function He(e) {
  let t = 1 / 0;
  for (let n of e) n != null && n > 0 && n < t && (t = n);
  let n = 0;
  for (let r = 0; r < e.length; r++) {
    let i = e[r];
    if (i == null || i <= 0) continue;
    let a = r - 1;
    for (; a >= 0 && e[a] !== i;) a--;
    (a < 0 || !Ve(e, a, r, i, t)) && n++;
  }
  return n;
}
var Ue = [];
function We(e, t, n = 0) {
  let r = 1 / 0,
    i = 0;
  for (let e of t) e == null || e <= 0 || (e < r && (r = e), e > i && (i = e));
  if (i === 0) return 0;
  let a = Math.min(e.length, t.length),
    o = (n) => {
      let r = e[n];
      return r != null && r > 0 && (t[n] === null || t[n] === void 0);
    },
    s = 0;
  for (let r = 0; r < a; r++)
    if (o(r)) {
      J(Y, r, e[r]);
      for (let e = 0; e < a; e++) {
        let n = t[e];
        n != null && n > 0 && Me(Y, e, n);
      }
      (n & (1 << r) ? !Ne(Y) : !je(Y.lo, Y.hi)) && (s |= 1 << r);
    }
  for (;;) {
    Ue.length = a;
    for (let n = 0; n < a; n++) {
      let r = t[n];
      Ue[n] = r ?? (s & (1 << n) ? null : (e[n] ?? null));
    }
    if (He(Ue) <= 4) return s;
    let n = -1,
      c = -1;
    for (let t = 0; t < a; t++) {
      if (!o(t) || s & (1 << t)) continue;
      let a = e[t],
        l = Math.max(r - a, a - i, 0);
      l > c && ((c = l), (n = t));
    }
    if (n < 0) return s;
    s |= 1 << n;
  }
}
var Z = [null, null, null, null, null, null];
function Ge() {
  return {
    neck: new C(),
    shape: [],
    full: [],
    fingers: null,
    at: [],
    finger: [],
    letGo: 0,
    step: 0,
  };
}
function Ke(e, t, n, r, i, a) {
  (e.neck.chord(t, i, a),
    (e.shape = t),
    (e.full = n),
    (e.fingers = r),
    !a &&
      ((e.letGo = 0),
      (e.at = t.map(() => null)),
      (e.finger = t.map((e, t) => (e !== null && e > 0 ? (r?.[t] ?? null) : null)))));
}
function qe(e, t, n) {
  let r = 0;
  for (let e = 0; e < n.at.length; e++) n.at[e] !== null && n.at[e] !== void 0 && (r |= 1 << e);
  let i = We(e, t, r);
  n.step++;
  let a = n.shape.length,
    o = (e) => t[e] !== null && t[e] !== void 0;
  for (let e = 0; e < a; e++) o(e) && (n.letGo &= ~(1 << e));
  let s = n.shape.map((t, r) => {
      if (n.letGo & (1 << r) && t !== null && t > 0) return 0;
      let a = e[r],
        o = n.full[r];
      return t === 0 && n.at[r] === null && !(i & (1 << r)) && a != null && a > 0 && a === o
        ? a
        : t;
    }),
    c = (t) => n.at[t] === null && s[t] !== e[t],
    l = (r) => {
      let i = [];
      for (let s = 0; s < a; s++) {
        if (o(s)) {
          i.push({ s, f: t[s], at: n.step });
          continue;
        }
        let a = e[s];
        a == null || r & (1 << s) || c(s) || i.push({ s, f: a, at: n.at[s] ?? -1 });
      }
      return i;
    },
    u = !1,
    d = (t) => {
      let n = e[t];
      return n != null && n > 0 && !o(t) && s[t] === n;
    },
    f = (e) => (u && e ? s.map((t, n) => (e & (1 << n) && d(n) ? 0 : t)) : s),
    p = (e, r) => {
      let i = f(r),
        a = e.numbers(i, n.fingers, l(r), n.full);
      return {
        raw: a,
        out:
          a ??
          i.map((e, r) => (e !== null && e > 0 && t[r] !== 0 ? (n.fingers?.[r] ?? null) : null)),
      };
    },
    m = (n) => (o(n) ? t[n] : (s[n] ?? 0) > 0 ? s[n] : (e[n] ?? null)),
    h = (e, t) => {
      let n = [];
      for (let r = 0; r < a; r++) {
        let i = e[r],
          a = m(r);
        !i ||
          t & (1 << r) ||
          a == null ||
          a <= 0 ||
          (n[i] = n[i] === void 0 ? a : Math.min(n[i], a));
      }
      let r = 0;
      for (let e = 1; e <= 4; e++)
        if (n[e] !== void 0) {
          if ((!r && n[e] - (e - 1) < 1) || (r && e - r > 1 && n[e] - n[r] < e - r)) return !0;
          r = e;
        }
      return !1;
    };
  for (let r = 0; r < a; r++) {
    let a = e[r];
    if (
      n.shape[r] !== 0 ||
      n.at[r] !== null ||
      o(r) ||
      i & (1 << r) ||
      a == null ||
      a <= 0 ||
      s[r] !== a
    )
      continue;
    let c = p(n.neck.clone(), i).out;
    if (!c[r] || !h(c, i)) continue;
    u = !0;
    let l = p(n.neck.clone(), i | (1 << r)).out;
    ((u = !1),
      t.some((e, t) => e != null && e > 0 && l[t] === c[r] && c[t] !== c[r]) &&
        !h(l, i | (1 << r)) &&
        (i |= 1 << r));
  }
  let g = [],
    _ = [];
  for (let t = 0; t < a; t++) {
    let r = e[t];
    if (r == null || r <= 0 || o(t) || i & (1 << t) || c(t)) continue;
    let a = n.finger[t] ?? (s[t] === r ? (n.fingers?.[t] ?? null) : null);
    a && (g.push(t), (_[t] = a));
  }
  let v = (n) => (o(n) ? t[n] : (e[n] ?? null)),
    y = (n, r) => {
      let i = (e) => !(r & (1 << e)) && !!n[e],
        l = (n) => {
          let r = e[n];
          return o(n) ? t[n] : r != null && r > 0 && !c(n) ? r : (s[n] ?? null);
        };
      for (let e = 1; e < a - 1; e++) {
        let t = l(e);
        if (!(n[e] !== 1 || !i(e) || t === null || t <= 0)) {
          for (let r = 0; r < e; r++)
            if (!(!i(r) || n[r] === 1 || l(r) !== t || (n[r] === 2 && r === e - 1))) {
              for (let t = e + 1; t < a; t++) if (i(t) && n[t] !== 1) return !0;
            }
        }
      }
      return !1;
    },
    b = (e, t) =>
      !y(e, t) &&
      g.every((n) => {
        if (t & (1 << n) || e[n] === _[n]) return !0;
        if (e[n] !== 1) return !1;
        let r = v(n);
        for (let i = 0; i < a; i++)
          if (i !== n && e[i] === 1 && v(i) === r && !(t & (1 << i))) return !0;
        return !1;
      }),
    x = 0;
  for (let n = 0; n < a; n++) {
    let r = t[n];
    if (!(r == null || r <= 0)) {
      for (let i = a - 1; i > n + 1; i--)
        if (t[i] === r) {
          for (let t = n + 1; t < i; t++) !o(t) && e[t] === 0 && (x |= 1 << t);
          break;
        }
    }
  }
  if (g.length && !b(p(n.neck.clone(), i).out, i)) {
    if (x && b(p(n.neck.clone(), i | x).out, i | x)) i |= x;
    else {
      let r = 1 / 0,
        a = 0;
      for (let e of t) e == null || e <= 0 || (e < r && (r = e), e > a && (a = e));
      let o = (t) => (a === 0 ? 0 : Math.max(r - e[t], e[t] - a, 0)),
        s = [...g].sort((e, t) => o(t) - o(e) || t - e),
        c = -1,
        l = (e, t, r) => {
          if (r === 0) return b(p(n.neck.clone(), i | t).out, i | t) ? ((c = t), !0) : !1;
          for (let n = e; n <= s.length - r; n++) if (l(n + 1, t | (1 << s[n]), r - 1)) return !0;
          return !1;
        };
      for (let e = 1; e <= s.length && c < 0; e++) l(0, 0, e);
      let d = (e) => {
          let t = 0;
          for (; e; e &= e - 1) t++;
          return t;
        },
        f = c,
        m = (e) => {
          let r = p(n.neck.clone(), i | e).out;
          return t.some(
            (t, i) =>
              t != null &&
              t > 0 &&
              t !== n.shape[i] &&
              g.some((t) => e & (1 << t) && r[i] === _[t]),
          );
        },
        h = f >= 0 ? d(f) : s.length;
      if (h >= 1) {
        ((u = !0), (c = -1));
        for (let e = 1; e <= h && c < 0; e++) l(0, 0, e);
        (c >= 0 && f >= 0 && d(c) === d(f) && (c === f || !m(c)) && (c = -1),
          c < 0 && ((u = !1), (c = f)));
      }
      if (c >= 0) i |= c;
      else for (let e of g) i |= 1 << e;
    }
  }
  u = !0;
  let S = f(i),
    { raw: C, out: w } = p(n.neck, i);
  for (let r = 0; r < a; r++)
    (i & (1 << r) && d(r) && (n.letGo |= 1 << r),
      o(r)
        ? ((n.at[r] = n.step), (n.finger[r] = t[r] > 0 ? (w[r] ?? null) : null))
        : i & (1 << r) || e[r] === null || e[r] === void 0
          ? ((n.at[r] = null), (n.finger[r] = S[r] !== null && S[r] > 0 ? (w[r] ?? null) : null))
          : (n.finger[r] = w[r] ?? null));
  return { mask: i, numbers: C };
}
function Je(e, t, n, r, i, a) {
  for (let e = 0; e < Z.length; e++) {
    let t = n[e];
    Z[e] = r & (1 << e) && typeof t == `number` ? t : null;
  }
  let o = a ? qe(t, Z, a).mask : We(t, Z);
  for (let n = 0; n < t.length; n++) o & (1 << n) && (e.damp?.(H[n], Re, i, !0), (t[n] = null));
}
function Ye(e, t, n, r) {
  for (let i = 0; i < e.length; i++) {
    let a = n[i];
    t.includes(i)
      ? (e[i] = typeof a == `number` ? a : null)
      : !r && e[i] !== null && a !== e[i] && (e[i] = null);
  }
}
function Q(
  e,
  t,
  n,
  r,
  i,
  a = !0,
  o = !1,
  s,
  c = !1,
  l,
  d,
  f,
  h = !1,
  g,
  _ = Se,
  v = !1,
  y = `down`,
  b,
  x,
  S,
) {
  let C = s === `fingers`,
    w = l ?? x,
    T = h !== !1,
    E = typeof h == `object` ? h : { overlapSec: ze, tc: Be };
  if (t[0] === -5)
    return (
      e.chuck?.({ direction: y, velocity: _, when: i, clean: !0, ...(C ? { fingers: C } : {}) }),
      l && l.fill(null),
      w && te(w),
      t.length > 1
        ? Q(
            e,
            t.slice(1),
            n,
            r,
            i,
            a,
            o,
            s,
            c,
            l,
            d?.slice(1),
            f,
            h,
            g?.slice(1),
            _,
            !0,
            y,
            b,
            x,
            S,
          )
        : 0
    );
  if (t.some(m)) {
    let p = t.filter(m).map((e) => {
      let { string: t, fret: n } = u(e);
      return (l && l[t] !== null && (l[t] = n), { string: t, fret: n });
    });
    e.slideTo?.(p, i);
    let C = p.length,
      w = t.flatMap((e, t) => (m(e) ? [] : [t]));
    return w.every((e) => t[e] === -3 || t[e] === -4)
      ? C
      : C +
          Q(
            e,
            w.map((e) => t[e]),
            n,
            r,
            i,
            a,
            o,
            s,
            c,
            l,
            d && w.map((e) => d[e]),
            f,
            h,
            g && w.map((e) => g[e]),
            _,
            v,
            y,
            b,
            x,
            S,
          );
  }
  if (t[0] === -3 || t[0] === -4) return Ae(e, t, n, r, i, C, l, d?.[0], g);
  let D = _e(t),
    O = 0;
  if (l) for (let e = 0; e < l.length; e++) l[e] !== null && (O |= 1 << e);
  let k = [],
    A = [],
    j = [],
    M = [],
    N = [],
    P = null,
    F = 0,
    I = c ? p(r, n) : -1;
  for (let e = 0; e < 2; e++)
    for (let i = 0; i < t.length; i++) {
      let a = t[i];
      if (a < 0 != (e === 0)) continue;
      let o = W(a, n, r),
        s = U;
      (c && a >= 0 && s < 0 && (o === r || o === I) && ((o = ve(o, n, r, I)), o < 0)) ||
        (s < 0 && (n[o] === null || n[o] === void 0)) ||
        F & (1 << o) ||
        ((F |= 1 << o),
        s >= 0 && ((P ??= [...n]), (P[o] = s)),
        k.push(o),
        A.push(s >= 0),
        j.push(a < 0),
        M.push(d?.[i] ?? 0),
        N.push(g?.[i] ?? 0));
    }
  if (l) {
    let t = P ?? n;
    if (
      (ke(
        e,
        l,
        k.filter((e, t) => N[t] === 1),
        F,
        i,
      ),
      Je(e, l, t, F, i, f),
      T)
    ) {
      let t = X.get(l);
      if ((t || X.set(l, (t = l.map(() => !1))), k.length === 1))
        for (let n = 0; n < l.length; n++)
          F & (1 << n) ||
            l[n] === null ||
            !t[n] ||
            E.keep?.includes(n) ||
            (e.damp?.(H[n], E.tc, i + E.overlapSec, void 0, E.floorDb), (l[n] = null));
      for (let e of k) t[e] = k.length === 1;
    } else {
      let e = X.get(l);
      if (e) for (let t of k) e[t] = !1;
    }
    Ye(l, k, t, o);
  }
  he(e, b, k, w, i, O);
  let L = k.length,
    R = 6,
    z = -1;
  for (let e of k) ((R = Math.min(R, e)), (z = Math.max(z, e)));
  if (s === `pick` && L > 1 && z - R + 1 === L) {
    let t = A.includes(!0) || a ? (P ?? n) : null,
      r = v ? y : `down`,
      s = k
        .map((e, t) => ({ st: e, i: t }))
        .sort((e, t) => (r === `down` ? e.st - t.st : t.st - e.st));
    for (let n = 0; n < s.length;) {
      let a = N[s[n].i],
        c = n + 1;
      for (; c < s.length && N[s[c].i] === a;) c++;
      let l = s.slice(n, c),
        u = 0;
      for (let e of l) u += M[e.i] / l.length;
      let d = a === 2 && !v && n > 0 && c < s.length;
      (e.strum({
        direction: r,
        strings: l.map((e) => e.st),
        gapMs: G,
        velocity:
          q(
            l.some((e) => j[e.i]),
            u,
          ) * (a === 2 ? K : 1),
        when: i + (n * G) / 1e3,
        humanize: !1,
        picked: !0,
        song: !0,
        ...(t ? (o ? { frets: t, ring: o } : { frets: t }) : {}),
        ...(a ? { palmMute: !0 } : {}),
        ...(a === 2 ? (v ? { fretMute: !0 } : { touch: !0 }) : {}),
        ...(d ? { choke: !0 } : {}),
        ...(D ? { slides: D } : {}),
        ...(S ? { hand: S } : {}),
      }),
        (n = c));
    }
    return (ge(e, b, k, (e) => (P ?? n)[e], w, i, O), L);
  }
  for (let t = 0; t < L; t++) {
    let r = A[t] || a ? (P ?? n) : null,
      c = C || (s === `pick` && k[t] !== R),
      l = b?.find((e) => e.slur && !e.legato && e.string === k[t]),
      u = (P ?? n)[k[t]];
    if (l && e.pluck && u != null) {
      let n = S?.[k[t]];
      e.pluck(k[t], u, {
        velocity: q(j[t], M[t]),
        when: i,
        legato: !0,
        ...(l.slur === `p` ? { level: pe } : {}),
        ...(c ? { fingers: !0 } : {}),
        ...(n ? { finger: n } : {}),
      });
      continue;
    }
    e.strum({
      direction: `down`,
      strings: H[k[t]],
      gapMs: 0,
      velocity: q(j[t], M[t]) * (N[t] === 2 ? K : 1),
      when: i,
      humanize: !0,
      velocitySd: Te,
      picked: !0,
      song: !0,
      plucked: !0,
      ...(r ? (o ? { frets: r, ring: o } : { frets: r }) : {}),
      ...(c ? { fingers: !0 } : {}),
      ...(N[t] ? { palmMute: !0 } : {}),
      ...(N[t] === 2 ? (v ? { fretMute: !0 } : { touch: !0 }) : {}),
      ...(D ? { slides: D } : {}),
      ...(S ? { hand: S } : {}),
    });
  }
  return (ge(e, b, k, (e) => (P ?? n)[e], w, i, O), L);
}
var $ = [...`ASDFGZXCVBQWERTYUIOPHJKLNM`]
    .map((e) => `Key` + e)
    .concat(
      [`Semicolon`, `Comma`, `Period`, `Slash`],
      [...`1234567890`].map((e) => `Digit` + e),
    ),
  Xe = [...`JKLUIOPHNM`].map((e) => `Key` + e).concat($),
  Ze = (e) => h(e, !1) + (Math.floor(e / 12) - 1);
function Qe(e, t, n) {
  let r = e.beats > 0 && !e.error ? Math.max(1, Math.ceil((t * n) / 60 / e.beats)) : 1;
  if (r === 1) return { ...e, rounds: r, phraseBars: e.bars.length };
  let i = {
    ...e,
    rounds: r,
    phraseBars: e.bars.length,
    targets: [],
    backing: [],
    bars: [],
    beats: e.beats * r,
  };
  for (let t = 0; t < r; t++) {
    let n = t * e.beats;
    (i.bars.push(...e.bars.map((e) => ({ ...e, beat: e.beat + n }))),
      i.targets.push(
        ...e.targets.map((r) => ({
          ...r,
          id: `${t}/${r.id}`,
          beat: r.beat + n,
          bar: r.bar + t * e.bars.length,
        })),
      ),
      i.backing.push(
        ...e.backing.map((e) => ({
          ...e,
          beat: e.beat + n,
          gate: e.gate ? `${t}/${e.gate}` : void 0,
        })),
      ));
  }
  return i;
}
function $e(e, n) {
  let r = nt(e, { ...n, difficulty: `rhythm` }),
    i = { ...r, targets: [], backing: [], keys: [], assisted: !0 },
    a = new Map();
  for (let e of [
    ...r.backing,
    ...r.targets.map((e) => ({ beat: e.beat, sounds: e.inputs.flatMap((e) => e.sounds) })),
  ])
    a.set(e.beat, [...(a.get(e.beat) ?? []), ...e.sounds]);
  let o = [...a].map(([e, t]) => ({ beat: e, sounds: t })).sort((e, t) => e.beat - t.beat),
    s = new Map(),
    c = null;
  for (let [a, l] of r.bars.entries()) {
    if (l.kind === `rest`) {
      c = null;
      continue;
    }
    let u = x(e.bars, a, n.key, n.heldTops, 0, e.song?.voicings) ?? c;
    if (!u) continue;
    let d = b(e.bars[a], l.beats).map((e) => e / 4),
      f = [];
    d.forEach((t, r) => {
      let i = r === 0 ? u : (x(e.bars, a, n.key, n.heldTops, r, e.song?.voicings) ?? u),
        o = f[f.length - 1];
      (o && o[2].name === i.name) || (o && (o[1] = t), f.push([t, l.beats, i]));
    });
    for (let [e, u, d] of f) {
      let f =
        n.difficulty === `pulse`
          ? Array.from({ length: Math.ceil(u - e) }, (t, n) => e + n).filter(
              (e, t) => t === 0 || u - e >= 0.75,
            )
          : c?.name === d.name
            ? []
            : [e];
      for (let [e, n] of f.entries()) {
        let c = l.beat + (f[e + 1] ?? u),
          p =
            l.kind === `pick`
              ? o.find((e) => e.beat >= l.beat + n - 1e-6 && e.beat < c - 1e-6)
              : void 0;
        if (l.kind === `pick` && !p) continue;
        let m = s.get(d.name);
        if (!m) {
          let e = [..._, ...$].find((e) => !i.keys.some((t) => t.code === e));
          if (!e) {
            i.error = t(`This song needs more chord keys than fit on the keyboard.`);
            continue;
          }
          ((m = { code: e, label: g(e), name: d.name }), s.set(d.name, m), i.keys.push(m));
        }
        let h = p
          ? (r.targets.find((e) => Math.abs(e.beat - p.beat) < 1e-6)?.kind ?? `notes`)
          : `chord`;
        i.targets.push({
          id: `${a}:change:${n}`,
          beat: p?.beat ?? l.beat + n,
          bar: a,
          kind: h,
          name: d.name,
          inputs: [
            {
              ...m,
              sounds: p?.sounds ?? [
                {
                  kind: `strum`,
                  options: {
                    direction: `down`,
                    velocity: 0.8,
                    gapMs: 8,
                    frets: d.frets,
                    clean: !0,
                    humanize: !1,
                  },
                },
              ],
            },
          ],
        });
      }
      (l.kind !== `pick` || o.some((t) => t.beat >= l.beat + e && t.beat < l.beat + u)) && (c = d);
    }
  }
  let l = 0;
  for (let e of o) {
    for (; l + 1 < i.targets.length && i.targets[l + 1].beat <= e.beat;) l++;
    let t = i.targets[l];
    t && e.beat > t.beat + 1e-6 && i.backing.push({ ...e, gate: t.id });
  }
  return (
    !i.targets.length &&
      !i.error &&
      (i.error = t(`This song has no playable notes in this arrangement.`)),
    i
  );
}
function et(e) {
  let t = n(e);
  return !t || !e ? null : e.kind === `pick` ? c(t) : f(t);
}
function tt(e, t, n) {
  let r = [],
    i = e.byChord?.get(n.name) ?? e.steps;
  return (
    Q(
      {
        strum: (e) => r.push({ kind: `strum`, options: { ...e, when: void 0, ring: !0 } }),
        chuck: (e) => r.push({ kind: `chuck`, fingers: e.fingers }),
      },
      i[t % i.length] ?? [],
      n.frets,
      n.rootString,
      0,
      !0,
      !0,
      e.technique,
      e.avoidBass,
      void 0,
      e.levels.get(i)?.[t % i.length],
    ),
    r
  );
}
function nt(e, n) {
  if (n.difficulty !== `rhythm`) return $e(e, n);
  let r = { id: e.id, targets: [], backing: [], bars: [], keys: [], beats: 0, assisted: !1 },
    a = s(n.drums),
    o = new Map(),
    c = S(e.bars, n.key, n.heldTops, e.song?.voicings),
    u = new Set(),
    d = new Map(),
    f = new Map(),
    p = (e, n) => {
      let i = n.find((e) => !u.has(e));
      if (!i)
        return (
          (r.error = t(`This arrangement needs more keys than fit on the keyboard.`)),
          { code: ``, label: `?`, name: e }
        );
      u.add(i);
      let a = { code: i, label: g(i), name: e };
      return (r.keys.push(a), a);
    };
  [e.song?.pattern, ...(e.song?.barPatterns ?? [])].some((e) => {
    let t = et(e);
    return (
      t?.kind === `strum` ||
      (t?.kind === `pick` &&
        [t.steps, ...(t.byChord?.values() ?? [])].some((e) =>
          e.some((e) => e[0] === -3 || e[0] === -4),
        ))
    );
  }) && c.forEach((e, t) => d.set(e.name, p(e.name, [_[t] ?? ``, ...$].filter(Boolean))));
  let m = null,
    h;
  for (let s = 0; s < e.bars.length; s++) {
    let c = e.song?.barPatterns?.length
        ? (e.song.barPatterns[s % e.song.barPatterns.length] ??
          (e.song.barPatterns[s % e.song.barPatterns.length] === null ? null : e.song.pattern))
        : e.song?.pattern,
      u = c ? `${c.kind}:${c.id}` : ``;
    o.has(u) || o.set(u, et(c));
    let g = o.get(u) ?? null,
      _ = a ? i(a.meter) : (g?.beatsPerBar ?? 4),
      v = r.beats;
    if ((r.bars.push({ beat: v, beats: _, kind: g?.kind ?? `rest` }), (r.beats += _), !g)) continue;
    let S = x(e.bars, s, n.key, n.heldTops, 0, e.song?.voicings) ?? m,
      C = b(e.bars[s], _).map((e) => e / 4),
      w = C.map((t, r) =>
        r === 0 ? S : (x(e.bars, s, n.key, n.heldTops, r, e.song?.voicings) ?? S),
      );
    if (((m = w[w.length - 1] ?? S), !S)) {
      r.error = t(`This song has a chord that cannot be mapped yet.`);
      continue;
    }
    let T = e.song?.barPatternStart?.[s] ?? 0,
      E = _ * g.stepsPerBeat,
      D =
        g.stepsPerBeat % 2
          ? 0
          : a?.stepsPerBeat === 3 && a.meter.unit === 4
            ? 0.667
            : (a?.swing ?? 0),
      O = a?.stepsPerBeat === 3 ? 1 : 2 / (a?.stepsPerBeat ?? 2);
    for (let e = 0; e < E; e++) {
      let t = e / g.stepsPerBeat,
        i = v + t + y(t, O, D),
        a = 0;
      for (let e = 1; e < C.length; e++) t >= C[e] && (a = e);
      let o = w[a] ?? S,
        c = ((s - T) * E + e) % g.steps.length,
        u = `${s}:${e}`,
        m = [],
        _ = g.kind === `strum`;
      if (g.kind === `strum`) {
        let e = g.steps[c];
        if (e === l.Rest) continue;
        m =
          e === l.Chuck
            ? [{ kind: `chuck` }]
            : [
                {
                  kind: `strum`,
                  options: {
                    direction: e === l.Up || e === l.LightUp ? `up` : `down`,
                    velocity: e === l.LightDown || e === l.LightUp ? 0.55 : 0.8,
                    gapMs: 8,
                    frets: o.frets,
                    humanize: !1,
                    clean: !0,
                  },
                },
              ];
      } else {
        m = tt(g, c, o);
        let e = g.byChord?.get(o.name) ?? g.steps,
          t = e[c % e.length] ?? [];
        _ = t[0] === -3 || t[0] === -4;
      }
      if (!m.length) continue;
      if (_ || m.every((e) => e.kind === `chuck`)) {
        let e = m.every((e) => e.kind === `chuck`),
          t = e ? (h ??= p(`Mute`, [`Semicolon`, ...$])) : (d.get(o.name) ?? p(o.name, $));
        e || d.set(o.name, t);
        let n = m.find((e) => e.kind === `strum`);
        r.targets.push({
          id: u,
          beat: i,
          bar: s,
          kind: e ? `chuck` : `chord`,
          name: e ? `Mute` : o.name,
          direction: n?.kind === `strum` ? n.options.direction : void 0,
          inputs: [{ ...t, sounds: m }],
        });
        continue;
      }
      let b = new Map(),
        x = [];
      for (let e of m) {
        if (e.kind === `chuck`) {
          x.push(e);
          continue;
        }
        for (let t of e.options.strings ?? []) {
          let r = e.options.frets?.[t];
          if (r == null || n.tuning[t] === void 0) continue;
          let i = n.tuning[t] + n.capo + r,
            a = b.get(i) ?? [];
          (a.push({ kind: `strum`, options: { ...e.options, strings: [t], gapMs: 0, ring: !0 } }),
            b.set(i, a));
        }
      }
      let k = [...b.keys()].sort((e, t) => e - t),
        A = n.notesByTarget?.[u],
        j = A
          ? [...new Set(A)].filter((e) => b.has(e)).slice(0, 2)
          : k.length > 1
            ? [k.at(-1), k[0]]
            : k;
      if (!j.length) {
        r.backing.push({ beat: i, sounds: m });
        continue;
      }
      let M = j.map((e) => {
        let t = f.get(e);
        return (t || ((t = p(Ze(e), Xe)), f.set(e, t)), { ...t, midi: e, sounds: b.get(e) });
      });
      for (let [e, t] of b) j.includes(e) || x.push(...t);
      (x.length && ((r.assisted = !0), r.backing.push({ beat: i, sounds: x })),
        r.targets.push({
          id: u,
          beat: i,
          bar: s,
          kind: `notes`,
          name: M.map((e) => e.name).join(` + `),
          inputs: M,
        }));
    }
  }
  (r.targets.sort((e, t) => e.beat - t.beat),
    r.backing.sort((e, t) => e.beat - t.beat),
    !r.targets.length &&
      !r.error &&
      (r.error = t(`Choose a song with a strumming or picking part to play this game.`)));
  let v = new Set(r.targets.flatMap((e) => e.inputs.map((e) => e.code)));
  return ((r.keys = r.keys.filter((e) => v.has(e.code))), r);
}
function rt(e) {
  let t = a(e.progression.peek())?.song,
    i = t?.barPatterns?.find((e) => e != null) ?? t?.pattern,
    o = n(i),
    c = s(e.drumStyle.peek())?.id ?? `ballad`;
  return o ? (r(o, c) ?? `ballad`) : c;
}
function it() {
  return `root-quarters`;
}
var at = class {
    targets;
    results = new Map();
    score = { hit: 0, missed: 0, wrong: 0, perfect: 0, streak: 0, best: 0 };
    feedback = ``;
    constructor(e) {
      this.targets = e;
    }
    press(e, t, n) {
      this.advance(t, n);
      let r = this.targets
        .filter((e) => !this.results.get(e.id)?.judgment && Math.abs(t - n(e.beat)) <= 0.15)
        .filter(
          (t) => t.inputs.some((t) => t.code === e) && !this.results.get(t.id)?.pressed.has(e),
        )
        .sort((e, r) => Math.abs(n(e.beat) - t) - Math.abs(n(r.beat) - t))[0];
      if (!r)
        return (
          this.score.wrong++,
          (this.score.streak = 0),
          (this.feedback = v(`Wrong key or timing`)),
          null
        );
      let i = this.results.get(r.id) ?? { pressed: new Map() };
      this.results.set(r.id, i);
      let a = [...i.pressed.values()][0];
      if (a !== void 0 && t - a > 0.060000001) return (this.finish(i, `miss`), null);
      if ((i.pressed.set(e, t), i.pressed.size === r.inputs.length)) {
        let e = Math.max(...[...i.pressed.values()].map((e) => Math.abs(e - n(r.beat))));
        this.finish(i, e <= 0.055 ? `perfect` : `good`);
      } else this.feedback = v(`Together…`);
      return { target: r, input: r.inputs.findIndex((t) => t.code === e), judgment: i.judgment };
    }
    advance(e, t) {
      let n = !1;
      for (let r of this.targets) {
        if (t(r.beat) > e + 0.15) break;
        let i = this.results.get(r.id);
        if (i?.judgment) continue;
        let a = i && [...i.pressed.values()][0];
        if (e > t(r.beat) + 0.15 || (a !== void 0 && e > a + 0.06 + 1e-9)) {
          let e = i ?? { pressed: new Map() };
          (this.results.set(r.id, e), this.finish(e, `miss`), (n = !0));
        }
      }
      return n;
    }
    finish(e, t) {
      e.judgment ||
        ((e.judgment = t),
        t === `miss`
          ? (this.score.missed++, (this.score.streak = 0), (this.feedback = v(`Miss`)))
          : (this.score.hit++,
            this.score.streak++,
            (this.score.best = Math.max(this.score.best, this.score.streak)),
            t === `perfect` && this.score.perfect++,
            (this.feedback = v(t === `perfect` ? `Perfect` : `Good`))));
    }
  },
  ot = (e) =>
    e.keyboardGame.peek() &&
    e.songMode.peek() !== `practice` &&
    e.progression.peek() !== null &&
    e.instrument.peek() !== `bass`,
  st = new WeakMap();
function ct(e, t) {
  let n = st.get(t);
  return (n || ((n = new lt(e, t)), st.set(t, n)), n);
}
var lt = class {
  engine;
  store;
  chart = e(null);
  revision = e(0);
  complete = e(!1);
  waiting = e(null);
  judge = new at([]);
  signature = ``;
  clock = null;
  offset = 0;
  frozenBeat = 0;
  floorBeat = -1 / 0;
  backingAt = 0;
  partialOffsets = new Map();
  get guided() {
    return this.store.gameDifficulty.peek() !== `rhythm`;
  }
  nextTarget() {
    return this.chart.peek()?.targets.find((e) => !this.judge.results.get(e.id)?.judgment);
  }
  scheduleHorizon(e) {
    let t = this.guided && this.nextTarget();
    return t ? Math.min(e, this.timeOf(t.beat)) : e;
  }
  constructor(e, t) {
    ((this.engine = e), (this.store = t));
  }
  prepare() {
    let e = this.store,
      n = a(e.progression.peek());
    if (!n) return;
    let r = {
        key: e.musicalKey.peek(),
        heldTops: e.heldTops.peek(),
        tuning: e.tuning.peek(),
        capo: e.capo.peek(),
        drums: this.guided ? rt(e) : e.drumStyle.peek(),
        difficulty: e.gameDifficulty.peek(),
      },
      i = this.guided ? e.gameLength.peek() : 0,
      o = JSON.stringify([n, r, e.chordLevel.peek(), e.powerChords.peek(), i, e.bpm.peek()]);
    if (o !== this.signature) {
      this.signature = o;
      try {
        this.chart.value = Qe(nt(n, r), i, e.bpm.peek());
      } catch {
        this.chart.value = {
          id: n.id,
          targets: [],
          backing: [],
          keys: [],
          bars: [],
          beats: 0,
          assisted: !1,
          error: t(`This song cannot be arranged for the keyboard yet.`),
        };
      }
      this.reset(!1);
    }
  }
  reset(e = !0) {
    (e && (this.store.playRequested.value = !1),
      (this.clock = null),
      (this.frozenBeat = 0),
      (this.backingAt = 0),
      this.partialOffsets.clear(),
      (this.waiting.value = null),
      (this.judge = new at(this.chart.peek()?.targets ?? [])),
      (this.complete.value = !1),
      (this.store.resumeBar.value = 0),
      (this.revision.value = this.revision.peek() + 1));
  }
  bind(e, t, n) {
    let r = this.chart.peek();
    if (!r) return;
    let i = Math.min(r.bars.length - 1, Math.floor(t)),
      a = r.bars[i];
    if (!a) return;
    ((this.offset = (n ? e.barBeats : 0) - a.beat), (this.clock = e));
    for (let e of r.targets) {
      let t = this.partialOffsets.get(e.id),
        n = this.judge.results.get(e.id);
      if (t && n && !n.judgment) for (let [r, i] of t) n.pressed.set(r, this.timeOf(e.beat) + i);
    }
    this.partialOffsets.clear();
    let o = a.beat + (t - Math.floor(t)) * a.beats;
    ((this.floorBeat = n ? -1 / 0 : o),
      (this.backingAt = r.backing.findIndex((e) => e.beat >= o - 1e-6)),
      this.backingAt < 0 && (this.backingAt = r.backing.length));
  }
  heardTime() {
    let e = this.engine.context(),
      t = e?.getOutputTimestamp?.();
    return t?.contextTime && t.performanceTime
      ? t.contextTime + (performance.now() - t.performanceTime) / 1e3
      : this.engine.currentTime() - (e?.outputLatency ?? 0) - (e?.baseLatency ?? 0);
  }
  timeOf = (e) => (this.clock ? this.clock.tempo.beatToTime(e + this.offset) : 1 / 0);
  beat() {
    let e = this.clock
        ? Math.max(this.floorBeat, this.clock.tempo.timeToBeat(this.heardTime()) - this.offset)
        : this.frozenBeat,
      t = this.guided && this.nextTarget();
    return this.waiting.peek()?.beat ?? (t ? Math.min(e, t.beat) : e);
  }
  suspend() {
    ((this.store.playRequested.value = !1), (this.waiting.value = null));
  }
  pause() {
    let e = this.chart.peek();
    if (this.clock && e) {
      this.partialOffsets.clear();
      for (let t of e.targets) {
        let e = this.judge.results.get(t.id);
        e &&
          !e.judgment &&
          e.pressed.size &&
          this.partialOffsets.set(
            t.id,
            new Map([...e.pressed].map(([e, n]) => [e, n - this.timeOf(t.beat)])),
          );
      }
    }
    if (((this.frozenBeat = Math.max(0, this.beat())), (this.clock = null), !e)) return 0;
    let t = Math.max(
        0,
        e.bars.findLastIndex((e) => e.beat <= this.frozenBeat),
      ),
      n = e.bars[t];
    return n ? t + Math.min(0.999999, (this.frozenBeat - n.beat) / n.beats) : 0;
  }
  press(e) {
    if (this.guided) {
      this.pressChord(e);
      return;
    }
    if (!this.clock || this.complete.peek() || this.store.transport.peek() === `loading`) return;
    let t = this.heardTime();
    if (t < this.timeOf(0) - 0.15) return;
    let n = this.judge.press(e, t, this.timeOf);
    (n && this.play(n.target.inputs[n.input].sounds, this.engine.currentTime()),
      (this.revision.value = this.revision.peek() + 1));
  }
  pressChord(e) {
    if (this.complete.peek() || this.store.transport.peek() === `loading`) return;
    let t = this.waiting.peek();
    if (!t && !this.clock) return;
    let n = t ?? this.nextTarget();
    if (!n) return;
    let r = n.inputs[0]?.code === e;
    if (
      (r && this.play(n.inputs[0].sounds, this.engine.currentTime()),
      !t && this.heardTime() < this.timeOf(n.beat) - 0.6)
    ) {
      r &&
        ((this.judge.feedback = v(`Early · tap again near the line`)),
        (this.revision.value = this.revision.peek() + 1));
      return;
    }
    (n.inputs[0]?.code === e
      ? (this.judge.results.set(n.id, {
          judgment: `good`,
          pressed: new Map([[e, this.engine.currentTime()]]),
        }),
        this.judge.score.hit++,
        (this.judge.feedback = v(`{chord} · Nice!`, { chord: n.name })),
        t &&
          ((this.waiting.value = null),
          (this.store.skipCountIn.value = !0),
          (this.store.playRequested.value = !0)))
      : (this.judge.score.wrong++,
        (this.judge.feedback = v(`Try {key} for {chord}`, {
          key: n.inputs[0]?.label ?? ``,
          chord: n.name,
        }))),
      (this.revision.value = this.revision.peek() + 1));
  }
  advance(e, t) {
    let n = this.chart.peek();
    if (!n || !this.clock || this.complete.peek()) return;
    let r = this.guided && this.nextTarget();
    if (r && this.heardTime() >= this.timeOf(r.beat)) {
      ((this.waiting.value = r),
        (this.frozenBeat = r.beat),
        (this.judge.feedback = v(`Your turn · {key} for {chord}`, {
          key: r.inputs[0]?.label ?? ``,
          chord: r.name,
        })),
        (this.store.playRequested.value = !1),
        (this.store.resumeBar.value = this.pause()),
        (this.revision.value = this.revision.peek() + 1));
      return;
    }
    for (t = this.scheduleHorizon(t); this.backingAt < n.backing.length;) {
      let r = n.backing[this.backingAt],
        i = this.timeOf(r.beat);
      if (i >= t) break;
      this.backingAt++;
      let a = r.gate && this.judge.results.get(r.gate)?.judgment;
      i >= e - 0.03 &&
        (!r.gate || a === `good` || a === `perfect`) &&
        this.play(r.sounds, Math.max(e, i));
    }
    let i = this.heardTime();
    (!this.guided &&
      this.judge.advance(i, this.timeOf) &&
      (this.revision.value = this.revision.peek() + 1),
      i > Math.max(this.timeOf(n.beats), this.timeOf(n.targets.at(-1)?.beat ?? 0) + 0.15) &&
        ((this.complete.value = !0),
        (this.store.playRequested.value = !1),
        (this.store.resumeBar.value = 0)));
  }
  play(e, t) {
    for (let n of e)
      n.kind === `strum`
        ? this.engine.strum({ ...n.options, when: t })
        : this.engine.chuck({
            direction: `down`,
            velocity: 0.62,
            when: t,
            fingers: n.fingers,
            clean: !0,
          });
  }
};
export {
  H as a,
  Ie as c,
  ce as d,
  Q as f,
  E as h,
  rt as i,
  Le as l,
  te as m,
  ct as n,
  Te as o,
  Fe as p,
  it as r,
  Ke as s,
  ot as t,
  Ge as u,
};
