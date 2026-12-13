const e = {
  endGuardSec: 0.35,
  minStartSec: 1.2,
  lengthsSec: [0.25, 0.4, 0.6],
  searchBackSec: 1,
  searchStepSec: 0.2,
  minLengthSec: 0.1,
  crossfadeSec: 0.04,
  minCorrelation: 0.6,
  maxDropDb: 35,
};
function t(e, t, n, r, i = 1) {
  let a = 0,
    o = 0,
    s = 0;
  for (let c = 1; c <= r; c += i) {
    let r = e[t - c],
      i = e[n - c];
    ((a += r * i), (o += r * r), (s += i * i));
  }
  let c = Math.sqrt(o * s);
  return c > 0 ? a / c : 0;
}
function n(e, t, n, r = 1) {
  let i = 0;
  for (let a = 1; a <= n; a += r) {
    let n = e[t - a];
    i += n * n;
  }
  return i;
}
function r(e, t, n, r, i, a) {
  let o = 0,
    s = 0;
  for (let a = 1; a <= r; a += i) {
    let r = e[n - a];
    ((o += e[t - a] * r), (s += r * r));
  }
  let c = Math.sqrt(a * s);
  return c > 0 ? o / c : 0;
}
function i(e, t, n) {
  for (let r = 0; r <= n; r++)
    for (let n of [t + r, t - r]) if (n > 0 && n < e.length && e[n - 1] < 0 && e[n] >= 0) return n;
  return t;
}
function a(e) {
  for (;;) {
    let t = e.next();
    if (t.done) return t.value;
  }
}
function* o(a, o, c, l = {}) {
  let u = { ...e, ...l },
    d = Math.max(16, Math.round(u.crossfadeSec * o)),
    f = a.length - Math.round(u.endGuardSec * o),
    p = Math.round(0.05 * o),
    m = s(a, o, 0, a.length, 0.05),
    h = Math.max(...m),
    g = 0;
  (m.forEach((e, t) => {
    e >= h - u.maxDropDb && (g = t);
  }),
    (f = Math.min(f, (g + 1) * p)));
  let _ = Math.max(d + 1, Math.round(u.minStartSec * o)),
    v = Math.max(8, Math.round(c)),
    y = Math.round(u.minLengthSec * o),
    b = Math.round((v > 400 ? 0.75 : 1.5) * v),
    x = Math.max(1, Math.round(u.searchStepSec * o)),
    S = Math.round(u.searchBackSec * o),
    C = v > 400 ? 8 : 4,
    w = -1 / 0,
    T = -1,
    E = -1;
  for (let e = 0; e * x <= S; e++) {
    let t = f - v - e * x,
      i = n(a, t, d, C);
    for (let n of u.lengthsSec) {
      let s = Math.round(n * o);
      for (let n = s - b; n <= s + b; n++) {
        if (n < y || t - n < _) continue;
        let o = r(a, t, t - n, d, C, i) - 0.004 * e;
        o > w && ((w = o), (T = t), (E = n));
      }
      yield;
    }
  }
  if (T < 0) return null;
  let D = -1 / 0;
  for (let e = E - 4; e <= E + 4; e++) {
    if (e < y || T - e < _) continue;
    let n = t(a, T, T - e, d);
    n > D && ((D = n), (E = e));
  }
  if (D < u.minCorrelation) return null;
  let O = i(a, T, Math.round(v / 2)),
    k = O - E;
  return k - d < 0 || O > f ? null : { start: k, end: O, correlation: t(a, O, k, d), crossfade: d };
}
function s(e, t, n, r, i = 0.02) {
  let a = Math.max(1, Math.round(i * t)),
    o = [];
  for (let t = Math.max(0, n); t + a <= Math.min(e.length, r); t += a) {
    let n = 0;
    for (let r = t; r < t + a; r++) n += e[r] * e[r];
    o.push(10 * Math.log10(n / a + 1e-20));
  }
  return o;
}
function c(e, t, n, r, i = 0.02) {
  let a = s(e, t, n, r, i),
    o = a.length;
  if (o < 3) return 0;
  let c = 0,
    l = 0,
    u = 0,
    d = 0;
  for (let e = 0; e < o; e++) {
    let t = e * i;
    ((c += t), (l += a[e]), (u += t * t), (d += t * a[e]));
  }
  return -((o * d - c * l) / (o * u - c * c));
}
function l(e, t, n, r) {
  let { start: i, end: a, crossfade: o } = n,
    s = new Float32Array(a);
  s.set(e.subarray(0, a));
  let c = r / 20 / t;
  for (let t = i; t < a; t++) s[t] = e[t] * 10 ** (c * (t - i));
  let l = Math.max(0, Math.min(1, n.correlation));
  for (let t = 0; t < o; t++) {
    let n = (t + 0.5) / o,
      r = Math.sqrt((1 - n) * (1 - n) + n * n + 2 * l * n * (1 - n)),
      c = a - o + t;
    s[c] = (s[c] * (1 - n) + e[i - o + t] * n) / r;
  }
  return s;
}
function u(e, t, n, r, i) {
  let a = i.stepSec ?? 0.05,
    o = Math.max(1, i.smoothSteps ?? 5),
    c = (i.maxRiseDbPerSec ?? 10) * a,
    l = s(e, t, n, r, a),
    u = l.length,
    d = new Float32Array(Math.max(2, u));
  if ((d.fill(1), u < 2)) return d;
  let f = l.map((e, t) => {
      let n = 0,
        r = 0;
      for (let e = Math.max(0, t - (o >> 1)); e <= Math.min(u - 1, t + (o >> 1)); e++, r++)
        n += l[e];
      return n / r;
    }),
    p = 0;
  for (let e = 0; e < u; e++) {
    let t = f[0] - i.targetDbPerSec * e * a,
      n = Math.min(i.maxDb, Math.max(0, t - f[e]));
    ((p = Math.min(Math.max(p, n), p + c)), (d[e] = 10 ** (p / 20)));
  }
  return d;
}
function d(e) {
  return 440 * 2 ** ((e - 69) / 12);
}
const f = { targetDbPerSec: 3, liftFromSec: 0.25, maxLiftDb: 15, maxRiseDbPerSec: 10 },
  p = {
    electric: f,
    bass: { targetDbPerSec: 4, liftFromSec: 0.25, maxLiftDb: 6, maxRiseDbPerSec: 6 },
  };
function m(e) {
  return e === `bass` ? p.bass : f;
}
function* h(e) {
  let { x: t, sampleRate: n, midi: r, offset: i, instrument: a } = e,
    s = yield* o(t, n, n / d(r));
  if (!s) return null;
  yield;
  let f = c(t, n, s.start - Math.round(0.3 * n), s.end),
    p = m(a),
    h = Math.round(i * n) + Math.round(p.liftFromSec * n),
    g = u(t, n, h, s.start, {
      targetDbPerSec: p.targetDbPerSec,
      maxDb: p.maxLiftDb,
      maxRiseDbPerSec: p.maxRiseDbPerSec,
    });
  yield;
  let _ = l(t, n, s, Math.min(30, Math.max(0, f)));
  return {
    start: s.start,
    end: s.end,
    correlation: s.correlation,
    curveFrom: h,
    curve: g,
    baked: _,
  };
}
function g(e) {
  return a(h(e));
}
self.onmessage = (e) => {
  let { id: t, job: n } = e.data,
    r,
    i = [];
  try {
    let e = g(n);
    ((r = { id: t, result: e }), e && (i = [e.baked.buffer, e.curve.buffer]));
  } catch (e) {
    r = { id: t, error: String(e) };
  }
  postMessage(r, { transfer: i });
};
