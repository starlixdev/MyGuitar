import { a as e, r as t } from './signals-CSqnLZAQ.js';
import { C as n, F as r, J as i, K as a, P as o, b as s, v as c } from './catalog-CrWjazFb.js';
import { Bt as l, Nt as u, Vt as d, a as f, zt as p } from './main-BBPtJzU8.js';
import { u as m } from './i18n-S-B_ADX3.js';
import { n as h } from './timing-vFlwY-Gk.js';
import { i as g } from './song-session-CYsYccO8.js';
import {
  a as _,
  c as v,
  i as y,
  n as b,
  o as x,
  r as S,
  s as C,
  t as w,
} from './library-KCiM85ux.js';
var T = 1 << 17,
  E = 8,
  D = () => new Promise((e) => setTimeout(e, 0));
function O(e) {
  return new Blob([e.data], { type: e.mime || `application/octet-stream` });
}
async function k(e, t) {
  return (t ?? new OfflineAudioContext(1, 1, 48e3)).decodeAudioData(e.data.slice(0));
}
function A(e, t, n) {
  let r = [];
  for (let i = 0; i < e.numberOfChannels; i++) {
    let a = new Float32Array(n);
    (e.copyFromChannel(a, i, t), r.push(a));
  }
  return r;
}
async function j(e) {
  let t = e.length,
    n = e.numberOfChannels,
    r = null;
  try {
    r = new Worker(new URL(`/MyGuitar/assets/wav.worker-DpJGiz6_.js`, `` + import.meta.url), {
      type: `module`,
    });
  } catch {
    r = null;
  }
  if (!r) return new Blob([await M(e)], { type: `audio/wav` });
  let i = r,
    a = new Promise((e, t) => {
      ((i.onmessage = (n) =>
        n.data.ok && n.data.buf ? e(n.data.buf) : t(Error(n.data.error ?? `WAV encoding failed`))),
        (i.onerror = (e) => t(Error(e.message || `WAV worker failed`))));
    });
  a.catch(() => {});
  let o = (e, t = []) => i.postMessage(e, t);
  try {
    o({ type: `begin`, sampleRate: e.sampleRate, channels: n, frames: t });
    let r = performance.now();
    for (let n = 0; n < t; n += T) {
      let i = A(e, n, Math.min(T, t - n));
      (o(
        { type: `chunk`, offset: n, data: i },
        i.map((e) => e.buffer),
      ),
        performance.now() - r > E && (await D(), (r = performance.now())));
    }
    return (o({ type: `end` }), new Blob([await a], { type: `audio/wav` }));
  } finally {
    i.terminate();
  }
}
async function M(e) {
  let t = new ArrayBuffer(p(e.length, e.numberOfChannels));
  d(new DataView(t), e.sampleRate, e.numberOfChannels, e.length);
  let n = T / 4;
  for (let r = 0; r < e.length; r += n) (l(t, r, A(e, r, Math.min(n, e.length - r))), await D());
  return t;
}
function N(e) {
  return e === `strum` || e === `pluck` || e === `chuck`;
}
var P = 0.1,
  F = 0.03;
function ee(e) {
  for (let t of e) if (N(t.k)) return t.t;
  return 0;
}
function te(e) {
  return e
    .map((e, t) => ({ e, i: t }))
    .sort((e, t) => e.e.t - t.e.t || e.i - t.i)
    .map((e) => e.e);
}
function I(e, t, n, r, i = P, a = F) {
  for (let o = t; o < e.length; o++) {
    let t = e[o],
      s = n + t.t - (N(t.k) ? i : a);
    if (s > r) return { end: o, wake: s };
  }
  return { end: e.length, wake: 1 / 0 };
}
function L(e, t) {
  let n = Math.max(e.length, t.length);
  for (let r = 0; r < n; r++) if ((e[r] ?? null) !== (t[r] ?? null)) return !1;
  return !0;
}
function R(e, t) {
  return (e * 60) / h(t);
}
function ne(e, t) {
  for (; t;) [e, t] = [t, e % t];
  return e;
}
function re(e, t) {
  let n = Math.max(1, Math.round(e) || 1),
    r = Math.max(1, Math.round(t) || 1);
  return (n * r) / ne(n, r);
}
function ie(e, t, n, r) {
  return t + (e - n) / 1e3 - r;
}
function ae(e, t, n, r) {
  return t < 0 ? e + r * -t : e - t * n;
}
function oe(e, t, n, r, i, a) {
  return n % 2 != 0 || !(r > 0) ? null : ae(e - (n * (t < 0 ? a : i)) / r, t, i, a);
}
function se(e, t, n = 0.004) {
  if (!e.length) return null;
  let r = e[0],
    i = e.map((e) => e - (t > 0 ? Math.round((e - r) / t) : 0) * t - r).sort((e, t) => e - t),
    a = i.length >> 1,
    o = i.length % 2 ? i[a] : (i[a - 1] + i[a]) / 2,
    s = 0,
    c = 0;
  for (let e of i) Math.abs(e - o) > n || ((s += e), c++);
  return r + (c ? s / c : o);
}
function ce(e, t) {
  if (e >= 0 || !(t > 0)) return e;
  let n = -e % t;
  return n < 1e-6 || t - n < 1e-6 ? 0 : -n;
}
function le(e, t, n) {
  return e <= t - n ? `rhythm-first` : `take-first`;
}
var z = [`audio/webm;codecs=opus`, `audio/mp4`];
function ue(e) {
  if (!e) return ``;
  for (let t of z)
    try {
      if (e(t)) return t;
    } catch {}
  return ``;
}
function de(e) {
  let t = e.length;
  for (let n of e) {
    let e = /^Take (\d+)$/.exec(n);
    e && (t = Math.max(t, Number(e[1])));
  }
  return `Take ${t + 1}`;
}
function B(e) {
  let t = s(e.drumStyle),
    i = n(e.autoPattern),
    a = c(e.bassPattern),
    l = t ? r(t.meter) : 0,
    u = R(l || i?.beatsPerBar || a?.beatsPerBar || 4, e.bpm);
  return {
    barSec: u,
    countInSec: R(l || 4, e.bpm),
    cycleSec: u * re(o(e.progression)?.bars.length ?? 1, re(t?.bars ?? 1, a?.bars ?? 1)),
  };
}
function V(e) {
  return {
    fx: e.fx.value,
    sampleSets: e.sampleSets.value,
    capo: e.capo.value,
    tuning: e.tuning.value,
    wah: e.wah.value,
    octaveMix: e.octaveMix.value,
    bassTakes: e.bassTakes.value,
    octavePedal: e.octavePedal.value,
    songOctave: e.songOctave.value,
    leadDrive: e.leadDrive.value,
    chordLevel: e.chordLevel.value,
    powerChords: e.powerChords.value,
    bandInstrument: e.bandInstrument.value,
    strumLoop: e.strumLoop.value,
    patternByHand: e.patternByHand.value,
    autoVibrato: e.autoVibrato.value,
    autoVibratoElectric: e.autoVibratoElectric.value,
    songVibrato: e.songVibrato.value,
    drumVolume: e.drumVolume.value,
    bassVolume: e.bassVolume.value,
    keysVolume: e.keysVolume.value,
    progression: e.progression.value,
    bandPartner: e.bandPartner.value,
    bandGuitarsOff: e.bandGuitarsOff.value,
    bandGuitar: e.bandGuitar.value,
    bandOn: e.bandOn.value,
    bandBassMuted: e.bandBassMuted.value,
    heldTops: e.heldTops.value,
    leadPlayer: e.leadPlayer.value,
    bpm: e.bpm.value,
    musicalKey: e.musicalKey.value,
    metronome: e.metronome.value,
    fills: e.fills.value,
    drumStyle: e.drumStyle.value,
    bassPattern: e.bassPattern.value,
    autoPattern: e.autoPattern.value,
    keysPatch: e.keysPatch.value,
  };
}
function H(t, n) {
  function r(e) {
    let r = t[e];
    r.value = n[e];
  }
  e(() => {
    for (let e of Object.keys(V(t))) Object.hasOwn(n, e) && r(e);
  });
}
var fe = 250,
  pe = 0.12,
  me = 0.3,
  he = 0.06,
  ge = 0.3,
  _e = 128e3,
  U = `guitarru:recorder-error`;
function W(e, t, n) {
  console.warn(`[record]`, t, n ?? ``);
  try {
    dispatchEvent(new CustomEvent(U, { detail: { code: e, message: t } }));
  } catch {}
}
var ve = (e) => new Promise((t) => setTimeout(t, e)),
  ye = () => performance.timeOrigin + performance.now(),
  be = (e) => e.outputLatency || e.baseLatency || 0;
function G(e, t) {
  return {
    playing: t,
    bandGuitar: e.bandGuitar.peek(),
    bandOn: e.bandOn.peek(),
    bandInstrument: e.bandInstrument.peek(),
    bandBassMuted: e.bandBassMuted.peek(),
    bpm: e.bpm.peek(),
    drumStyle: e.drumStyle.peek(),
    autoPattern: e.autoPattern.peek(),
    bassPattern: e.bassPattern.peek(),
    keysPatch: e.keysPatch.peek(),
    progression: e.progression.peek(),
    musicalKey: e.musicalKey.peek(),
    fills: e.fills.peek(),
    metronome: e.metronome.peek(),
    barZeroAt: null,
  };
}
function xe(e, t, n, r) {
  let i = e.createOscillator(),
    a = e.createGain();
  return (
    (i.frequency.value = r ? 1760 : 1320),
    a.gain.setValueAtTime(0, n),
    a.gain.linearRampToValueAtTime(r ? 0.45 : 0.3, n + 0.002),
    a.gain.exponentialRampToValueAtTime(0.001, n + 0.06),
    i.connect(a).connect(t),
    i.start(n),
    i.stop(n + 0.07),
    a
  );
}
var Se = ({ store: n, raw: r }) => {
  let s = null,
    c = 0,
    l = !1,
    d = null,
    p = 0,
    T = null,
    E = !1;
  function D() {
    a();
    let e = T;
    ((T = null), e?.());
  }
  let A = (e) => {
      n.recorderState.peek() !== e && (n.recorderState.value = e);
    },
    M = (e) => {
      let t = Math.round(Math.max(0, e) * 10) / 10;
      n.recordElapsed.peek() !== t && (n.recordElapsed.value = t);
    };
  async function N() {
    let e = r.context();
    return (
      (!e || e.state !== `running`) &&
        (r.unlock(),
        (e = r.context()),
        e &&
          e.state !== `running` &&
          (await Promise.race([e.resume().catch(() => void 0), ve(1e3)]))),
      e && e.state === `running` ? e : null
    );
  }
  async function P() {
    try {
      let e = await navigator.storage?.estimate?.();
      return !e || e.quota === void 0 ? null : e.quota - (e.usage ?? 0);
    } catch {
      return null;
    }
  }
  function R(e, t) {
    (A(`idle`), M(0), W(e, t), n.recordRequested.peek() && (n.recordRequested.value = !1));
  }
  async function ne() {
    if (s || l) return;
    ($(), d && J(!0));
    let e = ++c,
      i = await N();
    if (e !== c || E) return;
    if (!i)
      return R(`audio-locked`, `Audio is not running. Tap the guitar once, then record again.`);
    let a = await P();
    if (e !== c || E) return;
    if (a !== null && a < 52428800)
      return R(
        `storage-low`,
        `Storage is almost full (${Math.round(a / 1048576)} MB free). Delete some takes first.`,
      );
    let f = n.transport.peek() !== `stopped`,
      p = !f && n.countIn.peek(),
      m = i.currentTime,
      g = B(G(n, !1)),
      _ = m + 0.1,
      y = p ? _ + g.countInSec : m,
      b = { t0: y, events: [], seed: (Math.random() * 2147483647) | 0 },
      x = m - y;
    b.events.push(
      { t: x, k: `palm`, on: n.palmMute.peek() },
      { t: x, k: `ring`, on: n.letRing.peek() },
      { t: x, k: `hold`, f: r.currentFrets().slice() },
      { t: x, k: `release` },
    );
    let S = {
      settings: V(n),
      arrangement: v(G(n, f)),
      ctx: i,
      instrument: n.instrument.peek(),
      capo: n.capo.peek(),
      tuning: [...n.tuning.peek()],
      fx: n.fx.peek(),
      log: b,
      songName: o(n.progression.peek())?.name,
      createdAt: Date.now(),
      mr: null,
      mime: ``,
      chunks: [],
      rhythm: G(n, f),
      barZero: [],
      clicks: [],
      timers: [],
      interval: null,
      unsubs: [],
    };
    ((s = S), u(b));
    let C = r.captureStream();
    if (C && typeof MediaRecorder < `u`) {
      S.mime = ue(MediaRecorder.isTypeSupported?.bind(MediaRecorder));
      try {
        ((S.mr = new MediaRecorder(
          C,
          S.mime ? { mimeType: S.mime, audioBitsPerSecond: _e } : { audioBitsPerSecond: _e },
        )),
          (S.mr.ondataavailable = (e) => {
            e.data.size > 0 && S.chunks.push(e.data);
          }));
      } catch (e) {
        (console.warn(`[record] MediaRecorder failed, recording the event log only:`, e),
          (S.mr = null));
      }
    } else
      console.warn(`[record] no capture stream or MediaRecorder, recording the event log only`);
    let w = () => {
        s === S && S.mr && S.mr.state === `inactive` && S.mr.start(1e3);
      },
      T = () => {
        s === S &&
          n.recordBandRequested.peek() &&
          !n.playRequested.peek() &&
          (n.playRequested.value = !0);
      };
    if (p) {
      let e = r.auxBus() ?? i.destination,
        t = Math.max(1, Math.round((g.countInSec * h(n.bpm.peek())) / 60)),
        a = g.countInSec / t;
      for (let n = 0; n < t; n++) S.clicks.push(xe(i, e, _ + n * a, n === 0));
      (A(`countIn`),
        S.timers.push(setTimeout(w, Math.max(0, (y - 0.05 - i.currentTime) * 1e3))),
        S.timers.push(
          setTimeout(
            () => {
              s === S && (A(`recording`), T());
            },
            Math.max(0, (y - i.currentTime) * 1e3),
          ),
        ));
    } else (w(), A(`recording`), T());
    (M(0),
      (S.interval = setInterval(() => {
        let e = i.currentTime - y;
        e < 0 ||
          (n.recorderState.peek() === `countIn` && A(`recording`),
          M(e),
          e >= 600 && (n.recordRequested.value = !1));
      }, fe)),
      S.unsubs.push(
        n.position.subscribe((e) => {
          if (
            !e ||
            s !== S ||
            n.transport.peek() === `stopped` ||
            (!S.barZero.length &&
              !S.rhythm.playing &&
              ((S.rhythm = G(n, !0)), (S.arrangement = v(S.rhythm, S.arrangement))),
            n.bpm.peek() !== S.rhythm.bpm)
          )
            return;
          let t = re(e, S.rhythm, i);
          t !== null && S.barZero.push(t);
        }),
      ));
    let D = !0,
      O = !0,
      k = !0,
      j = S.settings,
      F = f,
      ee = f;
    S.unsubs.push(
      n.transport.subscribe((e) => {
        let t = e !== `stopped`;
        s === S &&
          t !== F &&
          ((F = t),
          ee && S.log.events.push({ t: i.currentTime - y, k: `transport`, playing: t }),
          t && (ee = !0));
      }),
      t(() => {
        let e = V(n),
          t = Object.fromEntries(Object.entries(e).filter(([e, t]) => t !== j[e]));
        (s === S &&
          Object.keys(t).length &&
          ([`progression`, `autoPattern`, `drumStyle`, `bassPattern`].some((e) =>
            Object.hasOwn(t, e),
          ) && (S.arrangement = v(G(n, !0), S.arrangement)),
          S.log.events.push({ t: i.currentTime - y, k: `settings`, settings: t })),
          (j = e));
      }),
      n.instrument.subscribe((e) => {
        if (D) return void (D = !1);
        s === S && z(S, { t: i.currentTime - y, k: `instrument`, id: e });
      }),
      n.palmMute.subscribe((e) => {
        if (O) return void (O = !1);
        s === S && z(S, { t: i.currentTime - y, k: `palm`, on: e });
      }),
      n.letRing.subscribe((e) => {
        if (k) return void (k = !1);
        s === S && z(S, { t: i.currentTime - y, k: `ring`, on: e });
      }),
    );
  }
  function re(e, t, n) {
    let r = B(t),
      i = ie(e.at, n.currentTime, ye(), be(n)),
      a = Math.max(1, Math.round(r.cycleSec / r.barSec));
    return oe(i, e.bar < 0 ? e.bar : e.bar % a, e.step, e.stepsPerBar, r.barSec, r.countInSec);
  }
  function z(e, t) {
    let n = e.log.events;
    for (let e = n.length - 1, r = 0; e >= 0 && r < 256; e--, r++) {
      let r = n[e];
      if (r.k === t.k) {
        if (
          t.t - r.t < ge ||
          (r.k === `palm` && t.k === `palm` && r.on === t.on) ||
          (r.k === `ring` && t.k === `ring` && r.on === t.on) ||
          (r.k === `instrument` && t.k === `instrument` && r.id === t.id)
        )
          return;
        break;
      }
    }
    n.push(t);
  }
  function U(e) {
    let t = e.mr;
    if (!t) return Promise.resolve(null);
    let n = () => (e.chunks.length ? new Blob(e.chunks, { type: t.mimeType || e.mime }) : null);
    return t.state === `inactive`
      ? Promise.resolve(n())
      : new Promise((e) => {
          ((t.onstop = () => e(n())), (t.onerror = () => e(n())));
          try {
            t.stop();
          } catch {
            e(n());
          }
        });
  }
  async function Se() {
    c++;
    let e = s;
    if (!e) {
      !l && !d && A(`idle`);
      return;
    }
    ((s = null), u(null));
    for (let t of e.timers) clearTimeout(t);
    e.interval && clearInterval(e.interval);
    for (let t of e.unsubs) t();
    for (let t of e.clicks) t.disconnect();
    let t = e.ctx.currentTime,
      r = Math.min(600, t - e.log.t0);
    if (!(r >= me)) {
      (U(e), A(`idle`), M(0));
      return;
    }
    ((l = !0), A(`saving`));
    try {
      let t = await U(e),
        i = t && t.size > 0 ? { mime: t.type || e.mime, data: await t.arrayBuffer() } : null,
        a = e.log.events.filter((e) => e.t <= r),
        o = e.rhythm,
        s = se(e.barZero, B(o).cycleSec);
      ((o.barZeroAt = s === null ? null : Math.round((s - e.log.t0) * 1e4) / 1e4),
        o.playing && o.barZeroAt === null && (o.playing = !1));
      let c = n.takes.peek(),
        l = {
          settings: e.settings,
          arrangement: e.arrangement,
          id:
            typeof crypto < `u` && crypto.randomUUID
              ? crypto.randomUUID()
              : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`,
          name: e.songName
            ? `${e.songName} · Take ${c.filter((t) => t.rhythm.progression === e.rhythm.progression).length + 1}`
            : de(c.map((e) => e.name)),
          songName: e.songName,
          createdAt: e.createdAt,
          durationSec: Math.round(r * 1e3) / 1e3,
          instrument: e.instrument,
          capo: e.capo,
          tuning: e.tuning,
          fx: e.fx,
          rhythm: o,
          audioMime: i ? i.mime : null,
          audioBytes: i ? i.data.byteLength : 0,
          eventCount: a.length,
        };
      (await C(l, a, i),
        E ||
          ((n.takes.value = [l, ...n.takes.peek().filter((e) => e.id !== l.id)]),
          (n.recordingSongFilter.value = l.rhythm.progression),
          (n.showLibrary.value = !0),
          (n.sessionNotice.value = m(`Saved {name}. Listen, export, or record another take.`, {
            name: l.name,
          }))));
    } catch (e) {
      W(`save-failed`, `The take could not be saved (storage full or blocked).`, e);
    } finally {
      ((l = !1), E || (A(`idle`), M(0), n.recordRequested.peek() && ne()));
    }
  }
  async function Ce(t) {
    if (($(), s || l)) {
      n.replayRequested.value = null;
      return;
    }
    d ? J(!1) : D();
    let c = ++p;
    (A(`replaying`), M(0));
    let u,
      m,
      h = f.peek(),
      v = h?.id === t ? h : null;
    try {
      v
        ? ((u = v), (m = v.events))
        : ([u, m] = await Promise.all([n.takes.peek().find((e) => e.id === t) ?? _(t), y(t)]));
    } catch (e) {
      console.warn(`[record] could not load the take:`, e);
    }
    if (c !== p || E) return;
    if (!u || !m) return Y(c, `not-found`);
    if (
      (!v?.arrangement &&
        u.rhythm.progression?.startsWith(`user:`) &&
        (await Promise.race([i, ve(3e3)])),
      c !== p || E)
    )
      return;
    let b = await N();
    if (c !== p || E) return;
    if (!b) return Y(c, `audio-locked`);
    if (v) {
      let t = V(n),
        r = n.instrument.peek(),
        i = n.sessionSong.peek(),
        a = n.sessionDefaults.peek(),
        o = n.resumeBar.peek(),
        s = n.skipCountIn.peek(),
        c = n.mobileSongChords.peek();
      T = () =>
        e(() => {
          ((n.instrument.value = r),
            (n.sessionSong.value = i),
            (n.mobileSongChords.value = c),
            (n.sessionDefaults.value = a),
            H(n, t),
            (n.resumeBar.value = o),
            (n.skipCountIn.value = s));
        });
    }
    try {
      a(v?.arrangement);
    } catch {
      return Y(c, `not-found`);
    }
    let x = o(u.rhythm.progression);
    (x && g(n, x, { sound: !1 }),
      (n.instrument.value = u.instrument),
      u.rhythm.bandInstrument && (n.bandInstrument.value = u.rhythm.bandInstrument),
      (n.capo.value = u.capo),
      (n.tuning.value = u.tuning),
      v && (u.settings ? H(n, u.settings) : (n.fx.value = u.fx)));
    let S = () => n.engineState.peek() === `ready` || n.loadProgress.peek().tier >= 1;
    if (!S()) {
      let e = [];
      await Promise.race([
        new Promise((t) => {
          let r = () => void (S() && t());
          e.push(n.engineState.subscribe(r), n.loadProgress.subscribe(r));
        }),
        ve(3e3),
      ]);
      for (let t of e) t();
    }
    if (c !== p || E) return;
    r.damp(void 0, 0.03);
    let C = te(m),
      w = {
        recordedSound: !!v,
        id: t,
        ctx: b,
        meta: u,
        events: C,
        start: NaN,
        minT: Math.min(0, ee(C)),
        cursor: 0,
        timer: null,
        interval: null,
        timers: [],
        unsubs: [],
        startedRhythm: !1,
      };
    ((d = w),
      (w.interval = setInterval(() => {
        d === w && !Number.isNaN(w.start) && M(Math.min(u.durationSec, b.currentTime - w.start));
      }, fe)));
    let O = u.rhythm,
      k = () => b.currentTime + he - w.minT;
    if (!O.playing || O.barZeroAt === null) {
      ((n.playRequested.peek() || n.transport.peek() !== `stopped`) && (n.playRequested.value = !1),
        K(w, k()));
      return;
    }
    ((n.playRequested.peek() || n.transport.peek() !== `stopped`) && (n.playRequested.value = !1),
      (n.bandGuitar.value = O.bandGuitar ?? !0),
      (n.bandOn.value = O.bandOn ?? !0),
      (n.bandBassMuted.value = O.bandBassMuted ?? !1),
      (n.bpm.value = O.bpm),
      (n.drumStyle.value = O.drumStyle),
      (n.autoPattern.value = O.autoPattern),
      (n.bassPattern.value = O.bassPattern),
      (n.keysPatch.value = O.keysPatch ?? null),
      (n.progression.value = O.progression),
      (n.musicalKey.value = O.musicalKey),
      (n.fills.value = O.fills),
      (n.metronome.value = O.metronome));
    let j = B(O),
      P = pe,
      F = ce(O.barZeroAt, j.cycleSec),
      I = !1,
      L = !1;
    w.unsubs.push(
      n.transport.subscribe((e) => {
        I ||
          d !== w ||
          (e !== `countIn` && e !== `playing`) ||
          ((I = !0), we(w, b.currentTime + P - F, 0.05, 3));
      }),
      n.position.subscribe((e) => {
        if (L || !I || d !== w || !e || e.step !== 0) return;
        L = !0;
        let t = ae(ie(e.at, b.currentTime, ye(), be(b)), e.bar, j.barSec, j.countInSec) - F;
        Math.abs(t - w.start) > 0.02 && we(w, t, 0.05, 0.25);
      }),
    );
    let R = () => {
      d === w && ((w.startedRhythm = !0), (n.playRequested.value = !0));
    };
    if (le(F, P, 0.03) === `rhythm-first`)
      (R(),
        w.timers.push(
          setTimeout(() => {
            d === w && Number.isNaN(w.start) && K(w, k());
          }, 6e3),
        ));
    else {
      let e = k();
      K(w, e);
      let t = e + F - P - 0.03;
      w.timers.push(setTimeout(R, Math.max(0, (t - b.currentTime) * 1e3)));
    }
  }
  function K(e, t) {
    ((e.start = t), q(e));
  }
  function we(e, t, n, r) {
    if (d !== e) return;
    if (Number.isNaN(e.start)) return K(e, Math.max(t, e.ctx.currentTime + F - e.minT));
    let i = t - e.start;
    i < -n || i > r || ((e.start = t), e.timer && clearTimeout(e.timer), q(e));
  }
  function q(e) {
    if (((e.timer = null), d !== e)) return;
    let t = e.ctx.currentTime,
      { end: n, wake: r } = I(e.events, e.cursor, e.start, t);
    for (let t = e.cursor; t < n; t++) {
      let n = e.events[t];
      try {
        Te(n, e.start + n.t, e.recordedSound);
      } catch (e) {
        console.warn(`[record] replay event failed:`, n.k, e);
      }
    }
    e.cursor = n;
    let i = r;
    if (r === 1 / 0) {
      let n = e.start + e.meta.durationSec;
      if (t >= n) return De(e);
      i = n;
    }
    e.timer = setTimeout(() => q(e), Math.min(250, Math.max(0, (i - t) * 1e3 - 1)));
  }
  function Te(e, t, i) {
    switch (e.k) {
      case `strum`: {
        let { frets: n, ...i } = e.o;
        r.strum(n && !L(r.currentFrets(), n) ? { ...i, frets: n, when: t } : { ...i, when: t });
        break;
      }
      case `pluck`:
        r.pluck(e.s, e.f, { ...e.o, when: t });
        break;
      case `chuck`:
        r.chuck(
          e.fingers
            ? { direction: e.d, velocity: e.v, when: t, fingers: !0 }
            : { direction: e.d, velocity: e.v, when: t },
        );
        break;
      case `hold`:
        r.holdChord(
          e.f,
          e.ring || e.strumNext || e.placed
            ? {
                ...(e.ring ? { ring: !0 } : {}),
                ...(e.strumNext ? { strumNext: !0 } : {}),
                ...(e.placed ? { placed: !0 } : {}),
              }
            : void 0,
        );
        break;
      case `release`:
        r.releaseChord(e.handMute ? { handMute: !0 } : void 0);
        break;
      case `lift`:
        r.liftFinger(e.s, e.open ? { open: !0 } : void 0);
        break;
      case `damp`:
        r.damp(e.s, e.tc);
        break;
      case `palm`:
        r.setPalmMute(e.on);
        break;
      case `ring`:
        r.setLetRing(e.on);
        break;
      case `bend`:
        r.bend(e.s, e.semis, e.glideMs);
        break;
      case `vibrato`:
        r.vibrato(e.s, e.on);
        break;
      case `instrument`:
        n.instrument.value = e.id;
        break;
      case `fx`:
        i && (n.fx.value = e.fx);
        break;
      case `settings`:
        i && H(n, e.settings);
        break;
      case `transport`:
        i &&
          d &&
          (e.playing && ((d.startedRhythm = !0), (n.skipCountIn.value = !0)),
          (n.playRequested.value = e.playing));
    }
  }
  function Ee(e) {
    (f.peek()?.id === e.id && (f.value = null),
      e.timer && clearTimeout(e.timer),
      e.interval && clearInterval(e.interval));
    for (let t of e.timers) clearTimeout(t);
    for (let t of e.unsubs) t();
    (e.startedRhythm && n.playRequested.peek() && (n.playRequested.value = !1),
      D(),
      r.setPalmMute(n.palmMute.peek()),
      r.setLetRing(n.letRing.peek()));
  }
  function De(e) {
    d === e &&
      ((d = null),
      p++,
      Ee(e),
      A(`idle`),
      M(0),
      n.replayRequested.peek() === e.id && (n.replayRequested.value = null));
  }
  function J(e) {
    p++;
    let t = d;
    t &&
      ((d = null),
      Ee(t),
      e && r.damp(void 0, 0.04),
      !s && !l && (A(`idle`), M(0)),
      n.replayRequested.peek() === t.id && (n.replayRequested.value = null));
  }
  function Y(e, t) {
    e === p &&
      (D(),
      (f.value = null),
      W(
        t,
        t === `not-found`
          ? `That take is missing from the library.`
          : `Audio is not running. Tap the guitar once, then replay.`,
      ),
      !s && !l && (A(`idle`), M(0)),
      n.replayRequested.peek() !== null && (n.replayRequested.value = null));
  }
  let X = null,
    Z = null,
    Q = 0;
  function $() {
    (Q++,
      (X &&= (X.pause(), (X.src = ``), null)),
      (Z &&= (URL.revokeObjectURL(Z), null)),
      n.originalReplayRequested.peek() !== null && (n.originalReplayRequested.value = null),
      !d && !s && !l && n.recorderState.peek() === `replaying` && (A(`idle`), M(0)));
  }
  async function Oe(e) {
    if (s || l) {
      n.originalReplayRequested.value = null;
      return;
    }
    (d && J(!0), (n.replayRequested.value = null), (n.playRequested.value = !1));
    let t = ++Q;
    (X?.pause(), Z && URL.revokeObjectURL(Z), (X = null), (Z = null), M(0), A(`replaying`));
    try {
      let n = await S(e);
      if (t !== Q || E) return;
      if (!n) throw Error(`This recording has no captured audio.`);
      Z = URL.createObjectURL(O(n));
      let r = new Audio(Z);
      ((X = r),
        (r.ontimeupdate = () => {
          X === r && M(r.currentTime);
        }),
        (r.onended = () => {
          X === r && $();
        }),
        (r.onerror = () => {
          X === r && ($(), W(`no-audio`, `This browser could not play the captured audio.`));
        }),
        await r.play());
    } catch (e) {
      if (t !== Q || E) return;
      ($(), W(`no-audio`, `Could not play the original audio.`, e));
    }
  }
  let ke = [
    n.originalReplayRequested.subscribe((e) => {
      e ? Oe(e) : $();
    }),
    n.recordRequested.subscribe((e) => void (e ? ne() : Se())),
    n.replayRequested.subscribe((e) => {
      (e === null || d?.id !== e) &&
        (e === null
          ? d
            ? J(!0)
            : n.recorderState.peek() === `replaying` && (p++, D(), (f.value = null), A(`idle`))
          : Ce(e));
    }),
  ];
  return (
    b()
      .then((e) => {
        if (E) return;
        let t = n.takes.peek(),
          r = new Set(t.map((e) => e.id));
        n.takes.value = [...t, ...e.filter((e) => !r.has(e.id))].sort(
          (e, t) => t.createdAt - e.createdAt,
        );
      })
      .catch((e) => W(`save-failed`, `The takes library could not be opened.`, e)),
    {
      destroy() {
        ((E = !0), $());
        for (let e of ke) e();
        (d ? J(!0) : D(), s && Se());
      },
      async exportTake(e, t) {
        let n = await S(e);
        if (!n)
          throw (
            W(`no-audio`, `This take has no audio to export.`),
            Error(m(`This take has no audio to export.`))
          );
        return t === `compressed` ? O(n) : j(await k(n, r.context()));
      },
      async deleteTake(e) {
        (n.originalReplayRequested.peek() === e && $(),
          d?.id === e && J(!0),
          await w(e),
          (n.takes.value = n.takes.peek().filter((t) => t.id !== e)));
      },
      async renameTake(e, t) {
        let r = t.replace(/\s+/g, ` `).trim().slice(0, 80);
        if (!r) return;
        let i = await x(e, r);
        i && (n.takes.value = n.takes.peek().map((t) => (t.id === e ? i : t)));
      },
    }
  );
};
export { Se as mountRecorder };
