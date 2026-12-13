import { o as e, u as t } from './notes-B0u1JHH8.js';
var n = `/guitar-chords/`,
  r = [`maj`, `min`, `7`, `maj7`, `m7`],
  i = [`C`, `Db`, `D`, `Eb`, `E`, `F`, `F#`, `G`, `Ab`, `A`, `Bb`, `B`],
  a = [`Cm`, `C#m`, `Dm`, `Ebm`, `Em`, `Fm`, `F#m`, `Gm`, `G#m`, `Am`, `Bbm`, `Bm`],
  o = { maj: ``, min: `m`, 7: `7`, maj7: `maj7`, m7: `m7` },
  s = {
    maj: `major`,
    min: `minor`,
    7: `dominant seventh`,
    maj7: `major seventh`,
    m7: `minor seventh`,
  };
function c(e) {
  return e.toLowerCase().replace(/#/g, `-sharp-`).replace(/-+$/, ``).replace(/-+/g, `-`);
}
var l = null;
function u() {
  return (
    l ||
    ((l = r.flatMap((e) =>
      (e === `min` || e === `m7` ? a.map((e) => e.slice(0, -1)) : i).map((t) => {
        let n = `${t}${o[e]}`;
        return { slug: c(n), name: n, root: t, quality: e, longName: `${t} ${s[e]}` };
      }),
    )),
    l)
  );
}
function d(e) {
  return u().find((t) => t.slug === e);
}
function f(e) {
  let t = /^\/guitar-chords\/([^/]+)\/?$/.exec(e);
  if (t)
    try {
      return d(decodeURIComponent(t[1]));
    } catch {
      return;
    }
}
function p(n) {
  let r = t(n.root);
  switch (n.quality) {
    case `maj`:
      return { key: i[r], pad: `A` };
    case `maj7`:
      return { key: i[r], pad: `Q` };
    case `7`:
      return { key: i[e(r + 5)], pad: `E` };
    case `min`:
      return { key: a[r], pad: `A` };
    case `m7`:
      return { key: a[r], pad: `Q` };
  }
}
export { p as a, f as i, i as n, u as o, a as r, n as t };
