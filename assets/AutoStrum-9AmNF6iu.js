import { t as e } from './msg-Dfvzj6n2.js';
import { n as t } from './preact-DQLwzdTU.js';
import { Et as n } from './main-BBPtJzU8.js';
import { u as r } from './i18n-S-B_ADX3.js';
function i({ on: e, class: n, hint: r, onToggle: i, children: a }) {
  return t(`button`, {
    type: `button`,
    class: n ? `btn auto-strum ${n}` : `btn auto-strum`,
    role: `switch`,
    'aria-checked': e,
    title: r,
    onClick: i,
    children: [
      t(`span`, { class: `auto-strum-track`, 'aria-hidden': `true`, children: t(`i`, {}) }),
      a,
    ],
  });
}
var a = {
  on: e(`On: pressing a chord key strums it.`),
  off: e(
    `Off: chord keys only change the chord. Strum with H (down) and J (up), or swipe the strings.`,
  ),
};
function o({ store: e, class: o, label: s = r(`Strum on chord key`) }) {
  let c = e.chordMode.value === `simple`;
  return t(i, {
    on: c,
    class: o,
    hint: r(c ? a.on : a.off),
    onToggle: () => n(e, !c),
    children: s,
  });
}
var s = {
  on: e(`Auto play on: chord keys play the song, and it waits for each chord change.`),
  off: e(
    `Auto play off: play the song's chords freely, in your own rhythm. The song doesn't play.`,
  ),
};
function c({ store: e }) {
  let n = e.songAutoPlay.value;
  return t(i, {
    on: n,
    class: `song-autoplay`,
    hint: r(n ? s.on : s.off),
    onToggle: () => {
      (n && ((e.playRequested.value = !1), (e.chordLead.value = !1)), (e.songAutoPlay.value = !n));
    },
    children: r(`Auto play`),
  });
}
var l = {
  on: e(`Loop on: hold a chord key and its strum or pattern keeps playing.`),
  off: e(`Loop off: a chord key plays its strum or pattern once, however long you hold it.`),
};
function u({ store: e }) {
  let n = e.strumLoop.value;
  return t(i, {
    on: n,
    class: `loop-switch`,
    hint: r(n ? l.on : l.off),
    onToggle: () => (e.strumLoop.value = !n),
    children: r(`Loop`),
  });
}
export { c as i, o as n, u as r, a as t };
