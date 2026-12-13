var e = { acoustic: 5, electric: 6.5, bass: 7 },
  t = { x: 310, y: 376, radius: 14 };
function n(e) {
  return e === 2 ? { x: t.x, y: 388 } : e === 3 ? { x: t.x, y: 364 } : void 0;
}
var r = { x: 275, y: 347 };
function i(e) {
  return e === 4 ? { x: 275, y: 356 } : e === 5 ? { x: 275, y: 338 } : void 0;
}
function a(e, t, n, r, i) {
  let a = Math.sign(t.x - e.x) || 1,
    o = n * 0.78,
    s = n,
    c = i === void 0 ? 0.22 : 0.14,
    l = [0, c, c * 2].map((t) => ({ x: e.x + a * n * t, y: e.y })),
    u = l[2],
    d = (t.x - u.x) / o,
    f = (t.y - u.y) / s,
    p = Math.hypot(d, f),
    m = Math.atan2(f, d),
    h = Math.acos(Math.min(1, 1 / Math.max(1, p))),
    g = [m + h, m - h].reduce((e, t) => (r * Math.sin(e) > r * Math.sin(t) ? e : t)),
    _ = (e, t) => ({ x: e.x + o * Math.cos(t), y: e.y + s * Math.sin(t) }),
    v = l.map((e) => Array.from({ length: 65 }, (t, n) => _(e, g + (n * Math.PI) / 32)));
  return { contact: _(u, g), turns: v, width: i === void 0 ? n * 0.16 : i * 0.85 };
}
function o(e) {
  return e
    .map((e) => e.map((e, t) => `${t ? `L` : `M`}${e.x.toFixed(2)} ${e.y.toFixed(2)}`).join(` `))
    .join(` `);
}
export { i as a, n as i, r as n, a as o, e as r, o as s, t };
