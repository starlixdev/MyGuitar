import { a as e } from './signals-CSqnLZAQ.js';
import { n as t } from './music-B3Lp4KF_.js';
import {
  E as n,
  F as r,
  L as i,
  N as a,
  P as o,
  R as s,
  W as c,
  Y as l,
  ft as u,
  i as d,
  j as ee,
  r as te,
} from './catalog-CrWjazFb.js';
import { c as f, l as ne, o as p, s as re, u as m } from './notes-B0u1JHH8.js';
import { b as ie, o as h, s as g, t as _ } from './keys-BmcoUeIG.js';
import { f as ae, u as v } from './i18n-S-B_ADX3.js';
import { a as oe, l as y, r as se, s as b } from './chordSymbol-BUnYjfCz.js';
import { t as x } from './keySpellings-MW2UXGVx.js';
import { n as ce } from './timing-vFlwY-Gk.js';
import { r as S, t as C } from './format-VBfQu45A.js';
import { o as le, r as ue, t as de } from './dist-Cm-Jdib2.js';
import { m as fe } from './bass-NOeVxJKt.js';
var pe = /^\s*[A-Ga-g][#b]?\s*[|:]?[-0-9|hpbrx/\\~().<>*=sSvV ]*[-|][-0-9|hpbrx/\\~().<>*=sSvV ]*$/;
function me(e) {
  return pe.test(e) && (e.match(/-/g)?.length ?? 0) >= 4;
}
function he(e) {
  let t = [],
    n = [],
    r = () => {
      for (let e = 0; e + 6 <= n.length; e += 6) t.push(n.slice(e, e + 6));
      n = [];
    };
  for (let t of e) me(t) ? n.push(t) : r();
  return (r(), t);
}
function w(e) {
  let t = e.map((e) => e.replace(/^\s*[A-Ga-g][#b]?\s*/, ``)),
    n = Math.max(...t.map((e) => e.length));
  return t.map((e) => e.padEnd(n, `-`));
}
function T(e) {
  let t = e[0].length,
    n = [];
  for (let r = 0; r < t; r++) e.every((e) => e[r] === `|` || e[r] === `:`) && n.push(r);
  (n[0] !== 0 && n.unshift(-1), n[n.length - 1] !== t - 1 && n.push(t));
  let r = [];
  for (let e = 0; e + 1 < n.length; e++) {
    let t = n[e] + 1,
      i = n[e + 1];
    i - t >= 2 && r.push([t, i]);
  }
  return r;
}
function ge(e, t, n) {
  let r = [];
  return (
    e.forEach((e, i) => {
      for (let a = t; a < n; a++) {
        if (!/\d/.test(e[a]) || /\d/.test(e[a - 1] ?? ``)) continue;
        let o = /\d/.test(e[a + 1] ?? ``) && a + 1 < n;
        r.push({ string: i + 1, fret: Number(o ? e.slice(a, a + 2) : e[a]), col: a - t });
      }
    }),
    r
  );
}
function _e(e, t, n = [2, 4]) {
  let r = [],
    i = [];
  for (let t of e) {
    let e = w(t);
    for (let [t, n] of T(e)) i.push({ width: n - t, notes: ge(e, t, n) });
  }
  let a = (e) => {
      let n = t * e,
        r = 0;
      return {
        spb: e,
        steps: i.map(({ width: e, notes: t }) => {
          let i = Array.from({ length: n }, () => []),
            a = Array(n).fill(-1);
          for (let o of t) {
            let t = Math.min(n - 1, Math.floor((o.col * n) / e));
            (a[t] >= 0 && a[t] !== o.col && r++, (a[t] = o.col), i[t].push(o));
          }
          return i;
        }),
        clash: r,
      };
    },
    o = a(n[0]);
  for (let e of n.slice(1)) {
    if (o.clash === 0) break;
    let t = a(e);
    t.clash < o.clash && (o = t);
  }
  o.clash > 0 &&
    r.push(`Some tab notes landed on the same step and play together. Check the riff by ear.`);
  let s = 0,
    c = o.steps.flat().map((e) => {
      let t = new Set(),
        n = [];
      for (let r of e)
        t.has(r.string) || (t.add(r.string), r.fret > 24 ? s++ : n.push(`${r.string}:${r.fret}`));
      return n.length ? n.join(` `) : `-`;
    });
  return (
    s && r.push(`Frets above 24 were left out.`),
    { steps: c, stepsPerBeat: o.spb, measures: i.length, warnings: r }
  );
}
var ve = {
    'gp-overdrive': {
      amp: { gain: 0.6, tone: 0.55, level: 0.49 },
      eq: { low: 1, mid: 4, high: 1 },
      reverb: { mix: 0.03, type: `room` },
      rig: {
        post: [
          { type: `peaking`, hz: 241, q: 1.2, db: 6 },
          { type: `peaking`, hz: 802, q: 1.2, db: -6 },
          { type: `peaking`, hz: 1200, q: 1.2, db: -6 },
          { type: `lowpass`, hz: 3e3, q: 1 },
          { type: `lowpass`, hz: 12e3, q: 0.5 },
        ],
      },
      model: `tele-bridge`,
    },
  },
  ye = (e) => (e && Object.hasOwn(ve, e) ? ve[e] : void 0),
  be = {
    '2/4': { beats: 2, unit: 4 },
    '3/4': { beats: 3, unit: 4 },
    '4/4': { beats: 4, unit: 4 },
    '6/8': { beats: 6, unit: 8 },
    '12/8': { beats: 12, unit: 8 },
  },
  xe = {
    '2/4': `D-DU`,
    '3/4': `D-DUDU`,
    '4/4': `D-DU-UDU`,
    '6/8': `DDUDDU`,
    '12/8': `D-UD-UD-UD-U`,
  },
  Se = {
    '2/4': `two-four`,
    '3/4': `waltz`,
    '4/4': `pop`,
    '6/8': `ballad-68`,
    '12/8': `ballad-128`,
  },
  Ce = { sov: `verse`, soc: `chorus`, sob: `bridge`, sog: `grid`, sot: `tab` },
  we = new Set([`eov`, `eoc`, `eob`, `eog`, `eot`]),
  Te = new Set(
    `subtitle.st.artist.album.year.composer.lyricist.copyright.comment.c.comment_italic.ci.comment_box.cb.highlight.chord.new_page.np.column_break.cb.duration.meta.textfont.textsize.chordfont.chordsize`.split(
      `.`,
    ),
  ),
  Ee = new Set([`.`, `/`]),
  De = new Set([`N.C.`, `NC`, `N.C`, `n.c.`]);
function E(e) {
  let t = /^\{\s*([A-Za-z_][\w-]*)\s*(?::\s*|\s+)?(.*?)\s*\}\s*$/.exec(e.trim());
  return t ? { name: t[1].toLowerCase(), arg: t[2] } : null;
}
function Oe(e) {
  let t = /^([A-Ga-g][#b]?)\s*(m|min|minor|Minor|-)?$/.exec(e.trim().replace(/\s*[Mm]ajor$/, ``));
  if (!t) return null;
  let n = t[1].charAt(0).toUpperCase() + t[1].slice(1),
    r = m(n),
    i = !!t[2];
  return x.has(n + (i ? `m` : ``))
    ? n + (i ? `m` : ``)
    : (_.find((e) => e.endsWith(`m`) === i && m(i ? e.slice(0, -1) : e) === r) ?? null);
}
function ke(e) {
  let n =
    e.trim().split(/[\s,]+/).length === 6
      ? e.trim().split(/[\s,]+/)
      : (e.trim().match(/[A-Ga-g][#b]?\d?/g) ?? []);
  if (n.length !== 6) return null;
  let r = [];
  for (let e = 0; e < 6; e++) {
    let i = /^([A-Ga-g][#b]?)(\d)?$/.exec(n[e]);
    if (!i) return null;
    let a = m(i[1].charAt(0).toUpperCase() + i[1].slice(1));
    if (Number.isNaN(a)) return null;
    r.push(i[2] === void 0 ? re(a, t[e]) : f(i[1], Number(i[2])));
  }
  return r;
}
function Ae(e) {
  let t = e.trim().split(/\s+/),
    n = t.shift();
  if (!n) return null;
  let r = 1,
    i = t.findIndex((e) => e.toLowerCase() === `base-fret`);
  if (i >= 0 && ((r = Number(t[i + 1])), !Number.isInteger(r) || r < 1 || r > 20)) return null;
  let a = t.findIndex((e) => e.toLowerCase() === `frets`),
    o = a >= 0 ? t.slice(a + 1, a + 7) : i >= 0 ? t.filter((e, t) => t !== i && t !== i + 1) : t;
  if ((o.length === 1 && /^[\dxXnN]{6}$/.test(o[0]) && (o = [...o[0]]), o.length < 6)) return null;
  let s = o
    .slice(0, 6)
    .map((e) =>
      /^(x|X|n|N|-1|-)$/.test(e)
        ? null
        : /^\d{1,2}$/.test(e)
          ? Number(e) === 0
            ? 0
            : Number(e) + r - 1
          : NaN,
    );
  return s.some((e) => Number.isNaN(e)) || s.every((e) => e === null)
    ? null
    : { name: n, frets: s };
}
function je(e, t, n) {
  let r = n ? [3] : [2, 4, 3, 1];
  for (let n of [1, 2, 4]) for (let i of r) if (e === t * i * n) return { spb: i, bars: n };
  return null;
}
var Me = (e, t) => e.flatMap((e) => [e, t]);
function Ne(e, t) {
  return t
    ? v(`{steps} steps a bar`, { steps: e * 3 })
    : v(`{eighths} steps a bar for 8ths or {sixteenths} for 16ths`, {
        eighths: e * 2,
        sixteenths: e * 4,
      });
}
var Pe = (e) => [...e.matchAll(/\[([^\]]+)\]/g)].map((e) => e[1].trim());
function Fe(e) {
  let t = /\s+\(?(?:x\s*(\d+)|(\d+)\s*x)\)?\s*$/i.exec(e);
  return t
    ? { text: e.slice(0, t.index), times: Math.min(16, Math.max(1, Number(t[1] ?? t[2]))) }
    : { text: e, times: 1 };
}
function Ie(e, t) {
  let n = e.flatMap((e) => {
    let n = y(e),
      r = t[e],
      i = n?.root ?? r?.root;
    if (!i) return [];
    let a = n?.kind ?? r?.quality ?? `maj`,
      o =
        a === `dim` || a === `dim7` || a === `m7b5`
          ? `dim`
          : [`min`, `m7`, `m6`, `m9`, `madd9`, `mmaj7`, `m11`, `m13`, `madd11`, `m69`].includes(a)
            ? `min`
            : /^(sus|5)/.test(a)
              ? `any`
              : `maj`;
    return [{ root: i, pc: m(i), family: o }];
  });
  if (!n.length) return null;
  let r = [
      [0, `maj`],
      [2, `min`],
      [4, `min`],
      [5, `maj`],
      [7, `maj`],
      [9, `min`],
      [11, `dim`],
    ],
    i = (e, t, n) => {
      let i = n ? p(t + 3) : t;
      return n && p(e.pc - t) === 7 && e.family !== `min`
        ? !0
        : r.some(
            ([t, n]) =>
              p(i + t) === e.pc && (e.family === n || (e.family === `any` && n !== `dim`)),
          );
    },
    a = (e, t, n) =>
      !!e && e.pc === t && (n ? e.family === `min` : e.family === `maj` || e.family === `any`),
    o = n[0],
    s = n[n.length - 1],
    c = (e, t) => {
      for (let n = 0; n < e.length; n++) if (e[n] !== t[n]) return e[n] > t[n];
      return !1;
    },
    l = null;
  for (let e = 0; e < 12; e++)
    for (let t of [!1, !0]) {
      let r = [n.filter((n) => i(n, e, t)).length, +!!a(s, e, t), +!!a(o, e, t)];
      (!l || c(r, l.score)) && (l = { tonic: e, minor: t, score: r });
    }
  let u = l,
    d = [s, o].find((e) => e && e.pc === u.tonic);
  return (
    (d ? Oe(d.root + (u.minor ? `m` : ``)) : null) ??
    _.find((e) => e.endsWith(`m`) === u.minor && m(u.minor ? e.slice(0, -1) : e) === u.tonic) ??
    null
  );
}
function D(e) {
  let t = e.instrument === `electric` ? ye(e.tone) : void 0;
  return t ? { amp: { ...t.amp }, eq: { ...t.eq }, reverb: { ...t.reverb }, rig: t.rig } : {};
}
function Le(e) {
  let t = D(e);
  return e.instrument === `electric`
    ? (e.knobs && (t.amp = { ...t.amp, ...e.knobs }),
      e.eq && (t.eq = { ...t.eq, ...e.eq }),
      e.reverb && (t.reverb = { ...e.reverb }),
      t)
    : t;
}
function O(e, n) {
  let i = e.split(/\r?\n/),
    o = [],
    s = [],
    f = (e, t) => o.push({ line: e, text: t }),
    p = (e, t) => s.push({ line: e, text: t }),
    re = ``,
    ie = null,
    h = 90,
    g = `4/4`,
    _ = 0,
    b,
    x,
    S,
    C = new Map(),
    le = !1,
    ue = null,
    de = null,
    fe = null,
    pe = null,
    w = [],
    T = {},
    ge = new Map(),
    ve = 0;
  i.forEach((e, t) => {
    let n = E(e);
    if (!n) return;
    let r = t + 1;
    switch (n.name) {
      case `title`:
      case `t`:
        re = n.arg;
        break;
      case `key`:
        Oe(n.arg)
          ? (ie = Oe(n.arg))
          : f(r, v(`"{key}" isn't a key. Write it like G, F#, Bb or Em.`, { key: n.arg }));
        break;
      case `tempo`: {
        let e = Number(n.arg);
        Number.isFinite(e) && e > 0
          ? (h = Math.round(ce(e)))
          : f(r, v(`The tempo is a number of beats per minute, like {tempo: 92}.`));
        break;
      }
      case `time`: {
        let e = n.arg.replace(/\s/g, ``);
        be[e]
          ? ve && e !== g
            ? f(r, v(`One time signature per song for now.`))
            : ((g = e), (ve = r))
          : f(r, v(`We play 4/4, 3/4, 2/4, 6/8 and 12/8, not {meter}.`, { meter: n.arg }));
        break;
      }
      case `capo`: {
        let e = Number(n.arg);
        Number.isInteger(e) && e >= 0 && e <= 10
          ? (_ = e)
          : Number.isInteger(e) && e > 10 && e <= 12
            ? ((_ = 10),
              p(
                r,
                ae(
                  e - 10,
                  `We play a capo up to fret {max}, so this song is set to {max}. It sounds a half step lower.`,
                  `We play a capo up to fret {max}, so this song is set to {max}. It sounds {n} half steps lower.`,
                  { max: 10 },
                ),
              ))
            : f(r, v(`Capo is a fret from 0 to {max}.`, { max: 10 }));
        break;
      }
      case `tuning`:
      case `x_tuning`:
        if (/^standard|^e\s*standard/i.test(n.arg.trim())) break;
        ((b = ke(n.arg) ?? void 0),
          b ||
            f(r, v(`Write the tuning as six notes, low string first: {x_tuning: D A D G B E}.`)));
        break;
      case `x_drums`:
        /^(off|none)$/i.test(n.arg)
          ? (x = null)
          : d.some((e) => e.id === n.arg)
            ? (x = n.arg)
            : f(
                r,
                v(`No drum style "{style}". Try one of: {list}, or off.`, {
                  style: n.arg,
                  list: d.map((e) => e.id).join(`, `),
                }),
              );
        break;
      case `x_bass`:
        /^(off|none)$/i.test(n.arg)
          ? (S = null)
          : te.some((e) => e.id === n.arg)
            ? (S = n.arg)
            : f(
                r,
                v(`No bass pattern "{pattern}". Try one of: {list}, or off.`, {
                  pattern: n.arg,
                  list: te.map((e) => e.id).join(`, `),
                }),
              );
        break;
      case `x_guitar`: {
        let e = Ue(n.arg, ke);
        (e?.tone &&
          !ye(e.tone) &&
          p(
            r,
            v(`There is no tone called {tone}, so the guitar plays its amp as it comes.`, {
              tone: e.tone,
            }),
          ),
          e
            ? C.set(e.n, e)
            : f(
                r,
                v(
                  `Write a guitar part like {x_guitar: 2 | Lead | electric | amp crunch | pick}: its number, its name, then its sound.`,
                ),
              ));
        break;
      }
      case `x_band`:
        le = !/^(off|no|false)$/i.test(n.arg.trim());
        break;
      case `x_wah`:
        ue = Ye(n.arg);
        break;
      case `x_bassline`:
        de = { line: r, text: n.arg };
        break;
      case `x_strings`:
        fe = { line: r, text: n.arg };
        break;
      case `x_tempos`:
        pe = { line: r, text: n.arg };
        break;
      case `x_bass_level`:
      case `x_drum_level`:
      case `x_strings_level`: {
        let e = Number(n.arg);
        Number.isFinite(e) &&
          (T[n.name === `x_bass_level` ? `bass` : n.name === `x_drum_level` ? `drums` : `strings`] =
            Math.max(0, Math.min(1, e)));
        break;
      }
      case `x_drum`: {
        let e = /^(\w+)\s+(.+)$/.exec(n.arg.trim());
        e && He.has(e[1])
          ? w.push({ line: r, voice: e[1], text: e[2] })
          : f(
              r,
              v(`Write a drum line like {x_drum: kick x...X...|x...x...}: a drum, then its steps.`),
            );
        break;
      }
      case `define`: {
        let e = Ae(n.arg);
        e
          ? ge.set(e.name, e.frets)
          : f(
              r,
              v(
                `Write a shape like {define: Cadd9 base-fret 1 frets x 3 2 0 3 3} (low E string first, x = not played).`,
              ),
            );
        break;
      }
    }
  });
  let D = be[g],
    O = r(D),
    k = D.unit === 8;
  if (x) {
    let e = d.find((e) => e.id === x);
    (r(e.meter) !== O || (e.meter.unit === 8) !== k) &&
      (f(
        0,
        v(`The {style} drums are in {drumMeter}, the song in {meter}.`, {
          style: v(e.name),
          drumMeter: `${e.meter.beats}/${e.meter.unit}`,
          meter: g,
        }),
      ),
      (x = Se[g] ?? null));
  }
  if (S) {
    let e = te.find((e) => e.id === S);
    e.beatsPerBar !== O &&
      (f(
        0,
        v(`The {bass} bass has {bassBeats} beats a bar, the song {beats}.`, {
          bass: v(e.name),
          bassBeats: e.beatsPerBar,
          beats: O,
        }),
      ),
      (S = void 0));
  }
  let A = {},
    Be = [],
    j = new Set(),
    Ve = (e, n) => {
      if (A[e]) return !0;
      let r = y(e),
        i = ge.get(e);
      if (i) {
        let n = r?.root;
        if (!n) {
          let e = i.findIndex((e) => e !== null);
          n = ne((b ?? t)[e] + i[e], !1);
        }
        let a = r?.bass && m(r.bass) !== m(r.root) ? { bass: r.bass } : {};
        A[e] = { root: n, quality: r ? se[r.kind] : `maj`, frets: i, ...a };
      } else if (r) {
        let i = oe(r, { tuning: b ?? t });
        ((A[e] = {
          root: r.root,
          quality: i.quality,
          frets: i.frets,
          fingers: i.fingers,
          ...(i.barre ? { barre: i.barre } : {}),
          ...(i.bass ? { bass: i.bass } : {}),
        }),
          i.warning && !j.has(e) && p(n, i.warning),
          i.simplified &&
            !j.has(e) &&
            p(
              n,
              v(
                `{chord} plays as {simpler}: we have no shape for it yet. Add a {define} line for your own.`,
                { chord: e, simpler: i.simplified },
              ),
            ));
      } else
        return (
          j.has(e) ||
            f(
              n,
              v(
                `"{chord}" isn't a chord we know. Check the spelling, or add {define: {chord} frets x 3 2 0 1 0} with your own shape.`,
                { chord: e },
              ),
            ),
          j.add(e),
          !1
        );
      return (j.add(e), Be.push(e), !0);
    },
    M = [],
    N = [],
    We = new Map(),
    P = () => `${n}:p${M.length + N.length}`,
    Xe = (e, t, n) => {
      let r = e.replace(/[\s|]/g, ``).replace(/\./g, `-`).replace(/X/g, `x`);
      if (!/^[DUdux-]+$/.test(r))
        return (
          f(
            n,
            v(`Strum letters are D (down), U (up), d and u (soft), x (muted chuck) and - (rest).`),
          ),
          null
        );
      let i = je(r.length, O, k);
      if (!i)
        return (
          f(
            n,
            v(`This strum has {steps} steps. In {meter} use {hint}.`, {
              steps: r.length,
              meter: g,
              hint: Ne(O, k),
            }),
          ),
          null
        );
      let a = `strum|` + r,
        o = We.get(a);
      if (o) return o;
      let s = { kind: `strum`, id: P() },
        c = i.spb === 1;
      return (
        M.push(l(s.id, t, c ? Me([...r], `-`).join(``) : r, c ? 2 : i.spb, O)),
        We.set(a, s),
        s
      );
    },
    Ze = (e, t) => {
      let n = e
        .trim()
        .split(/\s+/)
        .filter((e) => e !== `|`)
        .map((e) => (e === `-` || e === `.` ? `-` : e.replace(/\+/g, ` `)));
      for (let e of n)
        try {
          u(e);
        } catch {
          return (
            f(
              t,
              v(
                `"{step}" isn't a picking step. Use B (bass), B2 (other bass), 1 to 6 (strings, 1 = thin high e), 3:0 (string 3 at fret 0), D or U (strum), x (chuck), - (rest).`,
                { step: e.replace(/ /g, `+`) },
              ),
            ),
            null
          );
        }
      return n;
    },
    Qe = (e, t, n, r) => {
      let i = r ? { spb: r } : je(e.length, O, k);
      if (!i)
        return (
          f(
            n,
            v(`This picking has {steps} steps. In {meter} use {hint}.`, {
              steps: e.length,
              meter: g,
              hint: Ne(O, k),
            }),
          ),
          null
        );
      let a = i.spb === 1 ? Me(e, `-`) : e;
      i.spb === 1 && (i.spb = 2);
      let o = `pick|` + i.spb + `|` + a.join(`,`),
        s = We.get(o);
      if (s) return s;
      let c = { kind: `pick`, id: P() };
      return (
        N.push({ id: c.id, name: t, stepsPerBeat: i.spb, beatsPerBar: O, steps: a }),
        We.set(o, c),
        c
      );
    },
    F = { kind: `strum`, id: `` },
    I = [],
    L = [],
    R = [],
    z = [],
    B = F,
    V = 0,
    H = null,
    U = null,
    ot = 0,
    st = 0,
    ct = !1,
    lt = !1,
    ut = new Set(),
    W = null,
    G = new Map(),
    dt = null,
    K = null,
    ft = new Map(),
    pt = (e) => e.trim().toLowerCase().replace(/\s+/g, ` `),
    q = (e, t, n = 1) => {
      (J(),
        (W = {
          label: e,
          kind: t,
          firstBar: I.length,
          tab: [],
          tabLine: 0,
          inTab: !1,
          picking: new Map(),
          inPicking: 0,
          times: n,
        }),
        (V = I.length));
    },
    mt = (e, t, n) => {
      for (let r of G.values())
        for (let i = 0; i < n; i++)
          r.pats[e + i] !== void 0 &&
            ((r.pats[t + i] = r.pats[e + i]), (r.starts[t + i] = (r.starts[e + i] ?? e) - e + t));
    },
    ht = (e) => {
      let t = I.length;
      (I.push(...e.bars),
        L.push(...e.pats),
        R.push(...e.starts.map((n) => n - e.first + t)),
        mt(e.first, t, e.bars.length),
        (U = e.bars[e.bars.length - 1] ?? U));
      let n = U?.split(` `).pop()?.replace(/@\d+$/, ``);
      n && n !== `%` && (H = n);
    },
    gt = (e) => {
      (W || q(z.length ? `Part` : `Song`, `part`), I.push(e), L.push(B), R.push(V), (U = e));
    };
  function J() {
    let e = W;
    if (!e) return;
    if (((W = null), e.tab.length)) {
      let t = he(e.tab);
      if (!t.length) f(e.tabLine, v(`A tab needs six lines, one per string, high e first.`));
      else {
        let n = _e(t, O, k ? [3] : [2, 4]);
        for (let t of n.warnings) p(e.tabLine, t);
        let r = Qe(n.steps, `${e.label} tab`, e.tabLine, n.stepsPerBeat);
        if (I.length === e.firstBar)
          for (let t = 0; t < n.measures; t++) (I.push(H ?? `%`), L.push(r), R.push(e.firstBar));
        for (let t = e.firstBar; t < I.length; t++) ((L[t] = r), (R[t] = e.firstBar));
      }
    }
    for (let [t, n] of [...e.picking].sort((e, t) => e[0] - t[0])) {
      let r = $e(n.rows, O, k);
      if (`error` in r) {
        f(
          n.line,
          r.error === `grid`
            ? v(`This picking has a bar of {steps} steps. In {meter} use {hint}.`, {
                steps: n.rows[0]?.split(`,`).length ?? 0,
                meter: g,
                hint: Ne(O, k),
              })
            : r.error === `ragged`
              ? v(`Every bar of a picking block needs the same number of steps.`)
              : v(`"{step}" isn't a picking step.`, { step: r.error }),
        );
        continue;
      }
      let { steps: i, spb: a } = r.ok,
        o = C.get(t)?.technique,
        s = { kind: `pick`, id: P() },
        c = i.length / r.ok.bars,
        l = new Map();
      for (let e of n.amps) {
        if (e.row >= r.ok.bars) {
          p(
            e.line,
            v(`This amp line comes after the last bar of the picking, so it changes nothing.`),
          );
          continue;
        }
        let n = C.get(t),
          i = qe(e.amp, n?.amp, n?.knobs?.gain ?? ye(n?.tone)?.amp.gain);
        if (i === null) {
          p(
            e.line,
            v(
              `Guitar {n} plays on a clean amp, so it can't turn up to {amp} here. Give its {directive} line the most driven amp it plays.`,
              { n: t, amp: e.amp, directive: `{x_guitar}` },
            ),
          );
          continue;
        }
        l.set(e.row * c + Math.min(e.step, c - 1), i);
      }
      let u = [...l].sort((e, t) => e[0] - t[0]).map(([e, t]) => ({ from: e, drive: t }));
      if (et(i)) {
        u[0]?.from !== 0 && u.unshift({ from: 0 });
        for (let e of u) e.vibrato = !1;
      }
      if (
        (N.push({
          id: s.id,
          name: t === 1 ? `${e.label} picking` : `${e.label} guitar ${t}`,
          stepsPerBeat: a,
          beatsPerBar: O,
          steps: i,
          ...(o ? { technique: o } : {}),
          ...(C.get(t)?.neck ? { neck: C.get(t).neck } : {}),
          ...(u.length ? { sections: u } : {}),
        }),
        t === 1)
      ) {
        if (I.length === e.firstBar)
          for (let t = 0; t < r.ok.bars; t++) (I.push(H ?? `%`), L.push(s), R.push(e.firstBar));
        for (let t = e.firstBar; t < I.length; t++) ((L[t] = s), (R[t] = e.firstBar));
      } else {
        let r = G.get(t);
        r || G.set(t, (r = { pats: [], starts: [], line: n.line }));
        for (let t = e.firstBar; t < I.length; t++) ((r.pats[t] = s), (r.starts[t] = e.firstBar));
      }
      r.ok.bars !== I.length - e.firstBar &&
        p(
          n.line,
          v(`This picking has {n} bars, the part {bars}.`, {
            n: r.ok.bars,
            bars: I.length - e.firstBar,
          }),
        );
    }
    let t = I.length > e.firstBar,
      n = {
        bars: I.slice(e.firstBar),
        pats: L.slice(e.firstBar),
        starts: R.slice(e.firstBar),
        first: e.firstBar,
      };
    t && ft.set(pt(e.label), n);
    let r = t ? n : ft.get(pt(e.label));
    for (let n = +!!t; r && n < e.times; n++) ht(r);
    let i = {
      label: e.label,
      firstBar: e.firstBar,
      bars: I.slice(e.firstBar),
      pattern: L[e.firstBar] ?? B,
    };
    (i.bars.length && z.push(i),
      e.kind === `chorus` &&
        i.bars.length &&
        (dt = {
          bars: I.slice(e.firstBar),
          pats: L.slice(e.firstBar),
          starts: R.slice(e.firstBar),
          label: e.label,
          first: e.firstBar,
        }));
  }
  let _t = (e, t) => {
      if (e.length === 1 && e[0] === `%`) return U ?? null;
      let n = [],
        r = H;
      if (
        (e.forEach((i, a) => {
          let o = Math.round((a * O * 4) / e.length);
          if (Ee.has(i)) {
            a === 0 && r && n.push({ name: r, at: 0 });
            return;
          }
          if (De.has(i)) {
            (lt ||
              p(t, v(`N.C. (no chord) isn't supported yet: the chord before it keeps playing.`)),
              (lt = !0),
              a === 0 && r && n.push({ name: r, at: 0 }));
            return;
          }
          Ve(i, t) &&
            ((n.length && n[n.length - 1].name === i) ||
              (n.push({ name: i, at: a === 0 ? 0 : o }), (r = i)));
        }),
        !n.length)
      )
        return e.every((e) => Ee.has(e)) && H ? H : null;
      n[0].at !== 0 && (H && H !== n[0].name ? n.unshift({ name: H, at: 0 }) : (n[0].at = 0));
      let [i, a] = n;
      if (((H = n[n.length - 1].name), !a)) return i.name;
      let o = Math.max(1, Math.floor(O / 2)) * 4;
      return n.length === 2
        ? `${i.name} ${a.name}${a.at === o ? `` : `@` + a.at}`
        : n.map((e, t) => (t === 0 ? e.name : `${e.name}@${e.at}`)).join(` `);
    },
    vt = (e, t) => {
      let { text: n, times: r } = Fe(e),
        i = r,
        a = n.trim();
      (/^\|\|?:/.test(a) && /:\|\|?$/.test(a) && r === 1 && (i = 2),
        (a = a.replace(/\|\|/g, `|`).replace(/\|:|:\|/g, `|`)));
      let o = a.split(`|`).map((e) => e.trim());
      (o[0] === `` && o.shift(), o[o.length - 1] === `` && o.pop());
      let s = [];
      for (let e of o) {
        let n = e === `` ? U : _t(e.split(/\s+/), t);
        n && (s.push(n), (U = n));
      }
      for (let e = 0; e < i; e++) for (let e of s) gt(e);
    },
    yt = (e) => Ee.has(e) || De.has(e) || e === `%` || ge.has(e) || !!y(e);
  (i.forEach((e, t) => {
    let n = t + 1,
      r = e.replace(/\t/g, `    `),
      i = r.trim(),
      o = W;
    if (o?.inTab) {
      let e = E(i);
      e && (e.name === `end_of_tab` || e.name === `eot`) ? (o.inTab = !1) : o.tab.push(r);
      return;
    }
    if (o?.inPicking) {
      let e = E(i);
      if (e && e.name === `end_of_picking`) o.inPicking = 0;
      else if (e && e.name === `x_amp`) {
        let t = o.picking.get(o.inPicking),
          r = Ke(e.arg);
        r
          ? t.amps.push({ row: t.rows.length, ...r, line: n })
          : f(
              n,
              v(`An amp line names clean-electric, crunch or classic-rock: {example}.`, {
                example: `{x_amp: crunch}`,
              }),
            );
      } else i && o.picking.get(o.inPicking).rows.push(i);
      return;
    }
    if (!i || i.startsWith(`#`)) return;
    let s = E(i);
    if (s) {
      let e = Ce[s.name] ? `start_of_` + Ce[s.name] : s.name;
      if (e === `start_of_picking`) {
        W || q(`Part`, `part`);
        let e = W,
          t = s.arg.trim() ? Number(s.arg) : 1;
        e && Number.isInteger(t) && t >= 1
          ? (e.picking.set(t, { line: n, rows: [], amps: [] }), (e.inPicking = t))
          : f(n, v(`Write {start_of_picking} or {start_of_picking: 2} for another guitar part.`));
        return;
      }
      if (e === `start_of_tab`) {
        W || q(s.arg || `Riff`, `part`);
        let e = W;
        e && ((e.inTab = !0), (e.tabLine = e.tabLine || n));
        return;
      }
      if (e.startsWith(`start_of_`)) {
        let t = e.slice(9);
        q(s.arg || t.charAt(0).toUpperCase() + t.slice(1), t);
        return;
      }
      if (e.startsWith(`end_of_`) || we.has(e)) {
        J();
        return;
      }
      switch (e) {
        case `chorus`: {
          J();
          let e = dt;
          if (!e) {
            f(n, v(`{chorus} repeats the last chorus, but there is none above it.`));
            return;
          }
          let t = I.length;
          (I.push(...e.bars),
            L.push(...e.pats),
            R.push(...e.starts.map((n) => n - e.first + t)),
            mt(e.first, t, e.bars.length),
            z.push({
              label: s.arg || e.label,
              firstBar: t,
              bars: [...e.bars],
              pattern: e.pats[0] ?? null,
            }),
            (U = e.bars[e.bars.length - 1] ?? U));
          let r = U?.split(` `).pop()?.replace(/@\d+$/, ``);
          r && r !== `%` && (H = r);
          return;
        }
        case `x_strum`: {
          let e = Xe(s.arg, `${W?.label ?? `Song`} strum`, n);
          e && ((B = e), (V = I.length));
          return;
        }
        case `x_pick`: {
          let e = /^([^=\s]+)\s*=\s*(.*)$/.exec(s.arg);
          if (e) {
            if (!K) {
              f(n, v(`Write the main {x_pick: ...} line before the ones for single chords.`));
              return;
            }
            let t = Ze(e[2], n);
            if (!t) return;
            let r = t.length * 2 === K.steps.length ? Me(t, `-`) : t;
            if (r.length !== K.steps.length) {
              f(
                n,
                v(
                  `The picking for {chord} needs {needed} steps, like the main one. It has {steps}.`,
                  { chord: e[1], needed: K.steps.length, steps: r.length },
                ),
              );
              return;
            }
            Ve(e[1], n);
            let i = { ...K, byChord: { ...K.byChord, [e[1]]: r } };
            ((N[N.indexOf(K)] = i), (K = i));
            return;
          }
          let t = Ze(s.arg, n);
          if (!t) return;
          let r = Qe(t, `${W?.label ?? `Song`} picking`, n);
          r && ((B = r), (V = I.length), (K = N.find((e) => e.id === r.id) ?? null));
          return;
        }
        case `x_pattern`: {
          let e = s.arg.trim();
          if (/^(off|none)$/i.test(e)) {
            ((B = null), (V = I.length));
            return;
          }
          let t = c(e) ?? a(e);
          if (!t || e.startsWith(`user:`)) {
            f(n, v(`No pattern called "{pattern}". Choose one from the list.`, { pattern: e }));
            return;
          }
          if (t.beatsPerBar !== O || (k && t.stepsPerBeat !== 3)) {
            f(
              n,
              v(`"{pattern}" has {beats} beats a bar; this song is in {meter}.`, {
                pattern: v(t.name),
                beats: t.beatsPerBar,
                meter: g,
              }),
            );
            return;
          }
          ((B = { kind: c(e) ? `strum` : `pick`, id: e }), (V = I.length));
          return;
        }
        default:
          !Te.has(e) &&
            ![
              `title`,
              `t`,
              `key`,
              `tempo`,
              `time`,
              `capo`,
              `tuning`,
              `x_tuning`,
              `x_drums`,
              `x_bass`,
              `x_picked`,
              `x_guitar`,
              `x_band`,
              `x_wah`,
              `x_bassline`,
              `x_strings`,
              `x_tempos`,
              `x_bass_level`,
              `x_drum_level`,
              `x_strings_level`,
              `x_drum`,
              `define`,
            ].includes(e) &&
            !ut.has(e) &&
            (ut.add(e),
            p(n, v(`{{directive}} isn't used here and is skipped.`, { directive: s.name })));
          return;
      }
    }
    let l = Fe(i),
      u = /^\[([^\]]+)\]\s*:?$/.exec(l.text.trim());
    if (u && !yt(u[1].trim())) {
      let e = u[1].trim();
      q(e, /chorus|refrain/i.test(e) ? `chorus` : `part`, l.times);
      return;
    }
    let d = l.text.replace(/:\s*$/, ``).trim();
    if (ft.has(pt(d)) && !yt(d)) {
      (q(d, /chorus|refrain/i.test(d) ? `chorus` : `part`, l.times), J());
      return;
    }
    if (me(r)) {
      W || q(`Riff`, `part`);
      let e = W;
      e && (e.tab.push(r), (e.tabLine = e.tabLine || n));
      return;
    }
    if (i.includes(`|`)) {
      vt(i, n);
      return;
    }
    if (i.includes(`[`)) {
      let e = Pe(i);
      if (e.length) {
        (ct ||
          p(
            n,
            v(
              `Chords written inside the words play one bar each. Write bar lines (| G | C |) to set their lengths.`,
            ),
          ),
          (ct = !0));
        for (let t of e) {
          let e = _t([t], n);
          e && gt(e);
        }
        return;
      }
    }
    let { text: ee, times: te } = Fe(i),
      ne = ee.split(/\s+/);
    if (ne.every(yt)) {
      let e = [];
      for (let t of ne) {
        if (Ee.has(t)) continue;
        let r = t === `%` ? U : _t([t], n);
        r && (e.push(r), (U = r));
      }
      for (let t = 0; t < te; t++) for (let t of e) gt(t);
      return;
    }
    (ot++, (st ||= n));
  }),
    J(),
    ot &&
      p(
        st,
        ae(
          ot,
          `{n} line of words or notes was skipped. Only chords, bars and patterns play.`,
          `{n} lines of words or notes were skipped. Only chords, bars and patterns play.`,
        ),
      ),
    !I.length && !o.length && f(0, v(`No bars yet. Add a line like | G | C | D | G |`)));
  let bt = null;
  if (L.some((e) => e === F) || !L.some((e) => e !== null)) {
    ((bt = { kind: `strum`, id: `${n}:default` }),
      M.push(l(bt.id, `Everyday strum`, xe[g], k ? 3 : 2, O)));
    for (let e = 0; e < L.length; e++) L[e] === F && (L[e] = bt);
    for (let e of z) e.pattern === F && (e.pattern = bt);
  }
  let xt = L.find((e) => e !== null) ?? bt,
    St = [],
    Ct = [],
    Y = [],
    wt = (e, t, n) =>
      f(
        e,
        n === `ragged`
          ? v(`Every bar of the {what} needs the same number of steps.`, { what: t })
          : n === `grid`
            ? v(`The {what} fits no grid of {meter}: use {hint}.`, {
                what: t,
                meter: g,
                hint: Ne(O, k),
              })
            : v(`The {what} has a step we can't read: "{step}".`, { what: t, step: n }),
      ),
    Tt = (e, t, n) => {
      n !== I.length &&
        p(
          e,
          v(`The {what} is {n} bars, the song {bars}. It plays over and over.`, {
            what: t,
            n,
            bars: I.length,
          }),
        );
    },
    Et = de;
  if (Et) {
    let e = tt(Et.text, O, k);
    `error` in e
      ? wt(Et.line, v(`bass line`), e.error)
      : ((S = `${n}:bass`),
        St.push({
          id: S,
          name: `Song bass`,
          stepsPerBeat: e.ok.spb,
          beatsPerBar: O,
          bars: e.ok.bars,
          steps: e.ok.steps,
          riff: !0,
          tieAcrossBars: !0,
        }),
        Tt(Et.line, v(`bass line`), e.ok.bars));
  }
  let Dt;
  if (w.length) {
    let e = nt(w, O, k);
    `error` in e
      ? wt(w[0].line, v(`drum part`), e.error)
      : ((Dt = `${n}:drums`),
        Ct.push({
          id: Dt,
          name: `Song drums`,
          kit: `rock`,
          meter: { beats: D.beats, unit: D.unit },
          stepsPerBeat: e.ok.spb,
          bars: e.ok.bars,
          tracks: e.ok.tracks,
          defaultBpm: h,
        }),
        Tt(w[0].line, v(`drum part`), e.ok.bars));
  }
  let X = fe;
  if (X) {
    let e = X.text
      .split(`|`)
      .map((e) => e.trim())
      .filter(Boolean)
      .map((e) => e.split(/\s+/));
    if (k) f(X.line, v(`The strings part is for songs in 2/4, 3/4 and 4/4.`));
    else if (!e.length || e.some((e) => e.length !== O * 4))
      f(X.line, v(`Every bar of the strings part needs {n} steps.`, { n: O * 4 }));
    else
      try {
        (Y.push({
          id: `${n}:strings`,
          name: `Song strings`,
          steps: ee(e.flat().join(` `)),
          absolute: !0,
        }),
          Tt(X.line, v(`strings part`), e.length));
      } catch {
        f(
          X.line,
          v(
            `The strings part has a note we cannot read. Write notes like C4, F#3 or Bb2, joined by + for a chord.`,
          ),
        );
      }
  }
  let Ot = pe,
    kt = Ot ? rt(Ot.text, I.length, h) : null,
    At =
      ie ??
      Ie(
        I.flatMap((e) => e.split(` `).map((e) => e.replace(/@\d+$/, ``))),
        A,
      ) ??
      `G`,
    jt = {
      id: n,
      name: re.trim() || `Untitled song`,
      bars: I,
      song: {
        key: At,
        bpm: h,
        pattern: xt,
        drums: x === void 0 ? (Se[g] ?? null) : x,
        heldTops: !1,
        capo: _,
        ...(b ? { tuning: b } : {}),
        voicings: A,
        barPatterns: L,
        barPatternStart: R,
        ...(S === void 0 ? {} : { bass: S }),
      },
    },
    Z = C.get(1);
  for (let [e, t] of G)
    C.has(e) ||
      p(
        t.line,
        v(`Guitar part {n} has notes but no {x_guitar: {n} | ...} line, so it isn't played.`, {
          n: e,
        }),
      );
  let Mt = [...G.keys()]
      .filter((e) => C.has(e) && G.get(e).pats.some((e) => e))
      .sort((e, t) => e - t),
    Q = jt.song;
  if (
    (Dt && (Q.drumPart = Dt),
    !Y.length && T.strings === 0
      ? (Q.strings = { off: !0 })
      : (Y.length || T.strings !== void 0) &&
        (Q.strings = {
          ...(Y.length ? { part: Y[0].id } : {}),
          ...(T.strings === void 0 ? {} : { volume: T.strings }),
        }),
    T.bass !== void 0 && (Q.bassVolume = T.bass),
    T.drums !== void 0 && (Q.drumVolume = T.drums),
    le && (Q.band = !0),
    kt && (Q.barBpm = kt),
    ue && (Q.wah = ue),
    Z)
  ) {
    ((Q.instrument = Z.instrument),
      Z.amp && (Q.preset = Z.amp),
      Z.model && (Q.guitar = Z.model),
      Object.assign(Q, Le(Z)),
      Z.pan && (Q.pan = Z.pan));
    let e = Je(Z);
    e && (Q.delay = e);
  }
  let Nt = new Map(),
    Pt = (e, t) => {
      if (t?.db && Ge(t))
        for (let n of e?.barPatterns ?? []) n?.kind === `pick` && Nt.set(n.id, t.db);
    };
  Pt(Q, Z);
  let $ = [];
  if (Mt.length) {
    let e = (e) => (e === 1 ? n : `${n}:g${e}`),
      r = [1, ...Mt];
    ((Q.group = n), (Q.partners = Mt.map(e)), Z?.name && (Q.partName = Z.name));
    let i = _ + it(b);
    for (let n of Mt) {
      let a = C.get(n),
        o = G.get(n),
        s = a.capo ?? 0,
        c = i - (s + it(a.tuning)),
        l = c ? Re(At, c) : At,
        u = I.map((e) => at(e, c, ze(l))),
        d = {};
      for (let e of u)
        for (let n of e.split(` `)) {
          let e = n.replace(/@\d+$/, ``),
            r = d[e] ? null : y(e);
          if (!r) continue;
          let i = oe(r, { tuning: a.tuning ?? t });
          d[e] = {
            root: r.root,
            quality: i.quality,
            frets: i.frets,
            fingers: i.fingers,
            ...(i.barre ? { barre: i.barre } : {}),
            ...(i.bass ? { bass: i.bass } : {}),
          };
        }
      ($.push({
        id: e(n),
        name: jt.name,
        bars: u,
        song: {
          ...Q,
          key: l,
          pattern: o.pats.find((e) => !!e),
          capo: s,
          tuning: a.tuning,
          voicings: d,
          barPatterns: I.map((e, t) => o.pats[t] ?? null),
          barPatternStart: I.map((e, t) => o.starts[t] ?? 0),
          instrument: a.instrument,
          preset: a.amp,
          guitar: a.model,
          amp: void 0,
          eq: void 0,
          reverb: void 0,
          rig: void 0,
          ...Le(a),
          wah: void 0,
          pan: a.pan,
          delay: Je(a),
          level: a.level,
          partners: r.filter((e) => e !== n).map(e),
          partName: a.name || void 0,
          hidden: !0,
        },
      }),
        Pt($[$.length - 1].song, a));
    }
  }
  return {
    progression: jt,
    strums: M,
    picks: Nt.size
      ? N.map((e) =>
          Nt.has(e.id)
            ? {
                ...e,
                sections: (e.sections?.length ? e.sections : [{ from: 0 }]).map((t) => ({
                  ...t,
                  levelDb: (t.levelDb ?? 0) + Nt.get(e.id),
                })),
              }
            : e,
        )
      : N,
    basses: St,
    drums: Ct,
    strings: Y,
    ...($.length ? { extra: $ } : {}),
    errors: o,
    warnings: s,
    sections: z,
    meter: D,
    chords: Be,
  };
}
var k = 7;
function Re(e, t) {
  let { tonic: n, minor: r } = ie(e),
    i = p(n + t);
  return (r ? g : h).find((e) => m(r ? e.slice(0, -1) : e) === i) ?? e;
}
var ze = (e) => ie(e).preferFlats;
function A(e, t, n) {
  let r = /^([A-G])([#b]?)(.*?)(?:\/([A-G])([#b]?))?$/.exec(
    e.replace(/♭/g, `b`).replace(/♯/g, `#`),
  );
  if (!r || !(y(e) ?? b(e))) return null;
  let i = (e) => ne(p(m(e) + t), n);
  return i(r[1] + r[2]) + r[3] + (r[4] ? `/` + i(r[4] + r[5]) : ``);
}
function Be(e, t, n) {
  let r = 0,
    i = [];
  for (let a of e.split(`
`)) {
    let e = a.trim(),
      o = E(e);
    if (o) {
      o.name === `define` ? r++ : i.push(a);
      continue;
    }
    let s = /^\[([^\]]+)\]\s*:?$/.exec(e);
    if ((s && !A(s[1].trim(), 0, !1)) || me(a) || e.startsWith(`#`)) {
      i.push(a);
      continue;
    }
    if (e.includes(`[`)) {
      i.push(
        a.replace(/\[([^\]\s]+)\]/g, (e, r) => {
          let i = A(r, t, n);
          return i ? `[${i}]` : e;
        }),
      );
      continue;
    }
    i.push(
      a.replace(/(^|[\s|])([^\s|]+)(?=$|[\s|])/g, (e, r, i) => {
        let a = A(i, t, n);
        return a ? r + a : e;
      }),
    );
  }
  return {
    body: i.join(`
`),
    dropped: r,
  };
}
function j(e) {
  let t = y(e) ?? b(e);
  if (!t) return !1;
  try {
    let e = oe(t),
      n = e.frets.filter((e) => e !== null && e > 0);
    return e.frets.some((e) => e === 0) && (!n.length || Math.max(...n) <= 4);
  } catch {
    return !1;
  }
}
function Ve(e, t, n) {
  let r = [...new Set(e)];
  if (!r.length) return null;
  let i = (e, t) => r.filter((n) => j(A(n, -e, t) ?? n)).length,
    a = i(0, ze(t));
  if (a === r.length) return null;
  let o = null;
  for (let e = 1; n + e <= k; e++) {
    let r = Re(t, -e),
      s = i(e, ze(r));
    s > (o?.open ?? a) && (o = { semis: e, capo: n + e, shapes: r, open: s, openNow: a });
  }
  return o;
}
var He = new Set([
    `kick`,
    `snare`,
    `rim`,
    `hatClosed`,
    `hatOpen`,
    `hatPedal`,
    `ride`,
    `crash`,
    `tomHigh`,
    `tomLow`,
    `shaker`,
  ]),
  M = (e, t, n) => Math.max(t, Math.min(n, e));
function Ue(e, t) {
  let n = e.split(`|`).map((e) => e.trim()),
    r = Number(n[0]);
  if (!Number.isInteger(r) || r < 1 || r > 4) return null;
  let i = { n: r, name: n[1] ?? ``, instrument: `acoustic` };
  for (let e of n.slice(2)) {
    let n = /^(\S+)(?:\s+(.+))?$/.exec(e);
    if (!n) continue;
    let [, r, a] = n;
    if (a === void 0) {
      let e = r.toLowerCase();
      e === `acoustic` || e === `nylon` || e === `electric`
        ? (i.instrument = e)
        : (e === `pick` || e === `fingers`) && (i.technique = e);
      continue;
    }
    let o = Number(a),
      s = a
        .split(/[\s,]+/)
        .filter(Boolean)
        .map(Number),
      c = (e) => s.length === e && s.every(Number.isFinite);
    if (r === `amp`) i.amp = a;
    else if (r === `model`) i.model = a;
    else if (r === `tone`) i.tone = a.toLowerCase();
    else if (r === `neck` && a.toLowerCase() === `played`) i.neck = `played`;
    else if (r === `capo` && Number.isInteger(o) && o >= 0 && o <= 12) i.capo = o;
    else if (r === `level` && Number.isFinite(o)) i.level = M(o, 0, 1.25);
    else if (r === `pan` && Number.isFinite(o)) i.pan = M(o, -1, 1);
    else if (r === `delay` && Number.isFinite(s[0]) && s.length <= 3 && s.every(Number.isFinite))
      ((i.delay = M(s[0], 0, 1)),
        s.length > 1 && (i.delayMs = M(s[1], 20, 2e3)),
        s.length > 2 && (i.delayRepeats = M(s[2], 0, 0.9)));
    else if (r === `knobs` && c(3))
      i.knobs = { gain: M(s[0], 0, 1), tone: M(s[1], 0, 1), level: M(s[2], 0, 1) };
    else if (r === `eq` && c(3))
      i.eq = { low: M(s[0], -12, 12), mid: M(s[1], -12, 12), high: M(s[2], -12, 12) };
    else if (r === `reverb`) {
      let [e, t] = a.split(/[\s,]+/);
      Number.isFinite(Number(e)) &&
        (t === `room` || t === `hall`) &&
        (i.reverb = { mix: M(Number(e), 0, 1), type: t });
    } else if (r === `db` && Number.isFinite(o)) i.db = M(o, -24, 12);
    else if (r === `tuning`) {
      let e = t(a);
      e && (i.tuning = e);
    }
  }
  return i;
}
var N = { 'clean-electric': null, crunch: 0.2, 'classic-rock': 0.35 },
  We = new Set([`clean-electric`, `ambient`]);
function Ge(e) {
  return e.instrument === `electric` && !!e.amp && !We.has(e.amp);
}
function Ke(e) {
  let [t = ``, ...n] = e.split(`|`).map((e) => e.trim()),
    r = t.toLowerCase() === `clean` ? `clean-electric` : t.toLowerCase();
  if (!Object.hasOwn(N, r)) return null;
  let i = 0;
  for (let e of n) {
    let t = /^step\s+(\d+)$/i.exec(e);
    t && Number(t[1]) >= 1 && (i = Number(t[1]) - 1);
  }
  return { amp: r, step: i };
}
function qe(e, t, n) {
  if (e === t) return 0;
  let r = (e) => (e !== void 0 && Object.hasOwn(N, e) ? N[e] : void 0),
    i = r(t),
    a = i == null ? i : (n ?? i),
    o = r(e);
  return a == null
    ? o === null
      ? 0
      : null
    : o == null
      ? Math.round((-1 - Math.max(0, a - N[`classic-rock`])) * 100) / 100
      : Math.round((o - a) * 100) / 100;
}
var P = { mix: 0.1, timeMs: 350, feedback: 0.25 };
function Je(e) {
  if (e.instrument === `electric`)
    return {
      mix: e.delay ?? P.mix,
      timeMs: e.delayMs ?? P.timeMs,
      feedback: e.delayRepeats ?? P.feedback,
    };
}
function Ye(e) {
  let t = e.split(`|`).map((e) => e.trim()),
    n = (t[0] ?? ``)
      .split(/[\s,]+/)
      .filter(Boolean)
      .map((e) => e.split(`-`).map(Number));
  if (!n.length || !n.every((e) => e.length <= 2 && e.every((e) => Number.isInteger(e) && e >= 1)))
    return null;
  let r = { bars: n.map(([e, t = e]) => [e, Math.max(e, t)]) };
  for (let e of t.slice(1)) {
    let t = /^(\S+)\s+(.+)$/.exec(e);
    if (!t) continue;
    let [, n, i] = t,
      a = Number(i);
    if (n === `follow` && Number.isInteger(a) && a >= 2 && a <= 4) r.follow = a;
    else if ((n === `sweep` || n === `back`) && Number.isFinite(a)) r[n] = M(a, 0.05, 8);
    else if ((n === `rest` || n === `lo` || n === `hi`) && Number.isFinite(a)) r[n] = M(a, 0.01, 1);
    else if (n === `rate` && Number.isFinite(a)) r.rate = M(a, 0.125, 8);
    else if (n === `focus` && Number.isFinite(a)) r.focus = M(a, 0, 12);
    else if (n === `hold`) {
      let e = i
        .split(/[\s,]+/)
        .map((e) => /^(\d+)(?:-(\d+))?:(\d*\.?\d+)$/.exec(e))
        .filter((e) => !!e)
        .map((e) => [
          Number(e[1]),
          Math.max(Number(e[1]), Number(e[2] ?? e[1])),
          M(Number(e[3]), 0, 1),
        ]);
      e.length && (r.hold = e);
    } else if (n === `level`) {
      let e = i
        .split(/[\s,]+/)
        .map((e) => e.split(`:`).map(Number))
        .filter((e) => e.length === 2 && e.every(Number.isFinite));
      e.length &&
        (r.level = e.map(([e, t]) => [M(e, 0, 1), M(t, -12, 12)]).sort((e, t) => e[0] - t[0]));
    }
  }
  return r;
}
var Xe = (e) =>
  e
    .split(`|`)
    .map((e) => e.trim())
    .filter(Boolean);
function Ze(e, t, n) {
  let r = e / t;
  return n ? (r === 3 || r === 6 ? r : null) : r === 2 || r === 3 || r === 4 || r === 6 ? r : null;
}
function Qe(e, t, n) {
  let r = e / t;
  return n ? (r === 3 || r === 6 || r === 12 ? r : null) : r === 8 || r === 12 ? r : Ze(e, t, n);
}
function $e(e, t, n) {
  let r = e.map((e) =>
    e
      .split(`,`)
      .map((e) => e.trim())
      .map((e) => (e === `` ? `-` : e)),
  );
  if (!r.length) return { error: `grid` };
  let i = r[0].length;
  if (r.some((e) => e.length !== i)) return { error: `ragged` };
  let a = Qe(i, t, n);
  if (!a) return { error: `grid` };
  let o = r.flat();
  for (let e of o)
    try {
      u(e);
    } catch {
      return { error: e };
    }
  return { ok: { steps: o, spb: a, bars: r.length } };
}
var et = (e) => e.some((e) => /:\d*(?:p?[bBq]\d+(?:\.5)?)?[hp]?(?:vg|[vV])!?(?:[>~]|\s|$)/.test(e));
function tt(e, t, n) {
  let r = Xe(e).map((e) => e.split(/\s+/));
  if (!r.length) return { error: `grid` };
  let i = r[0].length;
  if (r.some((e) => e.length !== i)) return { error: `ragged` };
  let a = Ze(i, t, n);
  if (!a) return { error: `grid` };
  let o = r.flat();
  for (let e of o)
    try {
      fe(e);
    } catch {
      return { error: e };
    }
  return { ok: { steps: o, spb: a, bars: r.length } };
}
function nt(e, t, n) {
  let r = {},
    i = -1,
    a = -1;
  for (let t of e) {
    let e = Xe(t.text).map((e) => e.replace(/\s+/g, ``));
    if (!e.length || e.some((e) => !/^[xXg.]+$/.test(e))) return { error: t.voice };
    if (
      (i < 0 && ((i = e[0].length), (a = e.length)),
      e.length !== a || e.some((e) => e.length !== i))
    )
      return { error: `ragged` };
    r[t.voice] = e.join(``);
  }
  let o = i > 0 ? Ze(i, t, n) : null;
  return o ? { ok: { tracks: r, spb: o, bars: a } } : { error: `grid` };
}
function rt(e, t, n) {
  let r = [];
  for (let t of e.trim().split(/\s+/)) {
    let e = /^(\d+):(\d+(?:\.\d+)?)$/.exec(t);
    e && Number(e[1]) >= 1 && Number(e[2]) > 0 && r.push([Number(e[1]) - 1, Number(e[2])]);
  }
  if (!r.length) return null;
  if ((r.sort((e, t) => e[0] - t[0]), r[0][0] === 0)) {
    let e = n / r[0][1];
    for (let t of r) t[1] = Math.round(t[1] * e * 100) / 100;
  }
  let i = [],
    a = n,
    o = 0;
  for (let e = 0; e < t; e++) {
    for (; o < r.length && r[o][0] <= e;) a = r[o++][1];
    i.push(a);
  }
  return i.some((e) => e !== n) ? i : null;
}
function it(e) {
  if (!e) return 0;
  let n = e[0] - t[0];
  return e.every((e, r) => e - t[r] === n) ? n : 0;
}
function at(e, t, n) {
  return t
    ? e
        .split(` `)
        .map((e) => {
          let r = /^(.*?)(@\d+)?$/.exec(e);
          return (A(r[1], t, n) ?? r[1]) + (r[2] ?? ``);
        })
        .join(` `)
    : e;
}
var F = `songs-v1`,
  I = null,
  L = () => (I ??= de(`guitarru-songs`, `songs`)),
  R = Promise.resolve();
function z(e) {
  let t = e;
  return (
    !!t &&
    typeof t.id == `string` &&
    t.id.startsWith(`user:`) &&
    typeof t.source == `string` &&
    typeof t.title == `string`
  );
}
function B(n, r) {
  let i = o(r.progression.id)?.song;
  s(r);
  let a = r.progression.song;
  i &&
    n.progression.peek() === r.progression.id &&
    e(() => {
      (i.key !== a.key && (n.musicalKey.value = a.key),
        i.bpm !== a.bpm && (n.bpm.value = a.bpm),
        (i.capo ?? 0) !== (a.capo ?? 0) && (n.capo.value = a.capo ?? 0),
        i.drums !== a.drums && (n.drumStyle.value = a.drums),
        i.bass !== a.bass && (n.bassPattern.value = a.bass ?? null),
        String(i.tuning) !== String(a.tuning) && (n.tuning.value = a.tuning ?? t),
        i.heldTops !== a.heldTops && (n.heldTops.value = a.heldTops),
        (n.sessionDefaults.value = {
          key: a.key,
          bpm: a.bpm,
          capo: a.capo ?? 0,
          tuning: a.tuning ?? t,
          drums: a.drums,
          bass: a.bass ?? null,
          heldTops: a.heldTops,
          guitar: !0,
        }));
    });
}
async function V(e) {
  try {
    await le(F, e, L());
  } catch {}
}
async function H(e) {
  try {
    let t = await ue(F, L()),
      n = Array.isArray(t) ? t.filter(z) : [],
      r = [
        ...e.userSongs.peek(),
        ...n.filter((t) => !e.userSongs.peek().some((e) => e.id === t.id)),
      ];
    for (let t of r) B(e, O(t.source, t.id));
    e.userSongs.value = r;
  } catch {}
  n();
}
function U(e, t, n) {
  let r = n ?? S(),
    i = O(t, r),
    a = Date.now(),
    o = e.userSongs.peek().find((e) => e.id === r),
    s = { id: r, title: i.progression.name, source: t, created: o?.created ?? a, updated: a };
  return (
    B(e, i),
    (e.userSongs.value = [s, ...e.userSongs.peek().filter((e) => e.id !== r)]),
    (R = V(e.userSongs.peek())),
    s
  );
}
function ot(e, t) {
  let n = e.progression.peek();
  ((n === t || n?.startsWith(`${t}:g`)) &&
    ((e.playRequested.value = !1), (e.progression.value = null)),
    i(t),
    (e.userSongs.value = e.userSongs.peek().filter((e) => e.id !== t)),
    (R = V(e.userSongs.peek())));
}
function st(e, t) {
  let n = O(t, C);
  return (B(e, n), n);
}
export {
  C as DRAFT_ID,
  Be as a,
  Ce as c,
  Pe as d,
  ot as deleteUserSong,
  Oe as f,
  me as g,
  ye as h,
  Ve as i,
  O as l,
  H as loadUserSongs,
  Fe as m,
  it as n,
  Re as o,
  ke as p,
  ze as r,
  st as registerDraft,
  we as s,
  U as saveUserSong,
  at as t,
  E as u,
  R as userSongsPersisted,
};
