// Edição local: Biblioteca de músicas e gravações, filtros, seleção e capas.
// Caminhos originais preservados. Consulte docs/ARQUITETURA.md antes de renomear módulos.
const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      'assets/GuitarProImport-uGz8GAV4.js',
      'assets/msg-Dfvzj6n2.js',
      'assets/music-B3Lp4KF_.js',
      'assets/analytics-BOt-bZiq.js',
      'assets/catalog-CrWjazFb.js',
      'assets/rolldown-runtime-DK3Fl9T5.js',
      'assets/notes-B0u1JHH8.js',
      'assets/i18n-S-B_ADX3.js',
      'assets/signals-CSqnLZAQ.js',
      'assets/early-F-7VY4IS.js',
      'assets/chordSymbol-BUnYjfCz.js',
      'assets/levels-D14XIcuv.js',
      'assets/timing-vFlwY-Gk.js',
      'assets/format-VBfQu45A.js',
      'assets/library-C_Gm9zW1.js',
      'assets/keys-BmcoUeIG.js',
      'assets/keySpellings-MW2UXGVx.js',
      'assets/dist-Cm-Jdib2.js',
      'assets/bass-NOeVxJKt.js',
      'assets/songs-Csvbjxbc.js',
      'assets/register-BTPuKY8-.js',
      'assets/preact-DQLwzdTU.js',
      'assets/brand-kbYwbHc1.js',
      'assets/link-BcVYThMr.js',
      'assets/library-D8XbmPgM.js',
      'assets/presets-DyRXxPv2.js',
      'assets/audio-CMaXBdLq.js',
      'assets/main-BBPtJzU8.js',
      'assets/notes-BHX5YtbP.js',
      'assets/hold-CZC4kSUp.js',
      'assets/headstock-orientation-DAqq-aBx.js',
      'assets/acoustic-art-BB5Lb9jE.js',
      'assets/main-X2IgubV8.css',
      'assets/songs-rNg9gNd-.css',
    ]),
) => i.map((i) => d[i]);
import { a as e, o as t } from './signals-CSqnLZAQ.js';
import { t as n } from './msg-Dfvzj6n2.js';
import { n as r } from './music-B3Lp4KF_.js';
import { c as i } from './analytics-BOt-bZiq.js';
import { C as a, F as o, P as s, R as c, b as l, l as u } from './catalog-CrWjazFb.js';
import { l as d, s as f } from './notes-B0u1JHH8.js';
import { f as p, v as m } from './register-BTPuKY8-.js';
import { O as h } from './keys-BmcoUeIG.js';
import { d as g, i as _, l as v, n as y, o as b, r as x, s as S } from './preact-DQLwzdTU.js';
import { n as C } from './brand-kbYwbHc1.js';
import { Mt as w, a as T, i as E, n as D, o as O, r as k } from './main-BBPtJzU8.js';
import { o as A, t as ee } from './link-BcVYThMr.js';
import { d as j, o as te, u as M } from './i18n-S-B_ADX3.js';
import {
  a as ne,
  c as re,
  l as ie,
  n as ae,
  s as oe,
  t as se,
  u as N,
} from './library-D8XbmPgM.js';
import { i as P, n as F, o as I, r as L, s as R, u as z } from './icons-YXUXUp2S.js';
import { c as ce, u as le } from './instrumentTiles-CL1DGNNo.js';
import { a as ue, l as de } from './chordSymbol-BUnYjfCz.js';
import { D as B } from './presets-DyRXxPv2.js';
import {
  A as fe,
  D as pe,
  E as V,
  O as me,
  T as he,
  j as ge,
  m as _e,
  p as H,
  v as ve,
  w as ye,
} from './lazy-DAs_55i4.js';
import { i as U, r as be } from './song-session-CYsYccO8.js';
import { l as xe, s as Se } from './status-BTZgs2Pd.js';
import { t as Ce } from './barStarts-CM_K1JDT.js';
import { n as we, t as Te } from './progression-pvLVE0Eh.js';
import { t as W } from './songPattern-Cmf_14U1.js';
import './catalog-Q5EUlSOY.js';
import { o as Ee, r as De } from './pages-BcWw82Rz.js';
import { n as Oe } from './accountSave-BDYbPueD.js';
import { keyText as ke } from './keyText-CN8P9-H6.js';
import { deleteUserSong as Ae, l as je } from './library-C_Gm9zW1.js';
import { SongPattern as Me } from './SongPattern-Bqnb8WQu.js';
import { t as G } from './Tip-BQ3fVUSQ.js';
import { t as Ne } from './Sheet-VzOIvnNN.js';
import { namesFor as Pe } from './RhythmPanel-ZyAVI2pU.js';
import {
  a as Fe,
  g as Ie,
  h as Le,
  m as K,
  n as Re,
  o as ze,
  r as Be,
  t as Ve,
} from './songs-Csvbjxbc.js';
var He = { acoustic: F, nylon: z, electric: R, bass: L },
  q = { acoustic: n(`Acoustic`), nylon: n(`Classic`), electric: n(`Electric`), bass: n(`Bass`) },
  Ue = new Intl.DateTimeFormat(void 0, {
    month: `short`,
    day: `numeric`,
    hour: `numeric`,
    minute: `2-digit`,
  });
function We(e, t) {
  let n = URL.createObjectURL(e),
    r = document.createElement(`a`);
  ((r.href = n),
    (r.download = t),
    (r.style.display = `none`),
    document.body.append(r),
    r.click(),
    r.remove(),
    setTimeout(() => URL.revokeObjectURL(n), 1e4));
}
var J = (e, t, n) => (n instanceof Error && n.message ? M(t, { detail: n.message }) : M(e));
function Ge({
  deps: e,
  onClose: t,
  filterBySong: r = !0,
  guest: i = !1,
  savedIds: a,
  children: o,
}) {
  let { store: c, engine: l } = e;
  v(() => {
    E.value = !0;
  }, []);
  let u = O.value,
    d = r ? c.recordingSongFilter.value : null,
    f = ge(c.takes.value).filter((e) => !d || e.rhythm.progression === d),
    p = x(null),
    m = x(null),
    h = x(null),
    b = c.recorderState.value === `replaying` ? c.replayRequested.value : null,
    S = c.recorderState.value,
    C = _(S),
    w = _(null);
  (v(() => {
    let e = w.current;
    if (!r || !e) return;
    let t = e.closest(`.library-section`) ?? e,
      n = t.parentElement;
    for (; n && !/(auto|scroll)/.test(getComputedStyle(n).overflowY);) n = n.parentElement;
    if (!n) return;
    let i = n,
      a = !1,
      o = () => {
        if (a) return;
        let n = i.getBoundingClientRect(),
          r = t.getBoundingClientRect().top,
          o = e.querySelector(`.session-actions`)?.getBoundingClientRect();
        (r >= n.top && (!o || o.bottom <= n.bottom)) || (i.scrollTop += r - n.top);
      },
      s = () => {
        a = !0;
      };
    o();
    let c = typeof ResizeObserver > `u` ? null : new ResizeObserver(o),
      l = e.closest(`.account-library`) ?? t;
    c?.observe(l);
    for (let e of [`wheel`, `touchstart`, `pointerdown`, `keydown`])
      i.addEventListener(e, s, { passive: !0 });
    let u = setTimeout(s, 2500);
    return () => {
      ((a = !0), clearTimeout(u), c?.disconnect());
      for (let e of [`wheel`, `touchstart`, `pointerdown`, `keydown`]) i.removeEventListener(e, s);
    };
  }, [r]),
    v(
      () => () => {
        let e = document.activeElement;
        e instanceof HTMLInputElement &&
          e.classList.contains(`take-name`) &&
          w.current?.contains(e) &&
          e.blur();
      },
      [],
    ),
    v(() => {
      let e = C.current;
      ((C.current = S), e === `idle` && (S === `countIn` || S === `recording`) && t(!1));
    }, [S]));
  let T = (e, t) => {
      let r = t === `wav` ? `wav` : V(e.audioMime);
      u &&
        r &&
        ((h.value = `${e.id}:${t}`),
        u
          .exportTake(e.id, t)
          .then((t) => We(t, me(e.name, r)))
          .catch(
            (e) =>
              (p.value = J(
                n(`Couldn't export this take.`),
                n(`Couldn't export this take ({detail}).`),
                e,
              )),
          )
          .finally(() => (h.value = null)));
    },
    D = (e, t) => {
      if (t.value === e.name) return;
      let r = ye(t.value, e.name);
      ((t.value = r),
        u &&
          r !== e.name &&
          u.renameTake(e.id, r).catch((r) => {
            ((t.value = e.name),
              (p.value = J(
                n(`Couldn't rename this take.`),
                n(`Couldn't rename this take ({detail}).`),
                r,
              )));
          }));
    },
    k = (e) => {
      ((m.value = null),
        u
          ?.deleteTake(e.id)
          .catch(
            (e) =>
              (p.value = J(
                n(`Couldn't delete this take.`),
                n(`Couldn't delete this take ({detail}).`),
                e,
              )),
          ));
    },
    A = (e) => {
      ((c.originalReplayRequested.value = null),
        l.unlock(),
        (c.replayRequested.value = b === e.id ? null : e.id));
    };
  return y(`div`, {
    class: `recordings-content`,
    ref: w,
    children: [
      y(`div`, {
        class: `rb panel-transport`,
        role: `group`,
        'aria-label': M(`Record`),
        children: [
          y(ve, { deps: e }),
          y(G, {
            class: `muted lib-rec-note`,
            heading: M(`Capture your playing`),
            icon: `music`,
            compact: !0,
            children: M(
              `Records your playing and the band. Exports keep the original recorded sound.`,
            ),
          }),
        ],
      }),
      y(`div`, {
        class: `session-actions`,
        children: [
          y(`button`, {
            type: `button`,
            class: `btn lib-record-start`,
            disabled: c.recorderState.value !== `idle`,
            title:
              f.length === 0
                ? M(`Record`)
                : M(`Record another take · Starts recording the song and closes this menu`),
            onClick: () => {
              (be(e), t(!1));
            },
            children: f.length === 0 ? M(`Record`) : M(`Record another take`),
          }),
          d &&
            y(g, {
              children: [
                y(`span`, {
                  class: `muted`,
                  children: s(d)?.name ?? f[0]?.songName ?? M(`Song recordings`),
                }),
                y(`button`, {
                  type: `button`,
                  class: `btn`,
                  title: M(`Show the takes of every song`),
                  onClick: () => (c.recordingSongFilter.value = null),
                  children: M(`All recordings`),
                }),
              ],
            }),
        ],
      }),
      o,
      y(`h4`, { class: `rp-h`, children: M(`Recordings on this device`) }),
      b &&
        !b.startsWith(`library:`) &&
        y(G, {
          class: `lib-hint`,
          heading: M(`Try another sound`),
          icon: `music`,
          children: M(
            `Replaying with your current sound. Change the preset to hear it differently.`,
          ),
        }),
      p.value &&
        y(`p`, {
          class: `lib-msg`,
          role: `alert`,
          children: [
            y(`span`, { children: p.value }),
            y(`button`, {
              type: `button`,
              class: `btn`,
              onClick: () => (p.value = null),
              children: M(`Dismiss`),
            }),
          ],
        }),
      !u && y(`p`, { class: `muted`, children: M(`Loading your takes`) }),
      u &&
        f.length === 0 &&
        y(`p`, {
          class: `lib-empty`,
          children: M(
            `No takes yet. Press the red record button above, play something, then press it again to stop.`,
          ),
        }),
      y(`ul`, {
        class: `takes`,
        children: f.map((e) => {
          let n = He[e.instrument] ?? F,
            r = !!e.audioMime && e.audioBytes > 0,
            o = V(e.audioMime),
            d = b === e.id;
          return y(
            `li`,
            {
              class: `take`,
              'data-replaying': d || void 0,
              children: [
                y(`div`, {
                  class: `take-top`,
                  children: [
                    y(`span`, {
                      class: `take-icon`,
                      title: M(q[e.instrument]),
                      children: [
                        y(n, {}),
                        y(`span`, { class: `sr-only`, children: M(q[e.instrument]) }),
                      ],
                    }),
                    y(`input`, {
                      class: `take-name`,
                      type: `text`,
                      'aria-label': M(`Take name`),
                      title: M(`Take name · Enter saves, Escape puts the old name back`),
                      defaultValue: e.name,
                      maxLength: 60,
                      disabled: !u,
                      onBlur: (t) => {
                        let n = t.currentTarget;
                        (D(e, n), n.setSelectionRange(0, 0), (n.scrollLeft = 0));
                      },
                      onKeyDown: (t) => {
                        t.key === `Enter`
                          ? t.currentTarget.blur()
                          : t.key === `Escape` &&
                            (t.preventDefault(),
                            (t.currentTarget.value = e.name),
                            t.currentTarget.blur());
                      },
                    }),
                  ],
                }),
                y(`p`, {
                  class: `take-meta`,
                  children: [
                    he(e.durationSec),
                    `, `,
                    Ue.format(e.createdAt),
                    e.songName && ` · ${e.songName}`,
                    !r && y(g, { children: [`, `, M(`replay only`)] }),
                  ],
                }),
                m.value === e.id
                  ? y(`div`, {
                      class: `take-confirm`,
                      role: `group`,
                      'aria-label': M(`Confirm delete`),
                      children: [
                        y(`span`, {
                          children: M(`Delete {name}? You can't undo this.`, { name: e.name }),
                        }),
                        y(`button`, {
                          type: `button`,
                          class: `btn btn--danger`,
                          onClick: () => k(e),
                          children: M(`Delete`),
                        }),
                        y(`button`, {
                          type: `button`,
                          class: `btn`,
                          onClick: () => (m.value = null),
                          children: M(`Keep`),
                        }),
                      ],
                    })
                  : y(`div`, {
                      class: `take-actions`,
                      children: [
                        y(
                          Ie,
                          {
                            alreadySaved: a?.has(e.id),
                            onSignIn: i ? () => N(e.id) : void 0,
                            prepare: () => Oe(e.id),
                          },
                          e.name + `:` + i + `:` + a?.has(e.id),
                        ),
                        y(`button`, {
                          type: `button`,
                          class: `btn`,
                          'aria-pressed': d,
                          disabled: !u || c.recordRequested.value || S === `saving`,
                          title: M(
                            d
                              ? `Stop the replay`
                              : `Try current sound · Replays your playing through the sound and preset chosen now`,
                          ),
                          onClick: () => A(e),
                          children: M(d ? `Stop replay` : `Try current sound`),
                        }),
                        r &&
                          y(`button`, {
                            type: `button`,
                            class: `btn`,
                            disabled:
                              !u || c.recordRequested.value || c.recorderState.value === `saving`,
                            'aria-pressed': c.originalReplayRequested.value === e.id,
                            title:
                              c.originalReplayRequested.value === e.id
                                ? M(`Stop the original`)
                                : M(`Listen to original · The audio as it was recorded`),
                            onClick: () => {
                              c.originalReplayRequested.peek() === e.id
                                ? B(c)
                                : (l.unlock(),
                                  (c.replayRequested.value = null),
                                  (c.originalReplayRequested.value = e.id));
                            },
                            children:
                              c.originalReplayRequested.value === e.id
                                ? M(`Stop original`)
                                : M(`Listen to original`),
                          }),
                        e.rhythm.progression &&
                          y(`button`, {
                            type: `button`,
                            class: `btn`,
                            disabled: !s(e.rhythm.progression),
                            title: s(e.rhythm.progression)
                              ? M(`Return to song · Loads the song this take was recorded with`)
                              : M(`This song is no longer available`),
                            onClick: () => {
                              let n = s(e.rhythm.progression);
                              n && (B(c), U(c, n), t(!1));
                            },
                            children: M(`Return to song`),
                          }),
                        r &&
                          y(`button`, {
                            type: `button`,
                            class: `btn`,
                            disabled: !u || h.value !== null,
                            title: M(`Uncompressed, best for editing`),
                            onClick: () => T(e, `wav`),
                            children: h.value === `${e.id}:wav` ? M(`Preparing WAV`) : `WAV`,
                          }),
                        r &&
                          o &&
                          y(`button`, {
                            type: `button`,
                            class: `btn`,
                            disabled: !u || h.value !== null,
                            title: M(`Small file, good for sharing`),
                            onClick: () => T(e, `compressed`),
                            children:
                              h.value === `${e.id}:compressed` ? M(`Preparing`) : pe(e.audioMime),
                          }),
                        y(`button`, {
                          type: `button`,
                          class: `btn take-delete`,
                          'aria-label': M(`Delete {name}`, { name: e.name }),
                          disabled: !u,
                          onClick: () => (m.value = e.id),
                          children: M(`Delete`),
                        }),
                      ],
                    }),
              ],
            },
            e.id,
          );
        }),
      }),
    ],
  });
}
function Ke({ deps: e, listen: t, children: n }) {
  let [r, i] = S(``),
    [a, o] = S(!1),
    [s, l] = S(null),
    u = _(null),
    d = _(null),
    [f, p] = S(!1),
    [m, h] = S(``),
    [g, b] = S(``),
    [x, w] = S(``),
    [E, D] = S(0),
    O = _(0),
    k = Le(E),
    { items: j, state: N } = k,
    P = A.value,
    { store: F, engine: I } = e;
  (v(() => {
    function e(e) {
      if (!F.replayRequested.peek()?.startsWith(`library:`)) return;
      let { code: t, message: n } = e.detail ?? {};
      (i(fe(t, n)), o(!1));
    }
    return (
      window.addEventListener(`guitarru:recorder-error`, e),
      () => window.removeEventListener(`guitarru:recorder-error`, e)
    );
  }, [F]),
    v(() => {
      if (N !== `ready`) return;
      let e = !0;
      return (
        re()
          .then((t) => {
            t && e && l(t);
          })
          .catch((t) => {
            e && (i(t.message), o(!(t instanceof se) || t.retryable));
          }),
        () => {
          ((e = !1), O.current++);
        }
      );
    }, [N, E, P]),
    v(() => {
      s &&
        s !== d.current &&
        u.current &&
        ((d.current = s),
        u.current.focus({ preventScroll: !0 }),
        u.current.scrollIntoView({ block: `nearest` }));
    }, [s, j]));
  async function L(e, n) {
    if (f) return;
    n === `play` && I.unlock();
    let r = O.current;
    (p(!0), i(``), o(!1), l(null));
    try {
      if (n === `delete`) {
        (await ae(e), b(``));
        return;
      }
      let { document: i, revision: a } = await oe(e);
      if (r !== O.current) return;
      if (n === `rename`) {
        (await ie({ id: e.id, document: { ...i, title: x.trim() }, base: e.revision }, !1), h(``));
        return;
      }
      if (i.kind === `song`) {
        if (n === `edit`) K(F, { source: i.source, id: e.id, libraryRevision: a });
        else {
          let n = je(i.source, `user:library:` + e.id);
          if (n.errors.length) throw Error(M(`Fix the errors first`));
          (c(n), t(n.progression));
        }
      } else {
        let t = `library:` + e.id;
        ((F.originalReplayRequested.value = null),
          (F.replayRequested.value = null),
          (T.value = {
            ...i.performance,
            name: i.title,
            id: t,
            events: i.events,
            audioBytes: 0,
            audioMime: null,
          }),
          (F.replayRequested.value = t));
      }
    } catch (e) {
      i(e instanceof Error ? e.message : M(`Could not reach Guitoro. Please try again.`));
    } finally {
      p(!1);
    }
  }
  let R = ne(),
    z = R.pathname + R.search + R.hash;
  return y(`section`, {
    class: `account-library`,
    'aria-label': M(`My Library`),
    children: [
      r &&
        y(`p`, {
          role: `alert`,
          class: `lib-msg`,
          children: [
            y(`span`, { children: r }),
            y(`span`, {
              class: `lib-msg-actions`,
              children: [
                a &&
                  y(`button`, {
                    type: `button`,
                    class: `btn`,
                    onClick: () => {
                      (i(``), D(E + 1));
                    },
                    children: M(`Try again`),
                  }),
                y(`button`, {
                  type: `button`,
                  class: `btn`,
                  onClick: () => {
                    (i(``), o(!1));
                  },
                  children: M(`Dismiss`),
                }),
              ],
            }),
          ],
        }),
      C.accounts && N === `loading` && y(`p`, { role: `status`, children: M(`Loading…`) }),
      N === `guest` &&
        y(`p`, {
          children: [
            y(`a`, {
              href: ee(
                z,
                new URLSearchParams(location.search).has(`librarySave`)
                  ? location.pathname + location.search + location.hash
                  : z,
              ),
              children: M(`Sign in`),
            }),
            ` · `,
            M(`Keep your songs and recordings across devices.`),
          ],
        }),
      N === `error` &&
        y(`p`, {
          role: `alert`,
          children: [
            k.error?.message ?? M(`Could not reach Guitoro. Please try again.`),
            ` `,
            k.error?.retryable !== !1 &&
              y(`button`, { class: `btn`, onClick: () => D(E + 1), children: M(`Try again`) }),
          ],
        }),
      n((e) => {
        let t = j.filter((t) => t.kind === e);
        return N !== `ready` || !t.length
          ? null
          : y(`div`, {
              class: `library-saved-group`,
              children: [
                y(`h4`, { class: `rp-h`, children: M(`Your account`) }),
                y(`ul`, {
                  class: `takes`,
                  children: t.map((t) => {
                    let n = t.kind + `/` + t.id,
                      r =
                        t.kind === `recording`
                          ? F.replayRequested.value === `library:` + t.id
                          : F.progression.value === `user:library:` + t.id && F.playRequested.value,
                      i = s?.kind === e && s.id === t.id;
                    return y(
                      `li`,
                      {
                        class: `take`,
                        'data-kind': t.kind,
                        'data-just-saved': i || void 0,
                        tabIndex: i ? -1 : void 0,
                        ref: i ? u : void 0,
                        children: [
                          i &&
                            y(`small`, {
                              role: `status`,
                              class: `library-save-confirmation`,
                              children: [`✓ `, M(`Saved to My Library`)],
                            }),
                          y(`small`, {
                            class: `library-meta`,
                            children: [
                              t.kind === `song` ? M(`Song`) : M(`Recording`),
                              y(`time`, {
                                dateTime: new Date(t.savedAt).toISOString(),
                                children: new Date(t.savedAt).toLocaleDateString(
                                  te.value.startsWith(`pseudo`) ? `en` : te.value,
                                  { year: `numeric`, month: `short`, day: `numeric` },
                                ),
                              }),
                            ],
                          }),
                          y(`strong`, { children: y(`bdi`, { children: t.title }) }),
                          m === n
                            ? y(`form`, {
                                class: `take-actions`,
                                onSubmit: (e) => {
                                  (e.preventDefault(), L(t, `rename`));
                                },
                                children: [
                                  y(`input`, {
                                    'aria-label': M(`Take name`),
                                    maxLength: 100,
                                    value: x,
                                    onInput: (e) => w(e.currentTarget.value),
                                  }),
                                  y(`button`, {
                                    class: `btn`,
                                    disabled: f || !x.trim(),
                                    children: M(`Save`),
                                  }),
                                  y(`button`, {
                                    type: `button`,
                                    class: `btn`,
                                    onClick: () => h(``),
                                    children: M(`Cancel`),
                                  }),
                                ],
                              })
                            : g === n
                              ? y(`div`, {
                                  class: `take-confirm`,
                                  children: [
                                    y(`span`, {
                                      children: M(`Delete {name}? You can't undo this.`, {
                                        name: t.title,
                                      }),
                                    }),
                                    y(`button`, {
                                      class: `btn`,
                                      disabled: f,
                                      onClick: () => L(t, `delete`),
                                      children: M(`Delete`),
                                    }),
                                    y(`button`, {
                                      class: `btn`,
                                      onClick: () => b(``),
                                      children: M(`Keep`),
                                    }),
                                  ],
                                })
                              : y(`div`, {
                                  class: `take-actions`,
                                  children: [
                                    y(`button`, {
                                      class: `btn btn--primary`,
                                      disabled:
                                        f ||
                                        F.recorderState.value === `recording` ||
                                        F.recordRequested.value,
                                      onClick: () => {
                                        r
                                          ? t.kind === `song`
                                            ? (F.playRequested.value = !1)
                                            : (F.replayRequested.value = null)
                                          : L(t, `play`);
                                      },
                                      children: M(r ? `Stop` : `Play`),
                                    }),
                                    t.kind === `song`
                                      ? y(`button`, {
                                          class: `btn`,
                                          disabled: f,
                                          onClick: () => L(t, `edit`),
                                          children: M(`Edit`),
                                        })
                                      : y(`button`, {
                                          class: `btn`,
                                          disabled: f,
                                          onClick: () => {
                                            (w(t.title), h(n));
                                          },
                                          children: M(`Rename`),
                                        }),
                                    y(`button`, {
                                      class: `btn take-delete`,
                                      disabled: f,
                                      onClick: () => b(n),
                                      children: M(`Delete`),
                                    }),
                                  ],
                                }),
                        ],
                      },
                      n,
                    );
                  }),
                }),
              ],
            });
      }, k),
    ],
  });
}
function qe({ anchor: e, id: t, onClose: n, children: r }) {
  let i = _(null);
  return (
    b(() => {
      let t = i.current,
        r = e.current;
      if (!t || !r) return;
      let a = () => {
        let e = r.getBoundingClientRect(),
          i = r.closest(`.song-item`).getBoundingClientRect(),
          a = r.closest(`.rp-body`)?.getBoundingClientRect();
        if (a && (e.bottom < a.top || e.top > a.bottom)) {
          n();
          return;
        }
        let o = t.currentCSSZoom || 1;
        t.style.width = `${Math.min(Math.max(i.width, 280 * o), window.innerWidth - 24) / o}px`;
        let s = t.offsetWidth * o,
          c = t.offsetHeight * o;
        t.style.left = `${Math.max(12, Math.min(i.left, window.innerWidth - s - 12)) / o}px`;
        let l = e.bottom + 8 + c <= window.innerHeight - 12;
        t.style.top = `${(l ? e.bottom + 8 : Math.max(12, e.top - 8 - c)) / o}px`;
      };
      (t.showPopover(), a());
      let o = new ResizeObserver(a);
      o.observe(t);
      let s = (e) => {
        e.key === `Escape` && (e.preventDefault(), e.stopPropagation(), n(), r.focus());
      };
      return (
        window.addEventListener(`resize`, a),
        document.addEventListener(`scroll`, a, !0),
        document.addEventListener(`keydown`, s, !0),
        () => {
          (o.disconnect(),
            window.removeEventListener(`resize`, a),
            document.removeEventListener(`scroll`, a, !0),
            document.removeEventListener(`keydown`, s, !0));
        }
      );
    }, []),
    y(`div`, {
      ref: i,
      id: t,
      class: `song-more`,
      popover: `auto`,
      role: `region`,
      'aria-label': M(`Song tab`),
      onToggle: (e) => {
        e.newState === `closed` && n();
      },
      children: r,
    })
  );
}
var Je = (e) => (e === null ? `x` : String(e));
function Ye(e) {
  return h(e.song?.tuning ? { tuning: e.song.tuning } : {}, () => Xe(e));
}
function Xe(e) {
  let t = e.song,
    n = a(t.pattern),
    i = l(t.drums),
    s = n ? n.stepsPerBeat === 3 && n.beatsPerBar === 2 : i?.meter.unit === 8,
    c = n?.beatsPerBar ?? (i ? o(i.meter) : 4),
    u = s ? `6/8` : `${c}/4`,
    p = [`{title: ${e.name} (my copy)}`, `{key: ${t.key}}`, `{tempo: ${t.bpm}}`, `{time: ${u}}`];
  if ((t.capo && p.push(`{capo: ${t.capo}}`), t.tuning)) {
    let e = t.tuning.some((e) => [1, 3, 6, 8, 10].includes(e % 12));
    p.push(
      `{x_tuning: ${t.tuning.map((t, n) => d(t, e) + (f(t % 12, r[n]) === t ? `` : String(Math.floor(t / 12) - 1))).join(` `)}}`,
    );
  }
  p.push(`{x_drums: ${t.drums ?? `off`}}`);
  let m = [],
    h = new Set(),
    g = [];
  for (let n = 0; n < e.bars.length; n++) {
    let r = Te(e.bars[n]),
      i = [];
    for (let a = 0; a < r.length; a++) {
      let o = we(e.bars, n, t.key, t.heldTops, a, t.voicings),
        s = o?.name ?? r[a];
      if ((i.push(s), !o || h.has(s))) continue;
      h.add(s);
      let c = de(s);
      (c && ue(c, t.tuning ? { tuning: t.tuning } : {}).frets.every((e, t) => e === o.frets[t])) ||
        m.push(`{define: ${s} base-fret 1 frets ${o.frets.map(Je).join(` `)}}`);
    }
    if (i.length < 2) {
      g.push(i[0]);
      continue;
    }
    let a = Ce(e.bars[n], c),
      o = a.every((e) => e % 4 == 0) ? 1 : a.every((e) => e % 2 == 0) ? 2 : 4,
      s = Array(c * o).fill(`.`);
    (i.forEach((e, t) => (s[((a[t] ?? 0) * o) / 4] = e)), g.push(s.join(` `)));
  }
  (p.push(...m, ``, `{start_of_verse: Song}`), n && p.push(`{x_pattern: ${n.id}}`));
  for (let e = 0; e < g.length; e += 4) p.push(`| ${g.slice(e, e + 4).join(` | `)} |`);
  return (
    p.push(`{end_of_verse}`),
    p.join(`
`) +
      `
`
  );
}
function Ze(e, t = Date.now()) {
  let n = e ? Date.parse(`${e}T00:00:00`) : NaN;
  return Number.isFinite(n) && e >= `2026-11-24` && t - n < 2592e6;
}
var Qe = n(`Electric`),
  $e = n(`New`),
  et = `Dev`,
  tt = `In review: dev server only, not on guitoro.com`,
  nt = [
    { value: `mine`, label: n(`My Library`), title: n(`My Library`) },
    {
      value: `songs`,
      label: n(`Popular riffs`),
      title: n(`Popular riffs · The best-known part of well-known songs`),
    },
  ],
  Y = t(null),
  X = t(!1),
  Z = t(`all`);
function Q({ kind: e }) {
  return y(`svg`, {
    class: `songs-filter-icon songs-filter-icon--${e}`,
    viewBox: `0 0 32 32`,
    fill: `none`,
    'aria-hidden': `true`,
    children:
      e === `all`
        ? y(g, {
            children: [
              y(`rect`, { x: `5`, y: `5`, width: `9`, height: `9`, rx: `3`, fill: `#EBC18C` }),
              y(`rect`, { x: `18`, y: `5`, width: `9`, height: `9`, rx: `3`, fill: `#AABCF4` }),
              y(`rect`, { x: `5`, y: `18`, width: `9`, height: `9`, rx: `3`, fill: `#AABCF4` }),
              y(`rect`, { x: `18`, y: `18`, width: `9`, height: `9`, rx: `3`, fill: `#EBC18C` }),
            ],
          })
        : y(`g`, {
            transform: `rotate(35 16 16)`,
            children: [
              y(`path`, { d: `M14.5 5h3v14h-3z`, fill: e === `acoustic` ? `#AD8051` : `#7E8DC3` }),
              y(`rect`, {
                x: `13`,
                y: `1`,
                width: `6`,
                height: `7`,
                rx: `2`,
                fill: e === `acoustic` ? `#F3D2A2` : `#D3DCFF`,
              }),
              e === `acoustic`
                ? y(g, {
                    children: [
                      y(`path`, {
                        d: `M16 14c-4-3-8 1-6 5-5 5-3 11 6 11s11-6 6-11c2-4-2-8-6-5Z`,
                        fill: `#EABD7E`,
                        stroke: `#F7D9AC`,
                        'stroke-width': `1`,
                      }),
                      y(`circle`, { cx: `16`, cy: `20`, r: `3`, fill: `#563D2B` }),
                      y(`circle`, {
                        cx: `16`,
                        cy: `20`,
                        r: `4.1`,
                        stroke: `#B18350`,
                        'stroke-width': `1`,
                      }),
                      y(`path`, {
                        d: `M13 26h6`,
                        stroke: `#765233`,
                        'stroke-width': `2`,
                        'stroke-linecap': `round`,
                      }),
                    ],
                  })
                : y(g, {
                    children: [
                      y(`path`, {
                        d: `m12 12 2 5h4l3-6c3 3 2 7 0 9l4 6c-4 5-14 5-18 0l4-6c-3-2-3-5-2-8l3 4Z`,
                        fill: `#A6B8F5`,
                        stroke: `#D1DBFF`,
                        'stroke-width': `1`,
                        'stroke-linejoin': `round`,
                      }),
                      y(`path`, {
                        d: `M13 21h6m-6 4h6`,
                        stroke: `#435386`,
                        'stroke-width': `2.5`,
                        'stroke-linecap': `round`,
                      }),
                      y(`circle`, { cx: `21`, cy: `26`, r: `1`, fill: `#EDF1FF` }),
                    ],
                  }),
              y(`path`, {
                d: `M16 4v22`,
                stroke: `#FFF5E5`,
                'stroke-width': `.8`,
                'stroke-opacity': `.7`,
              }),
            ],
          }),
  });
}
var rt = [
  { value: `all`, label: n(`All`), icon: y(Q, { kind: `all` }) },
  { value: `acoustic`, label: n(`Acoustic`), icon: y(Q, { kind: `acoustic` }) },
  { value: `electric`, label: Qe, icon: y(Q, { kind: `electric` }) },
];
function it({ id: e, artist: t }) {
  let n = x(!1),
    r = t ? Se(t, e.startsWith(`user:`)) : void 0,
    i = xe(r?.artist, r?.title);
  if (i && !n.value)
    return y(`img`, {
      class: `song-cover-image`,
      src: `/MyGuitar/artists/${i}-100.png`,
      srcset: `/MyGuitar/artists/${i}-100.png 1x, /artists/${i}-200.webp 2x`,
      width: 100,
      height: 100,
      alt: ``,
      'aria-hidden': `true`,
      loading: `lazy`,
      decoding: `async`,
      onError: () => (n.value = !0),
    });
  let a = 0;
  for (let t of e) a = (a * 31 + t.charCodeAt(0)) >>> 0;
  let o = Math.round((a * 137.508) % 360);
  return y(`span`, {
    class: `song-cover`,
    style: { '--hue': o },
    'aria-hidden': `true`,
    children: y(`svg`, {
      viewBox: `0 0 48 48`,
      fill: `none`,
      stroke: `currentColor`,
      'stroke-width': `1.6`,
      'stroke-linecap': `round`,
      'stroke-linejoin': `round`,
      children: [
        y(`circle`, {
          cx: `24`,
          cy: `24`,
          r: `17.5`,
          fill: `currentColor`,
          'fill-opacity': `.11`,
          'stroke-opacity': `.78`,
        }),
        y(`circle`, { cx: `24`, cy: `24`, r: `13.2`, 'stroke-opacity': `.26` }),
        y(`circle`, { cx: `24`, cy: `24`, r: `9.2`, 'stroke-opacity': `.2` }),
        y(`circle`, {
          cx: `24`,
          cy: `24`,
          r: `4`,
          fill: `currentColor`,
          'fill-opacity': `.3`,
          stroke: `none`,
        }),
        y(`circle`, { cx: `24`, cy: `24`, r: `1.2`, fill: `currentColor`, stroke: `none` }),
        y(`path`, { d: `M21 29V14l13-3v14M21 18l13-3`, stroke: `white`, 'stroke-width': `2.6` }),
        y(`ellipse`, {
          cx: `17.7`,
          cy: `30.5`,
          rx: `4.2`,
          ry: `3.3`,
          transform: `rotate(-22 17.7 30.5)`,
          fill: `white`,
          stroke: `none`,
        }),
        y(`ellipse`, {
          cx: `30.8`,
          cy: `27.7`,
          rx: `4.2`,
          ry: `3.3`,
          transform: `rotate(-22 30.8 27.7)`,
          fill: `white`,
          stroke: `none`,
        }),
      ],
    }),
  });
}
function at(e) {
  let t = e.song;
  return e.id.startsWith(`user:`)
    ? [
        ...new Set(
          e.bars.flatMap((e) =>
            e
              .trim()
              .split(/\s+/)
              .map((e) => e.replace(/@\d+$/, ``)),
          ),
        ),
      ]
        .filter((e) => e !== `%`)
        .join(`  `)
    : Pe(t.key, e, t.heldTops);
}
var ot = () =>
    y(`svg`, {
      viewBox: `0 0 24 24`,
      'aria-hidden': `true`,
      fill: `none`,
      stroke: `currentColor`,
      'stroke-width': `2`,
      'stroke-linecap': `round`,
      'stroke-linejoin': `round`,
      children: [
        y(`path`, { d: `M4 15v-3a8 8 0 0 1 16 0v3` }),
        y(`rect`, {
          x: `3`,
          y: `14`,
          width: `4.5`,
          height: `6.5`,
          rx: `1.5`,
          fill: `currentColor`,
        }),
        y(`rect`, {
          x: `16.5`,
          y: `14`,
          width: `4.5`,
          height: `6.5`,
          rx: `1.5`,
          fill: `currentColor`,
        }),
      ],
    }),
  st = () =>
    y(`svg`, {
      viewBox: `0 0 24 24`,
      'aria-hidden': `true`,
      fill: `none`,
      stroke: `currentColor`,
      'stroke-width': `2`,
      'stroke-linecap': `round`,
      'stroke-linejoin': `round`,
      children: [
        y(`path`, { d: `M3.5 12a8.5 8.5 0 1 0 2.6-6.1M3.5 4v4.5H8` }),
        y(`path`, { d: `M12 7.5V12l3 2` }),
      ],
    }),
  ct = () =>
    y(`svg`, {
      viewBox: `0 0 24 24`,
      'aria-hidden': `true`,
      fill: `none`,
      stroke: `currentColor`,
      'stroke-width': `2`,
      'stroke-linecap': `round`,
      'stroke-linejoin': `round`,
      children: y(`path`, {
        d: `M4 7h16M10 11v6M14 11v6M6 7l1 12a1.5 1.5 0 0 0 1.5 1.4h7A1.5 1.5 0 0 0 17 19l1-12M9 7V4.5h6V7`,
      }),
    }),
  lt = () =>
    y(`svg`, {
      viewBox: `0 0 24 24`,
      'aria-hidden': `true`,
      fill: `none`,
      stroke: `currentColor`,
      'stroke-width': `2.2`,
      'stroke-linecap': `round`,
      children: y(`path`, { d: `M12 5v14M5 12h14` }),
    });
function ut(e, t, n) {
  let r = De(t),
    i = Ee(t);
  if (!r || !i) return;
  let a = `version-${r.versions.indexOf(t) + 1}`;
  if (document.getElementById(a)?.querySelector(`a`)?.getAttribute(`href`) !== i) {
    location.assign(`${i}#${a}`);
    return;
  }
  (e.progression.peek() !== t.id && e.transport.peek() === `stopped` && U(e, t),
    history.replaceState(history.state, ``, `#${a}`),
    n(!1),
    requestAnimationFrame(() =>
      document.getElementById(a)?.scrollIntoView({ behavior: `smooth`, block: `start` }),
    ));
}
function dt({
  store: e,
  items: t,
  onListen: n,
  onPlay: r,
  onTab: i,
  onEdit: a,
  onDelete: o,
  actions: s,
  accountSave: c,
}) {
  let l = _(null),
    u = x(!1),
    d = _(null),
    f = _(null),
    p = () => {
      ((u.value = !1), d.current?.focus());
    },
    m = t.findIndex((t) => t.id === e.progression.value),
    h = m >= 0,
    v = x(Math.max(0, m)),
    b = h && e.transport.value !== `stopped`,
    S = t[b ? m : v.value] ?? t[0],
    C = S.song,
    w = t[0].id,
    T = Y.value === w,
    E = () => (e.playRequested.value = !1),
    D = (e) => {
      ((v.value = e), b && n(t[e]));
    },
    O = t.some((e) => e.song.dev) && t.some((e) => !e.song.dev);
  return y(`article`, {
    class: `song-item`,
    'data-open': T || void 0,
    'data-playing': h || void 0,
    children: [
      y(it, { id: t[0].id, artist: C.group }),
      Ze(t[0].song.added) && y(`span`, { class: `song-new`, children: M($e) }),
      y(`div`, {
        class: `song-body`,
        children: [
          y(`div`, {
            class: `song-title`,
            children: [
              y(`strong`, {
                children: S.id.startsWith(`user:`)
                  ? S.name
                  : W(t.length > 1 ? (C.group ?? S.name) : S.name),
              }),
              y(`span`, {
                class: `song-meta`,
                children: [
                  y(`span`, { children: ke(C.key, C.capo, C.tuning, !1) }),
                  ` · `,
                  y(`span`, { children: [C.bpm, ` BPM`] }),
                  C.instrument === `electric` &&
                    y(g, { children: [` · `, y(`span`, { children: M(Qe) })] }),
                  C.dev && y(`span`, { class: `song-dev`, title: tt, children: et }),
                ],
              }),
            ],
          }),
          y(`div`, {
            class: `song-controls`,
            children: [
              t.length > 1 &&
                y(`div`, {
                  class: `song-options`,
                  role: `group`,
                  'aria-label': M(`Versions`),
                  children: t.map((e, t) =>
                    y(
                      `button`,
                      {
                        type: `button`,
                        class: `song-opt`,
                        'aria-pressed': e === S,
                        'data-dev': (e.song.dev && O) || void 0,
                        title: M(`Another version of this song · Switches over mid-song too`),
                        onClick: () => D(t),
                        children: W(e.song.variant ? M(e.song.variant) : e.name),
                      },
                      e.id,
                    ),
                  ),
                }),
              y(`div`, {
                class: `song-foot`,
                children: [
                  i
                    ? y(`button`, {
                        type: `button`,
                        class: `song-tab`,
                        title: M(`Tab · The chords and the pattern, on the song page`),
                        onClick: () => i(S),
                        children: M(`Tab`),
                      })
                    : y(`button`, {
                        ref: l,
                        type: `button`,
                        class: `song-tab`,
                        'aria-expanded': T,
                        'aria-controls': T ? `tab-${w}` : void 0,
                        title: M(`Tab · The chords and the pattern, without playing`),
                        onClick: () => (Y.value = T ? null : w),
                        children: [M(`Tab`), y(P, {})],
                      }),
                  a &&
                    y(`button`, {
                      type: `button`,
                      class: `song-tab song-edit`,
                      title: M(`Edit · The chords, the pattern and the details`),
                      onClick: () => a(S),
                      children: [y(I, {}), M(`Edit`)],
                    }),
                  o &&
                    y(`button`, {
                      ref: d,
                      type: `button`,
                      class: `song-tab song-delete`,
                      'aria-expanded': u.value,
                      'aria-controls': u.value ? `delete-${w}` : void 0,
                      title: M(`Delete · Asks first`),
                      'aria-label': M(`Delete`),
                      onClick: () => {
                        ((u.value = !u.value),
                          u.value && requestAnimationFrame(() => f.current?.focus()));
                      },
                      children: y(ct, {}),
                    }),
                  y(`button`, {
                    type: `button`,
                    class: `song-listen`,
                    'aria-pressed': b,
                    'aria-label': M(b ? `Stop listening` : `Listen`),
                    title: M(
                      b ? `Stop listening` : `Listen · Hear it from the top, the menu stays open`,
                    ),
                    onClick: () => (b ? E() : n(S)),
                    children: y(b ? Re : ot, {}),
                  }),
                  y(`button`, {
                    type: `button`,
                    class: `song-play`,
                    title: M(`Play · A count-in, then play along`),
                    onClick: () => r(S),
                    children: [y(Ve, {}), M(`Play`)],
                  }),
                ],
              }),
            ],
          }),
        ],
      }),
      o &&
        u.value &&
        y(`div`, {
          class: `song-confirm`,
          id: `delete-${w}`,
          role: `group`,
          'aria-label': `${M(`Delete this song?`)} ${S.name}`,
          onKeyDown: (e) => {
            e.key === `Escape` && (e.stopPropagation(), p());
          },
          children: [
            y(`span`, { class: `choice-meta`, children: M(`Delete this song?`) }),
            y(`button`, {
              type: `button`,
              class: `btn song-confirm-yes`,
              onClick: () => {
                ((u.value = !1), o());
              },
              children: M(`Delete`),
            }),
            y(`button`, { ref: f, type: `button`, class: `btn`, onClick: p, children: M(`Keep`) }),
          ],
        }),
      c && y(`div`, { class: `song-account-save`, children: c }),
      T &&
        y(qe, {
          anchor: l,
          id: `tab-${w}`,
          onClose: () => {
            Y.peek() === w && (Y.value = null);
          },
          children: [
            y(`p`, { class: `song-chords`, children: at(S) }),
            y(Me, { store: e, p: S }),
            y(`div`, {
              class: `song-actions`,
              children: s
                ? s(S)
                : y(`button`, {
                    type: `button`,
                    class: `text-btn`,
                    title: M(`Open a copy of this song in the editor`),
                    onClick: () => K(e, { source: Ye(S) }),
                    children: M(`Make a copy`),
                  }),
            }),
          ],
        }),
    ],
  });
}
var ft = 12;
function $(e, t, n = `all`) {
  let r = e.trim().toLowerCase(),
    i = new Map();
  for (let e of u) {
    if (!e.song || e.song.hidden) continue;
    let t = e.song.instrument ?? `acoustic`;
    if (
      (n === `electric` && t !== `electric`) ||
      (n === `acoustic` && t !== `acoustic` && t !== `nylon`)
    )
      continue;
    let r = k(e),
      a = i.get(r) ?? [];
    (a.push(e), i.set(r, a));
  }
  return (t ? t.map((e) => i.get(e)).filter((e) => !!e) : [...i.values()]).filter(
    (e) =>
      !r ||
      e.some((e) =>
        `${e.song.group ?? ``} ${e.name} ${e.song.variant ?? ``}`.toLowerCase().includes(r),
      ),
  );
}
var pt = (e) => e.replace(/\{(title|t):\s*(.*?)\}/, (e, t, n) => `{${t}: ${n} (copy)}`);
function mt({ store: e, library: t, onListen: n, onPlay: r }) {
  let i = e.userSongs.value;
  return y(g, {
    children: [
      i.length > 0 && y(`h3`, { class: `rp-h`, children: M(`Songs on this device`) }),
      y(`div`, {
        class: `song-cards`,
        role: `group`,
        'aria-label': M(`My songs`),
        children: i.map((i) => {
          let a = s(i.id);
          return a?.song
            ? y(
                dt,
                {
                  store: e,
                  items: [a],
                  onListen: n,
                  onPlay: r,
                  onEdit: () => K(e, { id: i.id, source: i.source }),
                  onDelete: () => Ae(e, i.id),
                  accountSave:
                    C.accounts &&
                    y(Fe, {
                      title: i.title,
                      source: i.source,
                      state: t.state,
                      revision: t.items.find((e) => e.kind === `song` && e.id === i.id)?.revision,
                      prepare: () => ({ id: i.id, document: ze(i.title, i.source) }),
                    }),
                  actions: () =>
                    y(`button`, {
                      type: `button`,
                      class: `text-btn`,
                      title: M(`Duplicate · A copy to change`),
                      onClick: () => K(e, { source: pt(i.source) }),
                      children: M(`Duplicate`),
                    }),
                },
                i.id,
              )
            : null;
        }),
      }),
    ],
  });
}
function ht({ deps: t, onClose: n }) {
  let { store: r, engine: a } = t;
  v(
    () => () => {
      Y.value = null;
    },
    [],
  );
  let o = (e, t = !1) => {
      a.unlock();
      let n = s(r.progression.peek());
      if (
        r.playRequested.peek() &&
        r.transport.peek() === `playing` &&
        n?.song?.group &&
        n.song.group === e.song?.group
      ) {
        U(r, e);
        return;
      }
      ((r.replayRequested.value = null),
        (r.originalReplayRequested.value = null),
        r.playRequested.peek() && (r.playRequested.value = !1),
        U(r, e),
        (r.resumeBar.value = 0),
        (r.skipCountIn.value = !t),
        (r.songCountIn.value = t),
        (r.playRequested.value = !0));
    },
    c = (e) => {
      let t =
        r.progression.peek() === e.id && r.playRequested.peek() && r.transport.peek() !== `stopped`;
      (t || a.unlock(), n(!1), t || requestAnimationFrame(() => setTimeout(() => o(e, !0), 0)));
    },
    l = m,
    u = x(``),
    d = _(D.peek());
  X.value || (d.current = D.peek());
  let f = !ce() && !le(),
    h = u.value.trim(),
    b = h ? $(h) : $(``, X.value ? d.current : void 0, f ? Z.value : `all`),
    S = C.accounts && !b.length && h.length > 0 && h.length <= 120,
    T = f && (X.value || Z.value !== `all`),
    E = () =>
      e(() => {
        ((X.value = !1), (Z.value = `all`));
      });
  return y(Ne, {
    id: `panel-songs`,
    title: M(`Songs & recordings`),
    kind: `side`,
    onClose: n,
    children: [
      y(H, {
        class: `seg--sm rp-tabs`,
        label: M(`Song library`),
        idBase: `songs`,
        options: j(nt),
        value: l.value === `recordings` ? `mine` : l.value,
        onChange: (t) =>
          e(() => {
            ((l.value = t), (r.showLibrary.value = !1));
          }),
      }),
      y(`div`, {
        class: `rp-body`,
        ..._e(`songs`, l.value === `recordings` ? `mine` : l.value),
        children: [
          l.value !== `songs` &&
            y(Ke, {
              deps: t,
              listen: o,
              children: (e, a) => {
                let s = e(`song`);
                return y(`div`, {
                  class: `library-sections`,
                  children: [
                    y(`section`, {
                      class: `library-section library-section--songs`,
                      'aria-labelledby': `library-songs-title`,
                      children: [
                        y(`div`, {
                          class: `library-section-head`,
                          children: [
                            y(`h3`, {
                              id: `library-songs-title`,
                              children: [
                                y(`svg`, {
                                  viewBox: `0 0 24 24`,
                                  'aria-hidden': `true`,
                                  children: [
                                    y(`path`, { d: `M9 18V6l11-3v12M9 9l11-3` }),
                                    y(`ellipse`, { cx: `6`, cy: `18`, rx: `3`, ry: `2.5` }),
                                    y(`ellipse`, { cx: `17`, cy: `15`, rx: `3`, ry: `2.5` }),
                                  ],
                                }),
                                M(`My songs`),
                              ],
                            }),
                            y(`div`, {
                              class: `songs-new-row`,
                              children: [
                                y(`button`, {
                                  type: `button`,
                                  class: `btn btn--primary songs-new`,
                                  title: M(`New song · Paste or type its chords`),
                                  onClick: () => K(r, { source: `` }),
                                  children: [y(lt, {}), M(`New song`)],
                                }),
                                y(Be, {
                                  class: `btn songs-new songs-import`,
                                  title: M(
                                    `Open a Guitar Pro file (.gp, .gp3, .gp4, .gp5, .gpx) as a song. The file stays in this browser.`,
                                  ),
                                  onFile: (e) =>
                                    void i(
                                      () =>
                                        import(`./GuitarProImport-uGz8GAV4.js`).then((t) =>
                                          t.importGuitarProFile(r, e),
                                        ),
                                      __vite__mapDeps([
                                        0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16,
                                        17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31,
                                        32, 33,
                                      ]),
                                    ),
                                  children: M(`Open Guitar Pro file`),
                                }),
                              ],
                            }),
                          ],
                        }),
                        s,
                        !s &&
                          !r.userSongs.value.length &&
                          y(`p`, {
                            class: `library-empty`,
                            children: M(
                              `Paste a song's chords from a chord site, or type them, then choose a strum or picking pattern from the list. The song then plays along with you.`,
                            ),
                          }),
                        y(mt, { store: r, library: a, onListen: o, onPlay: c }),
                      ],
                    }),
                    y(`section`, {
                      class: `library-section library-section--takes`,
                      'aria-labelledby': `library-recordings-title`,
                      children: [
                        y(`div`, {
                          class: `library-section-head`,
                          children: y(`h3`, {
                            id: `library-recordings-title`,
                            children: [
                              y(`svg`, {
                                viewBox: `0 0 24 24`,
                                'aria-hidden': `true`,
                                children: y(`path`, { d: `M3 10v4m4-8v12m5-16v20m5-16v12m4-8v4` }),
                              }),
                              M(`Recordings`),
                            ],
                          }),
                        }),
                        y(Ge, {
                          deps: t,
                          onClose: n,
                          filterBySong: l.value === `recordings`,
                          guest: a.state === `guest`,
                          savedIds: new Set(
                            a.items.filter((e) => e.kind === `recording`).map((e) => e.id),
                          ),
                          children: e(`recording`),
                        }),
                      ],
                    }),
                  ],
                });
              },
            }),
          l.value === `songs` &&
            y(g, {
              children: [
                y(`div`, {
                  class: `songs-tools`,
                  children: [
                    w()
                      ? y(`details`, {
                          class: `new-menu-tip`,
                          children: [
                            y(`summary`, {
                              'aria-label': M(`Play along`),
                              title: M(`Play along`),
                              children: y(`svg`, {
                                viewBox: `0 0 24 24`,
                                fill: `none`,
                                stroke: `currentColor`,
                                'stroke-width': `1.7`,
                                'aria-hidden': `true`,
                                children: [
                                  y(`circle`, { cx: `12`, cy: `12`, r: `9` }),
                                  y(`path`, { d: `M12 10.5v6M12 7v1` }),
                                ],
                              }),
                            }),
                            y(G, {
                              class: `rp-note`,
                              icon: `music`,
                              children: M(
                                `The best-known part of each song, an intro or a verse, looped for you to play along. Listen first, or press Play to play along. Tab opens the chords and the pattern on the song page.`,
                              ),
                            }),
                          ],
                        })
                      : y(G, {
                          class: `rp-note`,
                          heading: M(`Play along`),
                          icon: `music`,
                          children: M(
                            `The best-known part of each song, an intro or a verse, looped for you to play along. Listen first, or press Play to play along. Tab opens the chords and the pattern on the song page.`,
                          ),
                        }),
                    $(``).length > ft &&
                      y(`input`, {
                        class: `sel songs-search`,
                        type: `search`,
                        'aria-label': M(`Find a song`),
                        placeholder: M(`Find a song...`),
                        value: u.value,
                        onInput: (t) =>
                          e(() => {
                            ((u.value = t.currentTarget.value), u.value.trim() && E());
                          }),
                      }),
                    C.accounts &&
                      y(`a`, {
                        class: `songs-request-link`,
                        href: `/requests/`,
                        children: [y(lt, {}), M(`Request a song`)],
                      }),
                    y(`button`, {
                      type: `button`,
                      class: `btn songs-recent`,
                      'aria-pressed': X.value,
                      title: M(
                        `Recently played · Only the songs you played lately, the latest first`,
                      ),
                      onClick: () =>
                        e(() => {
                          ((X.value = !X.value), (u.value = ``));
                        }),
                      children: [y(st, {}), y(`span`, { children: M(`Recently played`) })],
                    }),
                    f &&
                      y(`div`, {
                        class: `songs-filters`,
                        children: [
                          T &&
                            y(`button`, {
                              type: `button`,
                              class: `text-btn songs-reset`,
                              title: M(`Reset filters`),
                              onClick: E,
                              children: [
                                y(`svg`, {
                                  viewBox: `0 0 24 24`,
                                  fill: `none`,
                                  stroke: `currentColor`,
                                  'stroke-width': `2`,
                                  'stroke-linecap': `round`,
                                  'aria-hidden': `true`,
                                  children: y(`path`, { d: `M6 6l12 12M18 6 6 18` }),
                                }),
                                y(`span`, { children: M(`Reset filters`) }),
                              ],
                            }),
                          y(H, {
                            class: `seg--sm songs-guitar-filter`,
                            label: M(`Guitar`),
                            options: j(rt),
                            value: Z.value,
                            onChange: (t) =>
                              e(() => {
                                ((Z.value = t), (u.value = ``));
                              }),
                          }),
                        ],
                      }),
                  ],
                }),
                y(`div`, {
                  class: `song-cards`,
                  role: `group`,
                  'aria-label': M(`Popular riffs`),
                  children: b.map((e) =>
                    y(
                      dt,
                      { store: r, items: e, onListen: o, onPlay: c, onTab: (e) => ut(r, e, n) },
                      e[0].id,
                    ),
                  ),
                }),
                !b.length &&
                  y(`div`, {
                    class: `rp-note`,
                    children: S
                      ? y(g, {
                          children: [
                            M(`No matching riffs.`),
                            ` `,
                            y(`a`, {
                              class: `songs-missing-link`,
                              href: `/requests/?` + new URLSearchParams({ title: h }),
                              children: M(`Request “{title}”`, { title: h }),
                            }),
                          ],
                        })
                      : X.value && !h
                        ? M(`Songs you play show up here.`)
                        : M(`No matching riffs. Try another song name.`),
                  }),
                y(`p`, {
                  class: `rp-note songs-all`,
                  children: y(`a`, {
                    href: `/songs/`,
                    children: M(`All songs, grouped by how many chords they have`),
                  }),
                }),
                Object.keys(r.chordAssignments.value).length > 0 &&
                  y(G, {
                    class: `rp-note songs-custom`,
                    heading: M(`Good to know`),
                    icon: `info`,
                    compact: !0,
                    children: [
                      M(`A song puts its own chords on the keys. Yours come back in free play.`),
                      ` `,
                      y(`button`, {
                        type: `button`,
                        class: `text-btn`,
                        title: M(`Put your own chords on the keys`),
                        onClick: () => {
                          ((r.playMode.value = `chord`), (p.value = !0), n(!1));
                        },
                        children: M(`Edit keyboard`),
                      }),
                    ],
                  }),
              ],
            }),
        ],
      }),
    ],
  });
}
export { ht as default };
