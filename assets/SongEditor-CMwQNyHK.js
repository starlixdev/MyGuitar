import { M as e, P as t } from './catalog-CrWjazFb.js';
import './notes-B0u1JHH8.js';
import { t as n } from './keys-BmcoUeIG.js';
import { a as r, i, l as a, n as o, r as s } from './preact-DQLwzdTU.js';
import { u as c } from './i18n-S-B_ADX3.js';
import { C as l } from './lazy-DAs_55i4.js';
import { n as u, t as d } from './format-VBfQu45A.js';
import { i as f } from './song-session-CYsYccO8.js';
import { o as p } from './rhythmView-DyJQIrJ4.js';
import { r as m } from './progression-pvLVE0Eh.js';
import './catalog-Q5EUlSOY.js';
import { keyText as h } from './keyText-CN8P9-H6.js';
import {
  a as g,
  i as _,
  l as v,
  o as y,
  r as ee,
  registerDraft as b,
  saveUserSong as te,
} from './library-C_Gm9zW1.js';
import { t as x } from './StepGrid-n6Tcx1wl.js';
import { t as S } from './songs-strip-B729q7la.js';
/* empty css               */ import { t as C } from './Tip-BQ3fVUSQ.js';
import { t as ne } from './Sheet-VzOIvnNN.js';
import './RhythmPanel-ZyAVI2pU.js';
import {
  a as re,
  c as ie,
  d as w,
  f as T,
  h as ae,
  l as E,
  n as oe,
  o as se,
  p as ce,
  r as le,
  s as ue,
  t as de,
  u as fe,
} from './songs-Csvbjxbc.js';
import {
  GP_READ_ERROR as pe,
  a as me,
  c as he,
  convertGuitarPro as ge,
  gpImportOf as _e,
  i as D,
  l as ve,
  n as O,
  o as ye,
  r as k,
  readGuitarProFile as be,
  s as xe,
  t as Se,
  trackGpTracks as Ce,
  u as we,
} from './GuitarProImport-uGz8GAV4.js';
var Te = 250,
  Ee = Array.from({ length: 11 }, (e, t) => t);
function De({ song: t, c: n, store: r, playing: i }) {
  let a = D(t.pattern.id);
  if (!a) return null;
  let s = typeof a.steps == `string`,
    l = s ? p(a.steps) : a.steps.map((e) => e.replace(/\s+/g, `+`)),
    u = s ? a.count : e(a),
    d = i ? r.position.value : null,
    f = n.progression.bars.length,
    m = d && d.bar >= 0 && f ? d.bar % f : -1,
    h = n.progression.song?.barPatternStart?.[m] ?? 0,
    g = d && m >= 0 ? ((m - h) * d.stepsPerBar + d.step) % l.length : -1;
  return o(`div`, {
    class: `se-pattern`,
    children: [
      o(`h4`, { class: `rp-h`, children: [c(s ? `Strum` : `Picking`), `: `, c(a.name)] }),
      o(x, { cells: l, stepsPerBeat: a.stepsPerBeat, lit: g, count: u }),
    ],
  });
}
function Oe({ c: e, store: t, playing: n, tip: r, pattern: i }) {
  let a = e.progression.song,
    s = n ? t.position.value : null,
    l = e.progression.bars.length,
    u = s && s.bar >= 0 && l ? s.bar % l : -1,
    d = m(e.progression.bars, a.key, !1, a.voicings);
  return o(`div`, {
    class: `se-preview`,
    children: [
      o(`div`, {
        class: `se-pane-head`,
        children: [
          o(`h3`, { class: `se-pane-title`, children: c(`Preview`) }),
          o(`span`, {
            class: `se-meta`,
            children: [
              h(a.key, a.capo, a.tuning),
              ` / `,
              a.bpm,
              ` BPM / `,
              e.meter.beats,
              `/`,
              e.meter.unit,
            ],
          }),
        ],
      }),
      r,
      d.length > 0 &&
        o(`div`, {
          class: `se-chords`,
          role: `list`,
          'aria-label': c(`Chords`),
          children: d.map((e) =>
            o(
              `div`,
              { role: `listitem`, children: o(S, { chord: e, class: `se-chord-box` }) },
              e.name,
            ),
          ),
        }),
      i,
      e.sections.map((e, t) => {
        let n = u >= e.firstBar && u < e.firstBar + e.bars.length;
        return o(
          `section`,
          {
            class: `se-section`,
            'data-now': n || void 0,
            children: [
              o(`h4`, { class: `rp-h`, children: e.label }),
              o(`ol`, {
                class: `se-bars`,
                children: e.bars.map((t, n) =>
                  o(
                    `li`,
                    {
                      'data-now': u === e.firstBar + n || void 0,
                      children: t.replace(/@\d+/g, ``).replace(/ /g, ` · `),
                    },
                    n,
                  ),
                ),
              }),
            ],
          },
          t,
        );
      }),
      !e.sections.length &&
        o(C, {
          class: `rp-note`,
          heading: c(`Build your song`),
          icon: `music`,
          compact: !0,
          children: c(`The parts and their bars show here as you type.`),
        }),
    ],
  });
}
var ke = `[Verse]
| G | D | Em | C | x2
[Chorus]
| C . D . | G | C . D . | G |
[Verse]
[Chorus] x2`;
function Ae({ onExample: e, onHide: t }) {
  let n = [
    [`G  C  D  G`, c(`Four bars, one chord each.`)],
    [`| G . C . |`, c(`Two chords in one bar. A dot holds the beat.`)],
    [`| G | C | x2`, c(`Plays the line twice (x3, x4...).`)],
    [`[Verse]`, c(`Starts a part. Any name works: [Intro], [Bridge]...`)],
    [`[Chorus] x2`, c(`Plays the whole part twice.`)],
    [`[Chorus]`, c(`With no chords under it: the chorus above plays again.`)],
  ];
  return o(`div`, {
    class: `se-guide`,
    children: [
      o(`div`, {
        class: `se-pane-head`,
        children: [
          o(`h3`, { class: `se-pane-title`, children: c(`How to write chords`) }),
          t &&
            o(`button`, {
              type: `button`,
              class: `text-btn`,
              title: c(`Back to the preview`),
              onClick: t,
              children: c(`Show the preview`),
            }),
          e &&
            o(`button`, {
              type: `button`,
              class: `btn se-example`,
              title: c(`Fill the box with a short example song to play with`),
              onClick: e,
              children: c(`Try an example`),
            }),
        ],
      }),
      o(`p`, {
        class: `se-guide-paste`,
        children: c(
          `Got the song on a chord site? Copy the whole page and paste it in the box. The words are left out and the chords keep their timing.`,
        ),
      }),
      o(`dl`, {
        class: `se-guide-rows`,
        children: n.map(([e, t]) =>
          o(
            `div`,
            {
              children: [
                o(`dt`, { children: o(`code`, { children: e }) }),
                o(`dd`, { children: t }),
              ],
            },
            e,
          ),
        ),
      }),
    ],
  });
}
function A({ list: e, kind: t, headerLines: n, onGo: r }) {
  return e.length
    ? o(`ul`, {
        class: `se-msgs se-msgs--${t}`,
        children: e.map((e, t) => {
          let i = e.line - n;
          return o(
            `li`,
            {
              children: [
                i > 0
                  ? o(`button`, {
                      type: `button`,
                      class: `text-btn`,
                      title: c(`Jump to this line in the text`),
                      onClick: () => r(i),
                      children: c(`Line {line}`, { line: i }),
                    })
                  : null,
                o(`span`, { children: e.text }),
              ],
            },
            t,
          );
        }),
      })
    : null;
}
function je({ tracks: e, auto: t, used: n, onChange: r }) {
  let i = e.filter((e) => e.notes > 0),
    a = (e) => i.filter((t) => t.kind === e),
    s = a(`guitar`),
    l = a(`bass`),
    u = a(`drums`),
    d = a(`strings`);
  if (s.length < 2 && !l.length && !u.length && !d.length) return null;
  let f = (e, t) => e.length === t.length && e.every((e, n) => e === t[n]),
    p =
      n.guitars.length === t.guitars.length &&
      n.guitars.every((e, n) => f(e, t.guitars[n])) &&
      f(n.strings, t.strings) &&
      n.bass === t.bass &&
      n.drums === t.drums,
    m = (e, t, n, r) =>
      o(
        `label`,
        {
          class: `se-track`,
          children: [
            e,
            o(`select`, {
              class: `sel`,
              value: t,
              onChange: (e) => n(e.currentTarget.value),
              children: r.map((e) => o(`option`, { value: e.value, children: e.label }, e.value)),
            }),
          ],
        },
        e,
      ),
    h = (e) => e.map((e) => ({ value: String(e.index), label: e.name })),
    g = { value: `none`, label: c(`None`) },
    _ = (e, t) => {
      let i = n.guitars.map((e) => [...e]),
        a = t === `none` ? null : Number(t);
      for (let e of i) a !== null && e.splice(0, e.length, ...e.filter((e) => e !== a));
      (a === null ? i.splice(e, 1) : (i[e] = [a]), r({ ...n, guitars: i.filter((e) => e.length) }));
    },
    v = Math.min(4, s.length),
    y =
      f(n.strings, t.strings) && t.strings.length !== 1
        ? `auto`
        : n.strings.length
          ? String(n.strings[0])
          : `none`;
  return o(`div`, {
    class: `se-notes se-tracks`,
    role: `group`,
    'aria-label': c(`Tracks from the file`),
    children: [
      s.length > 1 &&
        Array.from({ length: v }, (e, t) =>
          m(
            t === 0 ? c(`Your guitar`) : c(`Band guitar {n}`, { n: t + 1 }),
            n.guitars[t] ? String(n.guitars[t][0]) : `none`,
            (e) => _(t, e),
            [...(t > 0 ? [g] : []), ...h(s)],
          ),
        ),
      l.length > 0 &&
        m(
          c(`Bass`),
          n.bass === null ? `none` : String(n.bass),
          (e) => r({ ...n, bass: e === `none` ? null : Number(e) }),
          [g, ...h(l)],
        ),
      d.length > 0 &&
        m(
          c(`Strings`),
          y,
          (e) => r({ ...n, strings: e === `auto` ? t.strings : e === `none` ? [] : [Number(e)] }),
          [...(d.length > 1 ? [{ value: `auto`, label: c(`All`) }] : []), g, ...h(d)],
        ),
      u.length > 0 &&
        m(
          c(`Drums`),
          n.drums === null ? `none` : String(n.drums),
          (e) => r({ ...n, drums: e === `none` ? null : Number(e) }),
          [g, ...h(u)],
        ),
      !p &&
        o(`button`, {
          type: `button`,
          class: `text-btn`,
          title: c(`The tracks the import picks by itself`),
          onClick: () => r({}),
          children: c(`Auto`),
        }),
    ],
  });
}
function j({ deps: e, onClose: p }) {
  let { store: m } = e,
    x = w.value,
    S = fe(x),
    C = s(x.id),
    D = ae(),
    j = r(() => k(E.get(S) ?? x.source), []),
    M = s(j.song),
    N = r(() => O(M.value), [M.value]),
    P = s(N.text),
    F = s([
      ...(E.has(S) && E.get(S) !== x.source ? [c(`Your unsaved changes are back.`)] : []),
      ...x.notes,
      ...j.notes,
    ]),
    I = s(x.id !== null && !E.has(S)),
    L = i(null),
    R = s(!1);
  a(() => {
    let e = setTimeout(() => (P.value = N.text), Te);
    return () => clearTimeout(e);
  }, [N.text]);
  let z = r(() => v(P.value, d), [P.value]),
    B = u(m.progression.value) && m.transport.value !== `stopped`;
  a(() => {
    u(m.progression.peek()) && b(m, P.value);
  }, [P.value]);
  let V = (e) => {
      let t = { ...M.value, ...e };
      ((t.pattern = me(t.pattern, t.meter)),
        (M.value = t),
        (I.value = !1),
        E.set(x.libraryRevision ? S : (C.value ?? ``), O(t).text));
    },
    H = s(null),
    U = i(null),
    W = (e) => {
      if (((H.value = null), e.value === String(M.peek().bpm))) return;
      let t = l(e.value, M.peek().bpm).bpm ?? M.peek().bpm;
      ((e.value = String(t)), t !== M.peek().bpm && V({ bpm: t }));
    };
  a(
    () => () => {
      U.current && U.current === document.activeElement && U.current.blur();
    },
    [],
  );
  let G = (e) => {
      let t = L.current;
      if (!t) return;
      let n = t.value.split(`
`),
        r =
          n.slice(0, e - 1).join(`
`).length + +(e > 1);
      (t.focus(),
        t.setSelectionRange(r, r + (n[e - 1]?.length ?? 0)),
        (t.scrollTop = Math.max(0, (e - 4) * 19.5)));
    },
    Me = (e) => {
      let t = e.clipboardData?.getData(`text/plain`) ?? ``;
      if (
        !t.includes(`
`)
      )
        return;
      e.preventDefault();
      let n = e.currentTarget,
        r = he(t),
        i = n.value.slice(0, n.selectionStart).replace(/\s+$/, ``),
        a = n.value.slice(n.selectionEnd).replace(/^\s+/, ``),
        o = { ...r.fields };
      (M.value.title && o.title && delete o.title,
        V({
          ...o,
          body: [i, r.body, a].filter(Boolean).join(`

`),
        }),
        (F.value = r.notes));
    },
    K = i(T.peek() ? j.song.body : null),
    Ne = async (e) => {
      let t = await be(e, `editor`);
      if (!t.ok) {
        F.value = t.notes;
        return;
      }
      let n = t.opened;
      ce(m);
      let r = k(n.song.text),
        i = O(r.song).text;
      ((C.value = null),
        (w.value = { id: null, source: i, notes: [] }),
        (M.value = r.song),
        (I.value = !1),
        (K.current = r.song.body),
        (F.value = [...n.song.notes, ...r.notes]),
        (T.value = _e(n)),
        q(i, !1));
    },
    Pe = async (e) => {
      let t = T.peek();
      if (!t) return;
      Ce();
      let n = C.peek(),
        r;
      try {
        r = await ge(t.perf, e);
      } catch {
        F.value = [pe()];
        return;
      }
      if (T.peek() !== t || C.peek() !== n) return;
      if (!r.text) {
        F.value = r.notes;
        return;
      }
      let i = ve(r.text),
        a = M.peek(),
        o = { ...i.fields };
      a.title && delete o.title;
      let s = K.current !== null && a.body !== K.current && we(a.body, i.body);
      ((K.current = i.body),
        V({ ...o, body: s ? a.body : i.body }),
        (F.value = [...r.notes, ...i.notes]),
        (T.value = { ...t, used: r.used }),
        q(O(M.peek()).text));
    },
    Fe = () => {
      if ((e.engine.unlock(), B)) {
        m.playRequested.value = !1;
        return;
      }
      P.value = N.text;
      let t = b(m, N.text);
      t.errors.length ||
        ((m.replayRequested.value = null),
        (m.originalReplayRequested.value = null),
        f(m, t.progression),
        (m.resumeBar.value = 0),
        (m.playRequested.value = !0));
    },
    Ie = () => q(N.text),
    q = (e, n = !0) => {
      if (v(e, `user:draft`).errors.length) return;
      let r = te(m, e, C.value);
      (n && E.delete(C.value ?? ``),
        E.delete(r.id),
        (C.value = r.id),
        (w.value = { ...w.peek(), id: r.id, source: r.source }),
        (I.value = !0));
      let i = m.progression.peek(),
        a = u(i) ? (t(r.id + i.slice(10)) ?? t(r.id)) : void 0;
      return (a && f(m, a), r);
    },
    J = (e, t = M.peek().capo) => {
      let n = M.peek(),
        r = n.key || v(O(n).text, `user:draft`).progression.song?.key || `G`,
        i = y(r, e),
        a = g(n.body, e, ee(i));
      (V({ body: a.body, capo: t, ...(n.key ? { key: i } : {}) }),
        a.dropped &&
          (F.value = [
            c(
              `Your own chord shapes ({directive} lines) were left out: the moved chords play the usual shapes.`,
              { directive: `{define}` },
            ),
          ]));
    },
    Y = M.value,
    X = !Y.body.trim(),
    Le = ye(Y.meter, Y.pattern.id),
    Z = !!Y.picked,
    Q = z.progression.song,
    $ = z.errors.length ? null : _(z.chords, Q.key, Q.capo ?? 0),
    Re = C.value ? c(`Edit: {title}`, { title: z.progression.name }) : c(`New song`),
    ze = o(`div`, {
      class: `se-toolbar`,
      children: [
        o(`button`, {
          type: `button`,
          class: `btn`,
          title: c(`Back to the song list`),
          onClick: () => ie(m),
          children: [`← `, c(`My songs`)],
        }),
        o(`button`, {
          type: `button`,
          class: `btn se-play`,
          'aria-pressed': B,
          title: B
            ? c(`Stop`)
            : z.errors.length > 0
              ? c(`Fix the errors first`)
              : c(`Play the draft · Edits are heard from the next bar`),
          onClick: Fe,
          disabled: !B && z.errors.length > 0,
          children: [o(B ? oe : de, {}), c(B ? `Stop` : `Play`)],
        }),
        !x.libraryRevision &&
          o(`button`, {
            type: `button`,
            class: `btn btn--primary`,
            title: I.value
              ? c(`Saved in this browser`)
              : z.errors.length > 0
                ? c(`Fix the errors first`)
                : c(`Save · Kept in this browser only`),
            onClick: Ie,
            disabled: I.value || z.errors.length > 0,
            children: I.value ? c(`Saved`) : c(`Save`),
          }),
      ],
    }),
    Be =
      Q.capo || $
        ? o(`p`, {
            class: `se-keyline`,
            children: [
              Q.capo ? o(`span`, { children: h(Q.key, Q.capo, Q.tuning) }) : null,
              $ && o(`em`, { children: c(`Fewer barre chords:`) }),
              $ &&
                o(`button`, {
                  type: `button`,
                  class: `text-btn`,
                  title: c(`{open} of {total} chords open, now {openNow}. Sounds the same.`, {
                    open: $.open,
                    total: z.chords.length,
                    openNow: $.openNow,
                  }),
                  onClick: () => J(-$.semis, $.capo),
                  children: c(`Use capo {capo} ({key} shapes)`, { capo: $.capo, key: $.shapes }),
                }),
            ],
          })
        : null;
  return o(ne, {
    id: `panel-song-editor`,
    title: Re,
    kind: `editor`,
    onClose: p,
    actions: ze,
    children: [
      o(re, {
        title: z.progression.name,
        source: N.text,
        state: D.state,
        revision: D.items.find((e) => e.kind === `song` && e.id === C.value)?.revision,
        disabled: !!z.errors.length || X,
        prepare: () => {
          let e = v(N.text, d);
          if (e.errors.length) throw Error(c(`Fix the errors first`));
          let t = x.libraryRevision ? x.id : Ie()?.id;
          if (!t) throw Error(c(`Fix the errors first`));
          return { id: t, base: x.libraryRevision, document: se(e.progression.name, N.text) };
        },
        onSaved: (e) => {
          (x.libraryRevision && ue(x, N.text, e), O(M.peek()).text === N.text && (I.value = !0));
        },
      }),
      F.value.length > 0 &&
        o(`div`, {
          class: `se-notes`,
          role: `status`,
          children: [
            o(`ul`, { children: F.value.map((e, t) => o(`li`, { children: e }, t)) }),
            o(`button`, {
              type: `button`,
              class: `btn btn--icon`,
              'aria-label': c(`Dismiss`),
              title: c(`Hide these notes`),
              onClick: () => (F.value = []),
              children: `×`,
            }),
          ],
        }),
      o(`div`, {
        class: `se-fields`,
        children: [
          o(`label`, {
            class: `se-field se-field--title`,
            children: [
              c(`Title`),
              o(`input`, {
                class: `sel`,
                type: `text`,
                dir: `auto`,
                placeholder: c(`Song title`),
                value: Y.title,
                onInput: (e) => V({ title: e.currentTarget.value }),
              }),
            ],
          }),
          o(`div`, {
            class: `se-field se-field--key`,
            children: [
              o(`label`, { for: `se-key`, children: c(`Key`) }),
              o(`div`, {
                class: `se-key-row`,
                children: [
                  o(`select`, {
                    id: `se-key`,
                    class: `sel`,
                    title: c(`Key · Auto reads it from the chords`),
                    value: Y.key,
                    onChange: (e) => V({ key: e.currentTarget.value }),
                    children: [
                      o(`option`, {
                        value: ``,
                        children: c(`Auto ({key})`, { key: z.progression.song?.key ?? `G` }),
                      }),
                      Y.key && !n.includes(Y.key) && o(`option`, { value: Y.key, children: Y.key }),
                      n.map((e) => o(`option`, { value: e, children: e }, e)),
                    ],
                  }),
                  o(`div`, {
                    class: `se-transpose`,
                    role: `group`,
                    'aria-label': c(`Transpose`),
                    children: [
                      o(`button`, {
                        type: `button`,
                        class: `btn`,
                        'aria-label': c(`Transpose down a half step`),
                        title: c(`Transpose down a half step`),
                        disabled: X,
                        onClick: () => J(-1),
                        children: o(`svg`, {
                          viewBox: `0 0 12 12`,
                          'aria-hidden': `true`,
                          children: o(`path`, { d: `M2.5 6h7` }),
                        }),
                      }),
                      o(`button`, {
                        type: `button`,
                        class: `btn`,
                        'aria-label': c(`Transpose up a half step`),
                        title: c(`Transpose up a half step`),
                        disabled: X,
                        onClick: () => J(1),
                        children: o(`svg`, {
                          viewBox: `0 0 12 12`,
                          'aria-hidden': `true`,
                          children: o(`path`, { d: `M2.5 6h7M6 2.5v7` }),
                        }),
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
          o(`label`, {
            class: `se-field se-field--num`,
            children: [
              c(`Tempo`),
              o(`input`, {
                class: `sel`,
                type: `number`,
                min: 10,
                max: 220,
                step: 1,
                title: c(`Tempo in beats per minute · 10 to 220`),
                ref: U,
                value: H.value ?? String(Y.bpm),
                onInput: (e) => {
                  let t = e.currentTarget;
                  e instanceof InputEvent &&
                  e.inputType !== `` &&
                  e.inputType !== `insertReplacementText`
                    ? (H.value = t.value)
                    : W(t);
                },
                onBlur: (e) => W(e.currentTarget),
                onKeyDown: (e) => {
                  e.key === `Enter` && e.currentTarget.blur();
                },
              }),
            ],
          }),
          o(`label`, {
            class: `se-field se-field--num`,
            children: [
              c(`Meter`),
              o(`select`, {
                class: `sel`,
                title: c(`Time signature · The pattern follows it when it can`),
                value: Y.meter,
                onChange: (e) => V({ meter: e.currentTarget.value }),
                children: Se.map((e) => o(`option`, { value: e, children: e }, e)),
              }),
            ],
          }),
          o(`label`, {
            class: `se-field se-field--capo`,
            children: [
              c(`Capo`),
              o(`select`, {
                class: `sel`,
                title: c(`Capo · The shapes stay, the song sounds higher`),
                value: String(Y.capo),
                onChange: (e) => V({ capo: Number(e.currentTarget.value) }),
                children: Ee.map((e) =>
                  o(
                    `option`,
                    { value: String(e), children: e === 0 ? c(`None`) : c(`Fret {n}`, { n: e }) },
                    e,
                  ),
                ),
              }),
            ],
          }),
          o(`label`, {
            class: `se-field se-field--pattern`,
            children: [
              c(`Strum or picking`),
              o(`select`, {
                class: `sel`,
                disabled: Z,
                title: c(`One strum or picking pattern for the whole song`),
                value: Z ? `picked` : Y.pattern.id,
                onChange: (e) => V({ pattern: xe(e.currentTarget.value) }),
                children: [
                  Z && o(`option`, { value: `picked`, children: c(`The file's own notes`) }),
                  Le.map((e) =>
                    o(
                      `optgroup`,
                      {
                        label: c(e.label),
                        children: e.items.map((e) =>
                          o(`option`, { value: e.id, children: c(e.name) }, e.id),
                        ),
                      },
                      e.label,
                    ),
                  ),
                ],
              }),
            ],
          }),
        ],
      }),
      o(`div`, {
        class: `se-main`,
        children: [
          o(`div`, {
            class: `se-pane se-pane--chords`,
            children: [
              o(`div`, {
                class: `se-pane-head`,
                children: [
                  o(`label`, { class: `se-pane-title`, for: `se-body`, children: c(`Chords`) }),
                  o(le, {
                    class: `text-btn se-help-btn se-gp-open`,
                    title: c(
                      `Open a Guitar Pro file from your computer. It stays in this browser.`,
                    ),
                    onFile: (e) => void Ne(e),
                    children: c(`Open Guitar Pro file`),
                  }),
                  !X &&
                    o(`button`, {
                      type: `button`,
                      class: `text-btn se-help-btn`,
                      'aria-pressed': R.value,
                      title: c(`How to write chords, parts and repeats`),
                      onClick: () => (R.value = !R.value),
                      children: c(`How to write`),
                    }),
                ],
              }),
              Z &&
                T.value &&
                o(je, {
                  tracks: T.value.tracks,
                  auto: T.value.auto,
                  used: T.value.used,
                  onChange: (e) => void Pe(e),
                }),
              o(`textarea`, {
                id: `se-body`,
                ref: L,
                class: `se-area`,
                spellcheck: !1,
                autocapitalize: `off`,
                autocomplete: `off`,
                placeholder: c(`Type the chords or paste a song here`),
                value: Y.body,
                onInput: (e) => V({ body: e.currentTarget.value }),
                onPaste: Me,
                onKeyDown: (e) => {
                  e.key === `Escape` && (e.preventDefault(), e.currentTarget.blur());
                },
              }),
              !X && o(A, { list: z.errors, kind: `error`, headerLines: N.headerLines, onGo: G }),
              !X &&
                o(A, { list: z.warnings, kind: `warning`, headerLines: N.headerLines, onGo: G }),
            ],
          }),
          o(`div`, {
            class: `se-pane se-side`,
            children:
              X || R.value
                ? o(Ae, {
                    onExample: X ? () => V({ body: ke }) : void 0,
                    onHide: X ? void 0 : () => (R.value = !1),
                  })
                : o(Oe, {
                    c: z,
                    store: m,
                    playing: B,
                    tip: Be,
                    pattern: Z ? null : o(De, { song: Y, c: z, store: m, playing: B }),
                  }),
          }),
        ],
      }),
    ],
  });
}
export { j as default };
