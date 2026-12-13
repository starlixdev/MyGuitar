import { r as e } from './signals-CSqnLZAQ.js';
import { P as t } from './catalog-CrWjazFb.js';
import { n, o as r, v as i } from './i18n-S-B_ADX3.js';
import { i as a } from './song-session-CYsYccO8.js';
import { a as o, i as s, o as c, r as l, t as u } from './pages-BcWw82Rz.js';
function d(e) {
  let t = o(location.pathname, location.search);
  return t ? (a(e, t), !0) : !1;
}
var f = !1;
function p(e) {
  let t = (e) => document.querySelector(`meta[property="${e}"]`)?.content ?? ``,
    n = t(`og:locale`).split(`_`)[0].toLowerCase(),
    r = t(`og:title`);
  return r && n && n === e.split(`-`)[0].toLowerCase() ? r : u;
}
function m(a) {
  f ||
    ((f = !0),
    e(() => {
      let e = t(a.progression.value),
        o = l(e),
        u = r.value,
        d = new URL(location.href);
      if (o) {
        let t = new URL(c(e), location.origin);
        d.pathname = t.pathname;
        let n = t.searchParams.get(`v`);
        n ? d.searchParams.set(`v`, n) : d.searchParams.delete(`v`);
      } else d.pathname.startsWith(`/songs/`) && ((d.pathname = n(u)), d.searchParams.delete(`v`));
      (d.href !== location.href && history.replaceState(history.state, ``, d),
        (o || !(d.pathname.startsWith(`/guitar-chords/`) || i(d.pathname))) &&
          (document.title = o ? s(o) : p(u)));
    }));
}
export { d as applySongUrl, m as syncSongUrl };
