import { a as e } from './signals-CSqnLZAQ.js';
import { d as t, i as n, n as r, s as i } from './preact-DQLwzdTU.js';
import { ft as a, gt as o, mt as s, xt as c } from './main-BBPtJzU8.js';
import { u as l } from './i18n-S-B_ADX3.js';
import { g as u } from './icons-YXUXUp2S.js';
import { m as d } from './instrumentTiles-CL1DGNNo.js';
import { g as f, h as p, u as m } from './lazy-DAs_55i4.js';
import { n as h } from './timing-vFlwY-Gk.js';
var g = () =>
  r(u, {
    children: [
      r(`path`, { d: `M9 3h6l2.5 17h-11L9 3Z` }),
      r(`path`, { d: `M12 17 16.5 8` }),
      r(`circle`, { cx: `16.8`, cy: `7.2`, r: `1.3` }),
    ],
  });
function _(e) {
  return (
    (!e.bandOn.peek() ||
      (e.drumStyle.peek() === null &&
        e.bassPattern.peek() === null &&
        e.keysPatch.peek() === null)) &&
    e.progression.peek() === null &&
    e.autoPattern.peek() === null
  );
}
function v({ deps: e, id: n, compact: i = !1 }) {
  let { store: u, engine: d } = e,
    f = u.bandOn.value && u.drumStyle.value !== null,
    p = u.metronome.value && !f;
  return r(t, {
    children: [
      r(y, {
        compact: i,
        id: `${n}-click`,
        label: l(`Metronome`),
        help: l(
          f
            ? `Off while the band's drums play: they keep the time.`
            : `A click on every beat. Turning it on starts Play.`,
        ),
        checked: p,
        onChange: (e) => {
          ((u.metronome.value = e),
            u.progression.peek() !== null && ((u.songClick.value = e), c(o, e)),
            e && !u.playRequested.peek()
              ? (d.unlock(), (u.playRequested.value = !0))
              : !e && u.playRequested.peek() && _(u) && (u.playRequested.value = !1));
        },
        disabled: f,
      }),
      r(y, {
        compact: i,
        id: `${n}-eighths`,
        label: l(`Click 8ths`),
        help: l(`A quiet click between the beats too (in 6/8, the three 8ths of each beat).`),
        checked: u.metronomeEighths.value,
        onChange: (e) => {
          ((u.metronomeEighths.value = e), c(s, e));
        },
      }),
      r(y, {
        compact: i,
        id: `${n}-count`,
        label: l(`Count-in`),
        help: l(
          `One bar of clicks when you start a song from the songs menu, and before a recording started from silence.`,
        ),
        checked: u.countIn.value,
        onChange: (e) => {
          ((u.countIn.value = e), c(a, e));
        },
      }),
    ],
  });
}
function y(e) {
  let [t, n] = i(!1);
  return e.compact
    ? r(`div`, {
        class: `speed-option`,
        children: [
          r(`div`, {
            class: `speed-option-row`,
            children: [
              r(`button`, {
                type: `button`,
                class: `speed-option-info`,
                'aria-expanded': t,
                'aria-controls': `${e.id}-help`,
                onClick: () => n(!t),
                children: [
                  r(`span`, { id: `${e.id}-label`, children: e.label }),
                  r(u, {
                    children: [
                      r(`circle`, { cx: `12`, cy: `12`, r: `9` }),
                      r(`path`, { d: `M12 11v6m0-10h.01` }),
                    ],
                  }),
                ],
              }),
              r(`button`, {
                type: `button`,
                class: `switch speed-option-toggle`,
                role: `switch`,
                disabled: e.disabled,
                'aria-checked': e.checked,
                'aria-labelledby': `${e.id}-label`,
                'aria-describedby': t ? `${e.id}-help` : void 0,
                onClick: () => e.onChange(!e.checked),
                children: r(`span`, {
                  class: `switch-track`,
                  'aria-hidden': `true`,
                  children: r(`i`, {}),
                }),
              }),
            ],
          }),
          r(`p`, { id: `${e.id}-help`, hidden: !t, children: e.help }),
        ],
      })
    : r(p, { ...e });
}
function b({ deps: e, id: a, corner: o = !1 }) {
  let { store: s } = e,
    c = s.metronome.value && !(s.bandOn.value && s.drumStyle.value !== null),
    u = s.bpm.value,
    f = n(null),
    p = n(null),
    [m, h] = i(!1);
  d(f, p, m);
  let _ = l(c ? `Metronome on, {bpm} BPM` : `Metronome, {bpm} BPM`, { bpm: u });
  return r(t, {
    children: [
      r(`button`, {
        type: `button`,
        class: o ? `btn guitar-tool guitar-metronome` : `btn rb-metro`,
        'data-on': c || void 0,
        ref: f,
        popovertarget: a,
        'aria-expanded': m,
        'aria-label': _,
        title: l(`Metronome · Click and count-in`),
        children: [r(g, {}), r(`span`, { children: l(`Metronome`) })],
      }),
      r(`div`, {
        id: a,
        ref: p,
        class: `metro-menu`,
        popover: `auto`,
        role: `group`,
        'aria-label': l(`Metronome`),
        onToggle: (e) => h(e.newState === `open`),
        children: r(v, { deps: e, id: a }),
      }),
    ],
  });
}
function x({ store: e, label: t }) {
  let n = e.bpm.value;
  return r(`label`, {
    class: `song-speed tempo-bar`,
    children: [
      r(`span`, { class: `song-speed-name`, children: t }),
      r(`input`, {
        type: `range`,
        min: 10,
        max: 220,
        step: 1,
        value: n,
        title: l(`Tempo · {min} to {max} BPM`, { min: 10, max: 220 }),
        'aria-valuetext': l(`{bpm} BPM`, { bpm: n }),
        onInput: (t) => (e.bpm.value = h(Number(t.currentTarget.value))),
        onPointerUp: (e) => e.currentTarget.blur(),
      }),
      r(`span`, { class: `song-speed-bpm`, children: [r(`b`, { children: n }), ` BPM`] }),
    ],
  });
}
function S({ store: e, id: a, compact: o = !1, hardware: s = !1, metronomeDeps: c }) {
  let p = e.bpm.value,
    h = e.progression.value !== null && !!e.sessionSong.value?.song,
    g = n(null),
    _ = n(null),
    [y, b] = i(!1);
  d(
    g,
    _,
    y,
    c
      ? {
          anchorSelector: `.new-more-tempo, .new-toolbar`,
          include: `.new-key-row, .new-toolbar-meta`,
        }
      : void 0,
  );
  let S = l(c ? `Speed` : `Tempo`),
    C = h ? l(`Song speed · 100% is the song's own tempo`) : S;
  return r(t, {
    children: [
      r(`button`, {
        type: `button`,
        class: s ? `new-tempo-key` : `btn rb-speed`,
        ref: g,
        popovertarget: a,
        'aria-expanded': y,
        'aria-label': `${s || c ? S : C}, ${p} BPM`,
        title: c ? void 0 : C,
        children: [
          s
            ? r(t, {
                children: [
                  r(u, {
                    children: [
                      r(`path`, { d: `m9 3-4 18h14L15 3ZM12 17l5-12M9 18h6` }),
                      r(`circle`, { cx: `17`, cy: `5`, r: `1` }),
                    ],
                  }),
                  r(`span`, { children: S }),
                ],
              })
            : r(`span`, {
                class: `rb-speed-label`,
                children: [
                  !o && r(`span`, { class: `rb-speed-word`, children: l(`Tempo:`) }),
                  ` `,
                  r(`b`, { children: p }),
                  ` `,
                  r(`small`, { children: `BPM` }),
                ],
              }),
          !o && !s && r(u, { children: r(`path`, { d: `m6 9 6 6 6-6` }) }),
        ],
      }),
      r(`div`, {
        id: a,
        ref: _,
        class: `metro-menu speed-menu${c ? ` speed-menu--metronome` : ``}`,
        popover: `auto`,
        role: `group`,
        'aria-label': c ? S : C,
        onToggle: (e) => b(e.newState === `open`),
        children: [
          h && r(f, {}),
          h ? r(m, { store: e }) : r(x, { store: e, label: S }),
          c &&
            r(`div`, {
              class: `speed-menu-click`,
              children: r(v, { deps: c, id: `${a}-metro`, compact: !0 }),
            }),
        ],
      }),
    ],
  });
}
function C({ store: t }) {
  return r(`button`, {
    type: `button`,
    class: `sp-reset`,
    title: l(`Reset to the default down strum`),
    onClick: () =>
      e(() => {
        ((t.autoPattern.value = null), (t.strikeStyle.value = null), t.patternPreview.value++);
      }),
    children: [r(u, { children: r(`path`, { d: `M3 10a9 9 0 1 1 2.6 8.4M3 4v6h6` }) }), l(`Reset`)],
  });
}
export { S as n, b as r, C as t };
