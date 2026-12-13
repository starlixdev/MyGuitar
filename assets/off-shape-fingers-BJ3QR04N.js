function e(e, t, n) {
  return e <= 0
    ? n <= 4
      ? 1
      : t
    : (t < e && (e = t), n > e + 3 && (e = Math.min(t, n - 3)), Math.max(1, e));
}
function t(e, t, n, r, i = 1) {
  for (let a = Math.min(t, n) + 1; a < Math.max(t, n); a++) {
    let t = e[a];
    if (t == null) {
      if (i !== 1) return !1;
    } else if (t < r) return !1;
  }
  return !0;
}
function n(e, n, r, i, a, o, s) {
  let c = new Set(r.map((e) => e.s)),
    l = new Map(),
    u = 0,
    d = { s: -1, f: 0, k: 9 };
  e.forEach((e, t) => {
    let r = n?.[t];
    e === null ||
      e <= 0 ||
      !r ||
      r < 1 ||
      r > 4 ||
      ((r < d.k || (r === d.k && e < d.f)) && (d = { s: t, f: e, k: r }),
      !c.has(t) && (l.set(r, { s: t, f: e }), r === 1 && (u === 0 || e < u) && (u = e)));
  });
  let f = l.size && d.s >= 0 ? d.f - (d.k - 1) : null,
    p = u || (f === null ? 0 : Math.max(1, f)) || (i > 0 ? i : 1),
    m = Array(r.length).fill(1),
    h = new Map(),
    g = e.map((e, t) => r.find((e) => e.s === t)?.f ?? e),
    _ = (e, t, n) => {
      let r = 0;
      for (let i = Math.min(e, t) + 1; i < Math.max(e, t); i++)
        g[i] !== null && g[i] !== void 0 && g[i] !== n && r++;
      return r !== 1;
    },
    v = (e, t) => {
      let r = (n ?? []).flatMap((t, n) => (t === e ? [n] : []));
      return r.length > 1 && t >= Math.min(...r) && t <= Math.max(...r);
    },
    y = (r, i, o, s = !1) => {
      let c = e[i.s] === i.f && n?.[i.s] === r,
        u = (t, r) => c && n?.[r.s] === t && e[r.s] === r.f,
        d = e[i.s],
        f = n?.[i.s];
      if (a?.has(i.s) && d != null && d > 0 && i.f > d && i.f - d <= 2 && f && r <= f) return !1;
      for (let e of [l.get(r), h.get(r)])
        if (
          e &&
          !u(r, e) &&
          !(
            e.f === i.f &&
            t(g, e.s, i.s, i.f, r) &&
            (!s || v(r, i.s) || (_(e.s, i.s, i.f) && i.f <= p))
          )
        )
          return !1;
      for (let [e, t] of [...l, ...h])
        if (
          !(t.f !== i.f || t.s === i.s || u(e, t)) &&
          ((e === r && [...l, ...h].some(([e, t]) => t.f === i.f && e !== r && !u(e, t))) ||
            (e !== r && (t.s < i.s ? e > r : e < r) && (s !== `beside` || l.get(e) !== t)))
        )
          return !1;
      if (o && (i.f > o.f ? r <= o.k : r < o.k)) return !1;
      for (let [e, t] of l)
        if (!u(e, t) && e !== r && (t.f > i.f ? e < r : t.f < i.f && e > r)) return !1;
      return !0;
    },
    b = null,
    x = r.map((e, t) => ({ n: e, i: t })).sort((e, t) => e.n.f - t.n.f || e.n.s - t.n.s);
  for (let r = 0; r < x.length; r++) {
    let { n: i, i: a } = x[r],
      c = 0;
    for (let e = r + 1; e < x.length; e++) {
      let n = x[e].n,
        i = !1;
      for (let a = r; a < e && !i; a++) {
        let e = x[a].n;
        i = e.f === n.f && n.f <= p && t(g, e.s, n.s, n.f);
      }
      i || c++;
    }
    let u = e[i.s] === i.f ? n?.[i.s] : null,
      d = s?.get(i.s),
      f =
        u && u >= 1 && u <= 4
          ? u
          : d !== void 0 && d <= 4 - c
            ? d
            : Math.max(1, Math.min(4, i.f - p + 1, 4 - c)),
      _ = [f, f + 1, f - 1, f + 2, f - 2, f + 3, f - 3].filter((e) => e >= 1 && e <= 4),
      v = l.get(f) ?? h.get(f);
    if (v && v.f === i.f && !o?.has(i.s)) {
      let e = 0;
      for (let t = Math.min(v.s, i.s) + 1; t < Math.max(v.s, i.s); t++)
        g[t] !== null && g[t] !== void 0 && g[t] !== i.f && e++;
      e >= 2 && (_ = [..._.filter((e) => e !== f), f]);
    }
    let S = [...l, ...h].filter(([, e]) => e.f === i.f && e.s !== i.s).map(([e]) => e),
      C = S.length ? Math.max(...S) : 0,
      w = [..._].sort((e, t) => Math.abs(e - C) - Math.abs(t - C) || t - e),
      T =
        _.slice(0, 3).find((e) => y(e, i, b, !0)) ??
        w.find((e) => y(e, i, b, `beside`)) ??
        _.find((e) => y(e, i, b)) ??
        f;
    ((m[a] = T), h.set(T, i), (b = { k: T, f: i.f }));
  }
  return m;
}
function r(e, n = 0, r = 0, i) {
  let a = e.map(() => null),
    o = e.flatMap((e, t) => (e !== null && e > 0 ? [{ s: t, f: e }] : []));
  if (!o.length) return a;
  let s = Math.min(...o.map((e) => e.f)),
    c = Math.max(...o.map((e) => e.f)),
    l = n > 0 && n < s && c - n <= 3 ? n : s,
    u = o.filter((e) => e.f === s),
    d = u[0].s,
    f = u[u.length - 1].s,
    p = o.some((e) => e.f > l && e.s > d && e.s < f),
    m = r - s >= 2 && f - d === u.length - 1 && u.every((e) => i?.has(e.s)),
    h = (
      l === s && u.length >= 2 && t(e, d, f, l) && (p || m || (u.length >= 3 && o.length > 4))
        ? [{ ...u[0], barre: !0 }, ...o.filter((e) => e.f !== l).map((e) => ({ ...e, barre: !1 }))]
        : o.map((e) => ({ ...e, barre: !1 }))
    ).sort((e, t) => e.f - t.f || e.s - t.s),
    g = 1;
  return (
    h.forEach((e, t) => {
      let n = 4 - (h.length - 1 - t),
        r = Math.max(1, Math.min(4, Math.max(g, Math.min(1 + e.f - l, n))));
      if (((g = r + 1), e.barre)) for (let e of u) a[e.s] = r;
      else a[e.s] = r;
    }),
    a
  );
}
function i(e, n, r, i) {
  for (let a of n)
    for (let o of n)
      if (a !== o) {
        if (a.f < o.f && a.k >= o.k) return !1;
        if (a.f === o.f) {
          if (a.k === o.k) {
            if (
              !t(e, a.s, o.s, a.f, a.k) ||
              (n.some((e) => e.f === a.f && e.k !== a.k) && !i?.(a, o))
            )
              return !1;
          } else if (a.s < o.s && a.k > o.k && !r?.(a, o)) return !1;
        }
      }
  return !0;
}
function a(e, t, a, o, s = 0, c, l = 0, u, d) {
  let f = e.map((e, t) => a.find((e) => e.s === t)?.f ?? e),
    p = e.map((e, n) =>
      e !== null && e > 0 && !a.some((e) => e.s === n) ? (t?.[n] ?? null) : null,
    );
  if (a.length > 1 && p.every((e) => !e)) {
    if (!a.some((n) => e[n.s] === n.f && t?.[n.s])) return r(f, s, l, new Set(a.map((e) => e.s)));
    let m = r(f, s),
      h = p.slice();
    n(e, t, a, o, c, u, d).forEach((e, t) => (h[a[t].s] = e));
    let g = (e) => new Set(e.filter((e) => e)).size;
    if (
      !i(
        f,
        f.flatMap((e, t) => (e !== null && e > 0 && h[t] ? [{ s: t, f: e, k: h[t] }] : [])),
      )
    )
      return m;
    let _ = a.some((n) => e[n.s] === n.f && t?.[n.s] && h[n.s] === t[n.s] && m[n.s] !== t[n.s]);
    return g(m) < g(h) && !_ ? m : h;
  }
  n(e, t, a, o, c, u, d).forEach((e, t) => (p[a[t].s] = e));
  let m = f.flatMap((e, t) => (e !== null && e > 0 ? [t] : []));
  if (m.some((e) => !p[e])) return r(f);
  let h = m.map((e) => ({ s: e, f: f[e], k: p[e] })),
    g = h.some(
      (e) =>
        e.k > 1 && h.some((n) => n !== e && n.k === e.k && (t?.[e.s] !== e.k || t?.[n.s] !== n.k)),
    ),
    _ = (e) => !a.some((t) => t.s === e.s) && t?.[e.s] === e.k;
  return !g &&
    i(
      f,
      h,
      (e, t) => (_(e) && _(t)) || _(e) !== _(t),
      (e, n) => t?.[e.s] === e.k && t?.[n.s] === n.k,
    )
    ? p
    : r(f);
}
function o(e, t, n, r, i) {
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
function s(e, t) {
  let n = [...e],
    r = new Map();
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
function c(e, t, n) {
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
var l = class n {
  position = null;
  pos = 0;
  reach = null;
  kept = new Map();
  down = new Set();
  left = new Set();
  seen = -1 / 0;
  before = -1 / 0;
  midHeld = new Set();
  keep = !0;
  together = 0;
  isLeft(e) {
    return this.left.has(e);
  }
  clone() {
    let e = new n();
    return (
      (e.pos = this.pos),
      (e.reach = this.reach),
      (e.kept = new Map(this.kept)),
      (e.down = new Set(this.down)),
      (e.left = new Set(this.left)),
      (e.seen = this.seen),
      (e.before = this.before),
      (e.midHeld = new Set(this.midHeld)),
      (e.keep = this.keep),
      (e.together = this.together),
      e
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
  start(t, n) {
    let r = e(0, t, n);
    if (!this.reach || n < this.reach[1] - 1) return r;
    let i = this.reach[2] ?? 1;
    return Math.max(1, n - (i > 1 ? 2 : 3), Math.min(r, this.reach[0]));
  }
  numbers(n, r, i, l) {
    let u = i.filter((e) => e.k !== void 0 && e.f > 0);
    if (u.length) {
      let e = i.filter((e) => e.k === void 0),
        t = e.some((e) => e.f > 0) ? this.numbers(n, r, e, l) : null;
      for (let e of i) e.at > this.seen && (this.seen = e.at);
      return n.map((e, n) => {
        let r = i.find((e) => e.s === n && e.f > 0);
        return r
          ? r.k === void 0
            ? (t?.[n] ?? null)
            : u.some((e) => e !== r && e.k === r.k && e.f !== r.f && e.at > r.at)
              ? null
              : r.k
          : null;
      });
    }
    if (this.position !== null) {
      let e = this.position;
      for (let e of i) e.at > this.seen && (this.seen = e.at);
      return (
        (this.pos = e),
        s(
          n.map((t, n) => {
            let a = i.find((e) => e.s === n && e.f > 0);
            return a
              ? a.f < e
                ? null
                : Math.min(4, a.f - e + 1)
              : i.some((e) => e.s === n)
                ? null
                : t !== null && t > 0
                  ? (r?.[n] ?? Math.min(4, Math.max(1, t - e + 1)))
                  : null;
          }),
          (e) => i.find((t) => t.s === e && t.f > 0)?.f,
        )
      );
    }
    let d = (e, t) =>
        this.midHeld.has(e) || i.some((n) => n.s === e && n.f === t && n.at <= this.before),
      f = o(n, r, l, this.reach?.[4], (e, t) => (d(e, t) ? (this.midHeld.add(e), !0) : !1));
    for (let e of i) e.at > this.seen && (this.seen = e.at);
    for (let e of i) e.f > 0 && n[e.s] === e.f && this.down.add(e.s);
    for (let e of i) this.left.delete(e.s);
    let p = n.map((e, t) => {
        if (this.left.has(t)) return null;
        let n = i.some((e) => e.s === t && e.f === 0);
        return e !== null && e > 0 ? (n ? 0 : e) : e === 0 && !n ? null : e;
      }),
      m = (e) => i.find((t) => t.s === e && t.f > 0),
      h = p.map((e, t) => m(t)?.f ?? e),
      g = i.some((e) => e.f > 0 && e.s < n.length && n[e.s] !== e.f),
      _ = (e) => !g && !this.left.size && e.every((e, t) => e === null || e === (r?.[t] ?? null)),
      v = (e, t, n) => {
        let r = this.keep ? this.kept.get(e) : void 0;
        return r && r.f === t && r.at === n ? r.k : null;
      },
      y = (e) => {
        let t = h[e];
        if (t == null || t <= 0) return null;
        let n = m(e);
        return n ? (v(e, n.f, n.at) ?? v(e, n.f, -1)) : v(e, t, -1);
      },
      b = i.filter((e) => e.f > 0 && e.s < n.length && !y(e.s)),
      x =
        this.together > 0 && b.length
          ? new Set(
              i
                .filter(
                  (e) =>
                    e.f > 0 &&
                    e.s < n.length &&
                    b.some((t) => t.s !== e.s && Math.abs(t.at - e.at) <= this.together),
                )
                .map((e) => e.s),
            )
          : null,
      S = (e) => (x?.has(e) ? null : y(e)),
      C = i.filter((e) => e.f > 0 && e.s < n.length && !S(e.s)),
      w = C.length ? Math.max(...C.map((e) => e.at)) : -1 / 0,
      T = i.filter(
        (e) =>
          e.f > 0 &&
          e.s < n.length &&
          e.at < w - this.together &&
          l?.[e.s] === e.f &&
          !!f?.[e.s] &&
          (S(e.s) ?? f[e.s]) === f[e.s],
      ),
      E = !1,
      D = (e) => {
        let t = l?.[e];
        if (t == null || t <= 0 || m(e)?.f !== t) return null;
        let n = f?.[e];
        return (!E && n === 1 && this.reach?.[3] !== void 0 && this.reach[3] < t) ||
          (!E && n === 4 && this.reach && this.reach[1] > t)
          ? null
          : t;
      },
      O = () =>
        !!C.length &&
        i.every((e) => e.f <= 0 || e.s >= n.length || D(e.s) !== null) &&
        h.every((e, t) => e === null || e <= 0 || S(t) === null || S(t) === (f?.[t] ?? null)),
      k = (e) => {
        i.some((e) => e.at > this.before) && this.save(h, e, i);
      },
      A = () => {
        let e = h.map((e, t) => (e !== null && e > 0 ? (f?.[t] ?? null) : null));
        return (k(e), _(e) ? null : e);
      };
    if (O()) return A();
    if (!C.length) {
      let e = h.map((e, t) => (e !== null && e > 0 ? (S(t) ?? f?.[t] ?? null) : null)),
        r = h.flatMap((t, n) => (t !== null && t > 0 && e[n] ? [{ s: n, f: t, k: e[n] }] : []));
      if (
        !r.some((e) =>
          r.some(
            (t) =>
              t.s > e.s + 1 &&
              t.k === e.k &&
              t.f === e.f &&
              h.slice(e.s + 1, t.s).some((e) => e === 0),
          ),
        ) &&
        r.length === h.filter((e) => e !== null && e > 0).length &&
        r.every((e) =>
          r.every((n) =>
            e === n
              ? !0
              : e.f < n.f && e.k >= n.k
                ? !1
                : e.k !== n.k ||
                  (e.f === n.f &&
                    ((e.k === 1 && t(h, e.s, n.s, e.f)) || (f?.[e.s] === e.k && f?.[n.s] === n.k))),
          ),
        )
      ) {
        let t = _(e);
        return (k(e), t ? null : e);
      }
      C = i.filter((e) => e.f > 0 && e.s < n.length);
    }
    let j = c(h, m, this.together > 0 ? Math.max(this.together, 40) : 0);
    if (j && C.some((e) => e.s === j.low || e.s === j.high)) {
      let e = h.map((e, t) => (t === j.low ? 1 : t === j.high ? j.top : null));
      return ((this.pos = h[j.low]), this.save(h, e, i), _(e) ? null : e);
    }
    let M = this.pos,
      N = C.map((e) => e.f),
      P = Math.min(...N),
      F = Math.max(...N);
    (this.pos > 0 &&
      P < this.pos &&
      this.reach &&
      (this.pos = Math.min(P, Math.max(1, this.reach[0], F - 3))),
      (this.pos = e(this.pos > 0 ? this.pos : this.start(P, F), P, F)));
    let I = this.reach && this.reach[0] <= this.pos ? this.pos : 0,
      L = new Set(C.map((e) => e.s)),
      R = p.map((e, t) => (L.has(t) ? (D(t) ?? e) : (h[t] ?? null))),
      z = p.map((e, t) =>
        L.has(t) ? (f?.[t] ?? null) : (S(t) ?? (h[t] === e ? (f?.[t] ?? null) : null)),
      );
    p.forEach((e, n) => {
      e === null ||
        e <= 0 ||
        m(n) ||
        this.down.has(n) ||
        L.has(n) ||
        z[n] !== 1 ||
        (C.some((r) => r.f === e && !t(h, n, r.s, e)) &&
          ((R[n] = null), (z[n] = null), this.left.add(n)));
    });
    let B = new Set(
        C.flatMap((e) => {
          let t = this.keep ? this.kept.get(e.s) : void 0;
          return t && t.k > 1 && t.f > e.f ? [e.s] : [];
        }),
      ),
      V = new Map(
        C.flatMap((e) => {
          let t = this.keep ? this.kept.get(e.s) : void 0;
          if (!t || t.f >= e.f || e.f - t.f > 2) return [];
          let n = t.k + e.f - t.f;
          return n < 4 || (n === 4 && this.reach !== null && this.reach[1] <= e.f)
            ? [[e.s, n]]
            : [];
        }),
      ),
      H = (e, t) =>
        a(
          e,
          t,
          C.map((e) => ({ s: e.s, f: e.f })),
          this.pos,
          I,
          this.down,
          this.reach?.[1] ?? 0,
          B,
          V,
        ),
      U = H(R, z),
      W = p.findIndex((e) => e !== null && e > 0),
      G = (e, t = []) =>
        C.some((t) => D(t.s) !== null && e[t.s] !== f?.[t.s]) ||
        T.some((t) => e[t.s] !== f?.[t.s]) ||
        (W >= 0 &&
          !m(W) &&
          !L.has(W) &&
          R[W] !== null &&
          !!f?.[W] &&
          z[W] === f[W] &&
          !t.includes(W) &&
          (e[W] === null || e[W] < f[W]));
    if (G(U)) {
      let e = p.flatMap((e, t) =>
        e !== null &&
        e > 0 &&
        !m(t) &&
        !this.down.has(t) &&
        !L.has(t) &&
        z[t] &&
        z[t] !== 1 &&
        C.some((t) => t.f === e && l?.[t.s] !== t.f && n[t.s] !== t.f)
          ? [t]
          : [],
      );
      if (e.length) {
        let t = H(
          R.map((t, n) => (e.includes(n) ? null : t)),
          z.map((t, n) => (e.includes(n) ? null : t)),
        );
        if (!G(t, e)) {
          U = t;
          for (let t of e) this.left.add(t);
        }
      }
    }
    if (T.some((e) => U[e.s] !== f?.[e.s])) {
      if (((E = !0), O())) return ((this.pos = M), A());
      E = !1;
    }
    return (this.save(h, U, i), _(U) ? null : U);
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
export { l as t };
