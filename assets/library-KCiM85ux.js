import { N as e, P as t, T as n, U as r, W as i, b as a, v as o } from './catalog-CrWjazFb.js';
import { a as s, i as c, n as l, o as u, r as d, s as f, t as p } from './dist-Cm-Jdib2.js';
function m(
  s,
  c = { progressions: [], strums: [], picks: [], basses: [], drums: [], strings: [], leads: [] },
) {
  function l(e, t) {
    t && !e.some((e) => e.id === t.id) && e.push(structuredClone(t));
  }
  function u(t) {
    (t?.kind === `strum` && l(c.strums, i(t.id)), t?.kind === `pick` && l(c.picks, e(t.id)));
  }
  function d(e) {
    let i = t(e);
    if (!i || c.progressions.some((e) => e.id === i.id)) return;
    c.progressions.push(structuredClone(i));
    let s = i.song;
    s &&
      (u(s.pattern),
      s.barPatterns?.forEach(u),
      l(c.drums, a(s.drums)),
      l(c.drums, a(s.drumPart)),
      l(c.basses, o(s.bass)),
      l(c.strings, r(s.strings?.part)),
      l(c.leads, n(s.lead?.part)),
      d(s.partner),
      d(s.next));
  }
  return (
    d(s.progression),
    u(s.autoPattern),
    l(c.drums, a(s.drumStyle)),
    l(c.basses, o(s.bassPattern)),
    c
  );
}
var h = null,
  g = () => (h ??= p(`guitarru`, `takes`));
async function _() {
  let e = (await s(g())).filter((e) => typeof e == `string` && e.startsWith(`m:`));
  return (await c(e, g())).filter((e) => !!e).sort((e, t) => t.createdAt - e.createdAt);
}
async function v(e, t, n) {
  let r = [
    [`e:` + e.id, t],
    [`m:` + e.id, e],
  ];
  (n && r.unshift([`a:` + e.id, n]), await f(r, g()));
}
var y = (e) => d(`m:` + e, g()),
  b = (e) => d(`e:` + e, g()),
  x = (e) => d(`a:` + e, g());
async function S(e) {
  await l([`m:` + e, `e:` + e, `a:` + e], g());
}
async function C(e, t) {
  let n = await y(e);
  if (!n) return null;
  let r = { ...n, name: t };
  return (await u(`m:` + e, r, g()), r);
}
export { y as a, m as c, b as i, _ as n, C as o, x as r, v as s, S as t };
