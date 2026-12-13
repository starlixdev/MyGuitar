import { t as e } from './rolldown-runtime-DK3Fl9T5.js';
import { n as t } from './music-B3Lp4KF_.js';
import { o as n } from './notes-B0u1JHH8.js';
import { w as r } from './keys-BmcoUeIG.js';
import { n as i, r as a, t as o } from './chordSymbol-BUnYjfCz.js';
var s = e({ fretCode: () => h, identifyChord: () => m }),
  c = [`C`, `C#`, `D`, `Eb`, `E`, `F`, `F#`, `G`, `Ab`, `A`, `Bb`, `B`],
  l = [`C`, `C#`, `D`, `Eb`, `E`, `F`, `F#`, `G`, `G#`, `A`, `Bb`, `B`],
  u = new Set([`min`, `m7`, `madd9`, `m6`, `m9`, `m7b5`, `mmaj7`, `dim`, `dim7`]),
  d = [1, 2, 2, 3, 3, 4, 5, 5, 5, 6, 7, 7],
  f = [
    `maj`,
    `min`,
    `5`,
    `7`,
    `m7`,
    `maj7`,
    `sus4`,
    `sus2`,
    `add9`,
    `madd9`,
    `6`,
    `m6`,
    `dim`,
    `aug`,
    `7sus4`,
    `9`,
    `m9`,
    `maj9`,
    `m7b5`,
    `dim7`,
    `mmaj7`,
    `13`,
    `7#9`,
    `7#5`,
  ],
  p = { maj: { required: [0, 4], optional: [7] }, min: { required: [0, 3], optional: [7] } };
function m(e, s = t) {
  let m = [];
  if (
    (e.forEach((e, t) => {
      typeof e == `number` && s[t] !== void 0 && m.push(s[t] + e);
    }),
    m.length < 2)
  )
    return null;
  let h = new Set(m.map(n));
  if (h.size < 2) return null;
  let g = n(Math.min(...m)),
    _ = null;
  for (let e of h) {
    let t = new Set([...h].map((t) => n(t - e)));
    f.forEach((n, r) => {
      let i = p[n] ?? o[n],
        a = new Set([...i.required, ...i.optional]);
      if (!i.required.every((e) => t.has(e)) || ![...t].every((e) => a.has(e))) return;
      let s = (e === g ? 1e3 : 0) - r;
      (!_ || s > _.score) && (_ = { score: s, root: e, kind: n });
    });
  }
  if (!_) return null;
  let { root: v, kind: y } = _,
    b = (u.has(y) ? l : c)[v],
    x = v === g ? void 0 : r(b, n(g - v), d[n(g - v)], b.includes(`b`)),
    S = x && /^(E#|B#|Cb|Fb)$/.test(x) ? c[g] : x;
  return { name: b + i[y] + (S ? `/` + S : ``), root: b, quality: a[y], ...(S ? { bass: S } : {}) };
}
function h(e) {
  return e.map((e) => (e === null ? `x` : e > 9 ? `(${e})` : String(e))).join(``);
}
export { m as n, s as r, h as t };
