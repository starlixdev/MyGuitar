const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      'assets/gp-Dj_Ivlhx.js',
      'assets/music-B3Lp4KF_.js',
      'assets/catalog-CrWjazFb.js',
      'assets/rolldown-runtime-DK3Fl9T5.js',
      'assets/msg-Dfvzj6n2.js',
      'assets/notes-B0u1JHH8.js',
      'assets/i18n-S-B_ADX3.js',
      'assets/signals-CSqnLZAQ.js',
      'assets/analytics-BOt-bZiq.js',
      'assets/early-F-7VY4IS.js',
      'assets/chordSymbol-BUnYjfCz.js',
      'assets/levels-D14XIcuv.js',
      'assets/identify-BLdjMSMs.js',
      'assets/keys-BmcoUeIG.js',
      'assets/library-C_Gm9zW1.js',
      'assets/keySpellings-MW2UXGVx.js',
      'assets/timing-vFlwY-Gk.js',
      'assets/format-VBfQu45A.js',
      'assets/dist-Cm-Jdib2.js',
      'assets/bass-NOeVxJKt.js',
    ]),
) => i.map((i) => d[i]);
import { t as e } from './msg-Dfvzj6n2.js';
import { n as t } from './music-B3Lp4KF_.js';
import { c as n, o as r, s as i } from './analytics-BOt-bZiq.js';
import { N as a, W as o, a as s, h as c, o as l, s as u, u as d } from './catalog-CrWjazFb.js';
import './notes-B0u1JHH8.js';
import { f, u as p } from './i18n-S-B_ADX3.js';
import { i as m, l as h, n as g, s as _ } from './chordSymbol-BUnYjfCz.js';
import { n as v } from './timing-vFlwY-Gk.js';
import { t as ee } from './format-VBfQu45A.js';
import {
  c as y,
  d as te,
  f as b,
  g as x,
  l as ne,
  m as S,
  p as re,
  s as ie,
  saveUserSong as ae,
  u as C,
} from './library-C_Gm9zW1.js';
import { f as oe, i as w, l as T, m as E, u as se } from './songs-Csvbjxbc.js';
var ce = 8388608,
  D =
    /^(intro|verse|pre[- ]?chorus|chorus|refrain|bridge|outro|solo|interlude|instrumental|hook|coda|ending|break|riff|tag)\b[^:]{0,20}:?$/i,
  O = /^(\||\|\||-+|x\d+|\d+x|\(x\s*\d+\)|\(\d+\s*x\)|%|N\.?C\.?|\.|\/)$/i,
  k = /^(?:[1-9]|&|\+|e|a|and)(?:\s+(?:[1-9]|&|\+|e|a|and))*$/i,
  A = /^page\s+\d+\s*\/\s*\d+$/i,
  le = (e) => (/^\(.*\)$/.test(e) ? e.slice(1, -1) : e);
function j(e, t) {
  let n = le(e);
  if (!/^[A-H]/.test(n)) return null;
  let r = h(n) ?? h(n.replace(/[()]/g, ``));
  if (r) return (r.kind in m && t?.set(n, r.root + g[m[r.kind]] + (r.bass ? `/` + r.bass : ``)), n);
  let i = _(n);
  return i ? (t?.set(n, i.name), i.name) : null;
}
var M = (e) => {
  if (x(e)) return !1;
  let t = e
    .trim()
    .split(/\s+/)
    .filter((e) => e && !O.test(e));
  if (!t.length) return !1;
  let n = t.filter((e) => j(e) !== null).length;
  return n > 0 && n * 4 >= t.length * 3;
};
function ue(e) {
  let t = e.split(/\r?\n/);
  if (
    t.some((e) => /^\s*\{\s*(title|t|start_of_|so[cvbt]\b|define|key|tempo|x_)/i.test(e)) ||
    t.some((e) => /\[[A-G][^\]\s]{0,8}\][^\s[]/.test(e) && !/\[\/?ch\]/.test(e))
  )
    return `chordpro`;
  let n = t.filter(x).length,
    r = t.filter(M).length;
  return n >= 6 && n > r * 2 ? `tab` : `chords`;
}
function de(e) {
  let t = e.trim().replace(/\s*\(.*\)\s*$/, ``);
  if (!/^[DUdux\s-]+$/.test(t)) return null;
  let n = t.replace(/ /g, `-`);
  if ([8, 16, 6, 12].includes(n.length)) return n;
  let r = t.replace(/\s+/g, ``);
  return [8, 16, 6, 12].includes(r.length) ? r : null;
}
function fe(e) {
  let t = [];
  for (let n of [`title`, `artist`, `key`, `tempo`, `time`, `capo`, `x_tuning`]) {
    let r = e.get(n);
    r && t.push(`{${n}: ${r}}`);
  }
  return t;
}
function pe(e, t) {
  let n = /^(.+?)\s+(?:chords|tabs?|ukulele chords|guitar pro)\s+by\s+(.+)$/i.exec(e.trim());
  return n ? (t.set(`title`, n[1].trim()), t.set(`artist`, n[2].trim()), !0) : !1;
}
function me(e, n, r) {
  let i = e.trim(),
    a;
  if (
    (a = /^capo\s*:?\s*(?:on\s*)?(\d{1,2})(?:st|nd|rd|th)?(?:\s*fret)?/i.exec(i)) ||
    (a = /^capo\s*:?\s*no capo/i.exec(i))
  )
    return (a[1] && n.set(`capo`, a[1]), !0);
  if ((a = /^key\s*:\s*(\S+(?:\s+minor)?)/i.exec(i))) {
    let e = b(a[1]);
    return (e && n.set(`key`, e), !0);
  }
  if ((a = /^tuning\s*:\s*(.+)$/i.exec(i))) {
    let e = a[1].trim();
    if (/half\s*step\s*down|eb\s*tuning|e♭/i.test(e)) n.set(`x_tuning`, `Eb Ab Db Gb Bb Eb`);
    else if (/drop\s*d/i.test(e)) n.set(`x_tuning`, `D A D G B E`);
    else if (!/standard/i.test(e)) {
      let i = e.replace(/\(.*?\)/g, ``).trim(),
        a = re(i);
      if (a && a.every((e, n) => e === t[n])) return !0;
      a
        ? n.set(`x_tuning`, i.split(/\s+/).length === 6 ? i : i.match(/[A-Ga-g][#b]?/g).join(` `))
        : r.push(
            p(`Tuning "{tuning}" wasn't understood, so the song plays in standard tuning.`, {
              tuning: e,
            }),
          );
    }
    return !0;
  }
  if ((a = /^(?:tempo|bpm)\s*:?\s*(\d{2,3})|(\d{2,3})\s*bpm\b/i.exec(i)))
    return (n.set(`tempo`, a[1] ?? a[2]), !0);
  if ((a = /^(?:time(?: signature)?)\s*:?\s*(\d{1,2}\/\d)/i.exec(i)))
    return (n.set(`time`, a[1]), !0);
  if ((a = /^strum(?:ming)?(?:\s+pattern)?\s*:?\s*(.*)$/i.exec(i))) {
    if (!a[1].trim()) return !0;
    let e = de(a[1]);
    return (
      e
        ? n.set(`strum`, e)
        : r.push(
            p(`The strumming note "{note}" wasn't understood. Pick a pattern from the list.`, {
              note: a[1].trim(),
            }),
          ),
      !0
    );
  }
  return /^(difficulty|author|tabbed by|standard tuning|description)\b/i.test(i);
}
function N(e) {
  return /chorus|refrain/i.test(e) && !/pre/i.test(e)
    ? `{start_of_chorus: ${e}}`
    : /verse/i.test(e)
      ? `{start_of_verse: ${e}}`
      : /bridge/i.test(e)
        ? `{start_of_bridge: ${e}}`
        : `{start_of_part: ${e}}`;
}
var P = (e) => e.replace(/^\{start_of_(\w+).*$/, `{end_of_$1}`),
  F = new Map();
function I(e) {
  let { text: t, times: n } = S(e.trim());
  if (t.includes(`|`))
    return e
      .trim()
      .split(/(\s+|\|)/)
      .map((e) => (/^\(?[A-H]/.test(e) ? (j(e, F) ?? e) : e))
      .join(``);
  let r = t
    .split(/\s+/)
    .flatMap((e) => (/^N\.?C\.?$/i.test(e) ? [e] : [j(e, F)].filter((e) => e !== null)));
  return r.length ? `| ${r.join(` | `)} |${n > 1 ? ` x${n}` : ``}` : ``;
}
var L = 2,
  R = 0;
function z(e, t, n = !0, r = 1) {
  let i = e.length;
  if (!i) return ``;
  let a = (i > 4 ? 4 : L) * 2;
  i > a && (a = i + (i % 2));
  let o = e[0].at,
    s = Math.max(1, t - o),
    c = e.map((e, t) => (t === 0 ? 0 : Math.round(((e.at - o) / s) * a)));
  for (let e = 1; e < i; e++) c[e] = Math.min(c[e], a - (i - e));
  for (let e = 1; e < i; e++) c[e] = Math.max(c[e], c[e - 1] + 1);
  let l = [];
  e.forEach((e, t) => {
    for (let n = c[t]; n < (c[t + 1] ?? a); n++) l.push(e.name);
  });
  let u = [];
  for (let e = 0; e < a / 2; e++) {
    let [t, r] = [l[2 * e], l[2 * e + 1]];
    u.push(t === r ? t : n ? `${t} . ${r} .` : `${t} ${r}`);
  }
  return (R++, `| ${u.join(` | `)} |${r > 1 ? ` x${r}` : ``}`);
}
function he(e) {
  let t = [];
  for (let n of e.matchAll(/\S+/g)) {
    let e = n[0];
    if (/^N\.?C\.?$/i.test(e)) t.push({ name: e, at: n.index });
    else if (!O.test(e)) {
      let r = j(e, F);
      r && t.push({ name: r, at: n.index });
    }
  }
  return t;
}
function ge(e) {
  let t = e?.trim();
  return !t ||
    x(e) ||
    M(t) ||
    t.startsWith(`{`) ||
    t.startsWith(`#`) ||
    /^\[[^\]]*\]\s*:?$/.test(t) ||
    D.test(t) ||
    k.test(t) ||
    A.test(t)
    ? !1
    : !/^(capo|key|tuning|tempo|bpm|time|strum)/i.test(t);
}
function _e(e, t, n) {
  let { text: r, times: i } = S(e.trimEnd());
  if (r.includes(`|`) || !ge(t)) return I(e);
  let a = he(r);
  if (!a.length) return ``;
  let o = a[a.length - 1];
  return z(a, Math.max(t.replace(/\t/g, `    `).trimEnd().length, o.at + o.name.length), n, i);
}
function ve(e, t) {
  let n = new Map(),
    r = [],
    i = 0,
    a = null,
    o = [],
    s = !1,
    c = () => {
      o.length && (r.push(`{start_of_tab}`, ...o, `{end_of_tab}`), (o = []));
    },
    l = e
      .replace(/\[\/?ch\]/g, ``)
      .replace(/\[\/?tab\]/g, ``)
      .split(/\r?\n/);
  for (let [e, u] of l.entries()) {
    let d = u.replace(/\t/g, `    `).replace(/\s+$/, ``),
      f = d.trim();
    if (x(d)) {
      o.push(d);
      continue;
    }
    if ((c(), !f || (!n.has(`title`) && pe(f, n)))) continue;
    if (/^chords\s*:?$/i.test(f)) {
      s = !0;
      continue;
    }
    if ((s && h(f)) || ((s = !1), k.test(f) || A.test(f)) || me(f, n, t)) continue;
    let p = /^\[([^\]]+)\]\s*:?$/.exec(f) ?? (D.test(f) ? [f, f.replace(/:$/, ``)] : null);
    if (p && !h(p[1].trim())) {
      (a && r.push(P(a), ``), (a = N(p[1].trim())), r.push(a));
      continue;
    }
    let m = /^([A-Za-z][\w -]{1,20}):\s+(.+)$/.exec(f);
    if (m && D.test(m[1]) && M(m[2])) {
      (a && r.push(P(a), ``), (a = N(m[1].trim())), r.push(a, I(m[2])));
      continue;
    }
    if (M(f)) {
      let t = _e(d, l[e + 1], (n.get(`time`) ?? `4/4`) === `4/4`);
      t && r.push(t);
      continue;
    }
    i++;
  }
  return (c(), a && r.push(P(a)), { body: r, meta: n, dropped: i });
}
function ye(e) {
  let t = [],
    n = 0;
  for (let r of e.matchAll(/\[([^\]]*)\]/g)) {
    let e = r[1].trim(),
      i = /^N\.?C\.?$/i.test(e) ? e : j(e, F);
    (i && t.push({ name: i, at: r.index - n }), (n += r[0].length));
  }
  let r = e.replace(/\[[^\]]*\]/g, ``);
  if (!t.length || !r.trim()) return null;
  let i = t[t.length - 1];
  return { chords: t, width: Math.max(r.trimEnd().length, i.at + i.name.length) };
}
function be(e) {
  let t = /\{\s*time\s*:?\s*([^}]*)\}/i.exec(e)?.[1]?.replace(/\s/g, ``),
    n = !t || t === `4/4`,
    r = [],
    i = 0,
    a = !1;
  for (let t of e.split(/\r?\n/)) {
    let e = t.trim(),
      o = C(e);
    if (o) {
      ((o.name === `start_of_tab` || o.name === `sot`) && (a = !0),
        (o.name === `end_of_tab` || o.name === `eot`) && (a = !1),
        [
          `comment`,
          `c`,
          `ci`,
          `cb`,
          `comment_italic`,
          `comment_box`,
          `highlight`,
          `start_of_textblock`,
          `end_of_textblock`,
        ].includes(o.name) || r.push(e));
      continue;
    }
    if (a || x(t) || e.includes(`|`) || !e || e.startsWith(`#`)) {
      r.push(a || x(t) ? t.replace(/\s+$/, ``) : e);
      continue;
    }
    let s = te(e).flatMap((e) =>
      /^N\.?C\.?$/i.test(e) ? [e] : [j(e, F)].filter((e) => e !== null),
    );
    if (s.length) {
      let t = ye(e);
      (r.push(t ? z(t.chords, t.width, n) : `| ${s.join(` | `)} |`),
        e.replace(/\[[^\]]*\]/g, ``).trim() && i++);
    } else M(e) ? r.push(I(e)) : i++;
  }
  return { body: r, dropped: i };
}
function xe(e) {
  let t = ue(e),
    n = [];
  ((F = new Map()), (R = 0));
  let r, i;
  if (t === `chordpro`) {
    let t = be(e);
    ((r = t.body),
      (i = t.dropped),
      r.some((e) => /^\{\s*(title|t)\s*[:\s]/.test(e)) || r.unshift(`{title: Pasted song}`));
  } else {
    let t = ve(e, n),
      a = t.meta;
    a.has(`title`) || a.set(`title`, `Pasted song`);
    let o = a.get(`strum`);
    ((r = [...fe(a), ...(o ? [`{x_strum: ${o}}`] : []), ``, ...t.body]), (i = t.dropped));
  }
  let a =
    r
      .join(
        `
`,
      )
      .replace(
        /\n{3,}/g,
        `

`,
      )
      .trim() +
    `
`;
  if (
    (i && n.unshift(f(i, `Left out {n} line of words.`, `Left out {n} lines of words.`)), F.size)
  ) {
    let e = [...F].map(([e, t]) => `${e} -> ${t}`).join(`, `);
    n.push(
      f(
        F.size,
        `{n} chord simplified: {list}. Add a {define} line to play your own shape.`,
        `{n} chords simplified: {list}. Add a {define} line to play your own shape.`,
        { list: e },
      ),
    );
  }
  return (
    R
      ? n.push(
          p(
            `Tab sites don't say how long each chord lasts, so the lengths are a guess from where each chord sits over the words (a line of words is {bars} bars). Play it and fix the bars that are off: "| G . C . |" is half a bar each.`,
            { bars: L },
          ),
        )
      : t !== `tab` &&
        /\| [^|]+ \|/.test(a) &&
        !/ \. /.test(a) &&
        n.push(
          p(
            `Tab sites don't say how long each chord lasts, so every chord got one bar. Play it and fix the bars that are too long or short: "| G . C . |" is half a bar each.`,
          ),
        ),
    { text: a, format: t, droppedLines: i, notes: n }
  );
}
var B = [`4/4`, `3/4`, `6/8`],
  Se = { '4/4': `folk`, '3/4': `waltz-du`, '6/8': `six-eight` };
function Ce(e) {
  return e === `6/8` ? { beats: 2, compound: !0 } : { beats: Number(e[0]), compound: !1 };
}
function V(e, t) {
  let { beats: n, compound: r } = Ce(t);
  return e.beatsPerBar === n && (!r || e.stepsPerBeat === 3);
}
function H(e) {
  if (!e.startsWith(`user:`)) return o(e) ?? a(e);
}
function U(e) {
  return { kind: o(e) ? `strum` : `pick`, id: e };
}
function W(e) {
  return U(Se[e]);
}
function we(t, n) {
  let r = [
      { label: e(`Strumming`), items: [...d, ...l].filter((e) => V(e, t)) },
      { label: e(`More rhythms`), items: s.filter((e) => V(e, t)) },
      { label: e(`Fingerpicking`), items: u.filter((e) => V(e, t)) },
    ],
    i = n ? H(n) : void 0;
  if (i && V(i, t) && !r.some((e) => e.items.some((e) => e.id === i.id))) {
    let e = r[typeof i.steps == `string` ? 0 : 2];
    e.items = [...e.items, i];
  }
  return r.filter((e) => e.items.length);
}
function G(e, t) {
  let n = H(e.id);
  return n && V(n, t) ? e : W(t);
}
function Te() {
  return { title: ``, key: ``, bpm: 90, meter: `4/4`, capo: 0, pattern: W(`4/4`), body: `` };
}
var K = (e) => e.replace(/[\r\n{}]/g, ``).trim();
function q(e) {
  let t = [`{title: ${K(e.title) || `Untitled song`}}`];
  return (
    e.key && t.push(`{key: ${e.key}}`),
    t.push(`{tempo: ${Math.round(v(e.bpm))}}`, `{time: ${e.meter}}`),
    e.capo > 0 && t.push(`{capo: ${e.capo}}`),
    t.push(`{x_pattern: ${e.pattern.id}}`),
    e.picked && t.push(...e.picked.head),
    t.push(``),
    {
      text:
        t.join(`
`) +
        `
` +
        Ee(e.body.trim(), e.picked?.blocks) +
        `
`,
      headerLines: t.length,
    }
  );
}
var J = (e) => /^\[[^\]]+\]\s*(?:x\d+)?\s*:?$/i.test(e.trim());
function Ee(e, t) {
  if (!t?.length) return e;
  let n = [],
    r = 0,
    i = () => {
      t[r]?.length && n.push(...t[r]);
    };
  for (let t of e.split(`
`))
    (J(t) && (i(), r++), n.push(t));
  return (
    i(),
    n.join(`
`)
  );
}
var De = new Set([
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
    `x_tuning`,
    `x_bass`,
    `x_drums`,
  ]),
  Oe = new Set([
    `subtitle`,
    `st`,
    `artist`,
    `album`,
    `year`,
    `composer`,
    `lyricist`,
    `copyright`,
    `comment`,
    `c`,
    `comment_italic`,
    `ci`,
    `comment_box`,
    `cb`,
    `highlight`,
  ]);
function ke(e) {
  let t = e.replace(/[\s|]/g, ``).replace(/\./g, `-`).replace(/X/g, `x`);
  return [...d, ...l, ...s, ...c].find((e) => e.steps === t);
}
function Y(e) {
  let t = {},
    n = [],
    r = [],
    i = null,
    a = !1,
    o = !1,
    s = /^\s*\{\s*(?:x_picked|start_of_picking)\b/m.test(e),
    c = [],
    l = [],
    u = 0,
    d = !1;
  for (let f of e.split(/\r?\n/)) {
    let e = f.replace(/\s+$/, ``),
      m = e.trim(),
      g = C(m);
    if (d) {
      ((l[u] ??= []).push(m), g?.name === `end_of_picking` && (d = !1));
      continue;
    }
    if (o) {
      g && (g.name === `end_of_tab` || g.name === `eot`) && (o = !1);
      continue;
    }
    if (x(e)) {
      a = !0;
      continue;
    }
    if (m.startsWith(`#`)) continue;
    if (!g) {
      (J(e) && u++, n.push(e));
      continue;
    }
    let _ = y[g.name] ? `start_of_` + y[g.name] : g.name;
    if (s && _ === `start_of_picking`) {
      ((d = !0), (l[u] ??= []).push(m));
      continue;
    }
    if (s && De.has(_)) {
      c.push(m);
      continue;
    }
    if (_ === `start_of_tab`) {
      ((o = !0), (a = !0));
      continue;
    }
    if (_.startsWith(`start_of_`)) {
      let e = _.slice(9),
        t = K(g.arg) || e.charAt(0).toUpperCase() + e.slice(1);
      (n.push(`[${h(t) ? `Part ${t}` : t}]`), u++);
      continue;
    }
    if (!(_.startsWith(`end_of_`) || ie.has(_) || Oe.has(_)))
      switch (_) {
        case `title`:
        case `t`:
          t.title = K(g.arg);
          break;
        case `key`: {
          let e = b(g.arg);
          e && (t.key = e);
          break;
        }
        case `tempo`:
        case `bpm`: {
          let e = Number(g.arg);
          Number.isFinite(e) && e > 0 && (t.bpm = Math.round(v(e)));
          break;
        }
        case `time`: {
          let e = g.arg.replace(/\s/g, ``);
          B.includes(e)
            ? (t.meter = e)
            : r.push(
                p(
                  `This song was in {meter}. The form plays 4/4, 3/4 and 6/8; it is set to 4/4, so check the bars.`,
                  { meter: g.arg },
                ),
              );
          break;
        }
        case `capo`: {
          let e = Number(g.arg);
          Number.isInteger(e) && e >= 0 && e <= 12 && (t.capo = Math.min(e, 10));
          break;
        }
        case `x_pattern`: {
          let e = H(g.arg.trim());
          e && !t.pattern ? (t.pattern = U(e.id)) : e || (i ??= g.arg.trim());
          break;
        }
        case `x_strum`: {
          let e = ke(g.arg);
          e && !t.pattern ? (t.pattern = U(e.id)) : e || (i ??= g.arg.trim());
          break;
        }
        case `x_pick`:
          i ??= `picking`;
          break;
        default:
          n.push(m);
      }
  }
  if (i) {
    let e = i === `picking`;
    r.push(
      t.pattern
        ? e
          ? p(`This song's own picking was left out: it plays one pattern from the list.`)
          : p(
              `This song's own strumming ({pattern}) was left out: it plays one pattern from the list.`,
              { pattern: i },
            )
        : e
          ? p(`This song's own picking isn't on the list. Pick the closest pattern.`)
          : p(
              `This song's own strumming ({pattern}) isn't on the list. Pick the closest pattern.`,
              { pattern: i },
            ),
    );
  }
  return (
    a && r.push(p(`The tab was left out: this song plays one pattern from the list.`)),
    s && (t.picked = { head: c, blocks: Array.from({ length: l.length }, (e, t) => l[t] ?? []) }),
    {
      fields: t,
      body: n
        .join(
          `
`,
        )
        .replace(
          /\n{3,}/g,
          `

`,
        )
        .trim(),
      notes: r,
    }
  );
}
function X(e) {
  let t = Y(e),
    n = Te(),
    r = t.fields.meter ?? n.meter,
    i = { ...n, ...t.fields, meter: r, body: t.body };
  return ((i.pattern = G(t.fields.pattern ?? W(r), r)), { song: i, notes: t.notes });
}
function Ae(e) {
  let t = xe(e),
    n = Y(t.text);
  return (
    n.fields.title === `Pasted song` && delete n.fields.title,
    { fields: n.fields, body: n.body, notes: [...t.notes, ...n.notes] }
  );
}
function je(e, t) {
  let n = (e) =>
    e
      .split(
        `
`,
      )
      .map((e) => e.trim())
      .filter(Boolean)
      .map((e) => (e.startsWith(`|`) ? String(e.split(`|`).filter((e) => e.trim()).length) : e))
      .join(`
`);
  return n(e) === n(t);
}
var Z = () => p(`That file could not be read as a Guitar Pro tab (.gp, .gp3, .gp4, .gp5 or .gpx).`),
  Me = () =>
    p(`That file is too big for a Guitar Pro tab (more than {mb} MB).`, { mb: ce / 1048576 }),
  Q = (e, t = e.song.used) => ({ perf: e.perf, tracks: e.tracks, auto: e.auto, used: t });
function $(e, t, n, i) {
  let a = /\.(gp[345x]?)$/i.exec(e.name)?.[1]?.toLowerCase() ?? `other`,
    o = i?.text ? i.used : null;
  r(`gp-import`, {
    result: n,
    for: t,
    format: a,
    ...(o
      ? {
          guitars: String(o.guitars.length),
          band: o.bass !== null || o.drums !== null || o.strings.length > 0 ? `yes` : `no`,
        }
      : {}),
  });
}
function Ne() {
  i(`gp-tracks-change`);
}
async function Pe(e) {
  let t = await n(
      () => import(`./gp-Dj_Ivlhx.js`),
      __vite__mapDeps([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19]),
    ),
    r = t.readGuitarPro(new Uint8Array(await e.arrayBuffer()), e.name);
  return { perf: r, tracks: t.listTracks(r), auto: t.autoTracks(r), song: t.performanceToSong(r) };
}
async function Fe(e, t) {
  if (e.size > 8388608) return ($(e, t, `too-big`), { ok: !1, notes: [Me()] });
  w.value = !0;
  let n;
  try {
    n = await Pe(e);
  } catch {
    return ($(e, t, `unreadable`), { ok: !1, notes: [Z()] });
  } finally {
    w.value = !1;
  }
  if (!n.song.text) return ($(e, t, `no-guitar`, n.song), { ok: !1, notes: n.song.notes });
  let r = q(X(n.song.text).song).text,
    i = !ne(r, ee).errors.length;
  return ($(e, t, i ? `saved` : `not-saved`, n.song), { ok: !0, opened: n, text: r, compiles: i });
}
async function Ie(e, t) {
  return (
    await n(
      () => import(`./gp-Dj_Ivlhx.js`),
      __vite__mapDeps([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19]),
    )
  ).performanceToSong(e, t);
}
async function Le(e, t) {
  let n = await Fe(t, `library`);
  if (!n.ok) {
    E(e, { source: ``, notes: n.notes });
    return;
  }
  let { song: r } = n.opened;
  if (n.compiles) {
    let t = ae(e, n.text, null);
    (T.delete(t.id), E(e, { id: t.id, source: t.source, notes: r.notes }));
  } else {
    let t = se({ id: null, source: ``, notes: [] });
    if (T.get(t)?.trim()) {
      E(e, {
        source: ``,
        notes: [
          p(
            `The file's song has a problem, so it isn't saved. Your unsaved new song is still here.`,
          ),
          ...r.notes,
        ],
      });
      return;
    }
    (T.delete(t), E(e, { source: r.text, notes: r.notes }));
  }
  oe.value = Q(n.opened);
}
export {
  Z as GP_READ_ERROR,
  G as a,
  Ae as c,
  Ie as convertGuitarPro,
  ce as d,
  Q as gpImportOf,
  H as i,
  Le as importGuitarProFile,
  Y as l,
  q as n,
  we as o,
  X as r,
  Fe as readGuitarProFile,
  U as s,
  B as t,
  Ne as trackGpTracks,
  je as u,
};
