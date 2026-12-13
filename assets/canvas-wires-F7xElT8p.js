var e = {
    bronze: { base: `#b18338`, core: `#fbe2a2`, coreRatio: 0.55, opacity: 1 },
    steel: { base: `#aeb7bd`, core: `#ffffff`, coreRatio: 0.55, opacity: 1 },
    silver: { base: `#97a1a7`, core: `#f4f7f9`, coreRatio: 0.55, opacity: 1 },
    nylon: { base: `#eee6d4`, core: `#fffcf4`, coreRatio: 0.3, opacity: 0.5 },
  },
  t = 2 / 3,
  n = 2;
function r(e, t, n = 0) {
  for (let r = 0; r + 1 < t.length; r += 2)
    r ? e.lineTo(t[r], t[r + 1] + n) : e.moveTo(t[r], t[r + 1] + n);
}
function i(e, t, i, a, o, s = 0) {
  if (!(o <= 0 || a <= 0)) {
    e.beginPath();
    for (let n of t) r(e, n, s);
    ((e.strokeStyle = i),
      (e.lineWidth = Math.max(a, n)),
      (e.globalAlpha = o * Math.min(1, a / n) ** (1 / 2.2)),
      e.stroke());
  }
}
function a(t, n) {
  let r = e[n.kind],
    a = n.opacity * r.opacity,
    o = n.highlight;
  o &&
    (i(t, [o.run], o.color, o.width, n.opacity * o.alpha),
    i(t, [o.run], o.color, o.glowWidth, n.opacity * o.alpha * 0.22));
  let s = n.runs.at(-1);
  if (
    (n.coils &&
      n.pitch &&
      s &&
      (t.setLineDash([n.pitch * 0.3, n.pitch * 0.7]),
      i(t, [s], `rgb(83, 57, 23)`, n.width * 0.82, a * n.coils * 0.3),
      t.setLineDash([])),
    i(t, n.runs, r.core, n.width * r.coreRatio, a),
    i(t, n.runs, r.base, n.width, a),
    n.ghosts)
  )
    for (let e of n.ghosts) i(t, [e.run], r.core, n.width, a * e.alpha);
  n.shadow && i(t, n.runs, `#000`, n.width, a * n.shadow.alpha, n.shadow.lift);
}
function o(e, t) {
  for (let n of t.slots)
    (e.beginPath(),
      e.moveTo(n.x1, n.y1),
      e.lineTo(n.x2, n.y2),
      (e.strokeStyle = `rgba(91, 76, 51, 0.55)`),
      (e.lineWidth = n.width),
      (e.globalAlpha = 1),
      e.stroke());
  for (let n of t.rects)
    ((e.globalAlpha = 1), (e.fillStyle = n.fill), e.fillRect(n.x, n.y, n.w, n.h));
}
function s(e, r) {
  ((n = Math.max(1, t * (r.dpr ?? 3))),
    e.save(),
    e.setTransform(1, 0, 0, 1, -(r.offset?.[0] ?? 0), -(r.offset?.[1] ?? 0)),
    (e.globalCompositeOperation = `destination-over`),
    (e.lineJoin = `round`),
    (e.lineCap = `butt`));
  for (let t = r.strings.length - 1; t >= 0; t--) a(e, r.strings[t]);
  (r.nut && o(e, r.nut), e.restore());
}
export { s as paintWires };
