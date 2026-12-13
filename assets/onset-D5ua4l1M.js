function e(e, t, n = {}) {
  let r = n.windowSec ?? 0.12,
    i = n.relThreshold ?? 0.02,
    a = n.absThreshold ?? 0.002,
    o = Math.round((n.preRollSec ?? 5e-4) * t),
    s = Math.min(e.length, Math.round(r * t)),
    c = 0;
  for (let t = 0; t < s; t++) {
    let n = Math.abs(e[t]);
    n > c && (c = n);
  }
  if (c < a) return 0;
  let l = 0,
    u = Math.round(n.hintSamples ?? 0);
  if (u > 0 && u < s) {
    let t = Math.max(0, u - o),
      n = 0;
    for (let r = 0; r < t; r++) {
      let t = Math.abs(e[r]);
      t > n && (n = t);
    }
    n < c * 0.3 && (l = t);
  }
  let d = Math.max(a, c * i);
  for (let t = l; t < s; t++) if (Math.abs(e[t]) >= d) return Math.max(l, t - o);
  return l;
}
function t(e, t, n, r = 0.12, i = 0.001) {
  let a = Math.max(1, Math.round(5e-4 * t)),
    o = Math.min(e.length, n + Math.round(r * t)),
    s = 0;
  for (let t = n; t < o; t++) s = Math.max(s, Math.abs(e[t]));
  if (s <= 0) return 0;
  for (let r = n; r < o; r += a) {
    let c = 0;
    for (let t = r; t < Math.min(o, r + a); t++) c = Math.max(c, Math.abs(e[t]));
    if (c >= 0.5 * s) return Math.max(0, (r - n) / t - i);
  }
  return 0;
}
export { e as n, t };
