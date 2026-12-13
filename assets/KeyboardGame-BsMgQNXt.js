import { r as e } from './signals-CSqnLZAQ.js';
import { k as t } from './catalog-CrWjazFb.js';
import { u as n } from './register-BTPuKY8-.js';
import { a as r, d as i, i as a, l as o, n as s, o as c, s as l } from './preact-DQLwzdTU.js';
import { Q as u, Z as d } from './main-BBPtJzU8.js';
import { f, p, u as m } from './i18n-S-B_ADX3.js';
import { n as h } from './timing-vFlwY-Gk.js';
import { n as g } from './runtime-Btfl_0XY.js';
import { t as _ } from './Tip-BQ3fVUSQ.js';
function v({ game: e, chart: t, bpm: n }) {
  let u = a(null),
    d = a(null),
    [f, h] = l(420),
    [g, _] = l(0),
    v = r(
      () => t.targets.slice(1).reduce((e, n, r) => Math.min(e, n.beat - t.targets[r].beat), 1),
      [t],
    ),
    y = Math.max(70, 68 / Math.max(0.25, v), (f - 84) / ((n / 60) * 5)),
    b = Math.floor(g / 8) * 8,
    x = a({ scale: y, origin: b });
  ((x.current = { scale: y, origin: b }),
    c(() => {
      d.current?.setAttribute(`transform`, `translate(${Math.round((b - e.beat()) * y)},0)`);
    }, [b, y, e]),
    o(() => {
      let t = 0,
        n = NaN,
        r = () => {
          let i = e.beat(),
            { scale: a, origin: o } = x.current;
          d.current?.setAttribute(`transform`, `translate(${Math.round((o - i) * a)},0)`);
          let s = Math.floor(i * 4);
          (s !== n && ((n = s), _(i)), (t = requestAnimationFrame(r)));
        };
      t = requestAnimationFrame(r);
      let i = new ResizeObserver((e) => h(Math.round(e[0]?.contentRect.width ?? 420)));
      return (
        u.current && i.observe(u.current),
        () => {
          (cancelAnimationFrame(t), i.disconnect());
        }
      );
    }, [e]),
    e.revision.value);
  let S = e.waiting.value,
    C = e.nextTarget(),
    w = r(() => t.bars.map((e, t) => ({ beat: e.beat, n: t + 1 })), [t]),
    T = (e) => 42 + (e - b) * y,
    E = (e) => e >= b - 8 && e <= b + 16 + f / y,
    D = C && {
      key: s(`kbd`, { children: C.inputs[0]?.label }),
      chord: s(`strong`, { children: C.name }),
    };
  return s(`div`, {
    class: `game-strip`,
    ref: u,
    'data-waiting': !!S,
    children: [
      s(`div`, {
        class: `game-next`,
        'aria-live': `polite`,
        children: [
          s(`span`, {
            children: [
              m(g < 0 ? `Get ready` : S ? `Your turn` : C ? `Next` : `Finished`),
              D &&
                s(i, {
                  children: [
                    ` · `,
                    C.kind === `notes`
                      ? p(`Pick {key} {chord}`, D)
                      : C.kind === `chuck`
                        ? p(`Mute {key} {chord}`, D)
                        : p(`Strum {key} {chord}`, D),
                  ],
                }),
            ],
          }),
          s(`span`, {
            children: m(`Round {n} / {total}`, {
              n: Math.min(
                t.rounds ?? 1,
                Math.floor((C?.bar ?? t.bars.length - 1) / (t.phraseBars || t.bars.length)) + 1,
              ),
              total: t.rounds ?? 1,
            }),
          }),
        ],
      }),
      s(`svg`, {
        width: f,
        height: `96`,
        role: `img`,
        'aria-label': m(
          `Chord keys move toward the play line. The song waits there until you press the correct key.`,
        ),
        children: [
          s(`line`, { x1: `0`, x2: f, y1: `76`, y2: `76`, class: `game-track` }),
          s(`rect`, { x: 38, y: `16`, width: `8`, height: `63`, class: `game-hit-zone`, rx: `3` }),
          s(`line`, { x1: 42, x2: 42, y1: `16`, y2: `79`, class: `game-hit-line` }),
          s(`g`, {
            ref: d,
            children: [
              w
                .filter((e) => E(e.beat))
                .map((e) =>
                  s(
                    `g`,
                    {
                      transform: `translate(${Math.round(T(e.beat))},0)`,
                      children: s(`text`, {
                        y: `11`,
                        'text-anchor': `middle`,
                        class: `game-beat-label`,
                        children: m(`Bar {n}`, { n: e.n }),
                      }),
                    },
                    e.beat,
                  ),
                ),
              t.targets
                .filter((e) => E(e.beat))
                .map((t) =>
                  s(
                    `g`,
                    {
                      class: `game-target`,
                      transform: `translate(${Math.round(T(t.beat))},19)`,
                      'data-result': e.judge.results.get(t.id)?.judgment,
                      'data-current': S?.id === t.id || void 0,
                      children: [
                        s(`rect`, { x: `-28`, width: `56`, height: `56`, rx: `8` }),
                        s(`text`, {
                          y: `11`,
                          'text-anchor': `middle`,
                          class: `game-articulation`,
                          children:
                            t.kind === `notes`
                              ? m(`PICK`)
                              : t.kind === `chuck`
                                ? m(`MUTE`)
                                : m(`STRUM`),
                        }),
                        s(`text`, {
                          y: `33`,
                          'text-anchor': `middle`,
                          class: `game-key-letter`,
                          children: t.inputs[0]?.label,
                        }),
                        s(`text`, {
                          y: `48`,
                          'text-anchor': `middle`,
                          class: `game-note-name`,
                          children: t.name,
                        }),
                      ],
                    },
                    t.id,
                  ),
                ),
            ],
          }),
          s(`text`, {
            x: 42,
            y: `91`,
            'text-anchor': `middle`,
            class: `game-play-label`,
            children: m(`HIT HERE`),
          }),
        ],
      }),
    ],
  });
}
function y({ deps: r }) {
  let { store: y, engine: b } = r,
    x = g(b, y),
    S = a(new Set()),
    C = a(null),
    [w, T] = l(!1);
  (c(() => {
    let e = C.current,
      t = e?.closest(`.stage-card`);
    if (!e || !t) return;
    let n = () => {
        let n = getComputedStyle(t),
          r = parseFloat(n.getPropertyValue(`--neck-chord-x`)) || t.clientWidth * 0.3,
          i = parseFloat(n.getPropertyValue(`--neck-chord-y`)) || t.clientHeight * 0.4,
          a = parseFloat(n.getPropertyValue(`--neck-chord-below`)) || i + 90;
        ((e.style.left = `${Math.round(Math.max(12, Math.min(t.clientWidth - e.offsetWidth - 12, r - e.offsetWidth / 2)))}px`),
          (e.style.top = `${Math.round(i - e.offsetHeight >= 12 ? i - e.offsetHeight : a)}px`));
      },
      r = new ResizeObserver(n);
    (r.observe(t), r.observe(e));
    let i = new MutationObserver(n);
    return (
      i.observe(t, { attributes: !0, attributeFilter: [`style`] }),
      n(),
      () => {
        (r.disconnect(), i.disconnect());
      }
    );
  }, []),
    o(() => {
      document.documentElement.dataset.keyboardGame = ``;
      let r = e(() => {
          (y.progression.value,
            y.gameDifficulty.value,
            y.gameLength.value,
            y.musicalKey.value,
            y.heldTops.value,
            y.tuning.value,
            y.capo.value,
            y.drumStyle.value,
            y.chordLevel.value,
            y.powerChords.value,
            (y.playRequested.value = !1),
            x.prepare());
        }),
        i = t(() => {
          ((y.playRequested.value = !1), x.prepare());
        }),
        a = y.bpm.peek(),
        o = e(() => {
          let e = y.bpm.value;
          e !== a && ((a = e), x.prepare(), x.reset());
        }),
        s = e(() => {
          n(y) && x.suspend();
        }),
        c = (e) => {
          if (!n(y) && !(e.ctrlKey || e.metaKey || e.altKey || u(e.target))) {
            if (e.code === `Space`) {
              if (d(e.target)) return;
              (e.preventDefault(),
                e.stopImmediatePropagation(),
                e.repeat ||
                  (b.unlock(),
                  y.playRequested.peek() || x.waiting.peek()
                    ? x.suspend()
                    : (y.playRequested.value = !0)));
              return;
            }
            /^(Key[A-Z]|Digit[0-9]|Semicolon|Comma|Period|Slash)$/.test(e.code) &&
              (e.preventDefault(),
              e.stopImmediatePropagation(),
              !(e.repeat || S.current.has(e.code)) &&
                (S.current.add(e.code), b.unlock(), x.press(e.code)));
          }
        },
        l = (e) => {
          S.current.delete(e.code) && (e.preventDefault(), e.stopImmediatePropagation());
        },
        f = () => {
          (S.current.clear(), x.suspend());
        },
        p = () => {
          document.hidden && f();
        };
      return (
        window.addEventListener(`keydown`, c, !0),
        window.addEventListener(`keyup`, l, !0),
        window.addEventListener(`blur`, f),
        document.addEventListener(`visibilitychange`, p),
        () => {
          (f(),
            x.pause(),
            r(),
            i(),
            o(),
            s(),
            b.damp(),
            delete document.documentElement.dataset.keyboardGame,
            window.removeEventListener(`keydown`, c, !0),
            window.removeEventListener(`keyup`, l, !0),
            window.removeEventListener(`blur`, f),
            document.removeEventListener(`visibilitychange`, p));
        }
      );
    }, [x, y, b]),
    x.revision.value);
  let E = x.chart.value,
    D = x.complete.value,
    O = x.judge.score,
    k = x.waiting.value,
    A = y.playRequested.value,
    j = y.sessionDefaults.value?.bpm ?? 90,
    M = Math.round((y.bpm.value / j) * 100),
    N = () => {
      (b.unlock(), x.reset(), (y.skipCountIn.value = !1), (y.playRequested.value = !0));
    };
  return s(`section`, {
    class: `keyboard-game-panel`,
    'aria-label': m(`Keyboard song game`),
    ref: C,
    children: [
      s(`div`, {
        class: `game-heading`,
        children: [
          s(`strong`, { children: m(`Keyboard game`) }),
          s(`button`, {
            type: `button`,
            class: `game-play`,
            disabled: !E || !!E.error,
            title: m(A || k ? `Pause · Space` : `Play · Space`),
            onClick: () => {
              (b.unlock(), T(!1), A || k ? x.suspend() : D ? N() : (y.playRequested.value = !0));
            },
            children: m(A || k ? `Pause` : D ? `Play again` : `Play`),
          }),
          s(`button`, {
            type: `button`,
            'aria-label': m(`Restart`),
            title: m(`Restart · From the top, score reset`),
            disabled: !E || !!E.error,
            onClick: () => {
              (T(!1), N());
            },
            children: `↻`,
          }),
          s(`button`, {
            type: `button`,
            'aria-label': m(`Game settings`),
            title: m(`Game settings · Arrangement, length and speed`),
            'aria-expanded': w,
            'aria-controls': `game-options`,
            onClick: () => {
              (w || x.suspend(), T(!w));
            },
            children: `⚙`,
          }),
          s(`button`, {
            type: `button`,
            'aria-label': m(`Exit game`),
            title: m(`Exit game · Back to the song`),
            onClick: () => {
              ((y.playRequested.value = !1), (y.keyboardGame.value = !1));
            },
            children: `×`,
          }),
        ],
      }),
      E?.error
        ? s(`p`, { role: `status`, children: m(E.error) })
        : E
          ? s(i, {
              children: [
                s(v, { game: x, chart: E, bpm: y.bpm.value }),
                s(`div`, {
                  class: `game-score`,
                  'aria-label': m(`Run statistics`),
                  children: [
                    s(`span`, {
                      children: p(`{hits} / {total} hits`, {
                        hits: s(`b`, { children: O.hit }),
                        total: E.targets.length,
                      }),
                    }),
                    s(`span`, {
                      class: `game-feedback`,
                      role: `status`,
                      children: D
                        ? m(`Song complete!`)
                        : k
                          ? x.judge.feedback
                          : A
                            ? x.judge.feedback || m(`Ready…`)
                            : O.hit
                              ? m(`Paused`)
                              : m(`Press Play to begin`),
                    }),
                  ],
                }),
              ],
            })
          : s(`p`, { children: m(`Preparing the keyboard arrangement…`) }),
      w &&
        s(`div`, {
          class: `game-options`,
          id: `game-options`,
          onKeyDown: (e) => {
            e.key === `Escape` && (T(!1), e.stopPropagation());
          },
          children: [
            s(`div`, {
              class: `game-controls`,
              children: [
                s(`label`, {
                  children: [
                    m(`Arrangement`),
                    ` `,
                    s(`select`, {
                      'aria-label': m(`Game arrangement`),
                      title: m(
                        `One per chord: a key at each chord change. Steady strikes: a key on every beat. Changing it restarts`,
                      ),
                      value: y.gameDifficulty.value,
                      onChange: (e) => {
                        (x.reset(), (y.gameDifficulty.value = e.currentTarget.value));
                      },
                      children: [
                        s(`option`, { value: `changes`, children: m(`One per chord`) }),
                        s(`option`, { value: `pulse`, children: m(`Steady strikes`) }),
                      ],
                    }),
                  ],
                }),
                s(`label`, {
                  children: [
                    m(`Length`),
                    ` `,
                    s(`select`, {
                      'aria-label': m(`Game length`),
                      title: m(`How long a run lasts · Changing it restarts`),
                      value: y.gameLength.value,
                      onChange: (e) => {
                        (x.reset(), (y.gameLength.value = Number(e.currentTarget.value)));
                      },
                      children: [
                        s(`option`, { value: `60`, children: m(`About 1 minute`) }),
                        s(`option`, { value: `120`, children: m(`About 2 minutes`) }),
                      ],
                    }),
                  ],
                }),
                s(`label`, {
                  class: `game-speed`,
                  children: [
                    m(`Speed`),
                    ` `,
                    s(`input`, {
                      type: `range`,
                      min: `25`,
                      max: `100`,
                      step: `5`,
                      value: M,
                      'aria-label': m(`Game speed`),
                      title: m(`Speed · A share of the song's own tempo. Changing it restarts`),
                      'aria-valuetext': `${M}%`,
                      onInput: (e) => {
                        (x.reset(), (y.bpm.value = h((j * Number(e.currentTarget.value)) / 100)));
                      },
                    }),
                    s(`span`, { children: [M, `%`] }),
                  ],
                }),
              ],
            }),
            s(_, {
              class: `game-help`,
              heading: m(`Find your rhythm`),
              icon: `music`,
              compact: !0,
              children: m(
                `Tap each key at the line. Your hits sound immediately; the bass and drums wait when you miss. Space pauses or resumes.`,
              ),
            }),
            E &&
              s(i, {
                children: [
                  s(_, {
                    class: `game-help`,
                    heading: m(`Find your rhythm`),
                    icon: `music`,
                    compact: !0,
                    children: [
                      m(`PICK plays the written notes; STRUM plays a chord.`),
                      ` `,
                      E.rounds && E.rounds > 1
                        ? f(
                            E.rounds,
                            `The song phrase repeats {n} time.`,
                            `The song phrase repeats {n} times.`,
                          ) + ` `
                        : ``,
                      f(
                        Math.round((E.beats * 60) / y.bpm.value),
                        `About {n} second, plus your pauses.`,
                        `About {n} seconds, plus your pauses.`,
                      ),
                    ],
                  }),
                  s(`div`, {
                    class: `game-key-list`,
                    'aria-label': m(`Keys for this song`),
                    children: E.keys.map((e) =>
                      s(
                        `span`,
                        { children: [s(`kbd`, { children: e.label }), ` `, e.name] },
                        e.code,
                      ),
                    ),
                  }),
                ],
              }),
          ],
        }),
    ],
  });
}
export { y as default };
