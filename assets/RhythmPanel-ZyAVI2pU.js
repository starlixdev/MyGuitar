import { a as e } from './signals-CSqnLZAQ.js';
import { i as t } from './audio-CMaXBdLq.js';
import {
  B as n,
  C as r,
  P as i,
  S as a,
  V as o,
  b as s,
  f as c,
  i as l,
  n as u,
  r as d,
  v as f,
  z as p,
} from './catalog-CrWjazFb.js';
import { m } from './keys-BmcoUeIG.js';
import { d as h, i as g, n as _, o as v, r as ee, s as y } from './preact-DQLwzdTU.js';
import { B as b, dt as x } from './main-BBPtJzU8.js';
import { f as S, p as C, u as w } from './i18n-S-B_ADX3.js';
import { g as T, i as E, n as D, r as O, s as k, u as A } from './icons-YXUXUp2S.js';
import { t as j } from './presets-DyRXxPv2.js';
import { h as M } from './lazy-DAs_55i4.js';
import { i as N } from './song-session-CYsYccO8.js';
import { r as P } from './rhythmView-DyJQIrJ4.js';
import './catalog-Q5EUlSOY.js';
import { i as F, t as I } from './meter-Dap1HIOi.js';
import { t as L } from './keys-D60SPRbl.js';
/* empty css               */ import './music-DzviyUy6.js';
import { t as te } from './StudioBar-DmKU1B3E.js';
import { t as R } from './Sheet-VzOIvnNN.js';
import { t as z } from './VolumeSlider-BaDCSBvo.js';
import { t as B } from './BassLine--El1_oPv.js';
function V(e, t, n) {
  return n === 0
    ? -1
    : e === `ArrowDown` || e === `ArrowRight`
      ? (t + 1) % n
      : e === `ArrowUp` || e === `ArrowLeft`
        ? (t - 1 + n) % n
        : e === `Home`
          ? 0
          : e === `End`
            ? n - 1
            : -1;
}
function H({
  label: e,
  options: t,
  selected: n,
  keyOf: r,
  onPick: i,
  render: a,
  hint: o,
  disabled: s,
  class: c,
}) {
  let l = Math.max(0, t.findIndex(n));
  return _(`div`, {
    class: c ? `choices ${c}` : `choices`,
    role: `radiogroup`,
    'aria-label': e,
    onKeyDown: (e) => {
      let n = V(e.key, l, t.length),
        r = e.key === `ArrowUp` || e.key === `ArrowLeft` || e.key === `End`;
      for (let e = 0; n >= 0 && s?.(t[n]) && e < t.length; e++)
        n = (n + (r ? -1 : 1) + t.length) % t.length;
      let a = t[n];
      a === void 0 ||
        s?.(a) ||
        (e.preventDefault(),
        e.stopPropagation(),
        i(a),
        e.currentTarget.querySelectorAll(`[role="radio"]`)[n]?.focus());
    },
    children: t.map((e, t) => {
      let c = n(e),
        u = !!s?.(e);
      return _(
        `button`,
        {
          type: `button`,
          role: `radio`,
          class: `choice`,
          'aria-checked': c,
          'aria-disabled': u || void 0,
          tabIndex: t === l ? 0 : -1,
          title: o?.(e),
          onClick: () => !u && i(e),
          children: a(e, c),
        },
        r(e),
      );
    }),
  });
}
var U = `drums`;
function W(e) {
  let t = g(null),
    n = g(0),
    [r, i] = y(15),
    [a, o] = y(0);
  v(() => {
    let r = t.current;
    if (!r) return;
    let a = () => {
        let t = Math.max(1, Math.floor((r.clientWidth + 8) / (e.compact ? 136 : 210))),
          a = e.compact ? 66 : 76,
          s = Math.max(1, Math.floor((r.clientHeight + 8) / a)),
          c =
            t * s >= e.options.length ? s : Math.max(1, Math.floor((r.clientHeight - 34 + 8) / a));
        (r.style.setProperty(`--band-columns`, String(t)),
          r.style.setProperty(`--band-rows`, String(Math.min(2, Math.ceil(e.options.length / t)))));
        let l = t * c;
        n.current !== l &&
          ((n.current = l), i(l), o(Math.floor(Math.max(0, e.options.findIndex(e.selected)) / l)));
      },
      s = new ResizeObserver(a);
    return (s.observe(r), a(), () => s.disconnect());
  }, [e.compact, e.options.length]);
  let s = Math.ceil(e.options.length / r),
    c = Math.min(a, Math.max(0, s - 1));
  return _(`div`, {
    class: `band-browser`,
    'data-compact': e.compact || void 0,
    'data-paged': s > 1 || void 0,
    ref: t,
    children: [
      _(H, { ...e, options: e.options.slice(c * r, (c + 1) * r) }),
      s > 1 &&
        _(`nav`, {
          class: `band-pagination`,
          'aria-label': e.label,
          children: [
            _(`button`, {
              type: `button`,
              class: `band-page-prev`,
              disabled: c === 0,
              onClick: () => o(c - 1),
              'aria-label': w(`Previous`),
              children: _(E, {}),
            }),
            _(`span`, { 'aria-live': `polite`, children: [c + 1, ` / `, s] }),
            _(`button`, {
              type: `button`,
              class: `band-page-next`,
              disabled: c === s - 1,
              onClick: () => o(c + 1),
              'aria-label': w(`Next`),
              children: _(E, {}),
            }),
          ],
        }),
    ],
  });
}
function G({ beats: e }) {
  return _(`svg`, {
    class: `band-rhythm-mark`,
    viewBox: `0 0 48 20`,
    'aria-hidden': `true`,
    children: Array.from({ length: 8 }, (t, n) =>
      _(
        `rect`,
        {
          x: n * 6,
          y: n % e === 0 ? 2 : n % 2 ? 7 : 5,
          width: `3`,
          height: n % e === 0 ? 16 : n % 2 ? 6 : 10,
          rx: `1.5`,
        },
        n,
      ),
    ),
  });
}
var K = { drums: null, bass: null, strings: null };
function q(e, t) {
  let n = I(e);
  ((e.drumStyle.value = t), F(e, t, n));
}
function J(e) {
  let t = i(e.progression.value),
    n = (e) => {
      let n = l.find((t) => t.id === e);
      return n && (!t?.song || a(n, t)) ? n.id : null;
    },
    r = t?.song?.drumPart;
  return r && s(r) ? r : (n(K.drums) ?? n(o(t)) ?? l.find((e) => n(e.id))?.id ?? `rock-8ths`);
}
function ne(e) {
  let t = e.drumStyle.value;
  return n(e.sessionSong.value) ?? (t ? u[t] : void 0) ?? `ballad`;
}
function Y(e) {
  let t = ne(e),
    n = f(K.bass ?? void 0);
  return n && n.beatsPerBar === f(t)?.beatsPerBar ? n.id : t;
}
function X(e) {
  let t = e.sessionDefaults.value,
    n = e.sessionSong.value?.song,
    r = n?.strings?.volume ?? x.stringsVolume,
    i = n?.bassVolume ?? x.bassVolume,
    a = n?.drumVolume ?? x.drumVolume,
    o = n?.strings?.off ? null : x.strings;
  return {
    ...x,
    strings: o,
    stringsVolume: r,
    bassVolume: i,
    drumVolume: a,
    ...(t && { drums: t.drums, bass: t.bass, guitar: t.guitar }),
  };
}
function re(e) {
  let t = X(e);
  return (
    e.drumStyle.value === t.drums &&
    e.bassPattern.value === t.bass &&
    e.keysPatch.value === t.strings &&
    e.bandGuitar.value === t.guitar &&
    e.bandPartner.value === t.partner &&
    !e.bandGuitarsOff.value.length &&
    e.fills.value === t.fills &&
    e.drumVolume.value === t.drumVolume &&
    e.bassVolume.value === t.bassVolume &&
    e.keysVolume.value === t.stringsVolume
  );
}
function ie(t) {
  let n = X(t);
  e(() => {
    (q(t, n.drums),
      (t.bassPattern.value = n.bass),
      (t.keysPatch.value = n.strings),
      (t.bandGuitar.value = n.guitar),
      (t.bandPartner.value = n.partner),
      (t.bandGuitarsOff.value = []),
      (t.fills.value = n.fills),
      (t.drumVolume.value = n.drumVolume),
      (t.bassVolume.value = n.bassVolume),
      (t.keysVolume.value = n.stringsVolume));
  });
}
function ae({ store: e }) {
  let t = e.instrument.value;
  return _(t === `nylon` ? A : t === `electric` ? k : D, {});
}
function Z(e) {
  let n = e.song;
  if (n.instrument !== `electric`) return w(n.instrument === `nylon` ? `Classic` : `Acoustic`);
  let r = [];
  if (n.guitar) {
    let e = t.parse(n.guitar);
    r.push(
      w(e.guitar === `humbucker` ? `Humbucker` : `Single-coil`),
      w(e.pickup === `bridge` ? `Bridge` : `Neck`),
    );
  } else r.push(w(`Electric`));
  let i = j.find((e) => e.id === n.preset);
  return (i && r.push(w(i.name)), r.join(` · `));
}
function oe({ store: t, parts: n, others: r, start: i }) {
  let a = t.bandGuitarsOff.value,
    o = t.bandOn.value && t.bandPartner.value,
    s = (n, s) =>
      e(() => {
        s && !o
          ? ((t.bandGuitarsOff.value = r.map((e) => e.id).filter((e) => e !== n)), i())
          : s
            ? (t.bandGuitarsOff.value = a.filter((e) => e !== n))
            : r.every((e) => e.id === n || a.includes(e.id))
              ? ((t.bandPartner.value = !1), (t.bandGuitarsOff.value = []))
              : (t.bandGuitarsOff.value = [...a, n]);
      });
  return _(`div`, {
    class: `band-guitars`,
    role: `group`,
    'aria-label': w(`Guitars`),
    children: n.map((e) => {
      let n = e.song.partName ?? e.name;
      if (!r.some((t) => t.id === e.id)) {
        let r = t.bandGuitar.value;
        return _(
          `div`,
          {
            class: `band-guitar`,
            'data-mine': !0,
            'data-on': r || void 0,
            children: [
              _(M, {
                id: `rp-guitar-mine`,
                label: n,
                help: r ? Z(e) : w(`Off: you play it`),
                checked: r,
                onChange: (e) => (t.bandGuitar.value = e),
              }),
              _(`span`, { class: `band-guitar-mine`, children: w(`Your part`) }),
            ],
          },
          e.id,
        );
      }
      return _(
        `div`,
        {
          class: `band-guitar`,
          'data-on': (o && !a.includes(e.id)) || void 0,
          children: [
            _(M, {
              id: `rp-guitar-${e.id.replace(/[^\w-]/g, `-`)}`,
              label: n,
              help: Z(e),
              checked: o && !a.includes(e.id),
              onChange: (t) => s(e.id, t),
            }),
            t.instrument.value !== `bass` &&
              _(`button`, {
                type: `button`,
                class: `band-guitar-take`,
                title: w(`Play {part} yourself. The band plays your part.`, { part: n }),
                'aria-label': w(`Play {part} yourself. The band plays your part.`, { part: n }),
                onClick: () => b(e.id),
                children: w(`Play it`),
              }),
          ],
        },
        e.id,
      );
    }),
  });
}
var Q = () =>
  _(`svg`, {
    viewBox: `0 0 24 24`,
    fill: `none`,
    stroke: `currentColor`,
    'stroke-width': `1.75`,
    'stroke-linecap': `round`,
    'stroke-linejoin': `round`,
    'aria-hidden': `true`,
    children: [
      _(`path`, { d: `M12 2.5v6.5M11 3.5h2` }),
      _(`path`, {
        d: `M12 9c-2.6 0-4 1.2-4 3 0 1 .7 1.4.7 2s-1.2 1.1-1.2 2.8c0 2.7 2 4.2 4.5 4.2s4.5-1.5 4.5-4.2c0-1.7-1.2-2.2-1.2-2.8s.7-1 .7-2c0-1.8-1.4-3-4-3Z`,
      }),
      _(`path`, { d: `M10.2 13.2v2.3M13.8 13.2v2.3M10.5 18h3` }),
    ],
  });
function $({
  id: e,
  icon: t,
  name: n,
  now: r,
  on: i,
  active: a = !1,
  onToggle: o,
  onOpen: s,
  help: c,
}) {
  return _(`div`, {
    class: `band-part`,
    'data-part': e,
    'data-on': i || void 0,
    'data-active': a || void 0,
    'data-opens': s ? `` : void 0,
    role: `presentation`,
    onClick: s,
    children: [
      _(`span`, { class: `band-part-icon`, 'aria-hidden': `true`, children: t }),
      _(`span`, {
        class: `band-part-text`,
        children: [
          _(`span`, { class: `band-part-name`, id: `band-${e}-name`, children: n }),
          _(`span`, { class: `band-part-now`, children: r }),
        ],
      }),
      _(`button`, {
        type: `button`,
        class: `switch band-part-switch`,
        role: `switch`,
        'aria-checked': i,
        'aria-labelledby': `band-${e}-name`,
        title: w(i ? `{part} on · Click to turn it off` : `{part} off · Click to turn it on`, {
          part: n,
        }),
        onClick: (e) => {
          (e.stopPropagation(), o(!i));
        },
        children: _(`span`, { class: `switch-track`, 'aria-hidden': `true`, children: _(`i`, {}) }),
      }),
      s
        ? _(`button`, {
            type: `button`,
            class: `band-part-change`,
            role: `tab`,
            id: `rp-tab-${e}`,
            'aria-selected': a,
            'aria-controls': `rp-panel`,
            'aria-label': w(`Change {part}`, { part: n }),
            children: [w(`Change`), ` `, _(`span`, { 'aria-hidden': `true`, children: `›` })],
          })
        : c && _(`span`, { class: `band-part-help`, children: c }),
    ],
  });
}
function se({ store: e }) {
  let t = i(e.progression.value),
    n = (e) => !!t?.song && !a(e, t),
    r = s(t?.song?.drumPart),
    o = r ? [r] : [],
    c = t?.song ? [...o, ...l.filter((e) => !n(e)), ...l.filter(n)] : l;
  return _(h, {
    children: [
      _(`div`, {
        class: `rp-head`,
        children: [
          _(`h3`, { class: `rp-h`, children: w(`Style`) }),
          _(M, {
            id: `rp-fills`,
            label: w(`Fills`),
            help: w(`A drum fill every few bars.`),
            checked: e.fills.value,
            onChange: (t) => (e.fills.value = t),
          }),
          _(z, {
            label: w(`Volume`),
            title: w(`Drum volume`),
            value: e.drumVolume.value,
            onChange: (t) => (e.drumVolume.value = t),
          }),
        ],
      }),
      _(W, {
        compact: !0,
        label: w(`Drum style`),
        class: `choices--grid rp-styles`,
        options: c,
        keyOf: (e) => e.id,
        hint: (e) =>
          n(e)
            ? w(`{style} · {meter}. Not in this song's meter`, { style: w(e.name), meter: p(e) })
            : e === r
              ? w(`The drums of the record, bar for bar with this version`)
              : w(
                  `{style} · {meter}, {bpm} BPM. A guitar pattern in another meter follows the drums`,
                  { style: w(e.name), meter: p(e), bpm: e.defaultBpm },
                ),
        disabled: n,
        selected: (t) => t.id === e.drumStyle.value,
        onPick: (t) => q(e, t.id),
        render: (e) =>
          _(h, {
            children: [
              _(G, { beats: e.meter.beats }),
              _(`span`, { class: `choice-name`, children: w(e.name) }),
              _(`span`, {
                class: `choice-meta`,
                children:
                  e === r
                    ? w(`As on the record`)
                    : e.kit === `cajon`
                      ? w(`{meter}, {bpm} BPM, cajon`, { meter: p(e), bpm: e.defaultBpm })
                      : _(h, { children: [p(e), `, `, e.defaultBpm, ` BPM`] }),
              }),
            ],
          }),
      }),
    ],
  });
}
function ce({ store: e }) {
  let t = e.sessionSong.value,
    r = s(e.drumStyle.value),
    i = t ? n(t) : r ? u[r.id] : void 0,
    a = f(i),
    o = t ? t.name : r ? w(r.name) : ``;
  return !o || !a || e.bassPattern.value === a.id
    ? null
    : _(`p`, {
        class: `rp-suggest`,
        children: [
          _(`span`, {
            children: C(`Fits {style}: {bass}`, {
              style: o,
              bass: _(`b`, { children: w(a.name) }),
            }),
          }),
          _(`button`, {
            type: `button`,
            class: `btn`,
            title: w(
              t
                ? `Pick the bassline that fits this song`
                : `Pick the bassline that fits this drum style`,
            ),
            onClick: () => (e.bassPattern.value = a.id),
            children: w(`Use it`),
          }),
        ],
      });
}
function le({ store: e }) {
  let t = e.bassPattern.value,
    r = e.transport.value === `playing` ? e.position.value : null,
    i = n(e.sessionSong.value),
    a = c.filter((e) => e.id === i || e.id === t);
  return _(h, {
    children: [
      _(`div`, {
        class: `rp-head`,
        children: [
          _(`h3`, { class: `rp-h`, children: w(`Bassline`) }),
          _(`span`, {
            class: `rp-legend`,
            children: w(
              `Follows your chords. R root, 5 fifth, 8 octave, L lead-in to the next chord, a comma an octave down, ~ hold.`,
            ),
          }),
          _(ce, { store: e }),
          _(z, {
            label: w(`Volume`),
            title: w(`Bass volume`),
            value: e.bassVolume.value,
            onChange: (t) => (e.bassVolume.value = t),
          }),
        ],
      }),
      _(W, {
        label: w(`Bassline`),
        options: [...a, ...d],
        keyOf: (e) => e.id,
        hint: (e) =>
          w(`{name} · Follows the chord you hold, in time with the drums`, { name: w(e.name) }),
        selected: (e) => e.id === t,
        onPick: (t) => (e.bassPattern.value = t.id),
        render: (e) =>
          _(h, {
            children: [
              _(`span`, { class: `choice-name`, children: w(e.name) }),
              _(B, { bass: e, lit: e.id === t ? P(r, e) : -1, preview: !0 }),
            ],
          }),
      }),
    ],
  });
}
function ue({ store: e }) {
  let t = e.keysPatch.value;
  return _(h, {
    children: [
      _(`div`, {
        class: `rp-head`,
        children: [
          _(`h3`, { class: `rp-h`, children: w(`Strings`) }),
          _(`span`, {
            class: `rp-legend`,
            children: w(`Full chords that follow your chords, held until the chord changes.`),
          }),
          _(z, {
            label: w(`Volume`),
            title: w(`Strings volume`),
            value: e.keysVolume.value,
            onChange: (t) => (e.keysVolume.value = t),
          }),
        ],
      }),
      _(W, {
        label: w(`Strings sound`),
        options: L,
        keyOf: (e) => e.id,
        hint: (e) => w(`{name} · Full chords that follow your chords`, { name: w(e.name) }),
        selected: (e) => e.id === t,
        onPick: (t) => (e.keysPatch.value = t.id),
        render: (e) =>
          _(h, {
            children: [
              _(`span`, { class: `band-strings-art`, children: _(Q, {}) }),
              _(`span`, { class: `choice-name`, children: w(e.name) }),
            ],
          }),
      }),
    ],
  });
}
function de(e, t, n) {
  let r = [];
  try {
    r = m(t.song?.key ?? e, t.song?.heldTops ?? n);
  } catch {}
  let i = (e) => r.find((t) => t.degree === e)?.chord.name ?? e,
    a = t.bars.map((e) =>
      e
        .trim()
        .split(/\s+/)
        .map((e) => i(e.replace(/@\d+$/, ``)))
        .join(` `),
    );
  return t.bars.some((e) => e.trim().includes(` `)) ? `| ${a.join(` | `)} |` : a.join(`  `);
}
function fe({ deps: t, onClose: n }) {
  let { store: a } = t,
    o = ee(U),
    c = (e) => {
      ((o.value = e), (U = e));
    },
    l = a.drumStyle.value,
    u = a.bassPattern.value,
    d = a.keysPatch.value;
  (l && (K.drums = l), u && (K.bass = u), d && (K.strings = d));
  let p = s(l)?.name,
    m = f(u ?? void 0)?.name,
    h = L.find((e) => e.id === d)?.name,
    g = !!a.sessionSong.value,
    v = i(a.progression.value ?? void 0)?.song,
    y = i(v?.partner),
    b = y?.song?.instrument === `electric`,
    x = (e) => e.map((e) => i(e)).filter((e) => !!e?.song),
    C = x(v?.partners ?? []),
    E = i(v?.group ?? void 0),
    A = E?.song?.partners ? x([E.id, ...E.song.partners]) : C,
    j = a.bandGuitarsOff.value,
    N = C.filter((e) => !j.includes(e.id)).length,
    P = a.bandOn.value,
    F = (P && a.bandPartner.value ? N : 0) + (C.length && a.bandGuitar.value ? 1 : 0),
    I = o.value === `guitars` && !C.length ? `drums` : o.value,
    z = (t, n) =>
      e(() => {
        if (n && !a.bandOn.peek()) {
          (q(a, t === `drums` ? (l ?? J(a)) : null),
            (a.bassPattern.value = t === `bass` ? (u ?? Y(a)) : null),
            (a.keysPatch.value = t === `strings` ? (d ?? K.strings ?? L[0].id) : null),
            (a.bandPartner.value = t === `partner`),
            (a.bandOn.value = !0));
          return;
        }
        (t === `drums` && q(a, n ? J(a) : null),
          t === `bass` && (a.bassPattern.value = n ? Y(a) : null),
          t === `strings` && (a.keysPatch.value = n ? (K.strings ?? L[0].id) : null),
          t === `partner` &&
            ((a.bandPartner.value = n), n && C.length && N === 0 && (a.bandGuitarsOff.value = [])));
      }),
    B = r(a.autoPattern.value),
    V = a.bandGuitar.value
      ? a.progression.value === null
        ? B
          ? w(B.name).split(` · `)[0]
          : w(`Your strum pattern`)
        : w(`The song's part`)
      : w(`Off: you play it`);
  return _(R, {
    id: `panel-rhythm`,
    title: w(`Backing band`),
    kind: `side`,
    learning: !0,
    onClose: n,
    actions: _(`button`, {
      type: `button`,
      class: `band-reset`,
      disabled: re(a),
      onClick: () => ie(a),
      title: w(
        g
          ? `Reset · The song's drums, bass and guitar, every sound and volume back to the start`
          : `Reset · Every part, sound and volume back to the start`,
      ),
      children: [
        _(T, { children: _(`path`, { d: `M3 10a9 9 0 1 1 2.6 8.4M3 4v6h6` }) }),
        w(`Reset`),
      ],
    }),
    children: [
      _(`div`, {
        class: `band-master`,
        'data-on': a.bandOn.value || void 0,
        children: _(M, {
          id: `rp-band`,
          label: w(`Band`),
          help: a.bandOn.value
            ? w(`Drums, bass and strings play along. Turn parts on or off below.`)
            : g && a.bandGuitar.value
              ? w(`Off: drums, bass and strings are silent. The song's guitar part still plays.`)
              : w(`Off: drums, bass and strings are silent.`),
          checked: a.bandOn.value,
          onChange: (e) => (a.bandOn.value = e),
        }),
      }),
      _(`div`, {
        class: `band-parts`,
        role: `tablist`,
        'aria-label': w(`Band parts`),
        'data-band-off': !a.bandOn.value || void 0,
        children: [
          _($, {
            id: `drums`,
            icon: _(te, { id: `rhythm` }),
            name: w(`Drums`),
            now: w(p || `Off`),
            on: P && !!l,
            active: I === `drums`,
            onToggle: (e) => z(`drums`, e),
            onOpen: () => c(`drums`),
          }),
          _($, {
            id: `bass`,
            icon: _(O, {}),
            name: w(`Bass`),
            now: w(m || `Off`),
            on: P && !!u,
            active: I === `bass`,
            onToggle: (e) => z(`bass`, e),
            onOpen: () => c(`bass`),
          }),
          _($, {
            id: `strings`,
            icon: _(Q, {}),
            name: w(`Strings`),
            now: w(h || `Off`),
            on: P && !!d,
            active: I === `strings`,
            onToggle: (e) => z(`strings`, e),
            onOpen: () => c(`strings`),
          }),
          !C.length &&
            _($, {
              id: `guitar`,
              icon: _(ae, { store: a }),
              name: w(`Guitar`),
              now: V,
              on: a.bandGuitar.value,
              onToggle: (e) => (a.bandGuitar.value = e),
              help: w(
                g
                  ? `Turn off to play the song's guitar part yourself.`
                  : `Turn off to play the guitar part yourself.`,
              ),
            }),
          y?.song &&
            _($, {
              id: `partner`,
              icon: _(b ? k : D, {}),
              name: w(b ? `Electric` : `Acoustic`),
              now: y.song.variant ? w(y.song.variant) : w(`The song's part`),
              on: P && a.bandPartner.value,
              onToggle: (e) => z(`partner`, e),
              help: w(`The song's other guitar plays with the band.`),
            }),
          C.length > 0 &&
            _($, {
              id: `guitars`,
              icon: C.some((e) => e.song.instrument === `electric`) ? _(k, {}) : _(D, {}),
              name: w(`Guitars`),
              now:
                !(P && a.bandPartner.value) || F === 0
                  ? w(`Off`)
                  : F === A.length
                    ? S(A.length, `{n} guitar`, `{n} guitars`, { n: A.length })
                    : w(`{on} of {n} playing`, { on: F, n: A.length }),
              on: P && a.bandPartner.value && N > 0,
              active: I === `guitars`,
              onToggle: (e) => z(`partner`, e),
              onOpen: () => c(`guitars`),
            }),
        ],
      }),
      !1,
      _(`div`, {
        class: `rp-body`,
        id: `rp-panel`,
        role: `tabpanel`,
        'aria-labelledby': `rp-tab-${I}`,
        children: [
          I === `drums` && _(se, { store: a }),
          I === `bass` && _(le, { store: a }),
          I === `strings` && _(ue, { store: a }),
          I === `guitars` &&
            _(oe, { store: a, parts: A, others: C, start: () => z(`partner`, !0) }),
        ],
      }),
    ],
  });
}
export { fe as default, de as namesFor, N as pickSong };
