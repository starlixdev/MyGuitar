import { t as e } from './rolldown-runtime-DK3Fl9T5.js';
import { N as t, W as n } from './catalog-CrWjazFb.js';
import { l as r } from './notes-B0u1JHH8.js';
import { u as i } from './i18n-S-B_ADX3.js';
import { t as a } from './barStarts-CM_K1JDT.js';
import { i as o, o as s } from './rhythmView-DyJQIrJ4.js';
import { n as c } from './progression-pvLVE0Eh.js';
var l = e({
  songLabel: () => f,
  songPatternView: () => m,
  songVersions: () => p,
  strokeDetail: () => u,
  strokeNotes: () => d,
});
function u(e) {
  let t = e.trim().split(/\s+/),
    n = t[0];
  if (!n || n === `-`) return null;
  let r = (e) => e.replace(/[>~]$/, ``);
  if (n === `x`) return i(`stroke|Chuck`);
  if (n !== `D` && n !== `U`) {
    let e = /^([1-6]):(\d+)$/.exec(r(n));
    return e && t.length === 1
      ? i(`String {string}, fret {fret}`, { string: e[1], fret: e[2] })
      : null;
  }
  let a = e.includes(`~`) && !e.includes(`>`),
    o = i(
      n === `D` ? (a ? `stroke|Soft down` : `stroke|Down`) : a ? `stroke|Soft up` : `stroke|Up`,
    ),
    s = [
      ...new Set(
        t
          .slice(1)
          .map((e) => Number(r(e).split(`:`)[0]))
          .filter((e) => e >= 1 && e <= 6),
      ),
    ].sort((e, t) => t - e);
  if (!s.length) return i(`{stroke} · the whole chord`, { stroke: o });
  if (s.length === 6) return i(`{stroke} · all 6 strings`, { stroke: o });
  let c = s.length,
    l = s.every((e, t) => !t || s[t - 1] - e === 1);
  return l && s[0] === 6
    ? i(`{stroke} · the {n} low strings ({from} to {to})`, {
        stroke: o,
        n: c,
        from: 6,
        to: s[c - 1],
      })
    : l && s[c - 1] === 1
      ? i(`{stroke} · the {n} high strings ({from} to {to})`, {
          stroke: o,
          n: c,
          from: s[0],
          to: 1,
        })
      : i(`{stroke} · strings {list}`, { stroke: o, list: s.join(` `) });
}
function d(e, n, i, o) {
  let s = e.song;
  if (!s || s.pattern.kind !== `pick`) return null;
  let l = t(s.pattern.id);
  if (!l) return null;
  let d = ((i % (l.stepsPerBeat * l.beatsPerBar)) * 4) / l.stepsPerBeat,
    f = a(e.bars[n % e.bars.length] ?? ``, l.beatsPerBar),
    p = 0;
  f.forEach((e, t) => {
    e <= d && (p = t);
  });
  let m = c(e.bars, n, s.key, s.heldTops, p, s.voicings),
    h = (m && l.byChord?.[m.name]) || l.steps,
    g = h[i % h.length] ?? `-`,
    _ = u(g);
  if (!_) return null;
  let v = g
      .trim()
      .split(/\s+/)
      .slice(g.startsWith(`D`) || g.startsWith(`U`) ? 1 : 0)
      .map((e) => e.replace(/[>~]$/, ``)),
    y = new Map();
  for (let e of v) {
    let [t, n] = e.split(`:`),
      r = Number(t);
    r >= 1 && r <= 6 && y.set(r, n === void 0 ? (m?.frets[6 - r] ?? null) : Number(n));
  }
  return (
    !y.size &&
      m &&
      m.frets.forEach((e, t) => {
        e !== null && y.set(6 - t, e);
      }),
    {
      title: _,
      strings: [...y]
        .filter(([, e]) => e !== null)
        .map(([e]) => 6 - e)
        .sort((e, t) => e - t),
      lines: [1, 2, 3, 4, 5, 6].map((e) => {
        let t = o[6 - e] ?? 40,
          n = r(t % 12, !1);
        return { name: e === 1 ? n.toLowerCase() : n, fret: y.get(e) ?? null };
      }),
    }
  );
}
var f = (e) => e.replace(/\s*\(record(?:ing)?(?: key)?\)/gi, ``).trim();
function p(e, t) {
  if (!e.song?.group || e.id.startsWith(`user:`)) return [e];
  let n = t.filter((t) => !t.song?.hidden && t.song?.group === e.song.group);
  return n.some((t) => t.id === e.id) ? n : [e, ...n];
}
function m(e, r, a = 0, c = !1) {
  let l = e.song;
  if (!l) return null;
  let d = Math.max(0, r?.bar ?? Math.floor(a)),
    p = l.barPatterns,
    m = p?.length ? (p[d % p.length] === void 0 ? l.pattern : p[d % p.length]) : l.pattern;
  if (!m)
    return {
      name: i(`Guitar rests this bar`),
      cells: [],
      stepsPerBeat: 2,
      perBar: 8,
      lit: -1,
      rest: -1,
    };
  let h = m.kind === `strum` ? n(m.id) : void 0,
    g = m.kind === `pick` ? t(m.id) : void 0,
    _ = h ?? g;
  if (!_) return null;
  let v = h ? s(h.steps) : g.steps.map((e) => e.replace(/\s+/g, `+`)),
    y = !!h,
    b;
  if (g) {
    let e = v.filter((e) => e !== `-`);
    e.length &&
      e.filter((e) => /^[DUx][+:]/.test(e)).length * 4 >= e.length * 3 &&
      ((y = !0),
      (v = v.map((e) => {
        if (e === `-`) return `-`;
        if (e.startsWith(`x`)) return `x`;
        let t = e.startsWith(`U`);
        return !c && e.includes(`~`) && !e.includes(`>`) ? (t ? `u` : `d`) : t ? `U` : `D`;
      })),
      c || (b = g.steps.map(u)));
  }
  let x = _.stepsPerBeat * _.beatsPerBar,
    S = p?.length ? l.barPatternStart : void 0,
    C = S?.length ? d % S.length : 0,
    w = S?.length ? d - C + (S[C] ?? C) : 0,
    T = r?.stepsPerBar === x ? o(r, v.length, w) : -1,
    E =
      r || !v.length
        ? -1
        : o(
            {
              bar: d,
              step: Math.min(x - 1, Math.floor((Math.max(0, a) - d) * x + 1e-7)),
              beat: 0,
              stepsPerBar: x,
              at: 0,
            },
            v.length,
            w,
          );
  return {
    name: f(i(_.name)),
    cells: v,
    stepsPerBeat: _.stepsPerBeat,
    perBar: x,
    lit: T,
    rest: E,
    strum: y,
    details: b,
  };
}
export { d as a, p as i, m as n, l as r, f as t };
