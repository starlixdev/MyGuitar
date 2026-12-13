import { c as e, d as t, f as n } from './register-BTPuKY8-.js';
import { f as r, n as i, r as a } from './keys-BmcoUeIG.js';
import { i as o, l as s, n as c, r as l } from './preact-DQLwzdTU.js';
import { ot as u } from './main-BBPtJzU8.js';
import { u as d } from './i18n-S-B_ADX3.js';
import { t as f } from './identify-BLdjMSMs.js';
import { chordSuggestions as p, shapeForName as m } from './assignments-CItFlODN.js';
var h = (e) =>
  e.replace(/&/g, `&amp;`).replace(/</g, `&lt;`).replace(/>/g, `&gt;`).replace(/"/g, `&quot;`);
function g(e, t = e.name) {
  let n = e.frets.slice(0, 6);
  if (n.length !== 6) return ``;
  let r = n.filter((e) => typeof e == `number` && e > 0),
    i = r.length && Math.max(...r) > 4 ? Math.min(...r) : 1,
    a = (e) => 12 + e * 11,
    o = (e) => 22 + (e - i + 0.5) * 15,
    s = [];
  i === 1
    ? s.push(`<rect x="11" y="19.5" width="57" height="3" fill="currentColor"/>`)
    : s.push(
        `<text x="10" y="${o(i) + 2.5}" font-size="6.5" text-anchor="end" fill="currentColor">${i}fr</text>`,
      );
  for (let e = 0; e <= 4; e++)
    s.push(
      `<line x1="12" y1="${22 + e * 15}" x2="67" y2="${22 + e * 15}" stroke="currentColor" stroke-width="0.8"/>`,
    );
  for (let e = 0; e < 6; e++)
    s.push(
      `<line x1="${a(e)}" y1="22" x2="${a(e)}" y2="82" stroke="currentColor" stroke-width="${e < 3 ? 1.2 : 0.8}"/>`,
    );
  n.forEach((e, t) => {
    e == null
      ? s.push(
          `<text x="${a(t)}" y="16" font-size="8" text-anchor="middle" fill="currentColor">x</text>`,
        )
      : e === 0 &&
        s.push(
          `<circle cx="${a(t)}" cy="13" r="2.6" fill="none" stroke="currentColor" stroke-width="0.9"/>`,
        );
  });
  let c = e.barre;
  if (c && c.fret >= i && c.fret < i + 4) {
    s.push(
      `<rect x="${a(c.from) - 4.6}" y="${o(c.fret) - 4.6}" width="${a(c.to) - a(c.from) + 9.2}" height="9.2" rx="4.6" fill="var(--accent)"/>`,
    );
    let t = e.fingers?.[c.from];
    t &&
      s.push(
        `<text x="${a(c.from)}" y="${o(c.fret) + 2.6}" font-size="7" font-weight="700" text-anchor="middle" fill="var(--on-accent)">${t}</text>`,
      );
  }
  return (
    n.forEach((t, n) => {
      if (
        typeof t != `number` ||
        t <= 0 ||
        t < i ||
        t >= i + 4 ||
        (c && t === c.fret && n >= c.from && n <= c.to)
      )
        return;
      let r = e.fingers?.[n];
      (s.push(`<circle cx="${a(n)}" cy="${o(t)}" r="4.6" fill="var(--accent)"/>`),
        r &&
          s.push(
            `<text x="${a(n)}" y="${o(t) + 2.6}" font-size="7" font-weight="700" text-anchor="middle" fill="var(--on-accent)">${r}</text>`,
          ));
    }),
    `<figure class="chord-diagram"><svg viewBox="0 0 80 100" role="img" aria-label="${h(`${e.name} chord, low E to high e: ${n.map((e) => e ?? `x`).join(` `)}`)}">${s.join(``)}</svg><figcaption>${h(t)}</figcaption></figure>`
  );
}
var _ = (e) => (/^[A-Za-z0-9]/.test(u(e)) ? u(e) : `"${u(e)}"`);
function v({ store: u }) {
  let h = l(null),
    v = l(``),
    y = l(0),
    b = l(() => d(`Type a chord, then click or press the key to put it on.`)),
    x = o(null),
    S = o(() => {}),
    C = Object.keys(u.chordAssignments.value).length,
    w = l(``),
    T = (t) => {
      let n = 1 + Object.values(u.chordAssignments.value).filter((e) => e.built).length;
      ((w.value = t.name || d(`Custom {n}`, { n })),
        (h.value = t),
        (v.value = ``),
        (e.value = null));
    };
  (s(() => {
    let t = e.peek();
    t && T(t);
  }, []),
    s(() => {
      let e = document.getElementById(`pads`);
      e.dataset.editing = ``;
      let o = (e) => {
          let n = h.value;
          if (!n && r.includes(e)) {
            ((t.value = e), x.current?.focus());
            return;
          }
          if (
            !n ||
            !i.has(e) ||
            ((t.value = null), a.includes(e) && u.chordLayout.peek() !== `letters`)
          )
            return;
          let o = w.value.trim().slice(0, 24) || f(n.frets),
            { autoName: s, ...c } = n,
            l = n.built
              ? {
                  ...c,
                  id: `built:` + f(n.frets),
                  name: o,
                  ...(n.autoName && o === n.name ? { autoName: !0 } : {}),
                }
              : n;
          ((u.chordAssignments.value = { ...u.chordAssignments.value, [e]: l }),
            (b.value = () =>
              d(`{chord} is on {key}. Type another chord to continue.`, {
                chord: l.name,
                key: _(e),
              })),
            (h.value = null),
            (v.value = ``));
        },
        s = (e) => !!e.target.closest(`.gs-pad--edit`),
        c = (e) => {
          s(e) || (e.preventDefault(), e.stopImmediatePropagation());
        },
        l = (e) => {
          if (s(e)) return;
          let t = e.target.closest(`.gs-pad`);
          t && (c(e), o(t.dataset.code));
        },
        p = (e) => {
          if (e.key === `Escape`) {
            (e.preventDefault(), (n.value = !1));
            return;
          }
          e.target.closest(`input, select, textarea, [contenteditable]`) ||
            e.ctrlKey ||
            e.metaKey ||
            e.altKey ||
            (i.has(e.code) && (c(e), e.type === `keydown` && !e.repeat && o(e.code)));
        };
      return (
        (S.current = o),
        t.peek() && x.current?.focus(),
        e.addEventListener(`pointerdown`, c, !0),
        e.addEventListener(`click`, l, !0),
        document.addEventListener(`keydown`, p, !0),
        document.addEventListener(`keyup`, p, !0),
        () => {
          (delete e.dataset.editing,
            (t.value = null),
            e.removeEventListener(`pointerdown`, c, !0),
            e.removeEventListener(`click`, l, !0),
            document.removeEventListener(`keydown`, p, !0),
            document.removeEventListener(`keyup`, p, !0));
        }
      );
    }, []));
  let E = p(v.value),
    D = (e) => {
      let n = m(e);
      if (!n) return;
      ((h.value = n), (v.value = n.name), x.current?.blur());
      let r = t.peek();
      r && S.current(r);
    },
    O = u.chordLayout.value === `letters`,
    k = d(
      O
        ? `Undo custom chords · Every key goes back to the chord of its letter`
        : `Undo custom chords · Every key goes back to the chords of the musical key`,
    );
  return c(`div`, {
    class: `keyboard-editor`,
    'data-ready': !!h.value,
    children: [
      c(`button`, {
        type: `button`,
        class: `btn btn--icon ke-close`,
        'aria-label': d(`Close`),
        title: d(`Close`),
        onClick: () => (n.value = !1),
        children: c(`svg`, {
          viewBox: `0 0 24 24`,
          'aria-hidden': `true`,
          fill: `none`,
          stroke: `currentColor`,
          'stroke-width': `2`,
          'stroke-linecap': `round`,
          children: c(`path`, { d: `m6 6 12 12M6 18 18 6` }),
        }),
      }),
      c(`section`, {
        class: `ke-part`,
        children: [
          c(`h3`, { class: `ke-h`, children: d(`Put a chord on a key`) }),
          c(`div`, {
            class: `ke-combo`,
            children: [
              c(`input`, {
                ref: x,
                class: `sel ke-input`,
                type: `text`,
                role: `combobox`,
                'aria-label': d(`Chord to put on a key`),
                'aria-expanded': E.length > 0 && !h.value,
                'aria-controls': `ke-suggest`,
                'aria-autocomplete': `list`,
                autocomplete: `off`,
                spellcheck: !1,
                placeholder: d(`Type a chord, like F#m7`),
                value: v.value,
                onInput: (e) => {
                  ((v.value = e.currentTarget.value), (h.value = null), (y.value = 0));
                },
                onKeyDown: (e) => {
                  e.key === `ArrowDown` || e.key === `ArrowUp`
                    ? (e.preventDefault(),
                      E.length &&
                        (y.value =
                          (y.value + (e.key === `ArrowDown` ? 1 : E.length - 1)) % E.length))
                    : e.key === `Enter` && E.length && (e.preventDefault(), D(E[y.value] ?? E[0]));
                },
              }),
              E.length > 0 &&
                !h.value &&
                c(`ul`, {
                  id: `ke-suggest`,
                  class: `ke-suggest`,
                  role: `listbox`,
                  'aria-label': d(`Chords`),
                  children: E.map((e, t) => {
                    let n = m(e);
                    return c(
                      `li`,
                      {
                        role: `option`,
                        'aria-selected': t === y.value,
                        onPointerDown: (t) => {
                          (t.preventDefault(), D(e));
                        },
                        children: [
                          n &&
                            c(`span`, {
                              class: `ke-diagram`,
                              'aria-hidden': `true`,
                              dangerouslySetInnerHTML: { __html: g(n, ``) },
                            }),
                          c(`span`, { class: `ke-name`, children: e }),
                        ],
                      },
                      e,
                    );
                  }),
                }),
            ],
          }),
          h.value?.built
            ? c(`div`, {
                class: `ke-built`,
                children: [
                  c(`span`, {
                    class: `ke-diagram`,
                    'aria-hidden': `true`,
                    dangerouslySetInnerHTML: { __html: g(h.value, ``) },
                  }),
                  c(`label`, {
                    class: `ke-built-name`,
                    children: [
                      c(`span`, { children: d(`Name on the key`) }),
                      c(`input`, {
                        class: `sel`,
                        type: `text`,
                        maxLength: 24,
                        value: w.value,
                        spellcheck: !1,
                        onInput: (e) => (w.value = e.currentTarget.value),
                        onKeyDown: (e) => {
                          e.key === `Enter` && e.currentTarget.blur();
                        },
                      }),
                    ],
                  }),
                  c(`span`, {
                    class: `ke-built-frets`,
                    title: d(`Frets, low string first`),
                    children: f(h.value.frets),
                  }),
                ],
              })
            : u.activeChord.value?.built &&
              c(`button`, {
                type: `button`,
                class: `btn ke-use-built`,
                onClick: () => T(u.activeChord.peek()),
                children: d(`Use the chord built on the neck`),
              }),
          c(`p`, {
            role: `status`,
            class: `ke-status`,
            children: h.value
              ? d(`Now click a highlighted key below, or press its letter, to put {chord} on it.`, {
                  chord: h.value.built ? w.value.trim() || f(h.value.frets) : h.value.name,
                })
              : t.value
                ? d(`Type a chord for your {key} key.`, { key: _(t.value) })
                : b.value(),
          }),
          c(`button`, {
            type: `button`,
            class: `btn ke-reset`,
            disabled: !C,
            title: C ? k : d(`No custom chords yet`),
            onClick: () => {
              u.chordAssignments.value = {};
              let e = u.musicalKey.value;
              b.value = () =>
                O
                  ? d(`Back to the chord of each letter on every key.`)
                  : d(`Back to the {musicalKey} chords on every key.`, { musicalKey: e });
            },
            children: d(`Undo custom chords`),
          }),
        ],
      }),
    ],
  });
}
export { v as default };
