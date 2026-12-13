import { t as e } from './msg-Dfvzj6n2.js';
import { t } from './brand-kbYwbHc1.js';
import { u as n } from './i18n-S-B_ADX3.js';
var r = {
    'Jingle Bells (Christmas)': `jingle-bells`,
    'Silent Night (Christmas)': `silent-night`,
    "Sweet Child O' Mine Solo (Special Edition) (Guns N' Roses)": `sweet-child-solo`,
  },
  i = {
    'Dire Straits': `dire-straits`,
    'Fleetwood Mac': `fleetwood-mac`,
    Yiruma: `yiruma`,
    'Zach Bryan & Lana Del Rey': `lies`,
    'Sheet Music Boss': `rush-e`,
    Paramore: `paramore`,
    'Goo Goo Dolls': `goo-goo-dolls`,
    America: `america`,
    'Ben E. King': `ben-e-king`,
    'Green Day': `green-day`,
    'Tom Petty': `tom-petty`,
    Oasis: `oasis`,
    Satie: `erik-satie`,
    'Ed Sheeran': `ed-sheeran`,
    Pachelbel: `johann-pachelbel`,
    'Jeff Buckley': `jeff-buckley`,
    'Jason Mraz': `jason-mraz`,
    Eagles: `eagles`,
    Beethoven: `beethoven`,
    'Bob Dylan': `bob-dylan`,
    'Elvis Presley': `elvis-presley`,
    Passenger: `passenger`,
    Grieg: `grieg`,
    Radiohead: `radiohead`,
    'Vance Joy': `vance-joy`,
    '4 Non Blondes': `4-non-blondes`,
    'Van Morrison': `van-morrison`,
    traditional: `traditional`,
    'Pink Floyd': `pink-floyd`,
    'John Denver': `john-denver`,
    Bizet: `bizet`,
    'The Animals': `the-animals`,
    Tchaikovsky: `tchaikovsky`,
    'Lady Gaga and Bradley Cooper': `lady-gaga-bradley-cooper`,
    'Led Zeppelin': `led-zeppelin`,
    Vivaldi: `vivaldi`,
    Metallica: `metallica`,
    Nirvana: `nirvana`,
    'The White Stripes': `the-white-stripes`,
    "Guns N' Roses": `guns-n-roses`,
    Bach: `bach`,
    Mozart: `mozart`,
    'Eric Clapton': `eric-clapton`,
    "Plain White T's": `plain-white-ts`,
    'Justin Bieber': `justin-bieber`,
    Coldplay: `coldplay`,
    Petzold: `petzold`,
    'Lynyrd Skynyrd': `lynyrd-skynyrd`,
    'The Cranberries': `the-cranberries`,
    Kansas: `kansas`,
    'The Beatles': `the-beatles`,
    Tárrega: `tarrega`,
    'Tracy Chapman': `tracy-chapman`,
    'Noah Kahan': `noah-kahan`,
    'Dolly Parton': `dolly-parton`,
    anonymous: `anonymous`,
    Handel: `handel`,
    'Chet Atkins': `chet-atkins`,
    'Creedence Clearwater Revival': `creedence-clearwater-revival`,
  };
function a(e, t = ``) {
  return e ? (r[`${t} (${e})`] ?? i[e]) : void 0;
}
function o(e, t) {
  let r = t.total > 0 ? Math.min(1, t.loaded / t.total) : 0,
    i = `${Math.round(r * 100)}%`;
  return e === `error`
    ? {
        phase: `error`,
        text: n(`Some sounds didn't load. You can still play with a simpler tone.`),
        progress: r,
      }
    : e === `ready` && t.tier === 0 && t.unavailable
      ? {
          phase: `basic`,
          text:
            t.unavailable === `decode`
              ? n(`Basic sound: this browser can't play the recordings`)
              : n(`Basic sound: the recordings didn't download`),
          progress: 0,
        }
      : t.tier >= 2 || (t.total > 0 && t.loaded >= t.total)
        ? { phase: `done`, text: n(`Sounds ready`), progress: 1 }
        : t.total === 0
          ? e === `loading`
            ? { phase: `busy`, text: n(`Loading sounds`), progress: 0 }
            : { phase: `hidden`, text: ``, progress: 0 }
          : t.tier === 1
            ? {
                phase: `busy`,
                text: n(`Ready to play. Loading more {percent}`, { percent: i }),
                progress: r,
              }
            : { phase: `busy`, text: n(`Loading sounds {percent}`, { percent: i }), progress: r };
}
function s(e) {
  return e === `decode`
    ? n(
        `You're hearing a basic sound. This browser can't play the guitar recordings. Open {app} in Chrome, Edge, Firefox or Safari for the full sound.`,
        { app: t },
      )
    : n(
        `You're hearing a basic sound. The guitar recordings didn't download. Check your connection, then reload.`,
      );
}
var c = (e, t) => t.tier === 0 && (e === `loading` || e === `suspended`);
function l(e, t, r, i = `acoustic`, a = !1, o = !1) {
  return o && e !== `solo`
    ? n(`Press Play to begin`)
    : i === `bass`
      ? e === `solo`
        ? n(`Each keyboard row plays a string and each column a fret.`)
        : a
          ? n(`Press C for a C root note, G for G: each key plays its letter.`)
          : n(`Start with {chord}. Press A for the root note.`, { chord: r })
      : e === `solo`
        ? n(`Number keys play the top string. Each row down is the next string.`)
        : a
          ? n(
              t === `pro`
                ? `Hold C for a C chord, then press H to strum. Caps Lock makes it minor.`
                : `Press C for a C chord, G for G. Hold it for a longer ring.`,
            )
          : n(
              t === `pro`
                ? `Hold A for {chord}, then press H to strum.`
                : `Start with {chord}. Hold it for a longer ring.`,
              { chord: r },
            );
}
function u(e, t = !1) {
  if (t) return { title: e };
  let n = e.match(/\s+\(([^()]*)\)\s*$/);
  return n ? { title: e.slice(0, n.index), artist: n[1] } : { title: e };
}
function d(e, t = `acoustic`, r = !1) {
  return t === `bass`
    ? e === `solo`
      ? [
          [[`Left`, `Right`], n(`position`)],
          [[`Up`], n(`bend`)],
        ]
      : [
          [[`A`, `S`, `D`, `F`, `G`], n(`root notes`)],
          [[`H`], n(`down`)],
          [[`J`], n(`up`)],
        ]
    : e === `solo`
      ? [
          [[`Left`, `Right`], n(`position`)],
          [[`Up`], n(`bend`)],
          [[`Shift`], n(r ? `high strings` : `low strings`)],
        ]
      : [
          [[`H`], n(`down`)],
          [[`J`], n(`up`)],
          [[`Space`], n(`next chord`)],
        ];
}
var f = {
    maj: e(`major`),
    min: e(`minor`),
    7: e(`seventh`),
    maj7: e(`major seventh`),
    m7: e(`minor seventh`),
    sus4: e(`suspended`),
    sus2: e(`suspended`),
    add9: e(`add nine`),
    5: e(`power chord`),
  },
  p = (e) => n(f[e]),
  m = {
    acoustic: e(`Steel-string acoustic`),
    nylon: e(`Classic guitar`),
    electric: e(`Electric`),
    bass: e(`Four-string bass`),
  },
  h = (e) => n(m[e]);
export { o as a, l as c, d as i, a as l, c as n, p as o, h as r, u as s, s as t };
