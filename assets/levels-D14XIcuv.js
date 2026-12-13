import { n as e } from './music-B3Lp4KF_.js';
import { l as t, o as n, u as r } from './notes-B0u1JHH8.js';
function i(e) {
  let t = [];
  e.forEach((e, n) => {
    e !== null && e > 0 && t.push({ s: n, f: e });
  });
  let n = e.map(() => null);
  if (!t.length) return { fingers: n, thumb: !1, count: 0 };
  let r = t,
    i = !1,
    o = a(e, r);
  if (o.n > 4 && t[0].s === 0 && e[1] === null) {
    let n = t.slice(1),
      s = a(e, n);
    s.n <= 4 && ((r = n), (i = !0), (o = s));
  }
  if (o.n > 4) return null;
  let s = Math.min(...r.map((e) => e.f)),
    c = o.b,
    l = c ? r.filter((e) => e.f === c.fret && e.s >= c.from && e.s <= c.to).length : 0,
    u = c && (r.length > 4 || l >= 3 || (c.fret === s && c.to - c.from === 1)) ? c : void 0,
    d = r
      .filter((e) => !u || e.f !== u.fret || e.s < u.from || e.s > u.to)
      .map((e) => ({ f: e.f, s: e.s, barre: !1 }));
  (u && d.push({ f: u.fret, s: u.from, barre: !0 }), d.sort((e, t) => e.f - t.f || e.s - t.s));
  let f = 0,
    p = d.map((e) => (f = Math.max(f + 1, 1 + e.f - s))),
    m = p.every((e) => e <= 4);
  return (
    d.forEach((e, t) => {
      let i = m ? p[t] : t + 1;
      if (!e.barre) n[e.s] = i;
      else for (let t of r) t.f === e.f && t.s >= u.from && t.s <= u.to && (n[t.s] = i);
    }),
    { fingers: n, ...(u ? { barre: u } : {}), thumb: i, count: u ? o.n : r.length }
  );
}
function a(e, t) {
  let n = { n: t.length },
    r = [...new Set(t.map((e) => e.f))].sort((e, t) => e - t);
  for (let i of r) {
    let r = 0;
    for (; r < e.length;) {
      let a = r;
      for (; a < e.length && (e[a] ?? 0) >= i && e[a] !== null && e[a] !== 0;) a++;
      let o = t.filter((e) => e.f === i && e.s >= r && e.s < a).map((e) => e.s);
      if (o.length >= 2) {
        let e = t.length - o.length + 1;
        e < n.n && (n = { b: { fret: i, from: o[0], to: o[o.length - 1] }, n: e });
      }
      r = Math.max(a, r + 1);
    }
  }
  return n;
}
function o(e) {
  let t = c(e, e.minStrings ?? 4);
  return t || e.minStrings !== void 0 ? s(t) : s(c(e, 3));
}
var s = (e) => {
  if (!e) return null;
  let { score: t, ...n } = e;
  return n;
};
function c(e, t) {
  let { tuning: r } = e,
    i = r.length,
    a = e.maxFret ?? 12,
    o = new Set(e.required.map(n)),
    s = new Set([...o, ...(e.optional ?? []).map(n)]),
    c = new Set(),
    u = null;
  for (let d = 1; d + 3 <= Math.max(4, a); d++) {
    let f = r.map((e) => {
        let t = [null];
        s.has(n(e)) && t.push(0);
        for (let r = d; r <= Math.min(d + 3, a); r++) s.has(n(e + r)) && t.push(r);
        return t;
      }),
      p = Array(i).fill(null),
      m = (n) => {
        if (n === i) {
          let n = p.join(`,`);
          if (c.has(n)) return;
          c.add(n);
          let r = l(p, e, o, t);
          r && (!u || r.score < u.score) && (u = r);
          return;
        }
        for (let e of f[n]) ((p[n] = e), m(n + 1));
        p[n] = null;
      };
    m(0);
  }
  return u;
}
function l(e, t, r, a) {
  let { tuning: o } = t,
    s = -1,
    c = -1,
    l = 0,
    u = new Set();
  if (
    (e.forEach((e, t) => {
      e !== null && (s < 0 && (s = t), (c = t), l++, u.add(n(o[t] + e)));
    }),
    l < a || s < 0)
  )
    return null;
  let d = !1;
  if (n(o[s] + e[s]) !== n(t.bass)) {
    let r = e[s + 1];
    if (
      t.root === void 0 ||
      s !== 0 ||
      e[0] !== 0 ||
      r == null ||
      n(o[s] - t.root) !== 7 ||
      n(o[s + 1] + r) !== n(t.root)
    )
      return null;
    d = !0;
  }
  for (let e of r) if (!u.has(e)) return null;
  let f = 0;
  for (let t = s; t <= c; t++) e[t] === null && f++;
  if (f > 1) return null;
  let p = i(e);
  if (!p) return null;
  let m = e.filter((e) => e !== null && e > 0),
    h = m.length ? Math.max(...m) : 0,
    g = m.length ? Math.min(...m) : 0,
    _ = e.filter((e) => e === 0).length,
    v = 0;
  e.forEach((t, n) => {
    if (t !== 0 || n === 0) return;
    let r = e[n - 1],
      i = e[n + 1];
    typeof r == `number` && typeof i == `number` && r >= 3 && i >= 3 && v++;
  });
  let y = (t.optional ?? []).filter((e) => !u.has(n(e))).length,
    b = 0;
  t.prefer &&
    e.forEach((e, n) => {
      let r = t.prefer[n] ?? null;
      if (r === null) return;
      let i = t.preferWeights?.[n] ?? 1;
      e === null ? (b += i) : e !== r && (b += 2 * i);
    });
  let x =
    Math.max(0, h - 4) * 1 +
    g * 0.15 +
    (h - g) * 0.3 +
    (t.power ? Math.abs(l - 3) * 1.2 : (6 - l) * 1) +
    f * 2 +
    p.count * 0.4 +
    (p.barre ? (p.count === 1 ? 0.3 : 1) : 0) +
    (p.thumb ? 1.5 : 0) +
    y * 0.8 +
    (d ? 0.3 : 0) +
    v * 1.5 +
    (t.power
      ? s * 1 + (e.filter((e, r) => e !== null && n(o[r] + e) === n(t.bass)).length < 2 ? 0.8 : 0)
      : 0) -
    _ * 0.2 +
    b * 0.5;
  return { frets: [...e], ...p, score: x };
}
var u = {
    maj: ``,
    min: `m`,
    7: `7`,
    maj7: `maj7`,
    m7: `m7`,
    sus4: `sus4`,
    sus2: `sus2`,
    add9: `add9`,
    5: `5`,
  },
  d = {
    maj: { required: [0, 4, 7], optional: [] },
    min: { required: [0, 3, 7], optional: [] },
    7: { required: [0, 4, 10], optional: [7] },
    maj7: { required: [0, 4, 11], optional: [7] },
    m7: { required: [0, 3, 10], optional: [7] },
    sus4: { required: [0, 5, 7], optional: [] },
    sus2: { required: [0, 2, 7], optional: [] },
    add9: { required: [0, 4, 2], optional: [7] },
    5: { required: [0, 7], optional: [] },
  };
function f(e, t) {
  return e + u[t];
}
var p = null;
function m(e, t, n, r, i) {
  let a = n.findIndex((e) => e !== null),
    o = f(e, t);
  return {
    id: o,
    name: o,
    root: e,
    quality: t,
    frets: n,
    fingers: r,
    rootString: a,
    ...(i ? { barre: i } : {}),
  };
}
var h = [
    m(`C`, `maj`, [p, 3, 2, 0, 1, 0], [p, 3, 2, 0, 1, 0]),
    m(`A`, `maj`, [p, 0, 2, 2, 2, 0], [p, 0, 1, 2, 3, 0]),
    m(`G`, `maj`, [3, 2, 0, 0, 0, 3], [2, 1, 0, 0, 0, 3]),
    m(`E`, `maj`, [0, 2, 2, 1, 0, 0], [0, 2, 3, 1, 0, 0]),
    m(`D`, `maj`, [p, p, 0, 2, 3, 2], [p, p, 0, 1, 3, 2]),
    m(`A`, `min`, [p, 0, 2, 2, 1, 0], [p, 0, 2, 3, 1, 0]),
    m(`E`, `min`, [0, 2, 2, 0, 0, 0], [0, 2, 3, 0, 0, 0]),
    m(`D`, `min`, [p, p, 0, 2, 3, 1], [p, p, 0, 2, 3, 1]),
    m(`E`, `7`, [0, 2, 0, 1, 0, 0], [0, 2, 0, 1, 0, 0]),
    m(`A`, `7`, [p, 0, 2, 0, 2, 0], [p, 0, 2, 0, 3, 0]),
    m(`D`, `7`, [p, p, 0, 2, 1, 2], [p, p, 0, 2, 1, 3]),
    m(`G`, `7`, [3, 2, 0, 0, 0, 1], [3, 2, 0, 0, 0, 1]),
    m(`C`, `7`, [p, 3, 2, 3, 1, 0], [p, 3, 2, 4, 1, 0]),
    m(`B`, `7`, [p, 2, 1, 2, 0, 2], [p, 2, 1, 3, 0, 4]),
    m(`C`, `maj7`, [p, 3, 2, 0, 0, 0], [p, 3, 2, 0, 0, 0]),
    m(`F`, `maj7`, [p, p, 3, 2, 1, 0], [p, p, 3, 2, 1, 0]),
    m(`A`, `maj7`, [p, 0, 2, 1, 2, 0], [p, 0, 2, 1, 3, 0]),
    m(`D`, `maj7`, [p, p, 0, 2, 2, 2], [p, p, 0, 1, 2, 3]),
    m(`E`, `maj7`, [0, 2, 1, 1, 0, 0], [0, 3, 1, 2, 0, 0]),
    m(`G`, `maj7`, [3, 2, 0, 0, 0, 2], [3, 2, 0, 0, 0, 1]),
    m(`D#`, `maj7`, [p, p, 1, 3, 3, 3], [p, p, 1, 3, 3, 3], { fret: 3, from: 3, to: 5 }),
    m(`A`, `m7`, [p, 0, 2, 0, 1, 0], [p, 0, 2, 0, 1, 0]),
    m(`E`, `m7`, [0, 2, 0, 0, 0, 0], [0, 2, 0, 0, 0, 0]),
    m(`D`, `m7`, [p, p, 0, 2, 1, 1], [p, p, 0, 2, 1, 1], { fret: 1, from: 4, to: 5 }),
    m(`B`, `m7`, [p, 2, 0, 2, 0, 2], [p, 1, 0, 2, 0, 3]),
    m(`A`, `sus4`, [p, 0, 2, 2, 3, 0], [p, 0, 1, 2, 3, 0]),
    m(`D`, `sus4`, [p, p, 0, 2, 3, 3], [p, p, 0, 1, 2, 3]),
    m(`E`, `sus4`, [0, 2, 2, 2, 0, 0], [0, 2, 3, 4, 0, 0]),
    m(`G`, `sus4`, [3, 3, 0, 0, 1, 3], [2, 3, 0, 0, 1, 4]),
    m(`C`, `sus4`, [p, 3, 3, 0, 1, 1], [p, 3, 4, 0, 1, 1], { fret: 1, from: 4, to: 5 }),
    m(`A`, `sus2`, [p, 0, 2, 2, 0, 0], [p, 0, 1, 2, 0, 0]),
    m(`D`, `sus2`, [p, p, 0, 2, 3, 0], [p, p, 0, 1, 3, 0]),
    m(`E`, `sus2`, [0, 2, 4, 4, 0, 0], [0, 1, 3, 4, 0, 0]),
    m(`G`, `sus2`, [3, 0, 0, 0, 3, 3], [2, 0, 0, 0, 3, 4]),
    m(`C`, `sus2`, [p, 3, 0, 0, 3, 3], [p, 1, 0, 0, 3, 4]),
    m(`F`, `sus2`, [p, p, 3, 0, 1, 1], [p, p, 3, 0, 1, 1], { fret: 1, from: 4, to: 5 }),
    m(`C`, `add9`, [p, 3, 2, 0, 3, 0], [p, 2, 1, 0, 3, 0]),
    m(`G`, `add9`, [3, 2, 0, 2, 0, 3], [2, 1, 0, 3, 0, 4]),
    m(`E`, `add9`, [0, 2, 2, 1, 0, 2], [0, 2, 3, 1, 0, 4]),
    m(`A`, `add9`, [p, 0, 2, 4, 2, 0], [p, 0, 1, 4, 2, 0]),
    m(`D`, `add9`, [p, 5, 4, 2, 3, 0], [p, 4, 3, 1, 2, 0]),
    m(`F`, `add9`, [p, p, 3, 2, 1, 3], [p, p, 3, 2, 1, 4]),
    m(`E`, `5`, [0, 2, 2, p, p, p], [0, 1, 2, p, p, p]),
    m(`A`, `5`, [p, 0, 2, 2, p, p], [p, 0, 1, 2, p, p]),
    m(`D`, `5`, [p, p, 0, 2, 3, p], [p, p, 0, 1, 2, p]),
  ],
  g = { offset: 0, from: 0, to: 5 },
  _ = { offset: 0, from: 1, to: 5 },
  v = {
    maj: [
      {
        name: `E`,
        rootString: 0,
        offsets: [0, 2, 2, 1, 0, 0],
        fingers: [1, 3, 4, 2, 1, 1],
        barre: g,
      },
      {
        name: `A`,
        rootString: 1,
        offsets: [p, 0, 2, 2, 2, 0],
        fingers: [p, 1, 2, 3, 4, 1],
        barre: _,
      },
    ],
    min: [
      {
        name: `E`,
        rootString: 0,
        offsets: [0, 2, 2, 0, 0, 0],
        fingers: [1, 3, 4, 1, 1, 1],
        barre: g,
      },
      {
        name: `A`,
        rootString: 1,
        offsets: [p, 0, 2, 2, 1, 0],
        fingers: [p, 1, 3, 4, 2, 1],
        barre: _,
      },
    ],
    7: [
      {
        name: `E`,
        rootString: 0,
        offsets: [0, 2, 0, 1, 0, 0],
        fingers: [1, 3, 1, 2, 1, 1],
        barre: g,
      },
      {
        name: `A`,
        rootString: 1,
        offsets: [p, 0, 2, 0, 2, 0],
        fingers: [p, 1, 3, 1, 4, 1],
        barre: _,
      },
    ],
    maj7: [
      { name: `E`, rootString: 0, offsets: [0, p, 1, 1, 0, p], fingers: [1, p, 3, 4, 2, p] },
      {
        name: `A`,
        rootString: 1,
        offsets: [p, 0, 2, 1, 2, 0],
        fingers: [p, 1, 3, 2, 4, 1],
        barre: _,
      },
    ],
    m7: [
      {
        name: `E`,
        rootString: 0,
        offsets: [0, 2, 0, 0, 0, 0],
        fingers: [1, 3, 1, 1, 1, 1],
        barre: g,
      },
      {
        name: `A`,
        rootString: 1,
        offsets: [p, 0, 2, 0, 1, 0],
        fingers: [p, 1, 3, 1, 2, 1],
        barre: _,
      },
    ],
    sus4: [
      {
        name: `E`,
        rootString: 0,
        offsets: [0, 2, 2, 2, 0, 0],
        fingers: [1, 2, 3, 4, 1, 1],
        barre: g,
      },
      {
        name: `A`,
        rootString: 1,
        offsets: [p, 0, 2, 2, 3, 0],
        fingers: [p, 1, 2, 3, 4, 1],
        barre: _,
      },
    ],
    sus2: [
      {
        name: `A`,
        rootString: 1,
        offsets: [p, 0, 2, 2, 0, 0],
        fingers: [p, 1, 3, 4, 1, 1],
        barre: _,
      },
      {
        name: `D`,
        rootString: 2,
        offsets: [p, p, 0, 2, 3, 0],
        fingers: [p, p, 1, 2, 4, 1],
        barre: { offset: 0, from: 2, to: 5 },
      },
    ],
    add9: [
      {
        name: `C`,
        rootString: 1,
        offsets: [p, 0, -1, -3, 0, -3],
        fingers: [p, 3, 2, 1, 4, 1],
        barre: { offset: -3, from: 3, to: 5 },
      },
      {
        name: `G`,
        rootString: 0,
        offsets: [0, -1, -3, -1, -3, p],
        fingers: [4, 2, 1, 3, 1, p],
        barre: { offset: -3, from: 2, to: 4 },
      },
    ],
    5: [
      { name: `E`, rootString: 0, offsets: [0, 2, 2, p, p, p], fingers: [1, 3, 4, p, p, p] },
      { name: `A`, rootString: 1, offsets: [p, 0, 2, 2, p, p], fingers: [p, 1, 3, 4, p, p] },
    ],
  },
  y = 15;
function b(e, t, r) {
  let i = n(r[e.rootString]);
  for (let r = n(t - i); r <= y; r += 12) {
    let t = e.offsets.map((e) => (e === null ? null : e + r));
    if (!t.filter((e) => e !== null).some((e) => e < 1 || e > y)) return t;
  }
  return null;
}
function x(e, t, n, r) {
  let i = f(t, n),
    a = {
      id: i,
      name: i,
      root: t,
      quality: n,
      frets: r,
      fingers: e.fingers,
      rootString: e.rootString,
    };
  if (e.barre) {
    let t = r[e.rootString];
    return { ...a, barre: { fret: t + e.barre.offset, from: e.barre.from, to: e.barre.to } };
  }
  return a;
}
function S(t, i) {
  let a = r(t);
  if (Number.isNaN(a)) return [];
  let o = [];
  for (let r of v[i])
    for (let s = n(a - n(e[r.rootString])); s <= y; s += 12) {
      let e = r.offsets.map((e) => (e === null ? null : e + s));
      e.some((e) => e !== null && (e < 1 || e > y)) || o.push(x(r, t, i, e));
    }
  return o;
}
var C = new Map();
function w(t) {
  let n = e.map((e, n) => (t[n] ?? e) - e),
    r = new Map();
  for (let e of n) r.set(e, (r.get(e) ?? 0) + 1);
  let i = 0,
    a = r.get(0) ?? 0;
  for (let [e, t] of r) t > a && ([i, a] = [e, t]);
  let o = n.flatMap((e, t) => (e === i ? [] : [t]));
  return { offset: i, retuned: o };
}
function T(e, t) {
  let n = w(t);
  return e + (n.retuned.length ? 0 : n.offset);
}
function E(t, n, i = {}) {
  let a = i.tuning ?? e,
    o = a === e ? { offset: 0, retuned: [] } : w(a),
    s = t + `|` + n + (o.retuned.length ? `|` + a.join(`,`) : ``),
    c = C.get(s);
  if (c) return c;
  let l = r(t);
  if (Number.isNaN(l)) throw Error(`Bad chord root: ${t}`);
  let u = o.retuned.length ? D(t, l, n, a, o) : k(t, l, n);
  return (C.set(s, u), u);
}
function D(e, r, i, a, o) {
  let s = n(r - o.offset),
    c = k(t(s, !1), s, i),
    l = O(r, d[i], c.frets, a, o, i === `5`),
    u = f(e, i),
    p = l.frets.findIndex((e, t) => e !== null && n(a[t] + e) === r);
  return {
    id: u,
    name: u,
    root: e,
    quality: i,
    frets: l.frets,
    fingers: l.fingers,
    rootString: Math.max(0, p),
    ...(l.barre ? { barre: l.barre } : {}),
  };
}
function O(t, r, a, s, c = w(s), l = !1, u) {
  let d = s.map((e) => e - c.offset),
    f = n(t - c.offset),
    p = a.map((t, n) => (t === null ? null : t + e[n] - d[n])),
    m = c.retuned.length <= 2 ? 3 : 0.4,
    h = o({
      tuning: d,
      required: r.required.map((e) => f + e),
      optional: r.optional.map((e) => f + e),
      ...(u === void 0 || n(u) === n(t) ? { bass: f, root: f } : { bass: n(u - c.offset) }),
      ...(l ? { power: !0, minStrings: 2 } : { prefer: p }),
      preferWeights: d.map((e, t) => (c.retuned.includes(t) ? 0.3 : m)),
    });
  if (h) return h;
  let g = p.map((e) => (e === null || e < 0 ? null : e));
  return { frets: g, fingers: i(g)?.fingers ?? g.map(() => null), thumb: !1, count: 0 };
}
function k(t, n, i) {
  let a,
    o = h.find((e) => e.quality === i && r(e.root) === n);
  if (o) {
    let e = f(t, i);
    a = { ...o, id: e, name: e, root: t };
  } else {
    let r;
    for (let t of v[i]) {
      let i = b(t, n, e);
      if (!i) continue;
      let a = Math.max(...i.map((e) => e ?? 0));
      (!r || a < r.top) && (r = { m: t, frets: i, top: a });
    }
    if (!r) throw Error(`No voicing for ${t}${u[i]}`);
    a = x(r.m, t, i, r.frets);
  }
  return a;
}
var A = {
  maj: [0, 4],
  min: [0, 3],
  7: [0, 4, 10],
  maj7: [0, 4, 11],
  m7: [0, 3, 10],
  sus4: [0, 5],
  sus2: [0, 2],
  add9: [0, 4, 2],
  5: [0, 7],
};
function j(t, r, i, a = e) {
  let o = d[i],
    s = new Set([...o.required, ...o.optional]),
    c = new Set();
  return (
    t.forEach((e, t) => {
      e !== null && c.add(n(a[t] + e - r));
    }),
    ![...c].some((e) => !s.has(e)) && A[i].every((e) => c.has(e))
  );
}
function M(e) {
  if (e.barre && e.barre.from <= 1) return !0;
  let t = new Map();
  for (let n of e.frets) n !== null && n > 0 && t.set(n, (t.get(n) ?? 0) + 1);
  return [...t.values()].some((e) => e >= 4);
}
var N = new WeakMap();
function P(t, n = e) {
  let r = N.get(t);
  if (r) return r;
  let i = F(t, n) ?? t;
  return (N.set(t, i), i);
}
function F(e, t) {
  if (e.quality === `5` || e.bass || !M(e) || (e.frets[0] === null && e.frets[1] === null))
    return null;
  let a = e.frets.map((e, t) => (t < 2 ? null : e));
  if (a.slice(2).some((e) => e === null)) return null;
  let o = r(e.root);
  if (Number.isNaN(o) || !j(a, o, e.quality, t)) return null;
  let s = n(t[2] + a[2] - o);
  if (s !== 0 && s !== 7) return null;
  let c = e.fingers
    ? e.frets.map((t, n) => (n < 2 ? null : (e.fingers[n] ?? null)))
    : [...(i(a)?.fingers ?? a.map(() => null))];
  c.includes(4) && !c.includes(3) && (c = c.map((e) => (e === 4 ? 3 : e)));
  let l,
    u = a.flatMap((e, t) => (e !== null && e > 0 && c[t] === 1 ? [{ s: t, f: e }] : [])),
    d = u.length ? Math.min(...u.map((e) => e.f)) : 0,
    f = u.filter((e) => e.f === d).map((e) => e.s);
  f.length >= 2 && (l = { fret: d, from: f[0], to: f[f.length - 1] });
  let p = a.findIndex((e, r) => e !== null && n(t[r] + e) === o),
    { barre: m, ...h } = e;
  return { ...h, frets: a, fingers: c, rootString: p >= 0 ? p : 2, ...(l ? { barre: l } : {}) };
}
var I = new Map();
function L(e) {
  let t = e.filter((e) => e !== null);
  return t.length ? Math.min(...t) : 0;
}
function R(e) {
  let t = e.root + `|` + e.quality + `|` + e.frets.join(),
    n = I.get(t);
  if (n) return n;
  let r = L(e.frets.map((e) => (e === 0 ? null : e))),
    i = e.frets.join(),
    a = S(e.root, e.quality).filter((e) => e.frets.join() !== i && L(e.frets) > r),
    o = (e) => e.filter((e) => e !== null).length,
    s = a.sort((e, t) => L(e.frets) - L(t.frets) || o(t.frets) - o(e.frets))[0],
    c = s ? { ...s, id: `${s.id}-up` } : e;
  return (I.set(t, c), c);
}
export {
  d as a,
  E as c,
  T as d,
  w as f,
  h as i,
  S as l,
  o as m,
  M as n,
  u as o,
  i as p,
  R as r,
  f as s,
  P as t,
  O as u,
};
