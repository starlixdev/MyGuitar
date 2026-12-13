const e = {
  bronze: { base: `#b18338`, core: `#fbe2a2`, coreRatio: 0.55, opacity: 1 },
  steel: { base: `#aeb7bd`, core: `#ffffff`, coreRatio: 0.55, opacity: 1 },
  silver: { base: `#97a1a7`, core: `#f4f7f9`, coreRatio: 0.55, opacity: 1 },
  nylon: { base: `#eee6d4`, core: `#fffcf4`, coreRatio: 0.3, opacity: 0.5 },
};
let t = 2;
function n(e, t, n = 0) {
  for (let r = 0; r + 1 < t.length; r += 2)
    r ? e.lineTo(t[r], t[r + 1] + n) : e.moveTo(t[r], t[r + 1] + n);
}
function r(e, r, i, a, o, s = 0) {
  if (!(o <= 0 || a <= 0)) {
    e.beginPath();
    for (let t of r) n(e, t, s);
    ((e.strokeStyle = i),
      (e.lineWidth = Math.max(a, t)),
      (e.globalAlpha = o * Math.min(1, a / t) ** (1 / 2.2)),
      e.stroke());
  }
}
function i(t, n) {
  let i = e[n.kind],
    a = n.opacity * i.opacity,
    o = n.highlight;
  o &&
    (r(t, [o.run], o.color, o.width, n.opacity * o.alpha),
    r(t, [o.run], o.color, o.glowWidth, n.opacity * o.alpha * 0.22));
  let s = n.runs.at(-1);
  if (
    (n.coils &&
      n.pitch &&
      s &&
      (t.setLineDash([n.pitch * 0.3, n.pitch * 0.7]),
      r(t, [s], `rgb(83, 57, 23)`, n.width * 0.82, a * n.coils * 0.3),
      t.setLineDash([])),
    r(t, n.runs, i.core, n.width * i.coreRatio, a),
    r(t, n.runs, i.base, n.width, a),
    n.ghosts)
  )
    for (let e of n.ghosts) r(t, [e.run], i.core, n.width, a * e.alpha);
  n.shadow && r(t, n.runs, `#000`, n.width, a * n.shadow.alpha, n.shadow.lift);
}
function a(e, t) {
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
function o(e, n) {
  ((t = Math.max(1, 0.6666666666666666 * (n.dpr ?? 3))),
    e.save(),
    e.setTransform(1, 0, 0, 1, -(n.offset?.[0] ?? 0), -(n.offset?.[1] ?? 0)),
    (e.globalCompositeOperation = `destination-over`),
    (e.lineJoin = `round`),
    (e.lineCap = `butt`));
  for (let t = n.strings.length - 1; t >= 0; t--) i(e, n.strings[t]);
  (n.nut && a(e, n.nut), e.restore());
}
function s(e, t, n, r, i, a, o, s) {
  (e.save(), e.translate(t, n), e.rotate(r));
  let c = a,
    l = i,
    u = (t, n, r, i, a) => {
      (e.beginPath(),
        e.moveTo(t + a, n),
        e.lineTo(t + r - a, n),
        e.quadraticCurveTo(t + r, n, t + r, n + a),
        e.lineTo(t + r, n + i - a),
        e.quadraticCurveTo(t + r, n + i, t + r - a, n + i),
        e.lineTo(t + a, n + i),
        e.quadraticCurveTo(t, n + i, t, n + i - a),
        e.lineTo(t, n + a),
        e.quadraticCurveTo(t, n, t + a, n),
        e.closePath());
    };
  (u(-c * 0.04, -c * 0.39, l + c * 0.16, c * 1.02, c * 0.26),
    (e.fillStyle = `#00000040`),
    e.fill(),
    u(0, -c * 0.52, l, c * 1.04, c * 0.24),
    (e.fillStyle = `#191c1b`),
    e.fill(),
    u(c * 0.035, -c * 0.47, l - c * 0.07, c * 0.94, c * 0.15));
  let d = e.createLinearGradient(0, -c * 0.47, 0, c * 0.47);
  for (let [e, t] of [
    [0, `#818e95`],
    [0.055, `#c6d1d6`],
    [0.19, `#edf2f3`],
    [0.5, `#e5ecee`],
    [0.81, `#d4dfe3`],
    [0.95, `#aebcc3`],
    [1, `#738188`],
  ])
    d.addColorStop(e, t);
  ((e.fillStyle = d), e.fill(), (e.strokeStyle = `#657177`), (e.lineWidth = c * 0.025), e.stroke());
  let f = e.createLinearGradient(0, 0, l, 0);
  if (
    (f.addColorStop(0, `#ffffff32`),
    f.addColorStop(0.35, `#ffffff00`),
    f.addColorStop(1, `#32444d18`),
    (e.fillStyle = f),
    e.fill(),
    e.beginPath(),
    e.moveTo(c * 0.2, -c * 0.4),
    e.lineTo(l - c * 0.2, -c * 0.4),
    (e.strokeStyle = `#ffffff80`),
    (e.lineWidth = c * 0.022),
    e.stroke(),
    e.translate(l * 0.54, 0),
    s)
  ) {
    let t = Math.cos(r) * s.scaleX,
      n = Math.sin(r) * s.scaleY;
    (Math.cos(-s.angle) * t - Math.sin(-s.angle) * n < 0 && e.rotate(Math.PI),
      s.scaleX * s.scaleY < 0 && e.scale(1, -1));
  } else (r > Math.PI / 2 || r < -Math.PI / 2) && e.rotate(Math.PI);
  ((e.font = `500 ${c * 0.36}px Arial, sans-serif`),
    (e.textAlign = `center`),
    (e.textBaseline = `middle`),
    (e.fillStyle = `#ffffff65`),
    e.fillText(`Capo ${o}`, 0, c * 0.025, l * 0.64),
    (e.fillStyle = `#46505a`),
    e.fillText(`Capo ${o}`, 0, 0, l * 0.64),
    e.restore());
}
function c(e, t) {
  let n = e.findIndex((e) => e !== null),
    r = e.length - 1;
  for (; r >= 0 && e[r] === null;) r--;
  return e.map((i, a) => {
    if (i !== null || a < n || a > r) return null;
    let o = l(e, a, -1) ?? l(e, a, 1);
    return o === null
      ? { lean: null }
      : { lean: { string: o, fret: e[o], finger: t?.[o] || null } };
  });
}
function l(e, t, n) {
  let r = t + n;
  for (; e[r] === null;) r += n;
  let i = e[r];
  return typeof i == `number` && i > 0 ? r : null;
}
function u(e, t, n) {
  return e <= 0
    ? n <= 4
      ? 1
      : t
    : (t < e && (e = t), n > e + 3 && (e = Math.min(t, n - 3)), Math.max(1, e));
}
function d(e, t, n, r, i = 1) {
  for (let a = Math.min(t, n) + 1; a < Math.max(t, n); a++) {
    let t = e[a];
    if (t == null) {
      if (i !== 1) return !1;
    } else if (t < r) return !1;
  }
  return !0;
}
function f(e, t, n, r, i, a, o) {
  let s = new Set(n.map((e) => e.s)),
    c = /* @__PURE__ */ new Map(),
    l = 0,
    u = { s: -1, f: 0, k: 9 };
  e.forEach((e, n) => {
    let r = t?.[n];
    e === null ||
      e <= 0 ||
      !r ||
      r < 1 ||
      r > 4 ||
      ((r < u.k || (r === u.k && e < u.f)) && (u = { s: n, f: e, k: r }),
      !s.has(n) && (c.set(r, { s: n, f: e }), r === 1 && (l === 0 || e < l) && (l = e)));
  });
  let f = c.size && u.s >= 0 ? u.f - (u.k - 1) : null,
    p = l || (f === null ? 0 : Math.max(1, f)) || (r > 0 ? r : 1),
    m = Array(n.length).fill(1),
    h = /* @__PURE__ */ new Map(),
    g = e.map((e, t) => n.find((e) => e.s === t)?.f ?? e),
    _ = (e, t, n) => {
      let r = 0;
      for (let i = Math.min(e, t) + 1; i < Math.max(e, t); i++)
        g[i] !== null && g[i] !== void 0 && g[i] !== n && r++;
      return r !== 1;
    },
    v = (e, n) => {
      let r = (t ?? []).flatMap((t, n) => (t === e ? [n] : []));
      return r.length > 1 && n >= Math.min(...r) && n <= Math.max(...r);
    },
    y = (n, r, a, o = !1) => {
      let s = e[r.s] === r.f && t?.[r.s] === n,
        l = (n, r) => s && t?.[r.s] === n && e[r.s] === r.f,
        u = e[r.s],
        f = t?.[r.s];
      if (i?.has(r.s) && u != null && u > 0 && r.f > u && r.f - u <= 2 && f && n <= f) return !1;
      for (let e of [c.get(n), h.get(n)])
        if (
          e &&
          !l(n, e) &&
          !(
            e.f === r.f &&
            d(g, e.s, r.s, r.f, n) &&
            (!o || v(n, r.s) || (_(e.s, r.s, r.f) && r.f <= p))
          )
        )
          return !1;
      for (let [e, t] of [...c, ...h])
        if (
          !(t.f !== r.f || t.s === r.s || l(e, t)) &&
          ((e === n && [...c, ...h].some(([e, t]) => t.f === r.f && e !== n && !l(e, t))) ||
            (e !== n && (t.s < r.s ? e > n : e < n) && (o !== `beside` || c.get(e) !== t)))
        )
          return !1;
      if (a && (r.f > a.f ? n <= a.k : n < a.k)) return !1;
      for (let [e, t] of c)
        if (!l(e, t) && e !== n && (t.f > r.f ? e < n : t.f < r.f && e > n)) return !1;
      return !0;
    },
    b = null,
    x = n.map((e, t) => ({ n: e, i: t })).sort((e, t) => e.n.f - t.n.f || e.n.s - t.n.s);
  for (let n = 0; n < x.length; n++) {
    let { n: r, i } = x[n],
      s = 0;
    for (let e = n + 1; e < x.length; e++) {
      let t = x[e].n,
        r = !1;
      for (let i = n; i < e && !r; i++) {
        let e = x[i].n;
        r = e.f === t.f && t.f <= p && d(g, e.s, t.s, t.f);
      }
      r || s++;
    }
    let l = e[r.s] === r.f ? t?.[r.s] : null,
      u = o?.get(r.s),
      f =
        l && l >= 1 && l <= 4
          ? l
          : u !== void 0 && u <= 4 - s
            ? u
            : Math.max(1, Math.min(4, r.f - p + 1, 4 - s)),
      _ = [f, f + 1, f - 1, f + 2, f - 2, f + 3, f - 3].filter((e) => e >= 1 && e <= 4),
      v = c.get(f) ?? h.get(f);
    if (v && v.f === r.f && !a?.has(r.s)) {
      let e = 0;
      for (let t = Math.min(v.s, r.s) + 1; t < Math.max(v.s, r.s); t++)
        g[t] !== null && g[t] !== void 0 && g[t] !== r.f && e++;
      e >= 2 && (_ = [..._.filter((e) => e !== f), f]);
    }
    let S = [...c, ...h].filter(([, e]) => e.f === r.f && e.s !== r.s).map(([e]) => e),
      C = S.length ? Math.max(...S) : 0,
      w = [..._].sort((e, t) => Math.abs(e - C) - Math.abs(t - C) || t - e),
      T =
        _.slice(0, 3).find((e) => y(e, r, b, !0)) ??
        w.find((e) => y(e, r, b, `beside`)) ??
        _.find((e) => y(e, r, b)) ??
        f;
    ((m[i] = T), h.set(T, r), (b = { k: T, f: r.f }));
  }
  return m;
}
function p(e, t = 0, n = 0, r) {
  let i = e.map(() => null),
    a = e.flatMap((e, t) => (e !== null && e > 0 ? [{ s: t, f: e }] : []));
  if (!a.length) return i;
  let o = Math.min(...a.map((e) => e.f)),
    s = Math.max(...a.map((e) => e.f)),
    c = t > 0 && t < o && s - t <= 3 ? t : o,
    l = a.filter((e) => e.f === o),
    u = l[0].s,
    f = l[l.length - 1].s,
    p = a.some((e) => e.f > c && e.s > u && e.s < f),
    m = n - o >= 2 && f - u === l.length - 1 && l.every((e) => r?.has(e.s)),
    h = (
      c === o && l.length >= 2 && d(e, u, f, c) && (p || m || (l.length >= 3 && a.length > 4))
        ? [{ ...l[0], barre: !0 }, ...a.filter((e) => e.f !== c).map((e) => ({ ...e, barre: !1 }))]
        : a.map((e) => ({ ...e, barre: !1 }))
    ).sort((e, t) => e.f - t.f || e.s - t.s),
    g = 1;
  return (
    h.forEach((e, t) => {
      let n = 4 - (h.length - 1 - t),
        r = Math.max(1, Math.min(4, Math.max(g, Math.min(1 + e.f - c, n))));
      if (((g = r + 1), e.barre)) for (let e of l) i[e.s] = r;
      else i[e.s] = r;
    }),
    i
  );
}
function m(e, t, n, r) {
  for (let i of t)
    for (let a of t)
      if (i !== a) {
        if (i.f < a.f && i.k >= a.k) return !1;
        if (i.f === a.f) {
          if (i.k === a.k) {
            if (
              !d(e, i.s, a.s, i.f, i.k) ||
              (t.some((e) => e.f === i.f && e.k !== i.k) && !r?.(i, a))
            )
              return !1;
          } else if (i.s < a.s && i.k > a.k && !n?.(i, a)) return !1;
        }
      }
  return !0;
}
function h(e, t, n, r, i = 0, a, o = 0, s, c) {
  let l = e.map((e, t) => n.find((e) => e.s === t)?.f ?? e),
    u = e.map((e, r) =>
      e !== null && e > 0 && !n.some((e) => e.s === r) ? (t?.[r] ?? null) : null,
    );
  if (n.length > 1 && u.every((e) => !e)) {
    if (!n.some((n) => e[n.s] === n.f && t?.[n.s])) return p(l, i, o, new Set(n.map((e) => e.s)));
    let d = p(l, i),
      h = u.slice();
    f(e, t, n, r, a, s, c).forEach((e, t) => (h[n[t].s] = e));
    let g = (e) => new Set(e.filter((e) => e)).size;
    if (
      !m(
        l,
        l.flatMap((e, t) => (e !== null && e > 0 && h[t] ? [{ s: t, f: e, k: h[t] }] : [])),
      )
    )
      return d;
    let _ = n.some((n) => e[n.s] === n.f && t?.[n.s] && h[n.s] === t[n.s] && d[n.s] !== t[n.s]);
    return g(d) < g(h) && !_ ? d : h;
  }
  f(e, t, n, r, a, s, c).forEach((e, t) => (u[n[t].s] = e));
  let d = l.flatMap((e, t) => (e !== null && e > 0 ? [t] : []));
  if (d.some((e) => !u[e])) return p(l);
  let h = d.map((e) => ({ s: e, f: l[e], k: u[e] })),
    g = h.some(
      (e) =>
        e.k > 1 && h.some((n) => n !== e && n.k === e.k && (t?.[e.s] !== e.k || t?.[n.s] !== n.k)),
    ),
    _ = (e) => !n.some((t) => t.s === e.s) && t?.[e.s] === e.k;
  return !g &&
    m(
      l,
      h,
      (e, t) => (_(e) && _(t)) || _(e) !== _(t),
      (e, n) => t?.[e.s] === e.k && t?.[n.s] === n.k,
    )
    ? u
    : p(l);
}
function g(e, t, n, r, i) {
  if (!t || !n || r === void 0) return t;
  let a = 1 / 0;
  for (let i = 0; i < t.length; i++) {
    let o = n[i];
    if (!(t[i] !== 1 || o == null || o <= 0)) {
      if (e[i] === o || r & (1 << i)) return t;
      a = Math.min(a, o);
    }
  }
  if (a === 1 / 0) return t;
  let o = t.flatMap((t, n) => (t === 2 && e[n] === a ? [n] : []));
  if (o.length !== 1 || i?.(o[0], a)) return t;
  let s = t.slice();
  return ((s[o[0]] = 1), s);
}
function _(e, t) {
  let n = [...e],
    r = /* @__PURE__ */ new Map();
  n.forEach((e, n) => {
    let i = t(n);
    e === null || e <= 1 || i === void 0 || r.set(i, [...(r.get(i) ?? []), n]);
  });
  for (let [e, i] of r) {
    if (i.length < 2) continue;
    let r = n[i[0]],
      a = n.flatMap((n, r) => (n !== null && (t(r) ?? 1 / 0) < e ? [n] : [])),
      o = n.flatMap((n, r) => (n !== null && (t(r) ?? -1 / 0) > e ? [n] : [])),
      s = Math.max(1, ...a),
      c = Math.min(5, ...o),
      l = [2, 3, 4]
        .filter((e) => e > s && e < c)
        .sort((e, t) => Math.abs(e - r) - Math.abs(t - r) || t - e)
        .slice(0, i.length)
        .sort((e, t) => e - t);
    l.length < 2 ||
      i
        .sort((e, t) => e - t)
        .forEach((e, t) => {
          n[e] = l[Math.min(t, l.length - 1)];
        });
  }
  return n;
}
function v(e, t, n) {
  let r = [];
  for (let t = 0; t < e.length; t++) (e[t] ?? 0) > 0 && r.push(t);
  if (r.length !== 2) return null;
  let [i, a] = r,
    o = e[a] - e[i];
  if (a - i !== 2 || o !== (i >= 2 ? 3 : 2)) return null;
  let s = t(i),
    c = t(a);
  return !s || !c || s.f !== e[i] || c.f !== e[a] || Math.abs(s.at - c.at) > n
    ? null
    : { low: i, high: a, top: o === 2 ? 3 : 4 };
}
var y = class e {
  position = null;
  pos = 0;
  reach = null;
  kept = /* @__PURE__ */ new Map();
  down = /* @__PURE__ */ new Set();
  left = /* @__PURE__ */ new Set();
  seen = -1 / 0;
  before = -1 / 0;
  midHeld = /* @__PURE__ */ new Set();
  keep = !0;
  together = 0;
  isLeft(e) {
    return this.left.has(e);
  }
  clone() {
    let t = new e();
    return (
      (t.pos = this.pos),
      (t.reach = this.reach),
      (t.kept = new Map(this.kept)),
      (t.down = new Set(this.down)),
      (t.left = new Set(this.left)),
      (t.seen = this.seen),
      (t.before = this.before),
      (t.midHeld = new Set(this.midHeld)),
      (t.keep = this.keep),
      (t.together = this.together),
      t
    );
  }
  chord(e, t, n = !1, r) {
    let i = !!e && e.some((e) => e !== null && e > 0);
    ((this.reach = t ?? null),
      n || this.kept.clear(),
      n || this.down.clear(),
      n || this.left.clear(),
      n || this.midHeld.clear(),
      n || (this.before = r === void 0 ? this.seen : Math.min(this.seen, r)),
      (this.pos = !i && t && t[1] - t[0] <= 3 ? (t[1] <= 4 ? 1 : t[0]) : 0));
  }
  start(e, t) {
    let n = u(0, e, t);
    if (!this.reach || t < this.reach[1] - 1) return n;
    let r = this.reach[2] ?? 1;
    return Math.max(1, t - (r > 1 ? 2 : 3), Math.min(n, this.reach[0]));
  }
  numbers(e, t, n, r) {
    let i = n.filter((e) => e.k !== void 0 && e.f > 0);
    if (i.length) {
      let a = n.filter((e) => e.k === void 0),
        o = a.some((e) => e.f > 0) ? this.numbers(e, t, a, r) : null;
      for (let e of n) e.at > this.seen && (this.seen = e.at);
      return e.map((e, t) => {
        let r = n.find((e) => e.s === t && e.f > 0);
        return r
          ? r.k === void 0
            ? (o?.[t] ?? null)
            : i.some((e) => e !== r && e.k === r.k && e.f !== r.f && e.at > r.at)
              ? null
              : r.k
          : null;
      });
    }
    if (this.position !== null) {
      let r = this.position;
      for (let e of n) e.at > this.seen && (this.seen = e.at);
      return (
        (this.pos = r),
        _(
          e.map((e, i) => {
            let a = n.find((e) => e.s === i && e.f > 0);
            return a
              ? a.f < r
                ? null
                : Math.min(4, a.f - r + 1)
              : n.some((e) => e.s === i)
                ? null
                : e !== null && e > 0
                  ? (t?.[i] ?? Math.min(4, Math.max(1, e - r + 1)))
                  : null;
          }),
          (e) => n.find((t) => t.s === e && t.f > 0)?.f,
        )
      );
    }
    let a = (e, t) =>
        this.midHeld.has(e) || n.some((n) => n.s === e && n.f === t && n.at <= this.before),
      o = g(e, t, r, this.reach?.[4], (e, t) => (a(e, t) ? (this.midHeld.add(e), !0) : !1));
    for (let e of n) e.at > this.seen && (this.seen = e.at);
    for (let t of n) t.f > 0 && e[t.s] === t.f && this.down.add(t.s);
    for (let e of n) this.left.delete(e.s);
    let s = e.map((e, t) => {
        if (this.left.has(t)) return null;
        let r = n.some((e) => e.s === t && e.f === 0);
        return e !== null && e > 0 ? (r ? 0 : e) : e === 0 && !r ? null : e;
      }),
      c = (e) => n.find((t) => t.s === e && t.f > 0),
      l = s.map((e, t) => c(t)?.f ?? e),
      f = n.some((t) => t.f > 0 && t.s < e.length && e[t.s] !== t.f),
      p = (e) => !f && !this.left.size && e.every((e, n) => e === null || e === (t?.[n] ?? null)),
      m = (e, t, n) => {
        let r = this.keep ? this.kept.get(e) : void 0;
        return r && r.f === t && r.at === n ? r.k : null;
      },
      y = (e) => {
        let t = l[e];
        if (t == null || t <= 0) return null;
        let n = c(e);
        return n ? (m(e, n.f, n.at) ?? m(e, n.f, -1)) : m(e, t, -1);
      },
      b = n.filter((t) => t.f > 0 && t.s < e.length && !y(t.s)),
      x =
        this.together > 0 && b.length
          ? new Set(
              n
                .filter(
                  (t) =>
                    t.f > 0 &&
                    t.s < e.length &&
                    b.some((e) => e.s !== t.s && Math.abs(e.at - t.at) <= this.together),
                )
                .map((e) => e.s),
            )
          : null,
      S = (e) => (x?.has(e) ? null : y(e)),
      C = n.filter((t) => t.f > 0 && t.s < e.length && !S(t.s)),
      w = C.length ? Math.max(...C.map((e) => e.at)) : -1 / 0,
      T = n.filter(
        (t) =>
          t.f > 0 &&
          t.s < e.length &&
          t.at < w - this.together &&
          r?.[t.s] === t.f &&
          !!o?.[t.s] &&
          (S(t.s) ?? o[t.s]) === o[t.s],
      ),
      E = !1,
      D = (e) => {
        let t = r?.[e];
        if (t == null || t <= 0 || c(e)?.f !== t) return null;
        let n = o?.[e];
        return (!E && n === 1 && this.reach?.[3] !== void 0 && this.reach[3] < t) ||
          (!E && n === 4 && this.reach && this.reach[1] > t)
          ? null
          : t;
      },
      ee = () =>
        !!C.length &&
        n.every((t) => t.f <= 0 || t.s >= e.length || D(t.s) !== null) &&
        l.every((e, t) => e === null || e <= 0 || S(t) === null || S(t) === (o?.[t] ?? null)),
      te = (e) => {
        n.some((e) => e.at > this.before) && this.save(l, e, n);
      },
      ne = () => {
        let e = l.map((e, t) => (e !== null && e > 0 ? (o?.[t] ?? null) : null));
        return (te(e), p(e) ? null : e);
      };
    if (ee()) return ne();
    if (!C.length) {
      let t = l.map((e, t) => (e !== null && e > 0 ? (S(t) ?? o?.[t] ?? null) : null)),
        r = l.flatMap((e, n) => (e !== null && e > 0 && t[n] ? [{ s: n, f: e, k: t[n] }] : []));
      if (
        !r.some((e) =>
          r.some(
            (t) =>
              t.s > e.s + 1 &&
              t.k === e.k &&
              t.f === e.f &&
              l.slice(e.s + 1, t.s).some((e) => e === 0),
          ),
        ) &&
        r.length === l.filter((e) => e !== null && e > 0).length &&
        r.every((e) =>
          r.every((t) =>
            e === t
              ? !0
              : e.f < t.f && e.k >= t.k
                ? !1
                : e.k !== t.k ||
                  (e.f === t.f &&
                    ((e.k === 1 && d(l, e.s, t.s, e.f)) || (o?.[e.s] === e.k && o?.[t.s] === t.k))),
          ),
        )
      ) {
        let e = p(t);
        return (te(t), e ? null : t);
      }
      C = n.filter((t) => t.f > 0 && t.s < e.length);
    }
    let O = v(l, c, this.together > 0 ? Math.max(this.together, 40) : 0);
    if (O && C.some((e) => e.s === O.low || e.s === O.high)) {
      let e = l.map((e, t) => (t === O.low ? 1 : t === O.high ? O.top : null));
      return ((this.pos = l[O.low]), this.save(l, e, n), p(e) ? null : e);
    }
    let re = this.pos,
      k = C.map((e) => e.f),
      A = Math.min(...k),
      j = Math.max(...k);
    (this.pos > 0 &&
      A < this.pos &&
      this.reach &&
      (this.pos = Math.min(A, Math.max(1, this.reach[0], j - 3))),
      (this.pos = u(this.pos > 0 ? this.pos : this.start(A, j), A, j)));
    let ie = this.reach && this.reach[0] <= this.pos ? this.pos : 0,
      M = new Set(C.map((e) => e.s)),
      N = s.map((e, t) => (M.has(t) ? (D(t) ?? e) : (l[t] ?? null))),
      P = s.map((e, t) =>
        M.has(t) ? (o?.[t] ?? null) : (S(t) ?? (l[t] === e ? (o?.[t] ?? null) : null)),
      );
    s.forEach((e, t) => {
      e === null ||
        e <= 0 ||
        c(t) ||
        this.down.has(t) ||
        M.has(t) ||
        P[t] !== 1 ||
        (C.some((n) => n.f === e && !d(l, t, n.s, e)) &&
          ((N[t] = null), (P[t] = null), this.left.add(t)));
    });
    let ae = new Set(
        C.flatMap((e) => {
          let t = this.keep ? this.kept.get(e.s) : void 0;
          return t && t.k > 1 && t.f > e.f ? [e.s] : [];
        }),
      ),
      F = new Map(
        C.flatMap((e) => {
          let t = this.keep ? this.kept.get(e.s) : void 0;
          if (!t || t.f >= e.f || e.f - t.f > 2) return [];
          let n = t.k + e.f - t.f;
          return n < 4 || (n === 4 && this.reach !== null && this.reach[1] <= e.f)
            ? [[e.s, n]]
            : [];
        }),
      ),
      oe = (e, t) =>
        h(
          e,
          t,
          C.map((e) => ({ s: e.s, f: e.f })),
          this.pos,
          ie,
          this.down,
          this.reach?.[1] ?? 0,
          ae,
          F,
        ),
      I = oe(N, P),
      L = s.findIndex((e) => e !== null && e > 0),
      R = (e, t = []) =>
        C.some((t) => D(t.s) !== null && e[t.s] !== o?.[t.s]) ||
        T.some((t) => e[t.s] !== o?.[t.s]) ||
        (L >= 0 &&
          !c(L) &&
          !M.has(L) &&
          N[L] !== null &&
          !!o?.[L] &&
          P[L] === o[L] &&
          !t.includes(L) &&
          (e[L] === null || e[L] < o[L]));
    if (R(I)) {
      let t = s.flatMap((t, n) =>
        t !== null &&
        t > 0 &&
        !c(n) &&
        !this.down.has(n) &&
        !M.has(n) &&
        P[n] &&
        P[n] !== 1 &&
        C.some((n) => n.f === t && r?.[n.s] !== n.f && e[n.s] !== n.f)
          ? [n]
          : [],
      );
      if (t.length) {
        let e = oe(
          N.map((e, n) => (t.includes(n) ? null : e)),
          P.map((e, n) => (t.includes(n) ? null : e)),
        );
        if (!R(e, t)) {
          I = e;
          for (let e of t) this.left.add(e);
        }
      }
    }
    if (T.some((e) => I[e.s] !== o?.[e.s])) {
      if (((E = !0), ee())) return ((this.pos = re), ne());
      E = !1;
    }
    return (this.save(l, I, n), p(I) ? null : I);
  }
  save(e, t, n) {
    (this.kept.clear(),
      e.forEach((e, r) => {
        let i = t[r];
        if (e === null || e <= 0 || !i) return;
        let a = n.find((t) => t.s === r && t.f === e);
        this.kept.set(r, { f: e, at: a ? a.at : -1, k: i });
      }));
  }
};
const b = [`#f49b75`, `#e5bf63`, `#9ed674`, `#62cbbb`, `#72baff`, `#bf9ce8`];
function x(e, t, n) {
  let r = n - e.startAt;
  return r < 0 ||
    r >= 100 ||
    t <= 0 ||
    (e.dampAt !== void 0 && e.dampAt >= e.startAt && n >= e.dampAt)
    ? 0
    : 1;
}
const S = 1.5;
function C(e, t = !1) {
  if (t) return 3;
  let n = Math.max(0, Math.min(1, ((Number.isFinite(e) ? e : 0) - 0.7) / 0.3));
  return S + 0.5 * n;
}
function w(e) {
  return Number.isFinite(e) ? Math.max(0, Math.min(6, e)) : S;
}
function T(e) {
  return Number.isFinite(e) ? Math.max(0.5, Math.min(6, e)) : 2;
}
function E(e) {
  return Number.isFinite(e) ? Math.max(0, Math.min(4, e)) : 2;
}
var D = {
  version: 1,
  asset: `bronze-wound-60-180.png`,
  approvedPreset: {
    version: 1,
    material: `bronze-wound`,
    source: `assets/bronze-wound-source.png`,
    density: `readable`,
    spacingPercent: 60,
    brightnessPercent: 180,
    basePitchPerGauge: 0.85,
    finalPitchPerGauge: 0.51,
    normalScale: 1.06,
    zoomScale: 1.58,
    woundGaugePx: [2.1, 1.78, 1.45, 1.12],
  },
  width: 3721,
  height: 132,
  content: { x: 0, y: 2, width: 3721, height: 128 },
  repeatTurns: 57,
  baked: { brightness: !0, spacing: !0 },
  rendering: {
    repeatWidthPerGauge: 29.07,
    brightnessMultiplier: 1,
    spacingMultiplier: 1,
    instruction: `Sample the content rectangle. Set its displayed height to the string gauge and its repeat width to gauge × repeatWidthPerGauge. Do not apply 60% spacing or 180% brightness again.`,
  },
  sourceCrop: { left: 66, top: 249, width: 2063, height: 225, period: 36, turns: 57 },
  variants: [
    {
      asset: `bronze-wound-normal-low-e-60-180.png`,
      view: `normal`,
      string: `low-e`,
      gaugeCss: 2.2260000000000004,
      width: 259,
      height: 14,
      repeatWidthCss: 64.70982000000001,
      tileHeightCss: 3.5,
      instruction: `Repeat the whole PNG at repeatWidthCss × tileHeightCss, centered vertically on the string. No extra brightness or spacing adjustment.`,
    },
    {
      asset: `bronze-wound-normal-a-60-180.png`,
      view: `normal`,
      string: `a`,
      gaugeCss: 1.8868,
      width: 220,
      height: 12,
      repeatWidthCss: 54.849276,
      tileHeightCss: 3,
      instruction: `Repeat the whole PNG at repeatWidthCss × tileHeightCss, centered vertically on the string. No extra brightness or spacing adjustment.`,
    },
    {
      asset: `bronze-wound-normal-d-60-180.png`,
      view: `normal`,
      string: `d`,
      gaugeCss: 1.537,
      width: 179,
      height: 12,
      repeatWidthCss: 44.680589999999995,
      tileHeightCss: 3,
      instruction: `Repeat the whole PNG at repeatWidthCss × tileHeightCss, centered vertically on the string. No extra brightness or spacing adjustment.`,
    },
    {
      asset: `bronze-wound-normal-g-60-180.png`,
      view: `normal`,
      string: `g`,
      gaugeCss: 1.1872000000000003,
      width: 139,
      height: 10,
      repeatWidthCss: 34.51190400000001,
      tileHeightCss: 2.5,
      instruction: `Repeat the whole PNG at repeatWidthCss × tileHeightCss, centered vertically on the string. No extra brightness or spacing adjustment.`,
    },
    {
      asset: `bronze-wound-zoom-low-e-60-180.png`,
      view: `zoom`,
      string: `low-e`,
      gaugeCss: 3.3180000000000005,
      width: 386,
      height: 18,
      repeatWidthCss: 96.45426000000002,
      tileHeightCss: 4.5,
      instruction: `Repeat the whole PNG at repeatWidthCss × tileHeightCss, centered vertically on the string. No extra brightness or spacing adjustment.`,
    },
    {
      asset: `bronze-wound-zoom-a-60-180.png`,
      view: `zoom`,
      string: `a`,
      gaugeCss: 2.8124000000000002,
      width: 328,
      height: 16,
      repeatWidthCss: 81.75646800000001,
      tileHeightCss: 4,
      instruction: `Repeat the whole PNG at repeatWidthCss × tileHeightCss, centered vertically on the string. No extra brightness or spacing adjustment.`,
    },
    {
      asset: `bronze-wound-zoom-d-60-180.png`,
      view: `zoom`,
      string: `d`,
      gaugeCss: 2.291,
      width: 267,
      height: 14,
      repeatWidthCss: 66.59937,
      tileHeightCss: 3.5,
      instruction: `Repeat the whole PNG at repeatWidthCss × tileHeightCss, centered vertically on the string. No extra brightness or spacing adjustment.`,
    },
    {
      asset: `bronze-wound-zoom-g-60-180.png`,
      view: `zoom`,
      string: `g`,
      gaugeCss: 1.7696000000000003,
      width: 206,
      height: 12,
      repeatWidthCss: 51.44227200000001,
      tileHeightCss: 3,
      instruction: `Repeat the whole PNG at repeatWidthCss × tileHeightCss, centered vertically on the string. No extra brightness or spacing adjustment.`,
    },
  ],
};
function ee(e) {
  return e * D.approvedPreset.finalPitchPerGauge;
}
function te(e) {
  let t = Math.max(0, Math.min(1, (e - 2) / 0.7));
  return t * t * (3 - 2 * t);
}
const ne = { acoustic: 5, electric: 6.5, bass: 7 },
  O = { x: 310, y: 376, radius: 14 };
function re(e) {
  return e === 2 ? { x: O.x, y: 388 } : e === 3 ? { x: O.x, y: 364 } : void 0;
}
const k = { x: 275, y: 347 };
function A(e) {
  return e === 4 ? { x: 275, y: 356 } : e === 5 ? { x: 275, y: 338 } : void 0;
}
function j(e, t, n, r, i) {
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
const ie = 2.5 / Math.log(1e3),
  M = { acoustic: 6 };
function N(e) {
  return Math.min(10, M[e] ?? 10);
}
const P = [
  { dtMs: 0, alpha: 1 },
  { dtMs: 4, alpha: 0.12 },
  { dtMs: 8, alpha: 0.04 },
];
function ae(e, t = 0, n = 1) {
  let r = T(n),
    i = 6 + 0.8 * e;
  return t <= 0 ? i * r : Math.max(i, Math.min(12, i * 2 ** (t / 24))) * r;
}
function F(e, t) {
  let n = Math.max(1, t) / 4,
    r = 0.6 * n;
  return e <= r ? e : r + (n - r) * (1 - Math.exp(-(e - r) / (n - r)));
}
function oe(e) {
  let t = (e - 22) / 8;
  return t <= 0 ? 1 : t >= 1 ? 0 : 1 - t * t * (3 - 2 * t);
}
function I(e, t, n = 60) {
  let r = Math.min(0.95, Math.max(0.05, e)),
    i = [];
  for (let e = 1; e <= 4; e++) {
    let a = e > 1 && t !== void 0 ? oe(e * t * Math.max(1, 60 / n)) : 1;
    i.push((Math.sin(e * Math.PI * r) / (e * e)) * a);
  }
  let a = i.reduce((e, t) => e + Math.abs(t), 0) || 1;
  return i.map((e) => e / a);
}
function L(e, t, n, r, i = 0) {
  let a = 0,
    o = 0;
  for (let s = 1; s <= n.length; s++) {
    let c = n[s - 1],
      l = s > 1 ? c * Math.exp(-((s - 1) * t) / 0.3) : c;
    ((o += Math.abs(l)),
      (a += l * Math.sin(s * Math.PI * e) * Math.cos(2 * Math.PI * s * (r * t + i))));
  }
  return o <= 0 ? a : (a / o) * 0.8;
}
const R = 0.045,
  z = 0.03;
function B(e) {
  let t = Math.max(0, Math.min(1, e));
  return t * t * (3 - 2 * t);
}
function se(e) {
  return B(e / R);
}
function V(e, t, n, r, i, a = 1, o = 1, s = 0) {
  if (t <= 0 || e <= 0 || e >= 1) return 0;
  let c = Math.max(0.05, Math.min(0.95, n)),
    l = (e <= c ? e / c : (1 - e) / (1 - c)) * o;
  if (t < 0.045) return a * l * se(t);
  let u = t - R,
    d = B(u / z),
    f = L(e, u, r, i, s);
  return a * (l * Math.cos(2 * Math.PI * (i * u + s)) * (1 - d) + f * d);
}
function H(e, t) {
  if (e.dampAt === void 0 || t <= e.dampAt || e.dampAt < e.startAt) return 1;
  let n = Math.max(0.005, e.dampTauSec ?? 0.05);
  return Math.exp(-(t - e.dampAt) / 1e3 / n);
}
function U(e, t) {
  if (t < e.startAt) return 0;
  let n = Math.max(0.01, Math.min(0.7, e.tauSec));
  return Math.exp(-(t - e.startAt) / 1e3 / n) * H(e, t);
}
function W(e, t) {
  if (t < e.startAt) return 0;
  let n = Math.max(0.005, e.tauSec * ie);
  return Math.exp(-(t - e.startAt) / 1e3 / n) * H(e, t);
}
function ce(e, t) {
  let n = (t - e.startAt) / 1e3,
    r = Math.min(10, e.maxSec ?? 10);
  if (n < 0 || n >= r) return 0;
  let i = W(e, t);
  if (i <= 0) return 0;
  let a = (20 * Math.log10(i)) / -50;
  if (a >= 1) return 0;
  let o = Math.min(1, (r - n) / 2);
  return (1 - a * a) * o;
}
function G(e, t) {
  let n = ce(e, t);
  if (n <= 0) return 0;
  let r = Math.max(0, (t - e.startAt) / 1e3 - R),
    i = Math.max(0.005, e.tauSec * ie);
  return n * Math.exp(-r / (i * 4)) * H(e, t);
}
function le(e, t = 1) {
  return Math.max(0, Math.min(e * 0.5, 0.55 * t));
}
function ue(e, t, n, r, i = 1) {
  let a = Math.min(n, r),
    o = (n - a) * U(e, t) + a * ce(e, t),
    s = B(((t - e.startAt) / 1e3 - R) / z),
    c = a * 0.6 * G(e, t) * E(i);
  return o * (1 - s) + c * s;
}
function de(e, t, n = 1) {
  let r = Math.min(0.155 * t, 1.9 * n);
  return Math.max(0, Math.min(1, e)) * Math.max(0, r);
}
function fe(e, t) {
  let n = 1 - e;
  return n <= 0.001 ? 0.5 : Math.min(0.95, Math.max(0.05, (t - e) / n));
}
function pe(e, t, n, r, i) {
  return r <= 0 || i >= n + r ? t : i <= n ? e : e + ((t - e) * (i - n)) / r;
}
const K = 0.35;
function me(e) {
  return e.at + Math.max(e.ms, 140);
}
function he(e, t) {
  let n = e.slide;
  if (!n) return e.fret;
  let r = Math.max(n.ms, 140),
    i = Math.min(n.hold, r * 0.3);
  if (t <= n.at + i) return n.from;
  if (t >= n.at + r) return n.to;
  let a = (t - n.at - i) / (r - i);
  return n.from + (n.to - n.from) * a * a * (3 - 2 * a);
}
function ge() {
  return performance.timeOrigin + performance.now();
}
function q(e, t) {
  if (t <= 0) return 0;
  let n = e.frets[t];
  return n === void 0 ? 1 - 2 ** (-t / 12) : n;
}
function _e(e, t) {
  let n = (e, t) =>
      (e ?? []).length === (t ?? []).length && (e ?? []).every((e, n) => e === (t ?? [])[n]),
    r = e.barre ?? null,
    i = t.barre ?? null;
  return (
    n(e.frets, t.frets) &&
    n(e.fingers, t.fingers) &&
    n(e.light, t.light) &&
    !!e.picked == !!t.picked &&
    (r === i || (!!r && !!i && r.fret === i.fret && r.from === i.from && r.to === i.to))
  );
}
function ve(e, t, n = []) {
  if (!e) return null;
  let r = (r) => {
      let i = t[r];
      return i != null && (i < e.fret || (!!n[r] && i !== e.fret));
    },
    { from: i, to: a } = e;
  for (; i <= a && r(i);) i++;
  for (; a >= i && r(a);) a--;
  for (let e = i + 1; e < a; e++) if (r(e)) return null;
  return i < a ? { ...e, from: i, to: a } : null;
}
function ye(e, t) {
  for (let n = e.from; n <= e.to; n++) {
    let r = t[n];
    if (r == null || r === e.fret) return n;
  }
  return e.from;
}
function J(e) {
  return e < 0 || e >= 300 ? 0 : e <= 40 ? 1 : 1 - (e - 40) / 260;
}
function be(e, t) {
  let n = e.struck ? 0 : J(t - e.env.startAt),
    r = e.slide?.land;
  return r === void 0 ? n : Math.max(n, J(t - r));
}
const Y = [0, -1.7, 1.7, 2, -2.2, -0.7];
var xe = class {
  canvas;
  geometry;
  dpr;
  reducedMotion;
  theme;
  now;
  displayDpr;
  onWires;
  ctx;
  coilPicture = null;
  markReady = null;
  ready = new Promise((e) => {
    this.markReady = e;
  });
  wirePoints = [];
  voices = [];
  queued = [];
  carry = [];
  lifted = [];
  bends = [];
  glide = [];
  vibratos = [];
  bendShift = [];
  bendQueue = [];
  vibQueue = [];
  ends = [];
  positions = [];
  shapesOn = !1;
  shapes = [];
  chord = null;
  inner = [];
  chordAt = -1 / 0;
  hand = Object.assign(new y(), { together: 10 });
  solo = [];
  own = [];
  capo = 0;
  running = !1;
  frameHz = 165;
  lastFrameAt = 0;
  scheduled = !1;
  pickStretch;
  vibrationSpeed = 2;
  vibrationSize = 2;
  muteFrom = 0;
  muteUntil = 0;
  chordAlpha = 1;
  deadFrom = [0, 0, 0, 0, 0, 0];
  touched = [!1, !1, !1, !1, !1, !1];
  deadUntil = [0, 0, 0, 0, 0, 0];
  pressedAt = [
    -0xe8d4a51000, -0xe8d4a51000, -0xe8d4a51000, -0xe8d4a51000, -0xe8d4a51000, -0xe8d4a51000,
  ];
  drawAt = 0;
  raf;
  constructor(e, t, n, r, i, a, o, s = ge, c = i, l = () => {}, u = null) {
    ((this.canvas = e),
      (this.geometry = t),
      (this.dpr = i),
      (this.reducedMotion = a),
      (this.theme = o),
      (this.now = s),
      (this.displayDpr = c),
      (this.onWires = l));
    let d = e.getContext(`2d`);
    if (!d) throw Error(`2D canvas not available`);
    ((this.ctx = d),
      (this.raf =
        typeof requestAnimationFrame == `function`
          ? (e) =>
              void requestAnimationFrame((t) =>
                e(this.now === ge ? performance.timeOrigin + t : this.now()),
              )
          : (e) => void setTimeout(() => e(this.now()), 16)),
      this.resize(n, r, i, u),
      typeof requestAnimationFrame == `function` && setTimeout(() => this.calibrate(), 0));
  }
  calibrate(e = 20, t = 0, n = []) {
    typeof requestAnimationFrame == `function` &&
      requestAnimationFrame((r) => {
        if ((t && n.push(r - t), e > 0)) return this.calibrate(e - 1, r, n);
        n.sort((e, t) => e - t);
        let i = n[n.length >> 1];
        (i && i > 4 && i < 100 && (this.frameHz = 1e3 / i), this.warmShaders());
      });
  }
  warmShaders() {
    if (typeof OffscreenCanvas != `function`) return;
    let e = this.ctx;
    try {
      let e = new OffscreenCanvas(256, 256),
        t = e.getContext(`2d`);
      if (!t) return;
      this.ctx = t;
      for (let e of [1, 0.5]) ((t.globalAlpha = e), this.playedRing(128, 128, 20 * this.dpr));
      t.globalAlpha = 1;
      let n = [
        [
          { x: 40, y: 60 },
          { x: 128, y: 70 },
          { x: 216, y: 60 },
        ],
      ];
      for (let e of [1, 0.5])
        this.paintCoil(t, {
          turns: n,
          width: 4 * this.dpr,
          x: 128,
          y: 64,
          radius: 24,
          gold: !1,
          alpha: e,
        });
      e.transferToImageBitmap().close();
    } catch {
    } finally {
      this.ctx = e;
    }
  }
  handle(e) {
    switch (e.type) {
      case `vibrationSize`:
        ((this.vibrationSize = E(e.amount)), this.requestDraw());
        break;
      case `vibrationSpeed`: {
        this.vibrationSpeed = T(e.amount);
        let t = this.now(),
          n = (e, n) => {
            let r = F(ae(n, e.fret, this.vibrationSpeed), e.frameHz),
              i = Math.max(0, (t - e.env.startAt) / 1e3 - R);
            ((e.phaseOffset += (e.fVis - r) * i),
              (e.fVis = r),
              (e.weights = I(e.pluck, r, e.frameHz)));
          };
        (this.voices.forEach((e, t) => {
          e && n(e, t);
        }),
          this.queued.forEach((e, t) => e.forEach((e) => n(e, t))),
          this.requestDraw());
        break;
      }
      case `pickStretch`:
        ((this.pickStretch = w(e.amount)), this.requestDraw());
        break;
      case `voice`:
        this.onVoice(e.event);
        break;
      case `frets`: {
        let t = e.frets ? e : null,
          n = !!t && !!this.chord && _e(this.chord, t);
        if (!n) {
          this.carry = [];
          let e = t?.full;
          (e &&
            this.voices.forEach((n, r) => {
              let i = e[r];
              n &&
                i != null &&
                i > 0 &&
                n.fret - this.capo === i &&
                t.frets[r] !== i &&
                (this.carry[r] = n.env.startAt);
            }),
            t?.frets &&
              t.frets.every((e) => e === null || e <= 0) &&
              this.voices.forEach((e, t) => {
                e &&
                  e.fret > this.capo &&
                  e.env.dampAt === void 0 &&
                  this.carry[t] === void 0 &&
                  (this.carry[t] = e.env.startAt);
              }));
        }
        if (
          ((this.chord = t), (this.inner = e.frets && !e.picked ? c(e.frets, e.fingers) : []), !n)
        ) {
          let e = this.now(),
            n = t?.at;
          ((this.chordAt = n !== void 0 && n < e && e - n < 400 ? n : e),
            (this.lifted = this.lifted.map((e) => (e && e.at >= this.chordAt ? e : void 0))));
        }
        (this.hand.chord(t?.frets, t?.reach, n, n ? void 0 : this.chordAt - 10),
          this.requestDraw());
        break;
      }
      case `finger`:
        if (((this.solo[e.string] = e.fret), e.fret !== null)) {
          let t = this.queued[e.string],
            n = t?.length ? t[t.length - 1] : this.voices[e.string];
          this.own[e.string] = n ? n.env.startAt : null;
        }
        this.requestDraw();
        break;
      case `resize`:
        ((this.displayDpr = e.displayDpr ?? e.dpr),
          this.resize(e.width, e.height, e.dpr, e.view ?? null));
        break;
      case `geometry`:
        (this.setGeometry(e.geometry), this.requestDraw());
        break;
      case `layout`:
        (this.setGeometry(e.geometry),
          (this.theme = { ...this.theme, fingerTextTurn: e.fingerTextTurn }),
          (this.displayDpr = e.displayDpr ?? e.dpr),
          this.resize(e.width, e.height, e.dpr, null, !1),
          this.draw(this.now()));
        break;
      case `capo`:
        ((this.capo = Math.max(0, Math.round(e.fret) || 0)), this.requestDraw());
        break;
      case `preview`:
        ((this.preview = e.strings ? new Set(e.strings) : null), this.requestDraw());
        break;
      case `regrip`:
        ((this.lifted = []),
          this.hand.chord(this.chord?.frets, this.chord?.reach, !1),
          this.requestDraw());
    }
  }
  preview = null;
  fullW = 1;
  fullH = 1;
  ox = 0;
  oy = 0;
  setGeometry(e) {
    (e.strings.length !== this.geometry.strings.length &&
      ((this.voices = []),
      (this.queued = []),
      (this.bends = []),
      (this.bendShift = []),
      (this.bendQueue = []),
      (this.vibQueue = []),
      (this.ends = []),
      (this.positions = []),
      (this.hand.position = null),
      (this.vibratos = []),
      (this.solo = []),
      (this.own = [])),
      (this.geometry = e));
  }
  resize(e, t, n, r = null, i = !0) {
    ((this.dpr = n),
      (this.fullW = Math.max(1, Math.round(e * n))),
      (this.fullH = Math.max(1, Math.round(t * n))),
      (this.ox = r ? Math.round(r.x * n) : 0),
      (this.oy = r ? Math.round(r.y * n) : 0));
    let a = r ? Math.max(1, Math.round(r.w * n)) : this.fullW,
      o = r ? Math.max(1, Math.round(r.h * n)) : this.fullH;
    ((i || this.canvas.width !== a) && (this.canvas.width = a),
      (i || this.canvas.height !== o) && (this.canvas.height = o),
      i && this.requestDraw());
  }
  onVoice(e) {
    if (e.type === `shape`) {
      if (e.hold) {
        let t = this.shapes.filter((t) => t.at <= e.at && e.at < t.until + Z).pop();
        ((this.shapes = t ? [{ ...t, until: 1 / 0, held: !0 }] : []), this.requestDraw());
        return;
      }
      this.shapesOn = e.places.length > 0;
      let t = this.shapes[this.shapes.length - 1],
        n =
          !!t &&
          t.index === e.index &&
          t.places.length === e.places.length &&
          e.places.every((e) => t.places.some((t) => t.s === e.s && t.f === e.f && t.k === e.k));
      if (t && n && t.until >= e.at - Se && t.at < e.at) {
        let n = [
          ...t.notes,
          ...e.notes.filter(
            (e) => !t.notes.some((t) => t.s === e.s && t.f === e.f && Math.abs(t.at - e.at) < 5),
          ),
        ].sort((e, t) => e.at - t.at);
        this.shapes[this.shapes.length - 1] = {
          ...t,
          notes: n,
          until: t.held ? e.until : Math.max(t.until, e.until),
          held: !1,
        };
      } else
        ((this.shapes = this.shapes.map((t) =>
          t.until > e.at && t.at < e.at ? { ...t, until: e.at, held: !1 } : t,
        )),
          this.shapes.push({
            index: e.index,
            places: e.places,
            notes: e.notes,
            at: e.at,
            until: e.until,
          }));
      this.startLoop();
      return;
    }
    if (e.type === `position`) {
      ((this.positions = this.positions.filter((t) => t.at <= e.at)),
        this.positions.push({ fret: e.fret, at: e.at }),
        this.positions.length > 1 && this.positions.sort((e, t) => e.at - t.at),
        this.startLoop());
      return;
    }
    let t = e.type === `start` && e.fretMute === !0;
    if (t) {
      this.fretMute(e.at);
      for (let t = 0; t < this.deadFrom.length; t++)
        Math.abs(e.at - this.pressedAt[t]) <= 40 ||
          (e.at > this.deadUntil[t] && (this.deadFrom[t] = e.at),
          (this.deadUntil[t] = Math.max(this.deadUntil[t], e.at + 280)));
    }
    let n = e.type === `start` && e.touch === !0 && !t;
    if (e.type === `chuck` || e.type === `swing` || (e.type === `start` && e.chuck && !t)) return;
    if (
      (e.type === `start` &&
        !e.lift &&
        !t &&
        !n &&
        !e.chuck &&
        ((this.pressedAt[e.string] = e.at),
        e.at - this.deadFrom[e.string] >= -40 &&
          e.at < this.deadUntil[e.string] &&
          (this.deadUntil[e.string] = e.at)),
      e.type === `cancel`)
    ) {
      this.cancelAfter(e.at, e.timeConstantSec, e.strings);
      return;
    }
    let r = e.string;
    if (e.type === `start`) {
      let i = this.geometry,
        a = i.strings[r],
        o = i.pickX ?? (i.strumZone.x0 + i.strumZone.x1) / 2,
        s = a ? (o - a.nut.x) / (a.bridge.x - a.nut.x || 1) : 0.8,
        c = e.fret + this.capo,
        l = fe(q(i, c), s),
        u = F(ae(r, c, this.vibrationSpeed), this.frameHz),
        d = {
          env: {
            startAt: e.at,
            tauSec: t ? Math.min(e.decaySec, 0.03) : e.decaySec,
            maxSec: N(i.id),
          },
          velocity: e.velocity,
          weights: I(l, u, this.frameHz),
          pluck: l,
          direction: e.direction,
          pickStretch: C(e.velocity, e.fingers),
          fret: c,
          fVis: u,
          frameHz: this.frameHz,
          phaseOffset: 0,
          ...(e.lift ? { lift: !0 } : {}),
          ...(n ? { touch: !0 } : {}),
          ...(e.direction && !e.plucked ? { struck: !0 } : {}),
          ...(e.finger ? { finger: e.finger } : {}),
        };
      !t && this.solo[r] !== null && this.solo[r] !== void 0 && (this.own[r] = e.at);
      let f = (this.queued[r] ??= []),
        p = this.bends[r];
      p && p.at < e.at && (p.cut === void 0 || e.at < p.cut) && (p.cut = e.at);
      let m = this.vibratos[r];
      if (
        (m && m.at < e.at && (m.cut === void 0 || e.at < m.cut) && (m.cut = e.at),
        (this.voices[r] || f.some((t) => t.env.startAt < e.at)) && e.at > this.now())
      ) {
        let t = f.filter((t) => t.env.startAt < e.at);
        (t.push(d),
          (this.queued[r] = t),
          t.length - 1 < f.length &&
            (this.ends[r] = (this.ends[r] ?? []).filter((t) => t <= e.at)));
      } else ((this.voices[r] = d), (this.queued[r] = f.filter((t) => t.env.startAt > e.at)));
      this.addEnd(r, e.at);
    } else if (e.type === `damp`) {
      let t =
        [...(this.queued[r] ?? [])].reverse().find((t) => t.env.startAt < e.at) ?? this.voices[r];
      (t &&
        (t.env.dampAt === void 0 || e.at < t.env.dampAt) &&
        ((t.env.dampAt = e.at), (t.env.dampTauSec = e.timeConstantSec)),
        t && e.letGo && (this.lifted[r] = { at: e.at, fret: t.slide ? t.slide.to : t.fret }));
      let n = this.bends[r];
      n && n.at < e.at && (n.cut === void 0 || e.at < n.cut) && (n.cut = e.at);
      let i = this.vibratos[r];
      (i && i.at < e.at && (i.cut === void 0 || e.at < i.cut) && (i.cut = e.at),
        this.addEnd(r, e.at));
    } else if (e.type === `slide`) {
      let t = this.queued[r] ?? [],
        n = this.voices[r];
      for (let r = t.length - 1; r >= 0; r--)
        if (t[r].env.startAt <= e.at + X) {
          n = t[r];
          break;
        }
      if (n) {
        let t = Math.abs(n.env.startAt - e.at) <= X,
          r = t ? e.from + this.capo : (n.slide?.finger ?? n.fret);
        n.slide = {
          from: e.from + this.capo,
          to: e.to + this.capo,
          at: e.handAt ?? e.at,
          hold: e.holdMs,
          ms: Math.max(1, e.ms),
          finger: r,
          ...(t ? {} : { land: me({ at: e.handAt ?? e.at, ms: Math.max(1, e.ms) }) }),
        };
      }
    } else if (e.type === `bend`) {
      let t = (this.bendQueue[r] ??= []);
      (t.push({ to: e.semitones, at: e.at, ms: e.glideMs }),
        t.length > 1 && t.sort((e, t) => e.at - t.at));
    } else if (e.type === `vibrato`) {
      let t = Math.max(this.now(), e.at),
        n = e.on
          ? {
              at: t,
              ...(e.hz === void 0 ? {} : { hz: e.hz }),
              ...(e.cents === void 0 ? {} : { cents: e.cents }),
              ...(e.centred ? { centred: !0 } : {}),
            }
          : null,
        i = (this.vibQueue[r] ??= []);
      (i.push({ at: t, vib: n }), i.length > 1 && i.sort((e, t) => e.at - t.at));
    }
    this.startLoop();
  }
  addEnd(e, t) {
    let n = this.now() - 5e3,
      r = (this.ends[e] ??= []).filter((e) => e >= n),
      i = r.length;
    for (; i > 0 && r[i - 1] > t;) i--;
    (r[i - 1] !== t && r.splice(i, 0, t), (this.ends[e] = r));
  }
  endAfter(e, t) {
    return this.ends[e]?.find((e) => e > t);
  }
  cancelAfter(e, t, n) {
    ((this.shapes = this.shapes
      .filter((t) => t.at <= e)
      .map((t) => (t.until > e && !t.held ? { ...t, until: e } : t))),
      (this.lifted = this.lifted.map((t) => (t && t.at > e ? void 0 : t))));
    for (let t = 0; t < this.deadFrom.length; t++)
      (this.deadFrom[t] > e && (this.deadFrom[t] = this.deadUntil[t] = 0),
        this.pressedAt[t] > e && (this.pressedAt[t] = -0xe8d4a51000));
    this.positions = this.positions.filter((t) => t.at <= e);
    for (let r of n) {
      ((this.queued[r] = []),
        (this.bendQueue[r] = (this.bendQueue[r] ?? []).filter((t) => t.at <= e)),
        (this.vibQueue[r] = (this.vibQueue[r] ?? []).filter((t) => t.at <= e)),
        (this.ends[r] = (this.ends[r] ?? []).filter((t) => t <= e)),
        this.addEnd(r, e));
      let n = this.bends[r];
      n && n.at < e && (n.cut === void 0 || e < n.cut) && (n.cut = e);
      let i = this.vibratos[r];
      i && i.at < e && (i.cut === void 0 || e < i.cut) && (i.cut = e);
      let a = this.voices[r];
      if (a) {
        if (a.env.startAt > e) {
          this.voices[r] = null;
          continue;
        }
        (a.env.dampAt === void 0 || a.env.dampAt > e) &&
          ((a.env.dampAt = e), (a.env.dampTauSec = t));
      }
    }
    this.startLoop();
  }
  fretMute(e) {
    if ((e > this.muteUntil && (this.muteFrom = e), e + 140 <= this.muteUntil)) return;
    this.muteUntil = e + 140;
    let t = this.now();
    (setTimeout(() => this.requestDraw(), Math.max(0, e - t)),
      setTimeout(() => this.requestDraw(), Math.max(0, this.muteUntil - t) + 1),
      setTimeout(() => this.requestDraw(), Math.max(0, e + 280 - t) + 1));
  }
  requestDraw() {
    this.running ||
      this.scheduled ||
      ((this.scheduled = !0),
      this.raf((e) => {
        ((this.scheduled = !1), this.running || this.draw(e));
      }));
  }
  startLoop() {
    this.running || ((this.running = !0), (this.lastFrameAt = 0), this.raf(this.frame));
  }
  frame = (e) => {
    let t = e - this.lastFrameAt;
    ((this.lastFrameAt = e),
      t > 4 && t < 100 && (this.frameHz += (1e3 / t - this.frameHz) * 0.05),
      this.draw(e) ? this.raf(this.frame) : (this.running = !1));
  };
  draw(e) {
    this.markReady &&= (this.markReady(), null);
    let { ctx: t, canvas: n, geometry: r } = this,
      i = this.fullW,
      a = this.fullH;
    (t.setTransform(1, 0, 0, 1, -this.ox, -this.oy),
      t.clearRect(this.ox, this.oy, n.width, n.height));
    let o = r.strings.length;
    if (o < 2) return !1;
    let s = this.spacingPx(),
      c = 0.025 * this.dpr,
      l = i / r.image.width,
      u = !1,
      d = [],
      f = [],
      p = [],
      m = [],
      h = [];
    this.glide.length = 0;
    let g = [],
      _ = [];
    this.drawBridgePins(l);
    for (let n = 0; n < o; n++) {
      let v = r.strings[n],
        y = this.queued[n];
      for (; y?.length && y[0].env.startAt <= e;) this.voices[n] = y.shift();
      y?.length && (u = !0);
      let S = this.voices[n],
        C = !!S && S.env.startAt >= this.chordAt - 80 && S.env.startAt <= e,
        w =
          this.chord?.frets?.length === o && this.chord.frets[n] === null && !C
            ? this.inner[n]
              ? 0.4
              : 0.17
            : 1,
        T = v.nut.x * i,
        E = v.nut.y * a,
        D = v.bridge.x * i,
        O = v.bridge.y * a,
        k = r.id === `acoustic`,
        ie = k ? 0.6 : this.nylon ? 0.48 : v.wound ? 0.65 : 0.8,
        M = Math.max(ie * this.dpr, v.gaugePx * l + (k || this.nylon ? 0 : 0.12 * this.dpr)),
        N = k ? 0.08 : this.nylon ? 0.07 : 0.16,
        ae = (k || this.nylon ? 0.3 : 0.7) * this.dpr,
        F = this.voices[n] ?? null,
        oe = F ? x(F.env, F.velocity, e) : 0,
        I = Math.max(oe, this.preview?.has(n) ? 0.6 : 0),
        L = n >= o / 2 ? r.strings[0] : r.strings[o - 1],
        R = Math.sign(L.nut.y - v.nut.y) || (n >= o / 2 ? -1 : 1),
        z = this.bendQueue[n];
      for (; z?.length && z[0].at <= e;) {
        let e = z.shift(),
          t = this.bends[n],
          r = t && (t.cut === void 0 || e.at < t.cut) ? pe(t.from, t.to, t.at, t.ms, e.at) : 0,
          i = this.endAfter(n, e.at);
        this.bends[n] = {
          from: r,
          to: e.to,
          at: e.at,
          ms: e.ms,
          ...(i === void 0 ? {} : { cut: i }),
        };
      }
      z?.length && (u = !0);
      let B = this.bends[n],
        V = 0;
      if (
        (B &&
          B.cut !== void 0 &&
          e >= B.cut &&
          ((B = { from: pe(B.from, B.to, B.at, B.ms, B.cut), to: 0, at: B.cut, ms: 60 }),
          (this.bends[n] = B)),
        B)
      ) {
        let t = pe(B.from, B.to, B.at, B.ms, e);
        (e < B.at + B.ms && (u = !0),
          Math.abs(t) < 0.001 && B.to === 0 && e >= B.at + B.ms && (this.bends[n] = null),
          (V = t * 0.25 * s * R));
      }
      let H = this.vibQueue[n];
      for (; H?.length && H[0].at <= e;) {
        let { vib: e } = H.shift(),
          t = e ? this.endAfter(n, e.at) : void 0;
        this.vibratos[n] = e && t !== void 0 ? { ...e, cut: t } : e;
      }
      H?.length && (u = !0);
      let U = this.vibratos[n];
      if (U && U.cut !== void 0 && e >= U.cut) this.vibratos[n] = null;
      else if (U && this.voices[n] && e >= U.at) {
        if (U.hz !== void 0 && U.cents !== void 0) {
          let t = Math.sin(((e - U.at) / 1e3) * U.hz * 2 * Math.PI),
            n = U.centred ? t / 2 : (t + 1) / 2,
            r = Math.min(1, (e - U.at) / 120);
          V += n * r * U.cents * 0.0015 * s * R;
        } else V += Math.sin(((e - U.at) / 1e3) * 6 * 2 * Math.PI) * 0.08 * s * R;
        u = !0;
      }
      let W = F ? he(F, e) : (this.solo[n] ?? 0) + this.capo,
        G = Math.round(W),
        fe = !!F?.slide && e < me(F.slide) + 70;
      fe && (u = !0);
      let K = Math.floor(W),
        ge = q(r, K) + (q(r, K + 1) - q(r, K)) * (W - K),
        _e = T + (D - T) * ge,
        ve = E + (O - E) * ge + V;
      this.bendShift[n] = V;
      let ye = 0,
        J = 0,
        be = F && F.velocity > 0 ? ce(F.env, e) : 0;
      F &&
        ((ye = de(F.velocity, s, this.dpr)),
        (J = ue(F.env, e, ye, le(ye, this.dpr), this.vibrationSize)),
        F.env.startAt > e || be > 0 || I > 0 ? (u = !0) : (this.voices[n] = null));
      let Y = F !== null && be > 0,
        xe = F !== null && F.env.startAt >= this.chordAt - 80;
      Y && !xe && this.carry[n] === F.env.startAt && (p[n] = !0);
      let X = this.lifted[n];
      X && F && F.env.startAt > X.at && F.env.startAt <= e
        ? (this.lifted[n] = void 0)
        : X && X.at <= e + 10 && (m[n] = X.fret);
      let Se =
        (!!X && m[n] !== void 0 && F !== null && F.env.startAt <= X.at) ||
        (F !== null &&
          F.env.dampAt !== void 0 &&
          F.env.dampAt >= F.env.startAt &&
          F.env.dampAt <= e);
      ((d[n] = Y && !Se && this.chord && !F.lift && (xe || p[n]) ? G : null),
        (h[n] = d[n] !== null && !!F?.slide),
        (this.touched[n] = d[n] !== null && !!F?.touch),
        d[n] !== null && F && !this.mine(n)
          ? this.touched[n] ||
            f.push({
              s: n,
              f: this.fingerFret(n, F),
              at: F.env.startAt,
              ...(F.finger ? { k: F.finger } : {}),
              ...(F.slide
                ? {
                    cur: Math.max(0, G - this.capo),
                    slideFrom: Math.max(0, F.slide.from - this.capo),
                  }
                : {}),
            })
          : Y &&
              !Se &&
              !F.lift &&
              this.chord?.frets?.[n] === 0 &&
              F.fret === this.capo &&
              !this.mine(n)
            ? f.push({ s: n, f: 0, at: F.env.startAt })
            : Y &&
              !Se &&
              !F.lift &&
              !xe &&
              !this.mine(n) &&
              (this.chord?.frets?.[n] ?? 0) > 0 &&
              G - this.capo === this.chord.frets[n] &&
              f.push({ s: n, f: G - this.capo, at: F.env.startAt }),
        fe && d[n] !== null && (this.glide[n] = { fret: G, pos: W, tail: he(F, e - 70) }));
      let Z = F && F.env.startAt > e ? F : y?.[0];
      d[n] === null &&
        Z?.slide &&
        this.chord &&
        !this.mine(n) &&
        e >= this.chordAt &&
        Math.abs(Z.env.startAt - this.chordAt) <= 80 &&
        !f.some((e) => e.s === n) &&
        ((d[n] = Z.slide.from),
        (h[n] = !0),
        f.push({
          s: n,
          f: this.fingerFret(n, Z),
          at: Z.env.startAt,
          ...(Z.finger ? { k: Z.finger } : {}),
        }),
        (u = !0));
      let Ce = F ? Math.max(0, (e - F.env.startAt) / 1e3) : 0,
        Q = Y && J >= c && !this.reducedMotion ? F.weights : null,
        we = F ? F.fVis : 0,
        Te = r.strings[0],
        Ee = r.strings[o - 1],
        De = Ee.bridge.y + Ee.nut.y >= Te.bridge.y + Te.nut.y ? 1 : -1,
        Oe = F?.direction ? (F.direction === `down` ? De : -De) : 1,
        $ = [];
      if (
        (v.bridgePin &&
          ($.push([D, O, v.bridgePin.x * i, v.bridgePin.y * a]),
          this.nylon && this.drawTie(v, l, w)),
        v.tuner)
      ) {
        (t.save(), (t.lineCap = `round`), (t.lineJoin = `round`));
        let e = v.tuner.x * i,
          o = v.tuner.y * a,
          s = this.nutExit(n, l),
          c = r.neckCrop
            ? void 0
            : r.id === `bass`
              ? re(n)
              : r.id === `electric` && r.artVariant !== `humbucker`
                ? A(n)
                : void 0,
          u = c ? this.bassHeadPoint(c) : void 0;
        if (this.nylon)
          ({ x: e, y: o } = this.drawRollerWrap(
            n,
            v.wound ? `#cbd0d3` : `rgba(238, 230, 212, 0.46)`,
            M,
            l,
            w,
          ));
        else {
          let t = r.artVariant === `humbucker` ? 11 : ne[r.id];
          if (t) {
            let n = r.strings.reduce((e, t) => e + (t.tuner?.y ?? t.nut.y), 0) / r.strings.length,
              i =
                r.id === `acoustic` || r.artVariant === `humbucker`
                  ? Math.sign(n - v.tuner.y) || 1
                  : Math.sign(r.strings[r.strings.length - 1].nut.y - r.strings[0].nut.y) || -1,
              a = j(
                { x: e, y: o },
                u ?? s ?? { x: T, y: E },
                t * l,
                i,
                r.id === `bass` ? M : void 0,
              );
            (r.id === `acoustic` &&
              a.turns.length &&
              _.push({
                turns: a.turns,
                width: a.width,
                x: e,
                y: o,
                radius: t * l,
                gold: k && v.wound,
                alpha: w,
              }),
              ({ x: e, y: o } = a.contact));
          }
        }
        ($.push([e, o, ...(u ? [u.x, u.y] : []), ...(s ? [s.x, s.y] : []), T, E]), t.restore());
      }
      let ke =
        Q && J >= 0.6 * this.dpr
          ? P.filter((e) => e.dtMs > 0).map(
              (e) => (
                this.path(
                  T,
                  E,
                  _e,
                  ve,
                  D,
                  O,
                  Q,
                  we,
                  Math.max(0, Ce - e.dtMs / 1e3),
                  J,
                  F?.pluck,
                  Oe,
                  F?.phaseOffset,
                  F?.pickStretch,
                ),
                { alpha: e.alpha, run: this.wirePoints.flatMap((e) => [e.x, e.y]) }
              ),
            )
          : [];
      (this.path(T, E, _e, ve, D, O, Q, we, Ce, J, F?.pluck, Oe, F?.phaseOffset, F?.pickStretch),
        $.push(this.wirePoints.flatMap((e) => [e.x, e.y])));
      let Ae = Q ? Math.min(1, J / (0.5 * this.dpr)) * se(Ce) : 0,
        je = ee(M);
      g.push({
        kind: v.wound ? (k ? `bronze` : `silver`) : this.nylon ? `nylon` : `steel`,
        width: M,
        opacity: w,
        runs: $,
        ghosts: ke,
        motion: Ae,
        coils: v.wound ? te(je / this.dpr) : 0,
        pitch: je,
        rest: [T, E, D, O],
        shadow: { alpha: N, lift: ae },
        highlight:
          I > 0
            ? {
                color: b[n % b.length],
                alpha: I,
                width: Math.max(M, 1.5 * this.dpr),
                glowWidth: M + 3 * this.dpr,
                run: $[$.length - 1].slice(2),
              }
            : void 0,
      });
    }
    return (
      this.drawCoils(_),
      (t.globalAlpha = 1),
      !r.neckCrop &&
        r.strings.some((e) => e.tuner) &&
        (r.id === `bass` && this.drawBassHeadHardware(l),
        r.id === `electric` && r.artVariant !== `humbucker` && this.drawElectricStringGuide(l)),
      this.drawCapo(s),
      (this.chordAlpha = 1),
      (this.drawAt = e),
      this.drawShapes(e, s, f) && (u = !0),
      (t.globalAlpha = this.chordAlpha),
      this.drawChord(s, d, f, p, m, h),
      (t.globalAlpha = 1),
      (this.chordAlpha = 1),
      this.drawSolo(s),
      this.onWires(
        {
          w: i,
          h: a,
          dpr: this.dpr,
          strings: g,
          nut: this.nutShape(l) ?? void 0,
          ...(this.ox || this.oy ? { offset: [this.ox, this.oy] } : {}),
        },
        this.ctx,
      ),
      u
    );
  }
  paintCoil(e, t) {
    ((e.lineCap = `round`), (e.lineJoin = `round`));
    for (let n of t.turns) {
      (e.beginPath(), e.moveTo(n[0].x, n[0].y));
      for (let t of n.slice(1)) e.lineTo(t.x, t.y);
      ((e.globalAlpha = t.alpha * 0.7),
        (e.strokeStyle = `#211910`),
        (e.lineWidth = t.width * 1.7),
        e.stroke());
      let r = e.createLinearGradient(t.x, t.y - t.radius, t.x, t.y + t.radius);
      (r.addColorStop(0, t.gold ? `#e6bb68` : `#b6b8b6`),
        r.addColorStop(0.28, t.gold ? `#fff0bb` : `#ffffff`),
        r.addColorStop(0.55, t.gold ? `#9e6e2b` : `#707b83`),
        r.addColorStop(0.82, t.gold ? `#e7b963` : `#e2e7e8`),
        r.addColorStop(1, t.gold ? `#865622` : `#737c81`),
        (e.globalAlpha = t.alpha),
        (e.strokeStyle = r),
        (e.lineWidth = t.width),
        e.stroke());
    }
  }
  drawCoils(e) {
    if (!e.length) return;
    let t = this.ctx,
      n = () => {
        t.save();
        for (let n of e) this.paintCoil(t, n);
        t.restore();
      };
    if (typeof OffscreenCanvas != `function`) return n();
    let r = 1 / 0,
      i = 1 / 0,
      a = -1 / 0,
      o = -1 / 0,
      s = 0;
    for (let t of e) {
      let e = t.width * 0.85 + 2;
      for (let n of t.turns)
        for (let t of n)
          ((r = Math.min(r, t.x - e)),
            (a = Math.max(a, t.x + e)),
            (i = Math.min(i, t.y - e)),
            (o = Math.max(o, t.y + e)),
            (s = (Math.imul(s, 31) + Math.round(t.x * 64)) | 0),
            (s = (Math.imul(s, 31) + Math.round(t.y * 64)) | 0));
      for (let e of [t.x, t.y, t.radius, t.width, t.alpha * 1e3, +!!t.gold])
        s = (Math.imul(s, 31) + Math.round(e * 64)) | 0;
    }
    let c = Math.floor(r - this.ox),
      l = Math.floor(i - this.oy),
      u = Math.ceil(a - this.ox) - c,
      d = Math.ceil(o - this.oy) - l;
    if (
      !(u > 0 && d > 0) ||
      c >= this.canvas.width ||
      l >= this.canvas.height ||
      c + u <= 0 ||
      l + d <= 0
    )
      return;
    let f = [s, c, l, u, d, this.ox, this.oy].join(`:`),
      p = this.coilPicture;
    if (!p || p.key !== f) {
      let t = p?.canvas ?? new OffscreenCanvas(u, d);
      ((t.width = u), (t.height = d));
      let r = t.getContext(`2d`);
      if (!r) return n();
      r.setTransform(1, 0, 0, 1, -(c + this.ox), -(l + this.oy));
      for (let t of e) this.paintCoil(r, t);
      p = this.coilPicture = { key: f, canvas: t };
    }
    (t.save(),
      (t.globalAlpha = 1),
      t.setTransform(1, 0, 0, 1, 0, 0),
      t.drawImage(p.canvas, c, l),
      t.restore());
  }
  bassHeadPoint(e) {
    let t = this.geometry,
      n = t.strings[0].bridge.x < t.strings[0].nut.x,
      r = t.strings[0].nut.y < t.strings[t.strings.length - 1].nut.y;
    return {
      x: (n ? 1 - e.x / 2400 : e.x / 2400) * this.fullW,
      y: (r ? 1 - e.y / 800 : e.y / 800) * this.fullH,
    };
  }
  drawElectricStringGuide(e) {
    let t = this.ctx,
      { x: n, y: r } = this.bassHeadPoint(k);
    (t.save(),
      (t.globalAlpha = 1),
      (t.fillStyle = `#41484a`),
      t.fillRect(n - 4 * e, r - 11 * e, 9 * e, 23 * e));
    let i = t.createLinearGradient(n - 4 * e, r, n + 4 * e, r);
    (i.addColorStop(0, `#b7bfbd`),
      i.addColorStop(0.3, `#f9faf0`),
      i.addColorStop(0.6, `#848f94`),
      i.addColorStop(1, `#cbd0ca`),
      (t.fillStyle = i),
      t.fillRect(n - 4 * e, r - 11 * e, 8 * e, 22 * e),
      t.beginPath(),
      t.ellipse(n, r, 4 * e, 4 * e, 0, 0, Math.PI * 2),
      (t.fillStyle = `#d4d9d4`),
      t.fill(),
      (t.strokeStyle = `#697477`),
      (t.lineWidth = 0.7 * e),
      t.stroke(),
      t.beginPath(),
      t.moveTo(n - 2 * e, r),
      t.lineTo(n + 2 * e, r),
      (t.strokeStyle = `#41494c`),
      (t.lineWidth = 1 * e),
      t.stroke(),
      t.restore());
  }
  drawBassHeadHardware(e) {
    let t = this.ctx,
      n = (n, r, i, a, o = !1) => {
        (t.beginPath(),
          t.ellipse(n + e * 0.5, r + e, i, a, 0, 0, Math.PI * 2),
          (t.fillStyle = `#42494a`),
          t.fill());
        let s = t.createLinearGradient(n - i, r - a, n + i, r + a);
        for (let [e, t] of [
          [0, `#747c7c`],
          [0.23, `#f9faf2`],
          [0.42, `#bcc3c2`],
          [0.58, `#626d72`],
          [0.77, `#f1f3ed`],
          [1, `#929b9b`],
        ])
          s.addColorStop(e, t);
        (t.beginPath(),
          t.ellipse(n, r, i, a, 0, 0, Math.PI * 2),
          (t.fillStyle = s),
          t.fill(),
          (t.lineWidth = 0.7 * e),
          (t.strokeStyle = `#e4e6dc`),
          t.stroke(),
          t.beginPath(),
          t.moveTo(n - i * (o ? 0.2 : 0.96), r + (o ? a * 0.13 : 0)),
          t.lineTo(n + i * (o ? 0.2 : 0.96), r - (o ? a * 0.13 : 0)),
          (t.lineCap = `butt`),
          (t.strokeStyle = o ? `#40494c` : `#252d31`),
          (t.lineWidth = (o ? 1.2 : 2.9) * e),
          t.stroke(),
          o ||
            (t.beginPath(),
            t.moveTo(n - i * 0.94, r + 1.55 * e),
            t.lineTo(n + i * 0.94, r + 1.55 * e),
            (t.strokeStyle = `#f6f8ee`),
            (t.lineWidth = 0.65 * e),
            t.stroke()));
      };
    (t.save(), (t.globalAlpha = 1));
    for (let t of this.geometry.strings)
      t.tuner && n(t.tuner.x * this.fullW, t.tuner.y * this.fullH, 8 * e, 9.2 * e);
    let r = this.bassHeadPoint(O);
    (n(r.x, r.y, O.radius * e, O.radius * 0.88 * e, !0), t.restore());
  }
  drawBridgePins(e) {
    let t = this.geometry;
    if (
      t.id !== `acoustic` ||
      !t.image.webp.includes(`acoustic-detail-v2`) ||
      t.hardware?.bridgePinsBaked
    )
      return;
    let n = t.strings.filter((e) => e.bridgePin);
    if (n.length !== 6) return;
    let r = this.ctx,
      i = this.fullW,
      a = this.fullH,
      o = Math.sign(n[0].bridge.x - n[0].nut.x) || 1,
      s = n[0].bridgePin.x * i + o * 6 * e,
      c = ((n[0].nut.y < n[5].nut.y ? 310 : 286) / 724) * a;
    ((r.globalAlpha = 1), (r.fillStyle = `#211912`), r.fillRect(s - 10 * e, c, 20 * e, 128 * e));
    for (let t of n) {
      let n = t.bridgePin.x * i + o * 6 * e,
        s = t.bridgePin.y * a,
        c = (t, i, a, o) => {
          ((r.fillStyle = o),
            r.beginPath(),
            r.arc(n + t * e, s + i * e, a * e, 0, Math.PI * 2),
            r.fill());
        };
      (c(0.5, 1, 6.6, `rgba(0,0,0,0.6)`),
        c(0, 0, 6, `#b9af96`),
        c(0, -0.5, 5.2, `#eee9d6`),
        c(-0.6, -1, 4, `#fffbea`),
        c(0, 0, 2.3, `#252d30`));
    }
  }
  nutExit(e, t) {
    let n = this.geometry,
      r =
        n.hardware?.nutRunPx ??
        (n.id === `bass`
          ? 7
          : n.id === `electric`
            ? 8
            : n.id === `nylon`
              ? 17
              : n.id === `acoustic` && n.image.webp.includes(`acoustic-detail-v2`)
                ? 12
                : 0);
    if (!r) return null;
    let i = n.strings[e],
      a = i.nut.x * this.fullW,
      o = i.nut.y * this.fullH,
      s = (i.bridge.x - i.nut.x) * this.fullW,
      c = (i.bridge.y - i.nut.y) * this.fullH,
      l = a - (Math.sign(s) || 1) * r * t;
    return { x: l, y: o + (s === 0 ? 0 : ((l - a) * c) / s) };
  }
  drawRollerWrap(e, t, n, r, i) {
    let a = this.geometry,
      o = a.strings[e],
      s = this.ctx,
      c = this.fullW,
      l = this.fullH,
      u = Math.sign(o.nut.x - o.tuner.x) || 1,
      d = o.tuner.x * c + (a.hardware?.rollerOffsetsPx?.[e] ?? Y[e] ?? 0) * r * u,
      f = o.tuner.y * l,
      p = 0;
    for (let e of a.strings) p += (e.tuner?.y ?? 0) / a.strings.length;
    let m = Math.sign(o.tuner.y - p) || 1,
      h = u,
      g = Math.max(1, (a.hardware?.rollerHalfWidthPx ?? 15.5) * r - n / 2),
      _ = o.wound ? 3 : 4,
      v = Math.max(n * 1.05, 1.2 * this.dpr),
      y = d + h * g,
      b = d - h * g,
      x = (e) => f + m * (e - (_ - 1) / 2) * v,
      S = (e, t, n = 0, r = 1) => {
        let i = x(e) + t,
          a = i + m * v * 0.5,
          o = (e) => {
            let t = 1 - e;
            return {
              x: t * t * y + 2 * t * e * d + e * e * b,
              y: t * t * i + 2 * t * e * ((i + a) / 2 + m * v * 0.18) + e * e * a,
            };
          },
          c = o(n),
          l = o((n + r) / 2),
          u = o(r);
        (s.beginPath(),
          s.moveTo(c.x, c.y),
          s.quadraticCurveTo(2 * l.x - (c.x + u.x) / 2, 2 * l.y - (c.y + u.y) / 2, u.x, u.y));
      },
      C = o.wound ? `rgba(150, 156, 162, 0.95)` : `rgba(196, 186, 166, 0.9)`,
      w = s.createLinearGradient(y, 0, b, 0);
    (w.addColorStop(0, C), w.addColorStop(0.1, t), w.addColorStop(0.9, t), w.addColorStop(1, C));
    let T = s.lineCap;
    s.lineCap = `round`;
    for (let e = _ - 1; e >= 0; e--)
      ((s.globalAlpha = 0.35 * i),
        (s.strokeStyle = `#1a120a`),
        (s.lineWidth = n * 1.15),
        S(e, m * n * 0.5),
        s.stroke(),
        (s.globalAlpha = i),
        (s.strokeStyle = w),
        (s.lineWidth = n),
        S(e, 0),
        s.stroke(),
        o.wound
          ? n / this.dpr >= 1.1 &&
            (s.setLineDash([0.3 * this.dpr, 0.85 * this.dpr]),
            (s.strokeStyle = `rgba(42, 50, 59, 0.35)`),
            (s.lineWidth = n * 0.9),
            S(e, 0),
            s.stroke(),
            s.setLineDash([]))
          : ((s.strokeStyle = `rgba(120, 104, 80, 0.3)`),
            (s.lineWidth = n * 0.45),
            S(e, 0, 0.06, 0.94),
            s.stroke()),
        (s.globalAlpha = (o.wound ? 0.85 : 0.6) * i),
        (s.strokeStyle = `rgba(255, 252, 240, 0.9)`),
        (s.lineWidth = Math.max(0.5, n * 0.28)),
        S(e, -m * n * 0.22, 0.12, 0.88),
        s.stroke());
    return ((s.lineCap = T), (s.globalAlpha = i), { x: y, y: x(0) });
  }
  drawTie(e, t, n) {
    let r = this.ctx,
      i = this.fullW,
      a = this.fullH,
      o = this.geometry,
      s = e.bridgePin.x * i,
      c = e.bridgePin.y * a,
      l = (e.bridge.x - e.nut.x) * i,
      u = (e.bridge.y - e.nut.y) * a,
      d = Math.sign(l) || 1,
      f = o.strings[0].nut.y > o.strings[o.strings.length - 1].nut.y ? 1 : -1,
      p = s + d * (o.hardware?.tieRunPx ?? 40.8) * t,
      m = c + (l === 0 ? 0 : ((p - s) * u) / l),
      h = (e) => d * e * t,
      g = (e) => f * e * t;
    ((r.globalAlpha = (e.wound ? 0.9 : 0.65) * n),
      (r.strokeStyle = e.wound ? `#c6c9c1` : `#ddd7c1`),
      (r.lineWidth = Math.max(0.5 * this.dpr, e.gaugePx * 0.8 * t)),
      r.beginPath(),
      r.moveTo(s, c),
      r.lineTo(p, m),
      r.quadraticCurveTo(p + h(5), m, p + h(2), m + g(4)),
      r.quadraticCurveTo(p + h(0), m + g(7), p + h(-5), m + g(5)),
      r.lineTo(p + h(-15), m + g(0)),
      r.stroke(),
      (r.globalAlpha = n));
  }
  nutShape(e) {
    let t = this.geometry;
    if (
      t.hardware?.nutBaked ||
      t.artVariant === `humbucker` ||
      (t.id !== `bass` &&
        t.id !== `electric` &&
        (t.id !== `acoustic` || !t.image.webp.includes(`acoustic-detail-v2`))) ||
      t.image.webp.includes(`acoustic-detail-v2-headstock`)
    )
      return null;
    let n = this.fullW,
      r = this.fullH,
      i = t.strings[0],
      a = Math.sign(i.bridge.x - i.nut.x) || 1,
      o = i.nut.x * n,
      s = t.id === `bass` || t.id === `electric`,
      c = (s ? 14 : 12) * e,
      l = s ? o - c / 2 : a > 0 ? o - c : o,
      u = t.strings.map((e) => e.nut.y * r),
      d = (t.id === `bass` ? 6 : 10) * e,
      f = Math.min(...u) - d,
      p = Math.max(...u) - Math.min(...u) + d * 2;
    if (s && t.neckCrop) {
      let e = (Math.max(...u) - Math.min(...u)) / Math.max(1, u.length - 1),
        n = t.strings[0].nut.y < t.strings[t.strings.length - 1].nut.y,
        [r, i] = t.id === `bass` ? [0.3, 0.3] : [0.5, 0.4];
      ((f = Math.min(...u) - e * (n ? i : r)), (p = Math.max(...u) - Math.min(...u) + e * (r + i)));
    } else if (s) {
      let n = t.strings[0].nut.y < t.strings[t.strings.length - 1].nut.y,
        r = t.id === `bass` ? { top: 357, bottom: 443 } : { top: 329, bottom: 435 };
      ((f = (n ? 800 - r.bottom : r.top) * e), (p = (r.bottom - r.top) * e));
    }
    return {
      rects: [
        { x: l, y: f, w: c, h: p, fill: `#d6ccb0` },
        { x: l + c * 0.18, y: f, w: c * 0.64, h: p, fill: `#eee6cc` },
        { x: l + c * 0.35, y: f, w: c * 0.24, h: p, fill: `#faf3dc` },
      ],
      slots: t.strings.map((t, i) => {
        let c = t.nut.y * r,
          l = this.nutExit(i, e),
          u = s ? o + a * 7 * e : o,
          d = s ? c + ((u - o) * ((t.bridge.y - t.nut.y) * r)) / ((t.bridge.x - t.nut.x) * n) : c;
        return {
          x1: l.x,
          y1: l.y,
          x2: u,
          y2: d,
          width: Math.max(0.5 * this.dpr, t.gaugePx * e + 0.3 * this.dpr),
        };
      }),
    };
  }
  get nylon() {
    return this.geometry.id === `nylon`;
  }
  path(e, t, n, r, i, a, o, s, c, l, u = 0.8, d = 1, f = 0, p = S) {
    let m = this.ctx;
    if (
      (m.beginPath(),
      m.moveTo(e, t),
      m.lineTo(n, r),
      (this.wirePoints = [
        { x: e, y: t },
        { x: n, y: r },
      ]),
      !o || l <= 0)
    ) {
      (m.lineTo(i, a), this.wirePoints.push({ x: i, y: a }));
      return;
    }
    for (let e = 1; e <= 40; e++) {
      let t = e / 40,
        h = n + (i - n) * t,
        g = r + (a - r) * t + l * V(t, c, u, o, s, d, this.pickStretch ?? p, f);
      (m.lineTo(h, g), this.wirePoints.push({ x: h, y: g }));
    }
  }
  spacingPx() {
    let e = this.geometry,
      t = e.strings[0],
      n = e.strings[e.strings.length - 1],
      r = (t.nut.y + t.bridge.y) / 2,
      i = (n.nut.y + n.bridge.y) / 2;
    return (Math.abs(r - i) * this.fullH) / Math.max(1, e.strings.length - 1);
  }
  stringPoint(e, t) {
    let n = this.geometry.strings[e],
      r = this.fullW,
      i = this.fullH;
    return {
      x: (n.nut.x + (n.bridge.x - n.nut.x) * t) * r,
      y: (n.nut.y + (n.bridge.y - n.nut.y) * t) * i,
    };
  }
  fingerFret(e, t) {
    let n = t.slide,
      r = n
        ? (this.chord?.full ?? this.chord?.frets)?.[e] === n.to - this.capo
          ? n.to
          : n.finger
        : t.fret;
    return Math.max(0, r - this.capo);
  }
  drawShapes(e, t, n = []) {
    if (
      ((this.shapes = this.shapes.filter((t) => e < t.until + Z)),
      !(this.shapes.length > 0) && !this.shapesOn)
    )
      return !1;
    let r = this.ctx,
      i = Math.max(t * 0.42, 3.5 * this.dpr),
      a = (e) => this.fretPoint(e.s, e.f + this.capo),
      o = this.shapesOn
        ? n
            .filter((e) => e.slideFrom !== void 0 && e.slideFrom !== (e.cur ?? e.f))
            .map((e) => ({ a: a({ s: e.s, f: e.slideFrom }), b: a({ s: e.s, f: e.cur ?? e.f }) }))
        : [],
      s = (e, t) =>
        o.some(({ a: n, b: r }) => {
          let i = r.x - n.x,
            a = r.y - n.y,
            o = Math.max(
              0,
              Math.min(1, ((e.x - n.x) * i + (e.y - n.y) * a) / (i * i + a * a || 1)),
            );
          return Math.hypot(n.x + i * o - e.x, n.y + a * o - e.y) < t * 1.3;
        });
    for (let o of this.shapes) {
      if (e < o.at || o.places.length < 2) continue;
      let c = Math.min(1, (e - o.at) / 120, Math.max(0, (o.until + Z - e) / Z));
      if (c <= 0) continue;
      let l = Ce(o.places).map(a),
        u = Math.max(2 * this.dpr, t * 0.14);
      (r.save(),
        (r.lineJoin = `round`),
        (r.lineCap = `round`),
        (r.lineWidth = u),
        r.setLineDash([0.01, u * 1.9]),
        (r.strokeStyle = `rgba(255, 196, 92, 1)`),
        (r.fillStyle = `rgba(255, 196, 92, 1)`),
        r.beginPath(),
        r.moveTo(l[0].x, l[0].y));
      for (let e of l.slice(1)) r.lineTo(e.x, e.y);
      (l.length >= 3 && (r.closePath(), (r.globalAlpha = 0.1 * c), r.fill()),
        (r.globalAlpha = 0.75 * c),
        r.stroke(),
        r.restore(),
        r.save(),
        (r.globalAlpha = c));
      let d = (e) => n.some((t) => t.s === e.s && (t.cur ?? t.f) === e.f) || s(a(e), i),
        f = o.places,
        p = (e, t) =>
          o.notes.some(
            (n) =>
              n.s === e.s &&
              n.f === e.f &&
              n.k === e.k &&
              o.notes.some(
                (e) => e.s === t.s && e.f === t.f && e.k === t.k && Math.abs(e.at - n.at) < 20,
              ),
          ),
        m = new Set(
          n
            .filter(
              (e) =>
                e.k !== void 0 &&
                !f.some((t) => t.s === e.s && t.f === (e.cur ?? e.f) && t.k === e.k),
            )
            .map((e) => e.k),
        ),
        h = /* @__PURE__ */ new Set();
      (f.forEach((e, t) => {
        if (h.has(t)) return;
        if (m.has(e.k)) {
          h.add(t);
          return;
        }
        let n = e.k === 1 && e.f === o.index,
          r = f
            .map((e, t) => ({ o: e, j: t }))
            .filter(({ o: t }) => t.k === e.k && t.f === e.f && (t === e || n || p(t, e))),
          s = r.map(({ o: e }) => e.s).sort((e, t) => e - t);
        if (s.length > 1 && s.every((e, t) => t === 0 || e === s[t - 1] + 1)) {
          for (let { j: e } of r) h.add(e);
          let t = r.some(({ o: e }) => d(e));
          this.waitingBand(
            a({ s: s[0], f: e.f }),
            a({ s: s[s.length - 1], f: e.f }),
            i,
            t ? `` : String(e.k),
          );
          return;
        }
        if ((h.add(t), d(e))) return;
        let c = a(e);
        this.waitingDot(c.x, c.y, i, String(e.k));
      }),
        r.restore());
    }
    for (let { a: e, b: t } of o) this.moveArrow(e, t, i);
    return this.shapes.some((e) => !e.held);
  }
  moveArrow(e, t, n) {
    let r = t.x - e.x,
      i = t.y - e.y,
      a = Math.hypot(r, i);
    if (a < n * 2.6) return;
    let o = r / a,
      s = i / a,
      c = { x: e.x + o * n * 1.25, y: e.y + s * n * 1.25 },
      l = { x: t.x - o * n * 1.3, y: t.y - s * n * 1.3 },
      u = n * 0.7,
      d = this.ctx,
      f = Math.max(2.5 * this.dpr, n * 0.28),
      p = (e, t) => {
        ((d.strokeStyle = e),
          (d.fillStyle = e),
          (d.lineWidth = t),
          (d.lineCap = `round`),
          (d.lineJoin = `round`),
          d.beginPath(),
          d.moveTo(c.x, c.y),
          d.lineTo(l.x - o * u * 0.6, l.y - s * u * 0.6),
          d.stroke(),
          d.beginPath(),
          d.moveTo(l.x, l.y),
          d.lineTo(l.x - o * u - s * u * 0.6, l.y - s * u + o * u * 0.6),
          d.lineTo(l.x - o * u + s * u * 0.6, l.y - s * u - o * u * 0.6),
          d.closePath(),
          d.fill(),
          d.stroke());
      };
    (p(`rgba(20, 16, 12, 0.6)`, f + 2 * Math.max(1, this.dpr)),
      p(`rgba(52, 150, 255, 1)`, f),
      (d.lineCap = `butt`),
      (d.lineJoin = `miter`));
  }
  waitingBand(e, t, n, r) {
    let i = this.ctx;
    ((i.lineCap = `round`),
      (i.strokeStyle = `rgba(20, 20, 20, 0.45)`),
      (i.lineWidth = n * 2),
      i.beginPath(),
      i.moveTo(e.x, e.y),
      i.lineTo(t.x, t.y),
      i.stroke(),
      (i.lineCap = `butt`));
    let a = Math.atan2(t.y - e.y, t.x - e.x);
    ((i.strokeStyle = `rgba(255, 255, 255, 0.55)`),
      (i.lineWidth = Math.max(1, n * 0.12)),
      i.beginPath(),
      i.arc(e.x, e.y, n, a + Math.PI / 2, a + Math.PI * 1.5),
      i.arc(t.x, t.y, n, a - Math.PI / 2, a + Math.PI / 2),
      i.closePath(),
      i.stroke(),
      r && this.waitingLabel(e.x, e.y, n, r));
  }
  waitingLabel(e, t, n, r) {
    let i = this.ctx;
    ((i.fillStyle = `rgba(255, 255, 255, 0.6)`),
      (i.font = `700 ${Math.round(n * 1.3)}px system-ui, sans-serif`),
      (i.textAlign = `center`),
      (i.textBaseline = `middle`));
    let a = this.theme.fingerTextTurn;
    a
      ? (i.save(),
        i.translate(e, t),
        i.scale(a.scaleX, a.scaleY),
        i.rotate(a.angle),
        i.fillText(r, 0, n * 0.05),
        i.restore())
      : i.fillText(r, e, t + n * 0.05);
  }
  waitingDot(e, t, n, r) {
    let i = this.ctx;
    ((i.fillStyle = `rgba(20, 20, 20, 0.45)`),
      i.beginPath(),
      i.arc(e, t, n, 0, Math.PI * 2),
      i.fill(),
      (i.strokeStyle = `rgba(255, 255, 255, 0.55)`),
      (i.lineWidth = Math.max(1, n * 0.12)),
      i.stroke(),
      r && this.waitingLabel(e, t, n, r));
  }
  fingerPoint(e, t) {
    let n = this.glide[e],
      r = n && n.fret === t && n.pos !== t ? this.glidePoint(e, n.pos) : this.fretPoint(e, t),
      i = this.bendShift[e] ?? 0;
    return i ? { x: r.x, y: r.y + i } : r;
  }
  glidePoint(e, t) {
    let n = Math.floor(t),
      r = this.fretPoint(e, n);
    if (t === n) return r;
    let i = this.fretPoint(e, n + 1),
      a = t - n;
    return { x: r.x + (i.x - r.x) * a, y: r.y + (i.y - r.y) * a };
  }
  fretPoint(e, t) {
    let n = this.geometry,
      r = q(n, t - 1),
      i = q(n, t);
    return this.stringPoint(e, r + (i - r) * 0.6);
  }
  dot(e, t, n, r, i = !0) {
    let a = this.ctx;
    if (
      (i &&
        ((a.fillStyle = `rgba(0, 0, 0, 0.35)`),
        a.beginPath(),
        a.arc(e, t + n * 0.15, n * 1.05, 0, Math.PI * 2),
        a.fill()),
      (a.fillStyle = this.theme.fingerDot),
      a.beginPath(),
      a.arc(e, t, n, 0, Math.PI * 2),
      a.fill(),
      (a.strokeStyle = `rgba(0, 0, 0, 0.5)`),
      (a.lineWidth = Math.max(1, n * 0.12)),
      a.stroke(),
      r)
    ) {
      ((a.fillStyle = this.theme.fingerText),
        (a.font = `700 ${Math.round(n * 1.3)}px system-ui, sans-serif`),
        (a.textAlign = `center`),
        (a.textBaseline = `middle`));
      let i = this.theme.fingerTextTurn;
      i
        ? (a.save(),
          a.translate(e, t),
          a.scale(i.scaleX, i.scaleY),
          a.rotate(i.angle),
          a.fillText(r, 0, n * 0.05),
          a.restore())
        : a.fillText(r, e, t + n * 0.05);
    }
  }
  drawChord(e, t = [], n = [], r = [], i = [], a = []) {
    let o = this.chord;
    if (!o || !o.frets) return;
    let s = o.frets.map((e, t) => {
        let n = r[t] && o.full ? (o.full[t] ?? e) : e;
        return n !== null && n > 0 && i[t] === n + this.capo ? 0 : n;
      }),
      c = Math.max(e * 0.42, 3.5 * this.dpr),
      l = t.map((e, t) =>
        e === null && o.frets[t] !== null && o.frets[t] > 0 && s[t] === 0 ? 0 : e,
      ),
      u = ve(o.barre ? { ...o.barre, fret: o.barre.fret + this.capo } : null, l, a),
      d = [...(o.light ?? [])];
    for (let e = 0; e < this.deadFrom.length; e++)
      this.drawAt >= this.deadFrom[e] &&
        this.drawAt < this.deadUntil[e] &&
        !d.includes(e) &&
        d.push(e);
    for (let e = 0; e < this.touched.length; e++) this.touched[e] && !d.includes(e) && d.push(e);
    u && u.to < this.geometry.strings.length && this.barreSplit(u.from, u.to, u.fret, c, d);
    let f = this.geometry.strings.length;
    for (
      this.inner.forEach((e, n) => {
        let r = e?.lean;
        if (!r || n >= f || r.string >= f) return;
        let i = t[r.string] ?? null;
        (t[n] ?? null) !== null ||
          (i !== null && i !== r.fret + this.capo) ||
          this.leanBand(n, r, c);
      });
      this.positions.length && this.positions[0].at <= this.drawAt;
    )
      this.hand.position = this.positions.shift().fret;
    let p = o.hideFingerNumbers
        ? null
        : this.hand.numbers(s.slice(0, f), o.fingers, n, o.full ?? o.frets),
      m = u ? [u] : [],
      h = [],
      g = /* @__PURE__ */ new Map(),
      _ = (e) => (e === 1 ? !!p : !!e && e > 1),
      v = p ?? o.fingers;
    if (v) {
      let e = /* @__PURE__ */ new Map();
      v.forEach((n, r) => {
        if (!_(n) || r >= f) return;
        let i = t[r] ?? (s[r] !== null && s[r] > 0 ? s[r] + this.capo : null);
        if (i === null || i <= this.capo) return;
        let a = e.get(`${n}@${i}`) ?? { f: i, ss: [] };
        (a.ss.push(r), e.set(`${n}@${i}`, a));
      });
      for (let { f: t, ss: n } of e.values()) {
        let e = Math.min(...n),
          r = Math.max(...n);
        if (n.length > 1 && !(u && u.fret === t && u.from <= e && u.to >= r)) {
          this.barreSplit(e, r, t, c, d);
          let n = { fret: t, from: e, to: r };
          (m.push(n), h.push(n));
        }
      }
    }
    for (let e = 0; e < this.glide.length && e < f; e++) {
      let t = this.glide[e];
      if (
        !t ||
        Math.abs(t.pos - t.tail) < 0.05 ||
        t.tail <= this.capo ||
        m.some((n) => n.fret === t.fret && e >= n.from && e <= n.to)
      )
        continue;
      let n = this.glidePoint(e, t.tail),
        r = this.glidePoint(e, t.pos),
        i = this.ctx;
      (i.save(),
        (i.globalAlpha = 0.45 * this.chordAlpha),
        (i.strokeStyle = this.theme.fingerDot),
        (i.lineWidth = c * 1.4),
        (i.lineCap = `round`),
        i.beginPath(),
        i.moveTo(n.x, n.y),
        i.lineTo(r.x, r.y),
        i.stroke(),
        i.restore());
    }
    let y = (e, t) => m.some((n) => n.fret === t && e > n.from && e <= n.to),
      b = (e) =>
        this.mine(e) || this.touched[e]
          ? null
          : (p?.[e] ?? (a[e] ? (o.fingers?.[e] ?? null) : null)),
      x = (e, n) => {
        let r = this.voices[e];
        return r && !r.lift && t[e] === n ? be(r, this.drawAt) : 0;
      },
      S = /* @__PURE__ */ new Map();
    s.forEach((e, n) => {
      if (n >= f) return;
      this.ctx.globalAlpha = (d.includes(n) ? K : 1) * this.chordAlpha;
      let r = e === null ? null : e + this.capo,
        i = t[n];
      if (i != null && i !== r) {
        let e = h.find((e) => e.fret === i && n >= e.from && n <= e.to);
        if (e) {
          let t = g.get(e) ?? /* @__PURE__ */ new Map();
          if ((t.set(n, x(n, i)), g.set(e, t), n === e.from && i > this.capo)) {
            let e = this.fingerPoint(n, i),
              t = b(n);
            this.dot(e.x, e.y, c, t ? String(t) : null, !1);
          }
          return;
        }
        if (y(n, i)) {
          let e = x(n, i);
          if (i > this.capo && e > 0) {
            let t = this.fingerPoint(n, i);
            this.playedRing(t.x, t.y, c, e);
          }
          return;
        }
        this.playedDot(n, i, c, b(n), x(n, i));
        return;
      }
      if (e === null) {
        if (o.hideMutedMarks) return;
        this.inner[n] ? this.dampedMark(n, c) : this.mutedMark(n, c);
        return;
      }
      if (e <= 0 || this.hand.isLeft(n)) return;
      let a = e + this.capo,
        s = u && a === u.fret && n >= u.from && n <= u.to,
        l = o.hideFingerNumbers ? null : ((p ? p[n] : o.fingers?.[n]) ?? null),
        m = this.fingerPoint(n, a);
      if (s) {
        (S.set(n, x(n, a)), n === u.from && l && this.dot(m.x, m.y, c, String(l)));
        return;
      }
      let _ = h.find((e) => e.fret === a && n >= e.from && n <= e.to);
      if (_) {
        let e = g.get(_) ?? /* @__PURE__ */ new Map();
        (e.set(n, x(n, a)), g.set(_, e));
      }
      if (y(n, a) || (this.dot(m.x, m.y, c, l ? String(l) : null), _)) return;
      let v = x(n, a);
      v > 0 && this.playedRing(m.x, m.y, c, v);
    });
    let C = u ? t[u.from] : null;
    if (u && C != null && C > u.fret && u.fret > this.capo && !o.hideFingerNumbers) {
      let e = ye(u, t),
        n = e === u.from ? null : ((p ? p[e] : o.fingers?.[e]) ?? null);
      if (n) {
        let e = this.fingerPoint(u.from, u.fret);
        this.dot(e.x, e.y, c, String(n));
      }
    }
    this.ctx.globalAlpha = this.chordAlpha;
    let w = (e, t) => {
      if (e.fret <= this.capo) return;
      let n = [];
      for (let r = e.from; r <= e.to; r++) n.push(t.get(r) ?? 0);
      if (n.every((e) => e > 0)) return this.bandRing(e.from, e.to, e.fret, c, Math.min(...n));
      for (let [n, r] of t) {
        if (r <= 0) continue;
        let t = this.fingerPoint(n, e.fret);
        this.playedRing(t.x, t.y, c, r);
      }
    };
    for (let [e, t] of g) w(e, t);
    u && w(u, S);
  }
  bandRing(e, t, n, r, i = 1) {
    let a = this.ctx,
      o = a.globalAlpha;
    a.globalAlpha = o * i;
    let s = this.fingerPoint(e, n),
      c = this.fingerPoint(t, n),
      l = r * 1.25,
      u = Math.atan2(c.y - s.y, c.x - s.x);
    ((a.strokeStyle = this.theme.glow),
      (a.lineWidth = Math.max(1, r * 0.25)),
      a.beginPath(),
      a.arc(s.x, s.y, l, u + Math.PI / 2, u + Math.PI * 1.5),
      a.arc(c.x, c.y, l, u - Math.PI / 2, u + Math.PI / 2),
      a.closePath(),
      a.stroke(),
      (a.globalAlpha = o));
  }
  barreSplit(e, t, n, r, i) {
    if (!i.some((n) => n >= e && n <= t)) {
      this.barreLine(e, t, n, r);
      return;
    }
    let a = this.ctx;
    ((a.globalAlpha = K * this.chordAlpha),
      this.barreLine(e, t, n, r),
      (a.globalAlpha = this.chordAlpha));
    for (let a = e; a <= t; a++) {
      if (i.includes(a)) continue;
      let e = a;
      for (; e + 1 <= t && !i.includes(e + 1);) e++;
      (this.barreLine(a, e, n, r), (a = e));
    }
  }
  barreLine(e, t, n, r) {
    let i = this.ctx,
      a = this.fingerPoint(e, n),
      o = this.fingerPoint(t, n);
    ((i.lineCap = `round`),
      (i.strokeStyle = `rgba(0, 0, 0, 0.35)`),
      (i.lineWidth = r * 2.1),
      i.beginPath(),
      i.moveTo(a.x, a.y + r * 0.15),
      i.lineTo(o.x, o.y + r * 0.15),
      i.stroke(),
      (i.strokeStyle = this.theme.fingerDot),
      (i.lineWidth = r * 2),
      i.beginPath(),
      i.moveTo(a.x, a.y),
      i.lineTo(o.x, o.y),
      i.stroke(),
      (i.lineCap = `butt`));
  }
  playedDot(e, t, n, r, i = 0) {
    if (t <= this.capo) return;
    let a = this.fingerPoint(e, t);
    (this.dot(a.x, a.y, n, r ? String(r) : null, !1), i > 0 && this.playedRing(a.x, a.y, n, i));
  }
  playedRing(e, t, n, r = 1) {
    let i = this.ctx,
      a = i.globalAlpha;
    i.globalAlpha = a * r;
    let o = Math.max(1, n * 0.25) / 2,
      s = n * 1.25 - o,
      c = n * 1.25 + o,
      l = Math.min(o, 0.65 * this.dpr),
      u = i.createRadialGradient(e, t, s - l, e, t, c + l),
      d = c - s + l * 2;
    (u.addColorStop(0, `transparent`),
      u.addColorStop((l * 2) / d, this.theme.glow),
      u.addColorStop(1 - (l * 2) / d, this.theme.glow),
      u.addColorStop(1, `transparent`),
      (i.fillStyle = u),
      i.beginPath(),
      i.arc(e, t, c + l, 0, Math.PI * 2),
      i.fill(),
      (i.globalAlpha = a));
  }
  mine(e) {
    if (this.solo[e] != null) return !0;
    let t = this.voices[e];
    return !!t && this.own[e] !== null && this.own[e] !== void 0 && t.env.startAt === this.own[e];
  }
  drawSolo(e) {
    let t = Math.max(e * 0.34, 3 * this.dpr),
      n = this.geometry.strings.length;
    this.solo.forEach((e, r) => {
      if (e === null || e <= 0 || r >= n) return;
      let i = this.fingerPoint(r, e + this.capo);
      this.dot(i.x, i.y, t, null, !1);
      let a = this.voices[r],
        o = a && Math.round(he(a, this.drawAt)) === e + this.capo ? be(a, this.drawAt) : 0;
      o > 0 && this.playedRing(i.x, i.y, t, o);
    });
  }
  drawCapo(e) {
    let t = this.capo,
      n = this.geometry;
    if (t <= 0 || n.strings.length < 2) return;
    let r = q(n, t - 1),
      i = q(n, t),
      a = r + (i - r) * 0.72,
      o = this.stringPoint(n.strings.length - 1, a),
      c = this.stringPoint(0, a),
      l = c.x - o.x,
      u = c.y - o.y,
      d = Math.hypot(l, u) || 1,
      f = e * 0.9,
      p = o.x - (l / d) * f,
      m = o.y - (u / d) * f,
      h = c.x + (l / d) * f,
      g = c.y + (u / d) * f,
      _ = Math.abs(i - r) * Math.abs(n.strings[0].bridge.x - n.strings[0].nut.x) * this.fullW,
      v = Math.max(3 * this.dpr, Math.min(_ * 0.42, e * 1.35)),
      y = m <= g;
    s(
      this.ctx,
      y ? p : h,
      y ? m : g,
      y ? Math.atan2(g - m, h - p) : Math.atan2(m - g, p - h),
      d + f * 2,
      v,
      t,
      this.theme.fingerTextTurn,
    );
  }
  leanBand(e, t, n) {
    let r = t.fret + this.capo,
      i = this.fingerPoint(t.string, r),
      a = this.fingerPoint(e, r),
      o = this.ctx;
    ((o.lineCap = `round`),
      (o.globalAlpha = 0.32 * this.chordAlpha),
      (o.strokeStyle = this.theme.fingerDot),
      (o.lineWidth = n * 1.5),
      o.beginPath(),
      o.moveTo(i.x, i.y),
      o.lineTo(a.x, a.y),
      o.stroke(),
      (o.globalAlpha = 0.85 * this.chordAlpha),
      (o.lineWidth = Math.max(1, n * 0.16)),
      o.beginPath(),
      o.arc(a.x, a.y, n * 0.75, 0, Math.PI * 2),
      o.stroke(),
      (o.globalAlpha = this.chordAlpha),
      (o.lineCap = `butt`));
  }
  strumPoint(e) {
    let t = this.geometry.strings[e],
      n = this.geometry.strumZone,
      r = (n.x0 + n.x1) / 2,
      i = t.bridge.x - t.nut.x,
      a = i === 0 ? 0 : Math.max(0, Math.min(1, (r - t.nut.x) / i));
    return this.stringPoint(e, a);
  }
  dampedMark(e, t) {
    let { x: n, y: r } = this.strumPoint(e),
      i = this.ctx,
      a = t * 0.75;
    ((i.globalAlpha = 0.32 * this.chordAlpha),
      (i.fillStyle = this.theme.fingerDot),
      i.beginPath(),
      i.arc(n, r, a, 0, Math.PI * 2),
      i.fill(),
      (i.globalAlpha = 0.85 * this.chordAlpha),
      (i.strokeStyle = this.theme.fingerDot),
      (i.lineWidth = Math.max(1, t * 0.16)),
      i.stroke());
    let o = a * 0.42;
    ((i.globalAlpha = this.chordAlpha),
      (i.lineCap = `round`),
      (i.lineWidth = Math.max(1, t * 0.18)),
      i.beginPath(),
      i.moveTo(n - o, r - o),
      i.lineTo(n + o, r + o),
      i.moveTo(n + o, r - o),
      i.lineTo(n - o, r + o),
      i.stroke(),
      (i.lineCap = `butt`));
  }
  mutedMark(e, t) {
    let { x: n, y: r } = this.strumPoint(e),
      i = t * 0.55,
      a = this.ctx;
    ((a.lineCap = `round`),
      (a.strokeStyle = `rgba(0, 0, 0, 0.55)`),
      (a.lineWidth = Math.max(2, t * 0.45)),
      a.beginPath(),
      a.moveTo(n - i, r - i),
      a.lineTo(n + i, r + i),
      a.moveTo(n + i, r - i),
      a.lineTo(n - i, r + i),
      a.stroke(),
      (a.strokeStyle = this.theme.fingerDot),
      (a.lineWidth = Math.max(1, t * 0.25)),
      a.stroke(),
      (a.lineCap = `butt`));
  }
};
const X = 6,
  Se = 30,
  Z = 80;
function Ce(e) {
  let t = [...new Map(e.map((e) => [`${e.s}:${e.f}`, { s: e.s, f: e.f }])).values()].sort(
    (e, t) => e.f - t.f || e.s - t.s,
  );
  if (t.length < 3) return t;
  let n = (e, t, n) => (t.f - e.f) * (n.s - e.s) - (t.s - e.s) * (n.f - e.f),
    r = [];
  for (let e of t) {
    for (; r.length >= 2 && n(r[r.length - 2], r[r.length - 1], e) <= 0;) r.pop();
    r.push(e);
  }
  let i = [];
  for (let e of [...t].reverse()) {
    for (; i.length >= 2 && n(i[i.length - 2], i[i.length - 1], e) <= 0;) i.pop();
    i.push(e);
  }
  let a = [...r.slice(0, -1), ...i.slice(0, -1)];
  return a.length >= 3 ? a : [t[0], t[t.length - 1]];
}
let Q = null;
self.onmessage = (e) => {
  let t = e.data;
  if (t.type === `init`) {
    ((Q = new xe(
      t.canvas,
      t.geometry,
      t.width,
      t.height,
      t.dpr,
      t.reducedMotion,
      t.theme,
      void 0,
      t.displayDpr,
      t.strings === `canvas`
        ? (e, t) => o(t, e)
        : (e) => self.postMessage({ type: `wires`, frame: e }),
      t.view ?? null,
    )),
      Q.ready.then(() => self.postMessage({ type: `ready` })));
    return;
  }
  Q?.handle(t);
};
