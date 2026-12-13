import { P as e } from './catalog-CrWjazFb.js';
import { n as t } from './preact-DQLwzdTU.js';
import { n } from './brand-kbYwbHc1.js';
import { v as r } from './lazy-DAs_55i4.js';
import './catalog-Q5EUlSOY.js';
import { t as i } from './SongProgress-vIH4PTRu.js';
function a({ deps: n }) {
  let { store: r } = n,
    a = e(r.progression.value);
  return !a?.song || r.holdLoop.value ? null : t(i, { store: r, p: a });
}
function o({ deps: i }) {
  let { store: a } = i;
  return !e(a.progression.value)?.song || a.holdLoop.value
    ? null
    : t(`div`, {
        class: `playback-progress`,
        children: n.record && t(r, { deps: i, activeOnly: !0, brief: !0 }),
      });
}
export { a as SongTimeline, o as default };
