import { a as e } from './signals-CSqnLZAQ.js';
import { i as t, m as n } from './audio-CMaXBdLq.js';
import { n as r } from './music-B3Lp4KF_.js';
import { B as i, C as a, D as o, V as s, v as c, w as l } from './catalog-CrWjazFb.js';
import { ut as u } from './main-BBPtJzU8.js';
import {
  C as d,
  D as f,
  E as p,
  S as m,
  T as h,
  _ as g,
  h as _,
  m as v,
  n as y,
  o as b,
  p as x,
  t as S,
  v as C,
  w,
  y as T,
} from './presets-DyRXxPv2.js';
function E(t, n, c = {}) {
  let f = n.song;
  e(() => {
    c.sound !== !1 && g(t, () => A(t, n, c.guitar));
    let e = t.sessionSong.peek();
    e?.id !== n.id && (t.mobileSongChords.value = []);
    let p =
        f && e?.song && e.id !== n.id && e.song.group !== void 0 && e.song.group === f.group
          ? {
              drums: t.drumStyle.peek(),
              bass: t.bassPattern.peek(),
              guitar: t.bandGuitar.peek(),
              prevLine: i(e),
            }
          : null,
      h = f?.strings?.on === !0,
      v = h || f?.band === !0;
    p ||
      (d(
        t,
        v,
        f?.strings?.volume,
        f?.bassVolume,
        f?.drumVolume,
        c.sound === !1 ? null : f?.strings?.off === !0,
      ),
      (t.bandGuitarsOff.value = []));
    let y = h ? null : i(n);
    (f
      ? _(t, {
          key: f.key,
          bpm: f.bpm,
          capo: f.capo ?? 0,
          tuning: f.tuning ?? r,
          drums: h ? null : s(n),
          bass: y,
          heldTops: f.heldTops,
          guitar: !0,
        })
      : (t.bandGuitar.value = !0),
      h && t.keysPatch.peek() === null && (t.keysPatch.value = `warm-strings`),
      (t.progression.value = n.id),
      (t.sessionSong.value = n));
    let b = f?.vibrato;
    if (
      ((t.songVibrato.value = b !== void 0 && u.includes(b) ? b : null),
      (t.sessionDefaults.value = m(t)),
      p && f)
    ) {
      let e = a(f.pattern);
      ((t.bandGuitar.value = p.guitar),
        (t.drumStyle.value =
          p.drums === null ? null : f.drumPart || l(p.drums) ? s(n) : e ? o(e, p.drums) : p.drums),
        (t.bassPattern.value = j(p.bass, p.prevLine, n, e?.beatsPerBar)));
    }
    t.sessionNotice.value = null;
  });
}
function D(e, t) {
  e.fx.value = v(e.fx.peek(), t);
}
function O(e, t) {
  y(e, t);
}
function k(t) {
  let n = t.sessionSong.peek(),
    r = n?.song;
  if (!r || n.id !== t.progression.peek() || r.instrument !== t.instrument.peek()) return !1;
  let i = S.find((e) => e.id === r.preset && e.instrument === r.instrument);
  if (!i) return !1;
  let a = p(t);
  return (
    e(() => {
      (y(t, i), D(t, r), h(t, a, n.id));
    }),
    !0
  );
}
function A(e, r, i) {
  let a = r.song,
    o = p(e),
    s = w.get(e),
    c = s !== void 0 && T(o, s.to),
    l = s !== void 0 && JSON.stringify(o.fx) === JSON.stringify(s.to.fx);
  if (s && a?.instrument && o.instrument !== `bass`) {
    let u = e.sessionSong.peek();
    if (c && s.song === r.id) return;
    if ((u !== null && u.id !== r.id && (a.group === void 0 || u.song?.group !== a.group)) || l) {
      let a = (e) => t.parse(n(`electric`, e)).guitar,
        c =
          o.instrument === `electric` &&
          s.to.instrument === `electric` &&
          a(o.sets) !== a(s.to.sets)
            ? a(o.sets)
            : void 0;
      (w.delete(e),
        (e.instrument.value = s.from.instrument),
        (e.fx.value = s.from.fx),
        (e.soundPreset.value = s.from.preset));
      let { electric: l, ...u } = s.from.sets;
      ((e.sampleSets.value = c
        ? o.sets.electric === void 0
          ? u
          : { ...u, electric: o.sets.electric }
        : s.from.sets),
        A(e, r, i ?? c));
      let d = w.get(e);
      c &&
        d?.to.instrument === `electric` &&
        a(d.to.sets) === c &&
        w.set(e, {
          ...d,
          from: { ...d.from, sets: { ...d.from.sets, electric: d.to.sets.electric } },
        });
      return;
    }
  }
  let u = a?.guitar && i ? t.id(i, t.parse(a.guitar).pickup) : a?.guitar;
  if (a?.instrument && o.instrument !== `bass`) {
    let t = S.find((e) => e.id === a.preset && e.instrument === a.instrument);
    if (o.instrument === a.instrument && !b(e)) return;
    (t ? y(e, t) : x(e, a.instrument),
      D(e, a),
      u &&
        a.instrument === `electric` &&
        (e.sampleSets.value = { ...e.sampleSets.peek(), electric: u }),
      w.set(e, { from: s?.from ?? o, to: p(e), song: r.id }));
    return;
  }
  C(e);
}
function j(e, t, n, r) {
  if (e === null) return null;
  let a = i(n);
  if (e === t) return a;
  let o = c(e);
  return o && (r === void 0 || o.beatsPerBar === r) ? e : a;
}
function M({ store: e, engine: t }, n) {
  (t.unlock(),
    e.recorderState.peek() !== `saving` &&
      (f(e),
      n && E(e, n),
      (e.recordBandRequested.value = e.progression.peek() !== null),
      (e.recordRequested.value = !0)));
}
export { E as i, k as n, M as r, O as t };
