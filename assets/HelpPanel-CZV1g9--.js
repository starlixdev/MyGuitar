import { h as e } from './register-BTPuKY8-.js';
import { d as t, i as n, l as r, n as i, s as a } from './preact-DQLwzdTU.js';
import { n as o, t as s } from './brand-kbYwbHc1.js';
import { D as c, Mt as l, O as u, S as d } from './main-BBPtJzU8.js';
import { o as f, u as p } from './i18n-S-B_ADX3.js';
import { c as m } from './instrumentTiles-CL1DGNNo.js';
import { t as h } from './Tip-BQ3fVUSQ.js';
import { t as g } from './Sheet-VzOIvnNN.js';
function _() {
  let e = [p(`Acoustic`), p(`Classic`), p(`Single-coil`), p(`Humbucker`), p(`Bass`)];
  try {
    return new Intl.ListFormat(f.value, { type: `disjunction` }).format(e);
  } catch {
    return e.join(`, `);
  }
}
function v({ deps: f, onClose: v }) {
  let { store: y } = f,
    [b, x] = a(0),
    [S, C] = a(`tour`),
    w = n(null),
    T = n(!1),
    E = y.instrument.value === `bass`,
    D = y.playMode.value === `solo`,
    O = m(),
    k = l(),
    A = [
      {
        title: p(`Meet your instrument`),
        target: `#studio-root .instrument-cards, #topbar-root .tb-inst, #topbar-root .tb-inst-menu`,
        text: p(
          `Welcome to {app}. Choose {guitars} at the top. You can play with your keyboard, mouse, or touch screen.`,
          { app: s, guitars: _() },
        ),
        tip: p(`Start with the sound you like. You can switch instruments whenever you want.`),
      },
      {
        title: p(D ? `Play a melody` : E ? `Play your first bass note` : `Play your first chord`),
        target: `#pads, #stage`,
        text: p(
          D
            ? `In Solo mode, tap the neck to play individual notes. On a keyboard, rows follow the strings and columns follow the frets. Use Left and Right to move your position.`
            : E
              ? `Tap a labeled root-note pad or press its displayed key. Each plays the root of the selected chord. You can also pluck the strings directly.`
              : `Tap a chord pad or press its displayed key, then swipe across the strings to strum. With Strum on chord key on, holding a chord key plays it for you.`,
        ),
        tip: p(`Try the labeled keys below the guitar. The first interaction enables audio.`),
      },
      {
        title: p(`Find your playing style`),
        target: `#pads-head-root`,
        text: p(
          E
            ? `Switch between Root notes for a bass line and Solo for individual fretted notes. The key selector changes the notes offered on your pads.`
            : `Use Chords for accompaniment or Solo for melodies. In Chords, choose a Strum pattern and turn on Strum on chord key. With Loop on, the pattern repeats while you hold a chord key; with Loop off, it plays once.`,
        ),
        tip: p(
          `Use Edit in Chords or Root notes to put your own chord on a key. The tempo control sets the pace in beats per minute.`,
        ),
      },
      {
        title: p(`Make the sound yours`),
        target: `.guitar-tools, #topbar-root .tb-amp, #topbar-root .tb-sound`,
        text: p(
          `Open Sound to choose a tone, set the amp and shape it with effects. Settings include tuning, capo, and the guitar view.`,
        ),
        tip: p(
          `You can keep playing while a settings panel is open. Close this guide whenever you want to experiment.`,
        ),
      },
      ...(o.drums
        ? [
            {
              title: p(`Play with a backing band`),
              target: `.session-bar, .phone-bar`,
              text: p(
                `Open Songs & recordings from the main menu or the phone's bottom bar to choose a song. Press Play to hear it, or press the chord key that lights green to lead it yourself. Turn on the Band switch next to Play for drums, bass and strings.`,
              ),
              tip: p(
                `Playing a real guitar along? Answer "Yes, my guitar" when you pick a song and the keys step aside. The tempo control slows any song down. Use the X on the song card to leave the song.`,
              ),
            },
          ]
        : []),
      ...(o.record
        ? [
            {
              title: p(`Keep a take you love`),
              target: `.main-menu summary`,
              text: p(
                `Open Songs & recordings in the main menu, then My Library. Under Recordings, press Record and play. A timer runs in the toolbar while you record: press it to stop.`,
              ),
              tip: p(
                `Your takes stay in this browser, ready to replay, rename or export. Sign in to save one to My Library and play it on any device.`,
              ),
            },
          ]
        : []),
    ],
    j = k
      ? [
          {
            title: p(`Meet your instrument`),
            target: `.new-toolbar--left`,
            text: p(`Open Guitar to choose an instrument, its sound, and volume.`),
            tip: p(
              `Open Advanced for playing options, EQ and effects. Back returns to the instrument chooser.`,
            ),
          },
          {
            title: p(`Play your first chord`),
            target: `#pads, .short-guitar`,
            text: p(
              `If the chord pads are hidden, tap {chords} to show them. Tap a pad, then swipe across the strings to strum. Tap individual strings to pluck them.`,
              { chords: p(`Chords`) },
            ),
            tip: p(
              `Tap the neck for individual notes. Use the magnifier on the body to change the guitar zoom.`,
            ),
          },
          {
            title: p(`Find your playing style`),
            target: `.new-toolbar--right`,
            text: p(
              `Open Strum to choose a pattern. Use Play to start it and BPM to change its tempo.`,
            ),
            tip: p(`Open More → Edit chords to choose your chords.`),
          },
          {
            title: p(`Play with a backing band`),
            target: `.new-toolbar`,
            text: p(`Open Songs to choose a song. Open More → Band for drums, bass and strings.`),
            tip: p(`More also holds fret position, view options, settings and Help.`),
          },
        ]
      : O
        ? [
            {
              title: p(`Meet your instrument`),
              target: `.mobile-instrument`,
              text: p(
                `Tap the guitar in the header to choose an instrument, its sound, and volume.`,
              ),
              tip: p(`Its Advanced tab holds the amp and effects knobs.`),
            },
            {
              title: p(`Play your first chord`),
              target: `#pads, #stage`,
              text: p(
                `Tap a chord pad, then swipe across the strings to strum. Tap individual strings to pluck them.`,
              ),
              tip: p(
                `You can also tap the fretboard to play individual notes. Use its arrows to reach higher frets.`,
              ),
            },
            {
              title: p(`Find your playing style`),
              target: `.mobile-dock`,
              text: p(
                `Open Strum in the bottom bar to choose a pattern. Use Play to start it and BPM to change its tempo.`,
              ),
              tip: p(`Use Edit beside the chord pads to choose your chords.`),
            },
            {
              title: p(`Play with a backing band`),
              target: `.mobile-dock`,
              text: p(
                `Open Songs to choose a song, or Band for drums, bass and strings. The pattern appears above the guitar while you play.`,
              ),
              tip: p(`Use the close button in the song heading to return to free play.`),
            },
          ]
        : A,
    M = j[Math.min(b, j.length - 1)];
  (r(() => {
    if (S !== `tour`) return;
    let e = document.querySelectorAll(M.target);
    return (
      e.forEach((e) => e.classList.add(`tour-highlight`)),
      () => e.forEach((e) => e.classList.remove(`tour-highlight`))
    );
  }, [S, M.target]),
    r(() => {
      let e = w.current?.closest(`.sheet-body`);
      (e && (e.scrollTop = 0), (T.current &&= (w.current?.focus(), !1)));
    }, [b, S]));
  let N = (e, t) => {
      ((T.current = t), x(e));
    },
    P = (e, t) => {
      ((T.current = t), C(e));
    },
    F = (t, n) => {
      let r = Array.from(document.querySelectorAll(`[data-help-opener], .main-menu summary`)).find(
        (e) => e.getClientRects().length > 0,
      );
      e(y, t, r ? { opener: r, viaKeyboard: n.detail === 0 } : void 0);
    };
  return i(g, {
    id: `panel-help`,
    title: p(`Quick tour & help`),
    kind: `side`,
    onClose: v,
    children: [
      i(`div`, {
        class: `learning-settings`,
        children: [
          i(`span`, { children: p(`Playing assistant`) }),
          i(`button`, {
            type: `button`,
            class: `btn`,
            role: `switch`,
            'aria-checked': !d.value.paused,
            'aria-label': p(`Assistant`),
            onClick: () => u(d.value.paused),
            children: d.value.paused ? p(`Off`) : p(`On`),
          }),
        ],
      }),
      i(`button`, {
        type: `button`,
        class: `btn`,
        onClick: (e) => {
          (c(), v(e.detail === 0));
        },
        children: p(`Try the first steps again`),
      }),
      i(`div`, {
        class: `help-switch`,
        role: `group`,
        'aria-label': p(`Help view`),
        children: [
          i(`button`, {
            type: `button`,
            class: `btn`,
            'aria-pressed': S === `tour`,
            title: p(`Quick tour · The app in a few steps`),
            onClick: (e) => P(`tour`, e.detail === 0),
            children: p(`Quick tour`),
          }),
          i(`button`, {
            type: `button`,
            class: `btn`,
            'aria-pressed': S === `help`,
            title: p(`Help & tips · Keys, strumming, songs and sound`),
            onClick: (e) => P(`help`, e.detail === 0),
            children: p(`Help & tips`),
          }),
        ],
      }),
      S === `tour`
        ? i(t, {
            children: [
              i(`div`, {
                class: `tour-progress`,
                'aria-label': p(`Step {step} of {total}`, { step: b + 1, total: j.length }),
                children: j.map((e, t) =>
                  i(
                    `button`,
                    {
                      type: `button`,
                      'aria-label': p(`Step {step}: {title}`, { step: t + 1, title: e.title }),
                      title: p(`Step {step} · {title}`, { step: t + 1, title: e.title }),
                      'aria-current': t === b ? `step` : void 0,
                      onClick: (e) => N(t, e.detail === 0),
                      children: i(`span`, {}),
                    },
                    e.title,
                  ),
                ),
              }),
              i(`div`, {
                class: `tour-copy`,
                'aria-live': `polite`,
                'aria-atomic': `true`,
                children: [
                  i(`p`, {
                    class: `eyebrow`,
                    children: p(`Step {step} of {total} · About a minute`, {
                      step: b + 1,
                      total: j.length,
                    }),
                  }),
                  i(`h3`, { ref: w, tabIndex: -1, children: M.title }),
                  i(`p`, { children: M.text }),
                  i(h, {
                    class: `help-tip`,
                    heading: p(`Try this`),
                    icon: `idea`,
                    children: M.tip,
                  }),
                ],
              }),
              i(`div`, {
                class: `tour-actions`,
                children: [
                  i(`button`, {
                    type: `button`,
                    class: `btn`,
                    disabled: b === 0,
                    onClick: (e) => N(b - 1, e.detail === 0),
                    children: p(`Back`),
                  }),
                  b < j.length - 1
                    ? i(`button`, {
                        type: `button`,
                        class: `btn btn--primary`,
                        onClick: (e) => N(b + 1, e.detail === 0),
                        children: p(`Next →`),
                      })
                    : i(`button`, {
                        type: `button`,
                        class: `btn btn--primary`,
                        onClick: (e) => v(e.detail === 0),
                        children: p(`Let's play`),
                      }),
                ],
              }),
              i(`button`, {
                type: `button`,
                class: `help-link`,
                onClick: (e) => v(e.detail === 0),
                children: p(`Skip tour`),
              }),
              i(h, {
                class: `help-return`,
                heading: p(`Here when you need it`),
                icon: `info`,
                compact: !0,
                children: p(
                  k
                    ? `Come back anytime from More → Help.`
                    : `Come back anytime from Quick tour & help in the main menu.`,
                ),
              }),
            ],
          })
        : i(t, {
            children: [
              i(`h3`, {
                ref: w,
                tabIndex: -1,
                class: `help-heading`,
                children: p(`A little help, then back to playing.`),
              }),
              i(`div`, {
                class: `help-links`,
                children: [
                  i(`button`, {
                    type: `button`,
                    class: `btn`,
                    onClick: (e) => F(`settings`, e),
                    children: p(`Guitar settings ↗`),
                  }),
                  o.drums &&
                    i(`button`, {
                      type: `button`,
                      class: `btn`,
                      onClick: (e) => F(`rhythm`, e),
                      children: p(`Backing band ↗`),
                    }),
                  o.record &&
                    i(`button`, {
                      type: `button`,
                      class: `btn`,
                      onClick: (e) => F(`library`, e),
                      children: p(`Recordings ↗`),
                    }),
                ],
              }),
              i(`div`, {
                class: `help-topics`,
                children: [
                  i(`details`, {
                    children: [
                      i(`summary`, { children: p(`I can't hear anything`) }),
                      i(`p`, {
                        children: p(
                          `Tap a chord pad or a string to enable audio. Check your device volume, browser tab sound, and the volume in Sound. If sounds are still loading, wait for the loading message to finish. Use Try again if loading fails.`,
                        ),
                      }),
                      i(`button`, {
                        type: `button`,
                        class: `help-link`,
                        onClick: (e) => F(`sound`, e),
                        children: p(`Open Sound →`),
                      }),
                    ],
                  }),
                  i(`details`, {
                    children: [
                      i(`summary`, { children: p(`The sound feels delayed`) }),
                      i(`p`, {
                        children: p(
                          `Bluetooth audio can add delay. Try wired headphones or your device's speakers, and close other busy browser tabs.`,
                        ),
                      }),
                    ],
                  }),
                  i(`details`, {
                    children: [
                      i(`summary`, { children: p(`How do I strum or play single notes?`) }),
                      i(`p`, {
                        children: p(
                          O
                            ? `Tap a chord pad and swipe the strings to strum. Tap a string to pluck it, or tap the fretboard to play a fretted note.`
                            : `In Chords, select a chord and swipe the strings. Turn on Strum on chord key to play while holding a chord key, or turn it off to strum yourself. In Solo, tap the neck for individual notes. On bass, use Root notes or Solo.`,
                        ),
                      }),
                    ],
                  }),
                  !O &&
                    i(`details`, {
                      children: [
                        i(`summary`, { children: p(`Which keyboard keys should I use?`) }),
                        i(`p`, {
                          children: p(
                            `Follow the letters shown on the playing keys. Chord keys play the letter printed on them, QWERTZ and AZERTY included; the other keys keep their place on a US QWERTY keyboard. Click outside a text field before playing. In Solo, Left and Right move your fret position.`,
                          ),
                        }),
                      ],
                    }),
                  i(`details`, {
                    children: [
                      i(`summary`, { children: p(`How do I stop a repeating pattern?`) }),
                      i(`p`, {
                        children: p(
                          k
                            ? `Tap Stop or Pause in the toolbar. Use the X on the song card to leave a song.`
                            : O
                              ? `Tap Play in the bottom bar to stop playback. Use the close button in the song heading to leave the song.`
                              : `Turn Loop off and release the chord key. If the backing band is playing, press the Play/Stop button. Use the X on the song card to leave a song.`,
                        ),
                      }),
                    ],
                  }),
                  o.record &&
                    i(`details`, {
                      children: [
                        i(`summary`, { children: p(`Where are my recordings?`) }),
                        i(`p`, {
                          children: p(
                            `Open Songs & recordings, then My Library: your takes are under Recordings, where you replay, rename and export them. They're kept in this browser, so clearing browser data removes them. Sign in and choose Save to My Library to keep a take in your account and play it on any device.`,
                          ),
                        }),
                      ],
                    }),
                  !O &&
                    i(`details`, {
                      children: [
                        i(`summary`, { children: p(`How do I play along on my own guitar?`) }),
                        i(`p`, {
                          children: p(
                            `Pick a song in Songs & recordings and answer "Yes, my guitar", or switch to My guitar at the top. The keyboard steps aside, the Speed buttons in the song box slow the song down, and Space starts and stops it. To play a song from a chord site, paste its chords under My songs.`,
                          ),
                        }),
                      ],
                    }),
                  i(`details`, {
                    children: [
                      i(`summary`, { children: p(`Can I play on a phone?`) }),
                      i(`p`, {
                        children: p(
                          k
                            ? `Yes. Tap a chord pad and swipe the strings, or tap the fretboard for individual notes. The toolbar holds playback and song controls. Close this panel to give the guitar more room.`
                            : `Yes. Tap a chord pad and swipe the strings, or tap the fretboard for individual notes. The bottom bar holds playback and song controls. Close this panel to give the guitar more room.`,
                        ),
                      }),
                    ],
                  }),
                ],
              }),
              i(`button`, {
                type: `button`,
                class: `help-link`,
                onClick: (e) => {
                  (x(0), P(`tour`, e.detail === 0));
                },
                children: p(`Restart the quick tour →`),
              }),
            ],
          }),
    ],
  });
}
export { v as default };
