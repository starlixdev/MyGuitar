import { u as e } from './notes-B0u1JHH8.js';
import { o as t, s as n, v as r } from './keys-BmcoUeIG.js';
import { n as i } from './preact-DQLwzdTU.js';
import { St as a } from './main-BBPtJzU8.js';
import { u as o } from './i18n-S-B_ADX3.js';
var s = [`C`, `C#`, `D`, `Eb`, `E`, `F`, `F#`, `G`, `Ab`, `A`, `Bb`, `B`],
  c = `letters`;
function l(e, t) {
  let n = e.options[0];
  (t ? (e.dataset.open = ``) : delete e.dataset.open,
    n && n.value === c && (n.text = o(t ? `Default layout` : `Default`)));
}
function u(r, i) {
  let a = e(r);
  return (
    (i === `minor` ? n : t).find((t) => e(i === `minor` ? t.slice(0, -1) : t) === a) ??
    (i === `minor` ? `Am` : `C`)
  );
}
function d(e, t, n = e.musicalKey.peek()) {
  ((e.musicalKey.value = n), (e.chordLayout.value = t), a(t, n));
}
function f({ store: a }) {
  let f = a.musicalKey.value,
    p = a.chordLayout.value === `letters`,
    m = r(f) ? `minor` : `major`,
    h = e(m === `minor` ? f.slice(0, -1) : f),
    g = s.find((t) => e(t) === h) ?? `C`,
    _ = (e) => d(a, `key`, e),
    v = o(
      p
        ? `Chord keys · Each key plays the chord printed on it`
        : `Musical key · The chords on your keys`,
    );
  return i(`div`, {
    class: `keyboard-key`,
    role: `group`,
    'aria-label': o(`Chord keys`),
    'data-letters': p || void 0,
    children: [
      i(`select`, {
        class: `sel key-compact`,
        'aria-label': o(`Chord keys`),
        title: v,
        value: p ? c : f,
        onPointerDown: (e) => l(e.currentTarget, e.currentTarget.dataset.open === void 0),
        onKeyDown: (e) => {
          (e.key === ` ` ||
            e.key === `Enter` ||
            e.key === `F4` ||
            (e.altKey && e.key.startsWith(`Arrow`))) &&
            l(e.currentTarget, !0);
        },
        onBlur: (e) => l(e.currentTarget, !1),
        onChange: (e) => {
          l(e.currentTarget, !1);
          let t = e.currentTarget.value;
          t === c ? d(a, `letters`) : _(t);
        },
        children: [
          i(`option`, { value: c, children: o(`Default`) }),
          i(`optgroup`, {
            label: o(`Major`),
            children: t.map((e) =>
              i(`option`, { value: e, children: o(`{key} · Major`, { key: e }) }),
            ),
          }),
          i(`optgroup`, {
            label: o(`Minor`),
            children: n.map((e) =>
              i(`option`, { value: e, children: o(`{key} · Minor`, { key: e.slice(0, -1) }) }),
            ),
          }),
        ],
      }),
      i(`button`, {
        type: `button`,
        class: `key-mode key-layout`,
        role: `switch`,
        'aria-checked': !p,
        'aria-label': o(`Chord keys by musical key`),
        title: o(
          p
            ? `Default layout: each key plays the chord printed on it · Click for a musical key`
            : `Musical key: the keys play its chords · Click for the default layout`,
        ),
        onClick: () => (p ? _(f) : d(a, `letters`)),
        children: [
          i(`i`, { 'aria-hidden': `true` }),
          i(`span`, { 'data-on': p || void 0, children: o(`Default`) }),
          i(`span`, { 'data-on': !p || void 0, children: o(`Key`) }),
        ],
      }),
      !p &&
        i(`select`, {
          class: `sel key-root`,
          'aria-label': o(`Key`),
          title: o(`Musical key · The chords on your keys`),
          value: g,
          onChange: (e) => _(u(e.currentTarget.value, m)),
          children: s.map((e) => i(`option`, { value: e, children: e })),
        }),
      !p &&
        i(`button`, {
          type: `button`,
          class: `key-mode`,
          role: `switch`,
          'aria-checked': m === `minor`,
          'aria-label': o(`Minor key`),
          title: o(m === `minor` ? `Minor key · Click for major` : `Major key · Click for minor`),
          onClick: () => _(u(g, m === `minor` ? `major` : `minor`)),
          children: [
            i(`i`, { 'aria-hidden': `true` }),
            i(`span`, { 'data-on': m === `major` || void 0, children: o(`Maj`) }),
            i(`span`, { 'data-on': m === `minor` || void 0, children: o(`Min`) }),
          ],
        }),
    ],
  });
}
export { f as t };
