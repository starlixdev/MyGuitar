import { P as e, v as t } from './catalog-CrWjazFb.js';
import { d as n, n as r } from './preact-DQLwzdTU.js';
import { u as i } from './i18n-S-B_ADX3.js';
import { o as a } from './lazy-DAs_55i4.js';
import { n as o } from './songPattern-Cmf_14U1.js';
import './catalog-Q5EUlSOY.js';
import { n as s, t as c } from './PatternStrip-s3aQ2_Nz.js';
import { SongPattern as l, t as u } from './SongPattern-Bqnb8WQu.js';
import d from './AlongView-DEgrvdRM.js';
import { n as f } from './BassLine--El1_oPv.js';
function p({ store: e, title: t }) {
  return r(`div`, {
    class: `practice-panel-header`,
    children: [
      r(`div`, {
        class: `practice-panel-heading`,
        children: [r(`b`, { children: t }), r(d, { store: e, chords: !1 })],
      }),
      r(a, { store: e }),
    ],
  });
}
var m = typeof location < `u` ? new URLSearchParams(location.search).get(`strip`) : null,
  h = (e) => e.song.pattern.kind === `strum` || !!o(e, null)?.strum;
function g({ store: a }) {
  let o = e(a.progression.value);
  if (!o?.song || a.holdLoop.value) return null;
  let d = a.instrument.value === `bass`,
    g = d ? t(a.bassPattern.value) : void 0,
    _ = a.sessionSong.value?.id === o.id ? a.sessionSong.value : o,
    v = s(_),
    y =
      g && a.progression.value === o.id && a.transport.value === `playing`
        ? a.position.value
        : null,
    b = !d && m !== `old`,
    x = b && !!v.techniques;
  return r(`section`, {
    class: `practice-panel`,
    'data-strip': b || void 0,
    'data-techniques': x || void 0,
    'aria-label': i(`Song guide`),
    tabIndex: 0,
    'aria-keyshortcuts': `Enter Space`,
    'aria-description': `${i(`Play`)} / ${i(`Pause`)}`,
    children: [
      d
        ? g
          ? r(f, {
              bass: g,
              pos: y,
              header: r(p, { store: a, title: i(`Bass line · {name}`, { name: i(g.name) }) }),
            })
          : r(p, { store: a, title: i(`No bass line: pick one in Backing band, Bass`) })
        : m === `old`
          ? r(l, {
              store: a,
              p: o,
              compact: !0,
              header: r(p, { store: a, title: h(o) ? i(`Strumming`) : i(`Picking`) }),
            })
          : r(n, {
              children: [
                r(p, { store: a, title: h(o) ? i(`Strumming`) : i(`Picking`) }),
                r(`div`, {
                  class: `practice-strip`,
                  'data-tab': v.tablature || void 0,
                  'data-techniques': v.techniques || void 0,
                  children: m !== `off` && r(c, { store: a, song: _, horizontal: !0, roomy: !0 }),
                }),
              ],
            }),
      r(`div`, { class: `song-panel-foot`, children: r(u, { store: a, p: o }) }),
    ],
  });
}
export { g as default };
