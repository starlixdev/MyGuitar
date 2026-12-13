import { t as e } from './rolldown-runtime-DK3Fl9T5.js';
import { a as t, o as n } from './signals-CSqnLZAQ.js';
import { o as r, t as i } from './link-BcVYThMr.js';
import { s as a, t as o } from './i18n-S-B_ADX3.js';
import { t as s } from './keySpellings-MW2UXGVx.js';
import { s as c } from './presets-DyRXxPv2.js';
var l = (e) => !!e && typeof e == `object` && !Array.isArray(e),
  u = (e, t) => {
    if (!l(e)) return !1;
    let n = t.split(` `);
    return Object.keys(e).length === n.length && n.every((t) => Object.hasOwn(e, t));
  },
  d = (e, t, n) => typeof e == `number` && e >= t && e <= n,
  f = (e, t) => typeof e == `string` && t.split(` `).includes(e),
  p = `acoustic nylon electric bass`;
function m(e) {
  return (
    u(e, `drive eq reverb delay master`) &&
    d(e.master, 0, 1) &&
    u(e.drive, `type gain tone level`) &&
    f(e.drive.type, `off overdrive distortion fuzz`) &&
    [e.drive.gain, e.drive.tone, e.drive.level].every((e) => d(e, 0, 1)) &&
    u(e.eq, `low mid high`) &&
    Object.values(e.eq).every((e) => d(e, -12, 12)) &&
    u(e.reverb, `type mix`) &&
    f(e.reverb.type, `room hall`) &&
    d(e.reverb.mix, 0, 1) &&
    u(e.delay, `timeMs mix feedback`) &&
    d(e.delay.timeMs, 0, 2e3) &&
    d(e.delay.mix, 0, 1) &&
    d(e.delay.feedback, 0, 1)
  );
}
function h(e) {
  return (
    u(
      e,
      `version instrument sampleSets fx capo tuning leftHanded chordMode chordLayout musicalKey chordLevel powerChords releaseUpstrum stageView bassTakes autoVibrato autoVibratoElectric`,
    ) &&
    e.version === 1 &&
    f(e.instrument, p) &&
    m(e.fx) &&
    l(e.sampleSets) &&
    Object.entries(e.sampleSets).every(
      ([e, t]) => f(e, p) && typeof t == `string` && /^[\w-]{1,80}$/.test(t),
    ) &&
    Number.isInteger(e.capo) &&
    d(e.capo, 0, 10) &&
    Array.isArray(e.tuning) &&
    e.tuning.length === 6 &&
    e.tuning.every((e) => Number.isInteger(e) && d(e, 0, 127)) &&
    [e.leftHanded, e.powerChords, e.releaseUpstrum].every((e) => typeof e == `boolean`) &&
    f(e.chordMode, `simple pro`) &&
    f(e.chordLevel, `easy full up`) &&
    f(e.chordLayout, `letters key`) &&
    typeof e.musicalKey == `string` &&
    s.has(e.musicalKey) &&
    f(e.stageView, `front tab`) &&
    f(e.bassTakes, `auto p mp mf f`) &&
    [e.autoVibrato, e.autoVibratoElectric].every(
      (e) => typeof e == `number` && [0, 10, 25, 40].includes(e),
    )
  );
}
function g(e) {
  let { drive: t, eq: n, reverb: r, delay: i, master: a } = e.fx.value;
  return {
    version: 1,
    instrument: e.instrument.value,
    sampleSets: e.sampleSets.value,
    fx: { drive: t, eq: n, reverb: r, delay: i, master: a },
    capo: e.capo.value,
    tuning: e.tuning.value,
    leftHanded: e.leftHanded.value,
    chordMode: e.chordMode.value,
    chordLayout: e.chordLayout.value,
    musicalKey: e.musicalKey.value,
    chordLevel: e.chordLevel.value,
    powerChords: e.powerChords.value,
    releaseUpstrum: e.releaseUpstrum.value,
    stageView: e.stageView.value,
    bassTakes: e.bassTakes.value,
    autoVibrato: e.autoVibrato.value,
    autoVibratoElectric: e.autoVibratoElectric.value,
  };
}
var _ = (e) => h(e),
  v = e({
    applySetup: () => E,
    freePlay: () => D,
    revealSetup: () => w,
    saveSetup: () => A,
    savedSetup: () => C,
    setupMember: () => S,
    setupStatus: () => x,
    startSetup: () => j,
  }),
  y = `/MyGuitar/api/auth/setup`,
  b = `guitoro.pending-setup.v1`,
  x = n(`idle`),
  S = n(null),
  C = n(null),
  w = n(!1),
  T = 0;
r.subscribe(() => {
  (T++, (S.value = null), (C.value = null), (x.value = `idle`));
});
function E(e, n) {
  let { version: r, ...i } = n;
  t(() => {
    for (let t of Object.keys(i)) {
      let n = e[t];
      n.value = i[t];
    }
    e.soundPreset.value = c(n.instrument, n.fx);
  });
}
var D = (e) =>
  !e.progression.value && e.recorderState.value === `idle` && e.transport.value === `stopped`;
function O(e) {
  let t = e.searchParams.get(`saveSetup`);
  if (!t) return null;
  try {
    let e = JSON.parse(sessionStorage.getItem(b) ?? `null`);
    return e?.nonce === t && _(e.setup) ? e.setup : null;
  } catch {
    return null;
  }
}
function k(e) {
  return e.pathname + e.search + e.hash;
}
async function A(e, t) {
  if (x.peek() === `saving`) return;
  let n = new URL(location.href),
    r = O(n);
  if (!(t && r) && !D(e)) return;
  let a = t && r ? r : g(e);
  r && t && (t() && D(e) && E(e, a), (w.value = !0));
  let o = ++T;
  x.value = `saving`;
  try {
    let e = await fetch(y, {
      method: `PUT`,
      credentials: `same-origin`,
      cache: `no-store`,
      headers: { 'Content-Type': `application/json` },
      body: JSON.stringify(a),
    });
    if (o !== T) return;
    if (e.status === 401) {
      if (((S.value = !1), (C.value = null), t)) {
        x.value = `error`;
        return;
      }
      let e = crypto.randomUUID();
      (sessionStorage.setItem(b, JSON.stringify({ nonce: e, setup: a })),
        n.searchParams.set(`panel`, `settings`),
        n.searchParams.delete(`saveSetup`));
      let r = k(n);
      (n.searchParams.set(`saveSetup`, e), location.assign(i(r, k(n))), (x.value = `idle`));
      return;
    }
    if (!e.ok) throw Error();
    (r &&
      (sessionStorage.removeItem(b),
      n.searchParams.delete(`saveSetup`),
      history.replaceState(history.state, ``, n)),
      (C.value = a),
      (S.value = !0),
      (x.value = `saved`));
  } catch {
    o === T && (x.value = `error`);
  }
}
async function j(e, t) {
  let n = new URL(location.href),
    r =
      (n.pathname === `/` || !!a(o, n.pathname)) &&
      ![`model`, `chord`, `demo`, `rec`].some((e) => n.searchParams.has(e)),
    i = () => r && t() && D(e);
  if (O(n)) return A(e, () => t() && !n.pathname.includes(`/songs/`));
  let s = T;
  try {
    let t = await fetch(y, { credentials: `same-origin`, cache: `no-store` });
    if (!t.ok) return;
    let n = await t.json();
    if (s !== T) return;
    ((S.value = n.member === !0), _(n.setup) && ((C.value = n.setup), i() && E(e, n.setup)));
  } catch {}
}
export { C as a, v as c, A as i, g as l, D as n, S as o, w as r, x as s, E as t };
