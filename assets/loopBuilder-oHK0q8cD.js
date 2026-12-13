import { d as e } from './notes-BHX5YtbP.js';
import { Ut as t } from './main-BBPtJzU8.js';
var n = {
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
function r(e, t, n, r, i = 1) {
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
function i(e, t, n, r = 1) {
  let i = 0;
  for (let a = 1; a <= n; a += r) {
    let n = e[t - a];
    i += n * n;
  }
  return i;
}
function a(e, t, n, r, i, a) {
  let o = 0,
    s = 0;
  for (let a = 1; a <= r; a += i) {
    let r = e[n - a];
    ((o += e[t - a] * r), (s += r * r));
  }
  let c = Math.sqrt(a * s);
  return c > 0 ? o / c : 0;
}
function o(e, t, n) {
  for (let r = 0; r <= n; r++)
    for (let n of [t + r, t - r]) if (n > 0 && n < e.length && e[n - 1] < 0 && e[n] >= 0) return n;
  return t;
}
function* s(e, t, s, l = {}) {
  let u = { ...n, ...l },
    d = Math.max(16, Math.round(u.crossfadeSec * t)),
    f = e.length - Math.round(u.endGuardSec * t),
    p = Math.round(0.05 * t),
    m = c(e, t, 0, e.length, 0.05),
    h = Math.max(...m),
    g = 0;
  (m.forEach((e, t) => {
    e >= h - u.maxDropDb && (g = t);
  }),
    (f = Math.min(f, (g + 1) * p)));
  let _ = Math.max(d + 1, Math.round(u.minStartSec * t)),
    v = Math.max(8, Math.round(s)),
    y = Math.round(u.minLengthSec * t),
    b = Math.round((v > 400 ? 0.75 : 1.5) * v),
    x = Math.max(1, Math.round(u.searchStepSec * t)),
    S = Math.round(u.searchBackSec * t),
    C = v > 400 ? 8 : 4,
    w = -1 / 0,
    T = -1,
    E = -1;
  for (let n = 0; n * x <= S; n++) {
    let r = f - v - n * x,
      o = i(e, r, d, C);
    for (let i of u.lengthsSec) {
      let s = Math.round(i * t);
      for (let t = s - b; t <= s + b; t++) {
        if (t < y || r - t < _) continue;
        let i = a(e, r, r - t, d, C, o) - 0.004 * n;
        i > w && ((w = i), (T = r), (E = t));
      }
      yield;
    }
  }
  if (T < 0) return null;
  let D = -1 / 0;
  for (let t = E - 4; t <= E + 4; t++) {
    if (t < y || T - t < _) continue;
    let n = r(e, T, T - t, d);
    n > D && ((D = n), (E = t));
  }
  if (D < u.minCorrelation) return null;
  let O = o(e, T, Math.round(v / 2)),
    k = O - E;
  return k - d < 0 || O > f ? null : { start: k, end: O, correlation: r(e, O, k, d), crossfade: d };
}
function c(e, t, n, r, i = 0.02) {
  let a = Math.max(1, Math.round(i * t)),
    o = [];
  for (let t = Math.max(0, n); t + a <= Math.min(e.length, r); t += a) {
    let n = 0;
    for (let r = t; r < t + a; r++) n += e[r] * e[r];
    o.push(10 * Math.log10(n / a + 1e-20));
  }
  return o;
}
function l(e, t, n, r, i = 0.02) {
  let a = c(e, t, n, r, i),
    o = a.length;
  if (o < 3) return 0;
  let s = 0,
    l = 0,
    u = 0,
    d = 0;
  for (let e = 0; e < o; e++) {
    let t = e * i;
    ((s += t), (l += a[e]), (u += t * t), (d += t * a[e]));
  }
  return -((o * d - s * l) / (o * u - s * s));
}
function u(e, t, n, r) {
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
function d(e, t, n, r, i) {
  let a = i.stepSec ?? 0.05,
    o = Math.max(1, i.smoothSteps ?? 5),
    s = (i.maxRiseDbPerSec ?? 10) * a,
    l = c(e, t, n, r, a),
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
    ((p = Math.min(Math.max(p, n), p + s)), (d[e] = 10 ** (p / 20)));
  }
  return d;
}
function* f(n) {
  let { x: r, sampleRate: i, midi: a, offset: o, instrument: c } = n,
    f = yield* s(r, i, i / e(a));
  if (!f) return null;
  yield;
  let p = l(r, i, f.start - Math.round(0.3 * i), f.end),
    m = t(c),
    h = Math.round(o * i) + Math.round(m.liftFromSec * i),
    g = d(r, i, h, f.start, {
      targetDbPerSec: m.targetDbPerSec,
      maxDb: m.maxLiftDb,
      maxRiseDbPerSec: m.maxRiseDbPerSec,
    });
  yield;
  let _ = u(r, i, f, Math.min(30, Math.max(0, p)));
  return {
    start: f.start,
    end: f.end,
    correlation: f.correlation,
    curveFrom: h,
    curve: g,
    baked: _,
  };
}
var p = 2,
  m = 4,
  h = 1e4;
function g(e, t) {
  typeof requestIdleCallback == `function`
    ? requestIdleCallback(e, { timeout: t })
    : setTimeout(e, 0);
}
var _ = null,
  v = !1,
  y = null,
  b = 1,
  x = new Map();
function S(e, t) {
  (console.warn(`[audio] loop worker failed, building loops on the main thread:`, t),
    (v = !0),
    _ === e && (_ = null),
    e.terminate());
  for (let e of x.values()) e.reject(Error(t));
  x.clear();
}
function C() {
  if (_ || v) return _;
  if (typeof Worker > `u`) return ((v = !0), null);
  try {
    let e = new Worker(new URL(`/MyGuitar/assets/loopWorker-D47U3g5g.js`, `` + import.meta.url), {
      type: `module`,
    });
    ((e.onmessage = (t) => {
      let { id: n, result: r, error: i } = t.data,
        a = x.get(n);
      (x.delete(n),
        i !== void 0 && console.warn(`[audio] sustain loop failed for a take:`, i),
        a?.resolve(i === void 0 ? (r ?? null) : void 0),
        x.size === 0 &&
          _ === e &&
          (y = setTimeout(() => {
            ((y = null), x.size === 0 && _ === e && ((_ = null), e.terminate()));
          }, h)));
    }),
      (e.onerror = (t) => {
        (t.preventDefault(), S(e, t.message || `worker error`));
      }),
      (e.onmessageerror = () => S(e, `message error`)),
      (_ = e));
  } catch (e) {
    ((v = !0), console.warn(`[audio] no loop worker, building loops on the main thread:`, e));
  }
  return _;
}
function w(e, t) {
  return (
    y !== null && (clearTimeout(y), (y = null)),
    new Promise((n, r) => {
      let i = b++;
      x.set(i, { resolve: n, reject: r });
      let a = { id: i, job: t };
      e.postMessage(a, [t.x.buffer]);
    })
  );
}
function T(e) {
  for (;;) {
    let t = e.loopQueue.shift();
    if (!t) return null;
    if (!t.take.loop && t.take.buffer.numberOfChannels === 1) return t;
  }
}
function E(e, t, n) {
  let r = t.take.buffer,
    i = r.getChannelData(0);
  return {
    x: n ? i.slice() : i,
    sampleRate: r.sampleRate,
    midi: t.midi,
    offset: t.take.offset,
    instrument: e.id,
  };
}
function D(e, t, n, r, i) {
  if (r === void 0) return;
  if (r === null) {
    t.loopStats.rejected++;
    return;
  }
  let a = e.createBuffer(1, r.baked.length, i);
  (a.copyToChannel(r.baked, 0),
    (n.buffer = a),
    (n.loop = { start: r.start / i, end: r.end / i, curveFrom: r.curveFrom / i, curve: r.curve }),
    t.loopStats.built++,
    (t.loopStats.minCorrelation = Math.min(t.loopStats.minCorrelation, r.correlation)));
}
function O(e) {
  ((e.looping = !1),
    performance.mark?.(`guitarru:loops-ready:${e.id}`, { detail: { ...e.loopStats } }));
}
function k(e, t) {
  if (t.looping || t.loopQueue.length === 0) return;
  t.looping = !0;
  let n = 0,
    r = !1,
    i = () => {
      if (r) return;
      let a = C();
      if (!a) {
        n === 0 && ((r = !0), j(e, t));
        return;
      }
      for (; n < p;) {
        let o = T(t);
        if (!o) {
          n === 0 && ((r = !0), O(t));
          return;
        }
        n++;
        let s = E(t, o, !0);
        w(a, s)
          .then(
            (n) => D(e, t, o.take, n, s.sampleRate),
            () => t.loopQueue.unshift(o),
          )
          .catch((e) => console.warn(`[audio] sustain loop failed for a take:`, e))
          .finally(() => {
            (n--, g(i, 1e3));
          });
      }
    };
  g(i, 2e3);
}
function A(e) {
  typeof scheduler < `u` && typeof scheduler?.postTask == `function`
    ? scheduler.postTask(() => e(), { priority: `background` }).catch(() => g(e, 1e3))
    : g(e, 1e3);
}
function j(e, t) {
  let n = null,
    r = (i) => {
      let a = performance.now();
      do {
        if (!n) {
          let e = T(t);
          if (!e) {
            O(t);
            return;
          }
          let r = E(t, e, !1);
          n = { job: e, sr: r.sampleRate, steps: f(r) };
        }
        try {
          let r = n.steps.next();
          r.done && (D(e, t, n.job.take, r.value, n.sr), (n = null));
        } catch (e) {
          (console.warn(`[audio] sustain loop failed for a take:`, e), (n = null));
        }
      } while (performance.now() - a < m && (!i || i.didTimeout || i.timeRemaining() > 0));
      A(r);
    };
  g(r, 1e3);
}
export { k as scheduleLoops };
