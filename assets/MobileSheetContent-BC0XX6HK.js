import { C as e, h as t, m as n } from './keys-BmcoUeIG.js';
import { d as r, n as i, s as a } from './preact-DQLwzdTU.js';
import { At as o, Mt as s, Ot as c, ct as l, jt as u, kt as d, st as f } from './main-BBPtJzU8.js';
import { u as p } from './i18n-S-B_ADX3.js';
import { t as m } from './ChordLevel-CITiK7Nz.js';
import { i as h, n as g, r as _ } from './AutoStrum-9AmNF6iu.js';
import './music-DzviyUy6.js';
import {
  CHORD_QUALITIES as v,
  CHORD_ROOTS as y,
  chordSuggestions as b,
  shapeForName as x,
} from './assignments-CItFlODN.js';
import { t as S } from './KeySelect-CJven3N0.js';
import C from './StylePopover-V5J2l0fs.js';
function w({ deps: w, kind: T }) {
  let { store: E } = w,
    [D, O] = a(`KeyA`),
    [k, A] = a(`C`),
    [j, M] = a(`maj`),
    [N, P] = a(``),
    [F, I] = a(``),
    L = E.progression.value !== null;
  if (T === `strum`)
    return i(`div`, {
      class: `mobile-strum-options`,
      children: i(C, {
        store: E,
        touch: !0,
        lead: L ? i(h, { store: E }) : i(r, { children: [i(g, { store: E }), i(_, { store: E })] }),
      }),
    });
  let R = e({
      tuning: E.tuning.value,
      level: E.chordLevel.value,
      powerChords: E.powerChords.value,
      electricDrive: E.instrument.value === `electric` && E.fx.value.drive.type !== `off`,
      song: L,
    }),
    z = f.value,
    B =
      E.chordLayout.value === `letters` && !L
        ? t((e) => l(e, z), E.heldTops.value, R)
        : n(E.musicalKey.value, E.heldTops.value, R),
    V = d(E.chordAssignments.value, R.tuning),
    H = o(B, V).filter((e) => !e.disabled);
  s() &&
    E.chordLayout.value === `letters` &&
    !L &&
    E.instrument.value !== `bass` &&
    (H = c(R, E.newChordMod.value, u.value, V));
  let U = H.find((e) => e.code === D) ?? H[0],
    W = U?.code ?? D,
    G = E.songChords.value,
    K = b(N),
    q = (e) => {
      let t = x(e);
      t &&
        (L
          ? E.mobileSongChords.peek().some((e) => e.id === t.id) ||
            (E.mobileSongChords.value = [...E.mobileSongChords.peek(), t])
          : (E.chordAssignments.value = { ...E.chordAssignments.value, [W]: t }),
        I(t.name),
        P(``));
    };
  return i(`div`, {
    class: `mobile-chord-options`,
    children: [
      i(`div`, {
        class: `mobile-sheet-controls`,
        children: [i(S, { store: E }), i(m, { store: E })],
      }),
      L
        ? i(`div`, {
            class: `mobile-chord-library`,
            children: G?.map((e) =>
              i(`span`, { class: `mobile-chord-name`, children: e.name }, e.id),
            ),
          })
        : i(r, {
            children: [
              i(`p`, { children: p(`Choose a chord pad to change.`) }),
              i(`div`, {
                class: `mobile-chord-library`,
                children: H.map((e, t) =>
                  i(
                    `button`,
                    {
                      type: `button`,
                      class: `btn`,
                      'aria-label': `${t + 1}: ${e.chord.name}`,
                      'aria-pressed': W === e.code,
                      onClick: () => O(e.code),
                      children: e.chord.name,
                    },
                    e.code,
                  ),
                ),
              }),
            ],
          }),
      s() &&
        !L &&
        i(`p`, {
          class: `new-chord-current`,
          children: [
            p(`Selected`),
            `: `,
            i(`strong`, { children: U?.chord.name }),
            i(`span`, { children: [`→ `, p(`Search chords`)] }),
          ],
        }),
      L &&
        E.mobileSongChords.value.length > 0 &&
        i(`div`, {
          class: `mobile-chord-search-results`,
          children: E.mobileSongChords.value.map((e) =>
            i(
              `button`,
              {
                type: `button`,
                class: `btn`,
                'aria-label': `${p(`Remove`)} ${e.name}`,
                onClick: () =>
                  (E.mobileSongChords.value = E.mobileSongChords
                    .peek()
                    .filter((t) => t.id !== e.id)),
                children: [e.name, ` ×`],
              },
              e.id,
            ),
          ),
        }),
      i(`div`, {
        class: `mobile-chord-search`,
        children: [
          i(`label`, { htmlFor: `mobile-chord-search`, children: p(`Search chords`) }),
          i(`input`, {
            id: `mobile-chord-search`,
            type: `search`,
            placeholder: `C, F#m7, D/F#…`,
            value: N,
            autoComplete: `off`,
            spellcheck: !1,
            onInput: (e) => {
              (P(e.currentTarget.value), I(``));
            },
          }),
          i(`div`, {
            class: `mobile-chord-search-results`,
            children: K.map((e) =>
              i(
                `button`,
                {
                  type: `button`,
                  class: `btn`,
                  'aria-label': `${p(`Add`)} ${e}`,
                  onClick: () => q(e),
                  children: [e, ` +`],
                },
                e,
              ),
            ),
          }),
          N.trim() && !K.length && i(`span`, { role: `status`, children: p(`No matching chords`) }),
          F && i(`span`, { role: `status`, children: [p(`Added`), `: `, F] }),
        ],
      }),
      !L &&
        i(`details`, {
          children: [
            i(`summary`, { children: p(`More chord options`) }),
            i(`div`, {
              class: `mobile-sheet-controls`,
              children: [
                i(`label`, {
                  children: [
                    p(`Root`),
                    i(`select`, {
                      class: `sel`,
                      value: k,
                      onChange: (e) => A(e.currentTarget.value),
                      children: y.map((e) => i(`option`, { children: e }, e)),
                    }),
                  ],
                }),
                i(`label`, {
                  children: [
                    p(`Chord`),
                    i(`select`, {
                      class: `sel`,
                      value: j,
                      onChange: (e) => M(e.currentTarget.value),
                      children: v.map((e) =>
                        i(
                          `option`,
                          {
                            value: e,
                            children:
                              e === `maj` ? p(`chord|Major`) : e === `min` ? p(`chord|Minor`) : e,
                          },
                          e,
                        ),
                      ),
                    }),
                  ],
                }),
                i(`button`, {
                  type: `button`,
                  class: `btn`,
                  onClick: () => {
                    let e = x(k + (j === `maj` ? `` : j === `min` ? `m` : j));
                    e && (E.chordAssignments.value = { ...E.chordAssignments.value, [W]: e });
                  },
                  children: p(`Apply`),
                }),
              ],
            }),
            i(`button`, {
              type: `button`,
              class: `btn`,
              disabled: !Object.keys(E.chordAssignments.value).length,
              onClick: () => (E.chordAssignments.value = {}),
              children: p(`Undo custom chords`),
            }),
          ],
        }),
    ],
  });
}
export { w as default };
