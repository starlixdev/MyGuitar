// Edição local: Palco móvel em canvas e adaptação dos controles para telas estreitas.
// Caminhos originais preservados. Consulte docs/ARQUITETURA.md antes de renomear módulos.
const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      'assets/mobileShortSong-BpETjja5.js',
      'assets/catalog-CrWjazFb.js',
      'assets/rolldown-runtime-DK3Fl9T5.js',
      'assets/msg-Dfvzj6n2.js',
      'assets/music-B3Lp4KF_.js',
      'assets/notes-B0u1JHH8.js',
      'assets/preact-DQLwzdTU.js',
      'assets/signals-CSqnLZAQ.js',
      'assets/i18n-S-B_ADX3.js',
      'assets/analytics-BOt-bZiq.js',
      'assets/early-F-7VY4IS.js',
      'assets/icons-YXUXUp2S.js',
      'assets/instrumentTiles-CL1DGNNo.js',
      'assets/register-BTPuKY8-.js',
      'assets/acoustic-art-BB5Lb9jE.js',
      'assets/brand-kbYwbHc1.js',
      'assets/link-BcVYThMr.js',
      'assets/presets-DyRXxPv2.js',
      'assets/audio-CMaXBdLq.js',
      'assets/main-BBPtJzU8.js',
      'assets/notes-BHX5YtbP.js',
      'assets/hold-CZC4kSUp.js',
      'assets/levels-D14XIcuv.js',
      'assets/keys-BmcoUeIG.js',
      'assets/headstock-orientation-DAqq-aBx.js',
      'assets/main-X2IgubV8.css',
      'assets/song-session-CYsYccO8.js',
      'assets/status-BTZgs2Pd.js',
      'assets/progression-pvLVE0Eh.js',
      'assets/songPattern-Cmf_14U1.js',
      'assets/barStarts-CM_K1JDT.js',
      'assets/rhythmView-DyJQIrJ4.js',
      'assets/SongProgress-vIH4PTRu.js',
      'assets/catalog-Q5EUlSOY.js',
      'assets/song-pattern-DlfEd6O8.css',
      'assets/PatternStrip-s3aQ2_Nz.js',
      'assets/PatternStrip-COx6me3d.css',
    ]),
) => i.map((i) => d[i]);
import { o as e, r as t } from './signals-CSqnLZAQ.js';
import { c as n } from './analytics-BOt-bZiq.js';
import { n as r, p as i, r as a, x as o } from './register-BTPuKY8-.js';
import { D as s } from './keys-BmcoUeIG.js';
import {
  a as c,
  d as l,
  i as u,
  l as d,
  n as f,
  o as p,
  s as m,
  t as h,
  u as g,
} from './preact-DQLwzdTU.js';
import {
  Dt as _,
  G as v,
  J as y,
  V as b,
  X as x,
  Y as S,
  at as C,
  c as w,
  d as T,
  et as E,
  it as D,
  l as O,
  lt as k,
  nt as A,
  rt as j,
  s as M,
} from './main-BBPtJzU8.js';
import { u as N } from './i18n-S-B_ADX3.js';
import { g as P } from './icons-YXUXUp2S.js';
import { t as ee } from './NewSiteMenu-BmhcpyD8.js';
import { m as te, r as F, s as I } from './instrumentTiles-CL1DGNNo.js';
import {
  M as ne,
  P as re,
  _ as ie,
  a as L,
  h as R,
  i as ae,
  k as z,
  v as B,
  x as oe,
} from './lazy-DAs_55i4.js';
import { t as V } from './pick-ClG-OyWk.js';
import { n as se } from './StrumReset-zhPJv5jz.js';
import { MobileChordReset as ce, MobileSheet as le } from './MobileControls-BSit0at_.js';
var ue = `/MyGuitar/assets/acoustic-body-DvOr7_uN.webp`,
  de = `/MyGuitar/assets/acoustic-wood-Dtn2e2Ux.png`,
  H = `/MyGuitar/assets/nylon-body-BtHL7aUS.webp`,
  U = `/MyGuitar/assets/nylon-wood-CoCV9jl2.png`;
function fe(e) {
  return e.soundHole ? e.soundHole.x + e.soundHole.width + 0.0115 : e.strings[0].bridge.x + 0.015;
}
function pe(e, t) {
  if (t < 1) {
    let n = Math.max(1, Math.ceil((t - e) / 0.1));
    return Array.from({ length: n + 1 }, (r, i) => e + ((t - e) * i) / n);
  }
  let n = Math.ceil((1 - e) / 0.1),
    r = Array.from({ length: n }, (t, r) => e + ((1 - e) * r) / n),
    i = Math.ceil((t - 1) / 0.1 - 1e-9);
  return [
    ...r,
    1,
    ...Array.from({ length: i }, (e, n) =>
      Math.min(t, Math.round((1 + (n + 1) * 0.1) * 100) / 100),
    ),
  ];
}
function W(e, t) {
  let n = 1.1,
    r = t.zoom ?? 1,
    i = e.image.width,
    a = e.image.height,
    o = e.strings[0],
    s = o.nut.x,
    c = s + (o.bridge.x - s) * (e.boardEdges?.end.fraction ?? e.frets.at(-1)),
    l = s + (c - s) * 0.7,
    u = t.focusNeck && !e.soundHole && t.mode === `original` && !t.fitWidth,
    d = fe(e),
    f = Math.abs(o.nut.y - e.strings.at(-1).nut.y) * a,
    p =
      0.85 *
      (t.mode === `original` ? 1 : n) *
      Math.max((t.breadth * 1.9) / a, Math.min(100, t.breadth * 0.225) / f),
    m = t.bodySpan ?? (e.contentBox ? [e.contentBox.y0, e.contentBox.y1] : [0, 1]),
    h = m[1] - m[0];
  (t.fitWidth && (p = t.breadth / (h * a)), u && (d = c + (t.length * 0.3) / (i * p)));
  let g = (d - c) * i * p,
    _ = t.mode === `original` ? 0 : 8,
    v = Math.max(64, t.length - g - _ - 6),
    y = e.frets.length - 1,
    b = Math.min(y, Math.max(3, t.count || Math.min(12, Math.floor(v / 36)))),
    x = Math.max(1, Math.min(y - b + 1, t.start)),
    S = x + b - 1,
    C = c - v / (i * p),
    w = C - s,
    T = e.frets[x - 1],
    E = e.frets[S],
    D = (c - C) / (o.bridge.x - C),
    O = e.frets.map((e, t) => (t === 0 ? 0 : ((e - T) / (E - T)) * D)),
    k = t.mode === `flex`,
    A = k
      ? {
          ...e,
          strings: e.strings.map((e) => ({
            ...e,
            nut: { ...e.nut, x: C },
            tuner: void 0,
            bridgePin: void 0,
          })),
          frets: O,
          hardware: void 0,
        }
      : e,
    j = k ? C : s + (o.bridge.x - s) * T,
    M = t.mode === `original` ? t.length - 6 - d * i * p : _ - j * i * p,
    N = t.fitWidth ? -m[0] * a * p : t.breadth / 2 - (a * p) / 2,
    P = p,
    ee = M,
    te = N,
    F = (e) => M + e * i * p,
    I = (e) => N + e * a * p,
    ne = () => {
      let t = e.soundHole
          ? e.soundHole.x + e.soundHole.width / 2
          : u
            ? (c + d) / 2
            : (e.strumZone.x0 + e.strumZone.x1) / 2,
        n = e.soundHole
          ? e.soundHole.y + e.soundHole.height / 2
          : (o.bridge.y + e.strings.at(-1).bridge.y) / 2,
        s = F(t),
        l = I(n);
      ((p *= r), (M = s - t * i * p), (N = l - n * a * p));
    },
    re = () =>
      Array.from({ length: y }, (e, t) => t + 1).filter(
        (n) =>
          F(s + (o.bridge.x - s) * e.frets[n]) > 0 &&
          F(s + (o.bridge.x - s) * e.frets[n - 1]) < t.length,
      ),
    ie = (t, n) => {
      let r = (t) => e.frets[t] ?? 1 - 2 ** (-t / 12);
      return {
        ...e,
        strings: e.strings.map((e) => ({
          ...e,
          nut: { x: e.nut.x + (e.bridge.x - e.nut.x) * n, y: e.nut.y + (e.bridge.y - e.nut.y) * n },
          tuner: void 0,
          bridgePin: void 0,
        })),
        frets: e.frets.map((e, i) => (i === 0 ? 0 : (r(t + i - x) - n) / (1 - n))),
      };
    },
    L = re();
  if (t.mode === `original`) {
    let c = L[0];
    c !== void 0 && F(s + (o.bridge.x - s) * e.frets[c - 1]) < 0 && L.shift();
    let l = L[0] ?? 1;
    ((b = L.length), (x = Math.max(1, Math.min(y - b + 1, t.start))), (S = x + b - 1));
    let u = e.frets[l - 1],
      f = s + (o.bridge.x - s) * u;
    if (!t.fitWidth)
      ((p = (n * (t.length - _ - 6)) / ((d - f) * i)),
        (M = _ - f * i * p),
        (N = t.breadth / 2 - (a * p) / 2));
    else {
      M = -f * i * p;
      let n = L.filter((n) => n === l || F(s + (o.bridge.x - s) * e.frets[n]) <= t.length);
      ((b = Math.max(
        1,
        n.length +
          Array.from({ length: y }, (e, t) => t + 1).filter(
            (n) => n > (L.at(-1) ?? 0) && F(s + (o.bridge.x - s) * e.frets[n - 1]) < t.length,
          ).length,
      )),
        (x = Math.max(1, Math.min(y - b + 1, t.start))),
        (S = x + b - 1));
    }
    ((P = p),
      (ee = M),
      (te = N),
      r > 1 &&
        (ne(),
        L.splice(0, L.length, ...re()),
        (l = L[0] ?? 1),
        (u = e.frets[l - 1]),
        (b = L.length),
        (x = Math.max(1, Math.min(y - b + 1, t.start))),
        (S = x + b - 1)),
      (A = ie(l, u)));
  } else r > 1 && (ne(), L.splice(0, L.length, ...re()));
  let R = e.contentBox ?? { x0: 0, y0: 0, x1: 1, y1: 1 },
    ae = Math.min((t.length - 8) / ((R.x1 - R.x0) * i), (t.breadth - 8) / ((R.y1 - R.y0) * a)),
    z = Math.min(1, ae / P),
    B = r < 1;
  if (B) {
    let n = Math.max(z, r),
      o = (1 - n) / (1 - z || 1),
      s = (t.length / 2 - ee) / P,
      c = (t.breadth / 2 - te) / P;
    p = P * n;
    let l = ((R.x0 + R.x1) * i) / 2,
      u = ((R.y0 + R.y1) * a) / 2;
    if (
      ((M = t.length / 2 - (s + (l - s) * o) * p),
      (N = t.breadth / 2 - (c + (u - c) * o) * p),
      (A = e),
      L.splice(0, L.length, ...re()),
      (b = L.length),
      (x = L[0] ?? 1),
      (S = L.at(-1) ?? x),
      t.mode !== `crop`)
    ) {
      let n = L[0] ?? 1;
      ((x = Math.max(1, Math.min(y - b + 1, t.start))),
        (S = x + b - 1),
        (n !== 1 || x !== 1) && (A = ie(n, e.frets[n - 1])));
    }
  }
  let oe = null;
  if (t.focusNeck && t.mode === `original` && !t.fitWidth && F(s) < -0.5) {
    let n = re(),
      r = n[0];
    if (r !== void 0 && n.length > 1) {
      let t = F(s + (o.bridge.x - s) * e.frets[r - 1]),
        i = F(s + (o.bridge.x - s) * e.frets[r]);
      i < (i - t) * 0.75 && n.shift();
    }
    let a = n[0];
    if (a !== void 0) {
      (L.splice(0, L.length, ...n),
        (b = n.length),
        (x = Math.max(1, Math.min(y - b + 1, t.start))),
        (S = x + b - 1));
      let r = s + (o.bridge.x - s) * e.frets[a - 1],
        c = s + (o.bridge.x - s) * e.frets[a];
      (Math.abs(F(r)) > 0.5 && (oe = { from: r, to: c }),
        (A = ie(a, (-M / (i * p) - s) / (o.bridge.x - s))));
    }
  }
  N += t.crossOffset ?? 0;
  let V = (e) => ({ x: F(e.x) / t.length, y: I(e.y) / t.breadth }),
    se = {
      ...A,
      image: { ...A.image, width: t.length / p, height: t.breadth / p },
      strings: A.strings.map((e) => ({
        ...e,
        nut: V(e.nut),
        bridge: V(e.bridge),
        tuner: e.tuner ? V(e.tuner) : void 0,
        bridgePin: e.bridgePin ? V(e.bridgePin) : void 0,
      })),
      soundHole: void 0,
      hardware: void 0,
      strumZone: { x0: F(u ? c : e.strumZone.x0) / t.length, x1: F(e.strumZone.x1) / t.length },
      pickX: u ? F((c + d) / 2) / t.length : e.pickX === void 0 ? void 0 : F(e.pickX) / t.length,
    },
    ce = (e) => {
      let t = A.strings[0];
      return F(t.nut.x + (t.bridge.x - t.nut.x) * (A.frets[e] ?? 0));
    },
    le = Array.from({ length: y }, (e, t) => t + 1).filter(
      (e) => ce(e) > 0 && ce(e - 1) < t.length,
    );
  return {
    ...t,
    count: b,
    start: x,
    stop: S,
    scale: p,
    left: M,
    top: N,
    x: F,
    y: I,
    nut: s,
    newNut: C,
    end: c,
    joint: l,
    shift: w,
    lead: _,
    minZoom: z,
    wholeGuitar: B,
    leadingFret: oe,
    geometry: se,
    fretX: ce,
    physicalFrets: L,
    visible: t.mode === `crop` ? le : Array.from({ length: b }, (e, t) => x + t),
  };
}
function G(e) {
  return Math.max(e.geometry.strumZone.x0 * e.length, e.fretX(e.visible.at(-1) ?? 0));
}
var me = 0.2;
function K(e, t) {
  let n = Math.max(0, G(e)),
    r = e.length - n,
    i = t.soundHole ? e.x(t.soundHole.x + t.soundHole.width / 2) - n : r * me,
    a = Math.min(Math.max(i, 16), r - 88);
  return Math.max(0, n + a) / e.length;
}
function he(e, t, n, r, i, a, o) {
  let s = i ? t : e,
    c = i ? r - e : t;
  return (!i && a && (s = n - s), o && (c = r - c), { x: s, y: c });
}
function ge(e, t, n, r, i) {
  let a = t.t - e.t;
  return A(e, t, n).filter((n) => {
    let o = a > 0 ? (n.t - e.t) / a : 0,
      s = e.x + (t.x - e.x) * o;
    return s >= r && s <= i;
  });
}
function _e(e, t, n, r) {
  let i = Math.max(n, Math.min(r, Math.round((e / t) * 100) / 100));
  return { value: i, fit: i <= n + 1e-4 };
}
var ve = class {
  contacts = new Map();
  pair = null;
  distance = 0;
  zoom = 1;
  active = !1;
  down(e, t, n, r, i = !0) {
    return (
      this.contacts.set(e, { x: t, y: n, eligible: i }),
      !this.active &&
        this.contacts.size === 2 &&
        [...this.contacts.values()].every((e) => e.eligible) &&
        ((this.active = !0),
        (this.pair = [...this.contacts.keys()]),
        (this.distance = this.separation()),
        (this.zoom = r)),
      this.active
    );
  }
  move(e, t, n) {
    if (
      !this.contacts.has(e) ||
      (Object.assign(this.contacts.get(e), { x: t, y: n }), !this.active || !this.pair?.includes(e))
    )
      return null;
    let r = this.separation();
    return r < 12
      ? null
      : this.distance < 12
        ? ((this.distance = r), null)
        : (this.zoom * r) / this.distance;
  }
  playing(e) {
    let t = this.contacts.get(e);
    t && (t.eligible = !1);
  }
  up(e) {
    let t = this.active && this.contacts.has(e);
    return (this.contacts.delete(e), this.contacts.size || this.reset(), t);
  }
  cancel() {
    (this.contacts.size && (this.active = !0), (this.pair = null));
  }
  reset() {
    (this.contacts.clear(), (this.active = !1), (this.pair = null));
  }
  separation() {
    if (!this.pair) return 0;
    let e = this.contacts.get(this.pair[0]),
      t = this.contacts.get(this.pair[1]);
    return e && t ? Math.hypot(t.x - e.x, t.y - e.y) : 0;
  }
};
function ye(e) {
  return e.visible
    .filter((e) => [3, 5, 7, 9, 12, 15, 17, 19, 21, 24].includes(e))
    .flatMap((t) => {
      let n = (e.fretX(t - 1) + e.fretX(t)) / 2,
        r = e.geometry.strings.map(
          (t) =>
            (t.nut.y +
              ((t.bridge.y - t.nut.y) * (n / e.length - t.nut.x)) / (t.bridge.x - t.nut.x)) *
            e.breadth,
        ),
        i = (Math.min(...r) + Math.max(...r)) / 2,
        a = (Math.max(...r) - Math.min(...r)) / (r.length - 1),
        o = Math.min(5.5, 3.7 * e.scale, (e.fretX(t) - e.fretX(t - 1)) / 5);
      return (t % 12 == 0 ? [-1, 1] : [0]).map((e) => ({ fret: t, x: n, y: i + e * a, radius: o }));
    });
}
var be = new Map(),
  xe = new Map(),
  Se = new WeakMap();
function Ce(e, t) {
  let n = Se.get(e);
  if (!n) {
    let t = Math.max(1, Math.round((e.naturalHeight * 400) / e.naturalWidth)),
      r = Object.assign(document.createElement(`canvas`), { width: 400, height: t }).getContext(
        `2d`,
        { willReadFrequently: !0 },
      );
    (r.drawImage(e, 0, 0, 400, t),
      (n = { w: 400, h: t, a: r.getImageData(0, 0, 400, t).data }),
      Se.set(e, n));
  }
  let { w: r, h: i, a } = n,
    o = i,
    s = -1,
    c = Math.min(r - 1, Math.round(t * r));
  for (let e = 0; e < i; e++) a[(e * r + c) * 4 + 3] > 128 && (e < o && (o = e), (s = e));
  return s < 0 ? [0, 1] : [o / i, (s + 1) / i];
}
var q = 0.9,
  we = (e) => (e.nutThickness ?? 5) * Math.min(1, e.zoom ?? 1);
function Te(e) {
  let t = new Image();
  return ((t.src = e), t.decode().then(() => t));
}
function J(e) {
  let t = new URL(e, location.href).href,
    n = be.get(t);
  return (
    n ||
      ((n =
        typeof createImageBitmap == `function`
          ? fetch(t)
              .then((e) => {
                if (!e.ok) throw Error(`${e.status} ${t}`);
                return e.blob();
              })
              .then((e) => createImageBitmap(e))
              .then((e) => Object.assign(e, { naturalWidth: e.width, naturalHeight: e.height }))
              .catch(() => Te(t))
          : Te(t)),
      be.set(t, n)),
    n
  );
}
var Y = 2400,
  Ee = (e) => null;
function X(e) {
  let t = Ee(e);
  if (t) return J(t);
  let n = (e.image.widths ?? []).filter((t) => e.id !== `electric` || t <= Y),
    r = n.length ? Math.max(...n) : 0,
    i = w(e);
  if (b(i, e.image.widths ?? [], r)) return J(i);
  if (!n.length || !e.image.avif) return J(e.image.webp);
  let a = S(e.image.avif, [r]).replace(/ \d+w$/, ``);
  return J(a).catch(() => (be.delete(new URL(a, location.href).href), J(e.image.webp)));
}
var De = 1.15;
function Z(e, t) {
  if (Ee(e) || e.id !== `electric` || !e.image.avif || t <= Y * De) return null;
  let n = navigator;
  if (
    n.connection?.saveData ||
    /2g$/.test(n.connection?.effectiveType ?? ``) ||
    (n.deviceMemory ?? 4) <= 2
  )
    return null;
  let r = Math.max(0, ...(e.image.widths ?? []).filter((e) => e > Y));
  return !r || b(w(e), e.image.widths ?? [], r) ? null : S(e.image.avif, [r]).replace(/ \d+w$/, ``);
}
var Oe = new Set(),
  ke = new Set(),
  Q = null;
function Ae(e) {
  return (Q ??= new Promise((n) => {
    let r = () =>
        typeof requestIdleCallback == `function`
          ? requestIdleCallback(() => n(), { timeout: 3e3 })
          : setTimeout(n, 1e3),
      i = () =>
        new Promise((n) => {
          let r = () => {},
            i = setTimeout(() => {
              (r(), n());
            }, 1e4);
          r = t(() => {
            e.loadProgress.value.tier >= 1 && (clearTimeout(i), queueMicrotask(() => r()), n());
          });
        }),
      a = () => void i().then(() => setTimeout(r, 500));
    document.readyState === `complete` ? a() : addEventListener(`load`, a, { once: !0 });
  }));
}
var je = 1e6;
function Me(e, t) {
  let n = e[0],
    r = e[e.length - 1];
  if (!n || !r) return 10;
  let i = (e) => e.y0 + ((t - e.x0) / (e.x1 - e.x0 || 1)) * (e.y1 - e.y0);
  return Math.abs(i(n) - i(r)) / Math.max(1, e.length - 1);
}
var $ = 12,
  Ne = (e, t) =>
    Math.max(0, e.geometry.strings[0].nut.x * e.length) + (t.mode === `original` ? we(t) : 0);
function Pe(e, t, n) {
  let r = e.fretX(0),
    i = e.fretX(1) - r;
  return n < r
    ? n >= r - i * 0.7
      ? 0
      : null
    : n <= Math.min(Ne(e, t) + $, r + i * 0.4)
      ? 0
      : (e.visible.find((t) => n >= e.fretX(t - 1) && n <= e.fretX(t)) ?? null);
}
var Fe = class {
  host;
  deps;
  onLayout;
  onResize;
  onPinchZoom;
  scene = document.createElement(`div`);
  art = document.createElement(`canvas`);
  canvas = document.createElement(`canvas`);
  pickLayer = document.createElement(`div`);
  pick = new V(this.pickLayer);
  labels = document.createElement(`div`);
  nutMarks = document.createElement(`div`);
  strumBox = document.createElement(`div`);
  strumHint = document.createElement(`div`);
  unlistenStrumHint = () => {};
  renderer = null;
  layout = null;
  guitar = null;
  options = null;
  generation = 0;
  hand = null;
  pointers = new Map();
  pinch = new ve();
  pinchFrame = 0;
  pendingPinchZoom = 1;
  observer;
  listen = (e) => this.post(e.detail);
  unlistenVoice;
  unlistenHold;
  constructor(e, n, r, i, a) {
    ((this.host = e),
      (this.deps = n),
      (this.onLayout = r),
      (this.onResize = i),
      (this.onPinchZoom = a),
      (this.scene.className = `short-scene`),
      (this.labels.className = `short-fret-labels`),
      (this.nutMarks.className = `short-nut-marks`),
      this.nutMarks.setAttribute(`aria-hidden`, `true`),
      (this.pickLayer.className = `short-pick-layer`),
      (this.strumBox.className = `short-strum-zone`),
      this.strumBox.setAttribute(`aria-hidden`, `true`),
      this.scene.append(this.art, this.canvas, this.pickLayer),
      (this.strumHint.className = `short-first-strum`),
      (this.unlistenStrumHint = T(this.strumHint, n.store)),
      e.append(this.scene, this.labels, this.nutMarks, this.strumBox, this.strumHint),
      (this.observer = new ResizeObserver(() => (this.onResize ? this.onResize() : this.draw()))),
      this.observer.observe(e),
      window.addEventListener(`guitoro:short-render`, this.listen),
      this.pick.setAirOpacity(0.8),
      (this.unlistenVoice = n.engine.onVoice((e) => this.pick.onVoice(e))));
    let o = O(),
      s = (e) => {
        [...this.pointers.values()].some((e) => e.pick) || this.pick.setHold(e);
      };
    (o
      ? (s(o.pickHold()), (this.unlistenHold = o.onPickHold(s)))
      : (this.unlistenHold = t(() => s(this.songHold()))),
      (e.onpointerdown = (e) => this.down(e)),
      (e.onpointermove = (e) => this.move(e)),
      (e.onpointerup = e.onpointercancel = e.onlostpointercapture = (e) => this.up(e)));
    let c = n.store.activeChord.peek();
    this.hand = { type: `frets`, frets: c?.frets ?? null, fingers: c?.fingers, barre: c?.barre };
  }
  static preloadArt(e) {
    X(e);
  }
  update(e, t) {
    let n = this.options;
    (n &&
      (this.guitar !== e ||
        n.portrait !== t.portrait ||
        n.neckRight !== t.neckRight ||
        n.flipY !== t.flipY ||
        n.mode !== t.mode) &&
      (this.pinch.cancel(),
      cancelAnimationFrame(this.pinchFrame),
      (this.pinchFrame = 0),
      this.release()),
      (this.guitar = e),
      (this.options = t),
      this.draw());
    for (let e of this.pointers.values())
      e.sample = this.point({
        clientX: e.clientX,
        clientY: e.clientY,
        timeStamp: performance.now(),
      });
  }
  post(e) {
    e &&
      e.type !== `geometry` &&
      e.type !== `resize` &&
      (e.type === `frets` ? ((this.hand = e), this.paintHand()) : this.renderer?.post(e));
  }
  paintHand() {
    if (!this.hand || !this.layout) return;
    this.paintNutMarks();
    let { start: e, stop: t, mode: n } = this.layout,
      r = k(this.deps.store),
      i = (i) => i === null || i === 0 || n === `crop` || (i + r >= e && i + r <= t),
      a = (e) => e?.map((e) => (i(e) ? e : null)) ?? null;
    this.renderer?.post({
      ...this.hand,
      frets: a(this.hand.frets),
      full: a(this.hand.full),
      barre: this.hand.barre && i(this.hand.barre.fret) ? this.hand.barre : null,
      hideMutedMarks: !0,
    });
  }
  paintNutMarks() {
    let e = this.layout,
      t = this.options,
      n = this.hand?.full ?? this.hand?.frets;
    if ((this.nutMarks.replaceChildren(), !e || !t || !n)) return;
    let r = e.geometry.strings,
      i =
        r.length > 1
          ? Math.min(...r.slice(1).map((t, n) => Math.abs(t.nut.y - r[n].nut.y) * e.breadth))
          : 20,
      a = Math.max(e.wholeGuitar ? 4 : 10, Math.min(15, i * 0.7)),
      o = k(this.deps.store),
      s = o > 0 ? e.fretX(o) : 0;
    r.forEach((r, c) => {
      let l = n[c];
      if (l !== null && l !== 0) return;
      let u = s > 0 && s < e.length - a,
        d = u ? s : Math.max(0, r.nut.x * e.length),
        f = d + (!u && t.mode === `original` ? we(t) : 0),
        p = f + a * 0.75,
        m = (d + e.fretX((u ? o : 0) + 1)) / 2,
        h = Math.min(13, i * 0.5);
      p + a / 2 + 2 > m - h && (p = Math.max(a / 2 + 1, (d + f) / 2));
      let g = (p / e.length - r.nut.x) / (r.bridge.x - r.nut.x),
        _ = (r.nut.y + (r.bridge.y - r.nut.y) * g) * e.breadth,
        v = document.createElement(`span`);
      ((v.className =
        l === 0 ? `short-nut-mark short-nut-mark--open` : `short-nut-mark short-nut-mark--muted`),
        (v.textContent = l === 0 ? `○` : `×`),
        (v.dataset.string = String(c)),
        (v.style.fontSize = `${a}px`),
        (v.style.left = `${t.portrait ? (t.flipY ? _ : e.breadth - _) : t.neckRight ? e.length - p : p}px`),
        (v.style.top = `${t.portrait ? p : t.flipY ? e.breadth - _ : _}px`),
        this.nutMarks.append(v));
    });
  }
  devNeckPoint(e, t) {
    let n = this.layout,
      r = this.options,
      i = n?.geometry.strings[e];
    if (!n || !r || !i) return null;
    let a = G(n),
      o =
        t < 0
          ? a + (n.length - a) * 0.3
          : t === 0
            ? (Math.max(0, i.nut.x * n.length) + Ne(n, r)) / 2
            : (n.fretX(t - 1) + n.fretX(t)) / 2,
      s = (o / n.length - i.nut.x) / (i.bridge.x - i.nut.x),
      c = (i.nut.y + (i.bridge.y - i.nut.y) * s) * n.breadth,
      l = !r.portrait && r.neckRight ? n.length - o : o,
      u = r.portrait ? (r.flipY ? c : n.breadth - c) : r.flipY ? n.breadth - c : c,
      d = this.host.getBoundingClientRect();
    return r.portrait ? { x: d.left + u, y: d.top + l } : { x: d.left + l, y: d.top + u };
  }
  placeStrumBox(e, t) {
    let n = Math.max(0, G(e)),
      r = e.length,
      i = e.geometry.strings.flatMap((t) =>
        [n, r].map((n) => {
          let r = (n / e.length - t.nut.x) / (t.bridge.x - t.nut.x);
          return (t.nut.y + (t.bridge.y - t.nut.y) * r) * e.breadth;
        }),
      ),
      a = Math.max(0, Math.min(...i)),
      o = Math.min(e.breadth, Math.max(...i)),
      s = (n) => (!t.portrait && t.neckRight ? e.length - n : n),
      c = (n) => (t.portrait ? (t.flipY ? n : e.breadth - n) : t.flipY ? e.breadth - n : n),
      l = Math.min(s(n), s(r)),
      u = Math.max(s(n), s(r)),
      d = Math.min(c(a), c(o)),
      f = Math.max(c(a), c(o)),
      p = t.portrait
        ? { left: d, top: l, width: f - d, height: u - l }
        : { left: l, top: d, width: u - l, height: f - d };
    Object.assign(this.strumBox.style, {
      position: `absolute`,
      pointerEvents: `none`,
      left: `${p.left}px`,
      top: `${p.top}px`,
      width: `${Math.max(0, p.width)}px`,
      height: `${Math.max(0, p.height)}px`,
    });
    let m = e.geometry.strings[0],
      h = e.geometry.strings[e.geometry.strings.length - 1],
      g = (t, n) =>
        (t.nut.y + (t.bridge.y - t.nut.y) * ((n / e.length - t.nut.x) / (t.bridge.x - t.nut.x))) *
        e.breadth,
      _ = n + Math.min(90, (r - n) * 0.25),
      v = c(g(m, _)),
      y = c(g(h, _)),
      b = v < y,
      x = Math.min(v, y),
      S = Math.max(v, y),
      C = s(_),
      w = t.portrait
        ? { left: x - 22, top: C - 24, width: S - x + 44, height: 48 }
        : { left: C - 24, top: x - 22, width: 48, height: S - x + 44 };
    ((this.strumHint.dataset.axis = t.portrait ? `x` : `y`),
      (this.strumHint.dataset.reverse = String(!b)),
      Object.assign(this.strumHint.style, {
        left: `${w.left}px`,
        top: `${w.top}px`,
        width: `${w.width}px`,
        height: `${w.height}px`,
      }));
  }
  draw() {
    let e = this.guitar,
      t = this.options;
    if (!e || !t) return;
    let n = this.host.parentElement ?? this.host;
    if (this.onResize && t.portrait !== n.clientHeight > n.clientWidth) {
      this.onResize();
      return;
    }
    let r = t.portrait ? this.host.clientHeight : this.host.clientWidth,
      i = t.portrait ? this.host.clientWidth : this.host.clientHeight;
    if (r < 1 || i < 1) return;
    let a =
        t.mode !== `flex` || (t.zoom ?? 1) < 1
          ? null
          : e.id === `acoustic`
            ? [ue, de]
            : e.id === `nylon`
              ? [H, U]
              : null,
      o = a?.[0] ?? e.image.webp,
      s = (this.layout = W(e, {
        ...t,
        length: r,
        breadth: i,
        bodySpan: t.fitWidth ? xe.get(o) : void 0,
      }));
    (this.onLayout(s),
      (this.host.dataset.strumStart = String(Math.round(G(s)))),
      this.placeStrumBox(s, t),
      Object.assign(this.pickLayer.style, {
        width: `${r / q}px`,
        height: `${i / q}px`,
        transform: `scale(${q})`,
      }),
      this.pick.setGeometry({
        ...s.geometry,
        image: { ...s.geometry.image, width: r / q, height: i / q },
      }),
      this.pick.setPosition(K(s, e)),
      this.pick.setFlip({ x: !t.portrait && t.neckRight, y: t.flipY }));
    let c = s.wholeGuitar
      ? 0
      : t.mode === `original`
        ? Math.max(0, s.geometry.strings[0].nut.x * r)
        : Math.max(0, s.x(s.nut) - s.lead);
    Object.assign(this.scene.style, {
      width: `${r}px`,
      height: `${i}px`,
      transform: t.portrait
        ? `translateX(${i}px) rotate(90deg)${t.flipY ? ` scaleY(-1) translateY(-100%)` : ``}`
        : `translateX(${t.neckRight ? r : 0}px) scale(${t.neckRight ? -1 : 1}, ${t.flipY ? -1 : 1}) translateY(${t.flipY ? `-100%` : `0`})`,
    });
    let l = Math.min(3, devicePixelRatio || 1),
      u = t.portrait
        ? { angle: -Math.PI / 2, scaleX: 1, scaleY: t.flipY ? -1 : 1 }
        : { angle: 0, scaleX: t.neckRight ? -1 : 1, scaleY: t.flipY ? -1 : 1 };
    this.canvas.style.clipPath = t.mode === `flex` || s.wholeGuitar ? `` : `inset(0 0 0 ${c}px)`;
    let d = t.focusNeck
      ? {
          ...s.geometry,
          hardware: { ...e.hardware, nutRunPx: e.hardware?.nutRunPx ?? 0, nutBaked: !0 },
        }
      : s.geometry;
    (this.renderer
      ? this.renderer.post({
          type: `layout`,
          geometry: d,
          width: r,
          height: i,
          dpr: l,
          displayDpr: l,
          fingerTextTurn: u,
        })
      : (this.renderer = D(this.canvas, {
          geometry: d,
          width: r,
          height: i,
          dpr: l,
          displayDpr: l,
          reducedMotion: matchMedia(`(prefers-reduced-motion: reduce)`).matches,
          theme: { ...C, fingerTextTurn: u },
        })),
      this.renderer.post({ type: `capo`, fret: k(this.deps.store) }),
      this.paintHand(),
      this.paintLabels(s, t));
    let f = ++this.generation,
      p =
        t.focusNeck && !t.fitWidth && t.mode === `original` && e.id === `acoustic` ? v(e) : void 0,
      m = Z(e, e.image.width * s.scale * l);
    (m &&
      !ke.has(m) &&
      (ke.add(m),
      Ae(this.deps.store)
        .then(() => J(m))
        .then(() => {
          (Oe.add(m), this.guitar === e && this.draw());
        })
        .catch(() => {})),
      Promise.all([
        m && Oe.has(m) ? J(m) : X(e),
        a ? J(a[0]) : null,
        a ? J(a[1]) : null,
        e.soundHole ? J(e.soundHole.src) : null,
        p ? J(p.src) : null,
      ])
        .then(([n, a, u, d, m]) => {
          if (f !== this.generation) return;
          if (t.fitWidth && !xe.has(o)) {
            (xe.set(o, Ce(a ?? n, fe(e))), this.draw());
            return;
          }
          ((this.art.width = Math.ceil(r * l)), (this.art.height = Math.ceil(i * l)));
          let h = this.art.getContext(`2d`);
          h.scale(l, l);
          let g = e.image.width,
            _ = e.image.height,
            v = (e = 0) =>
              h.drawImage(n, s.left + e * g * s.scale, s.top, g * s.scale, _ * s.scale);
          if (t.mode !== `flex` || s.wholeGuitar) {
            (h.save(), h.beginPath());
            let a = c;
            if ((h.rect(a, 0, r - a, i), h.clip(), v(), h.restore(), s.leadingFret)) {
              let { from: e, to: t } = s.leadingFret;
              (h.clearRect(0, 0, s.x(t), i),
                h.drawImage(
                  n,
                  e * n.naturalWidth,
                  0,
                  (t - e) * n.naturalWidth,
                  n.naturalHeight,
                  0,
                  s.top,
                  s.x(t),
                  _ * s.scale,
                ));
            }
            if (p && m && e.boardEdges) {
              let t = e.boardEdges,
                n = (e) =>
                  s.leadingFret && e < s.x(s.leadingFret.to)
                    ? s.leadingFret.from +
                      ((s.leadingFret.to - s.leadingFret.from) * e) / s.x(s.leadingFret.to)
                    : (e - s.left) / (g * s.scale),
                r = (e, r) =>
                  s.y(t.nut[e] + ((t.end[e] - t.nut[e]) * (n(r) - s.nut)) / (s.end - s.nut)),
                i = Math.max(0, s.x(s.nut)),
                a = s.x(s.end);
              if (
                (h.save(),
                h.beginPath(),
                h.moveTo(i, r(`top`, i)),
                h.lineTo(a, r(`top`, a)),
                h.lineTo(a, r(`bottom`, a)),
                h.lineTo(i, r(`bottom`, i)),
                h.closePath(),
                h.clip(),
                h.drawImage(m, s.x(p.x), s.y(p.y), p.width * g * s.scale, p.height * _ * s.scale),
                s.leadingFret)
              ) {
                let { from: e, to: t } = s.leadingFret;
                h.drawImage(
                  m,
                  ((e - p.x) / p.width) * m.naturalWidth,
                  0,
                  ((t - e) / p.width) * m.naturalWidth,
                  m.naturalHeight,
                  0,
                  s.y(p.y),
                  s.x(t),
                  p.height * _ * s.scale,
                );
              }
              let o = Math.min(2.4, 1.8 * s.scale);
              for (let e of s.visible) {
                let t = s.fretX(e),
                  n = h.createLinearGradient(t - o / 2, 0, t + o / 2, 0);
                (n.addColorStop(0, `#5e5e54`),
                  n.addColorStop(0.3, `#f4eedb`),
                  n.addColorStop(0.65, `#b9b7a7`),
                  n.addColorStop(1, `#474941`),
                  (h.fillStyle = n),
                  h.fillRect(t - o / 2, r(`top`, t), o, r(`bottom`, t) - r(`top`, t)));
              }
              ((h.fillStyle = `#d7d3bb`),
                (h.strokeStyle = `#888677`),
                (h.lineWidth = Math.min(0.6, 0.5 * s.scale)));
              for (let e of ye(s))
                (h.beginPath(), h.arc(e.x, e.y, e.radius, 0, Math.PI * 2), h.fill(), h.stroke());
              h.restore();
            }
            if (t.mode === `original`) {
              let i =
                  s.nut + (e.strings[0].bridge.x - s.nut) * e.frets[(s.physicalFrets[0] ?? 1) - 1],
                a = e.boardEdges,
                o = s.nut + (e.strings[0].bridge.x - s.nut) * e.frets[s.physicalFrets[0] ?? 1],
                c = !a && t.focusNeck ? Ce(n, (i + o) / 2) : null,
                l = (e) =>
                  a
                    ? s.y(a.nut[e] + ((a.end[e] - a.nut[e]) * (i - s.nut)) / (s.end - s.nut))
                    : c
                      ? s.y(c[e === `top` ? 0 : 1])
                      : s.breadth / 2 + (e === `top` ? -1 : 1) * 50,
                u = Math.max(0, s.geometry.strings[0].nut.x * r),
                d = we(t),
                f = h.createLinearGradient(u, 0, u + d, 0);
              (f.addColorStop(0, `#9b9076`),
                f.addColorStop(0.35, `#f2e8cc`),
                f.addColorStop(1, `#c6b995`),
                (h.fillStyle = f),
                h.fillRect(u, l(`top`), d, l(`bottom`) - l(`top`)));
            }
          } else {
            (h.save(),
              h.beginPath(),
              h.rect(s.x(s.joint), 0, r - s.x(s.joint), i),
              h.clip(),
              h.drawImage(a ?? n, s.left, s.top, g * s.scale, _ * s.scale),
              h.restore(),
              h.save(),
              h.beginPath(),
              h.rect(0, 0, s.x(s.newNut) + 1, i),
              h.clip(),
              v(s.shift),
              h.restore());
            let t = e.boardEdges,
              o = (e, n) =>
                t
                  ? t.nut[e] + ((t.end[e] - t.nut[e]) * (n - s.newNut)) / (s.end - s.newNut)
                  : 0.5 + (e === `top` ? -1 : 1) * 0.065,
              c = o(`top`, s.newNut),
              l = o(`bottom`, s.newNut),
              d = new Path2D();
            (d.moveTo(s.x(s.newNut), s.y(c)),
              d.lineTo(s.x(s.end), s.y(o(`top`, s.end))),
              d.lineTo(s.x(s.end), s.y(o(`bottom`, s.end))),
              d.lineTo(s.x(s.newNut), s.y(l)),
              d.closePath(),
              h.save(),
              (h.shadowColor = `#0009`),
              (h.shadowBlur = 3),
              (h.shadowOffsetY = 1),
              (h.fillStyle = `#211c16`),
              h.fill(d),
              h.restore(),
              h.save(),
              h.clip(d),
              (h.fillStyle = `#211c16`),
              h.fillRect(0, 0, r, i),
              u &&
                h.drawImage(
                  u,
                  s.x(s.newNut),
                  s.y(o(`top`, s.end)),
                  (s.end - s.newNut) * g * s.scale,
                  (o(`bottom`, s.end) - o(`top`, s.end)) * _ * s.scale,
                ),
              (h.strokeStyle = `#514633`),
              (h.lineWidth = 1.2),
              h.stroke(d));
            for (let t of s.visible) {
              let n = s.fretX(t),
                r = h.createLinearGradient(n - 1, 0, n + 1.4, 0);
              if (
                (r.addColorStop(0, `#58564b`),
                r.addColorStop(0.4, `#eee9cf`),
                r.addColorStop(1, `#777568`),
                (h.fillStyle = r),
                h.fillRect(n - 1, 0, 2.4, i),
                e.id !== `nylon` && [3, 5, 7, 9, 12, 15, 17, 19, 21, 24].includes(t))
              ) {
                let e = (s.fretX(t - 1) + n) / 2;
                h.fillStyle = `#d7d3bb`;
                for (let n of t % 12 == 0 ? [-12, 12] : [0])
                  (h.beginPath(), h.arc(e, i / 2 + n, 3.2, 0, 2 * Math.PI), h.fill());
              }
            }
            (h.restore(),
              (h.fillStyle = `#e2d6b6`),
              h.fillRect(s.x(s.newNut) - 2, s.y(c), 3.5, s.y(l) - s.y(c)));
          }
          if (d && e.soundHole) {
            let t = e.soundHole;
            (h.save(),
              h.beginPath(),
              h.ellipse(
                s.x(t.x + t.width / 2),
                s.y(t.y + t.height / 2),
                (t.width * g * s.scale) / 2,
                (t.height * _ * s.scale) / 2,
                0,
                0,
                2 * Math.PI,
              ),
              h.clip(),
              h.drawImage(d, s.x(t.x), s.y(t.y), t.width * g * s.scale, t.height * _ * s.scale),
              (h.fillStyle = `rgb(0 0 0 / 16%)`),
              h.fillRect(s.x(t.x), s.y(t.y), t.width * g * s.scale, t.height * _ * s.scale),
              h.restore());
          }
          this.host.dataset.ready = `true`;
        })
        .catch(() => {
          this.host.dataset.error = `Could not load guitar artwork`;
        }));
  }
  paintLabels(e, t) {
    this.labels.replaceChildren();
    let n = (t) => Math.max(8, Math.min(e.length - 8, (e.fretX(t - 1) + e.fretX(t)) / 2)),
      r = t.focusNeck && !t.fitWidth,
      i = (t) => (r ? Math.min(e.length - 8, Math.max(n(t), e.fretX(t) - 7)) : n(t)),
      a = 1 / 0,
      o =
        !r && e.wholeGuitar
          ? [...e.visible]
              .reverse()
              .filter((e) => {
                let t = n(e);
                return a - t < 16 ? !1 : ((a = t), !0);
              })
              .reverse()
          : e.visible;
    if (!r && e.wholeGuitar && e.visible[0] !== void 0) {
      let t = e.visible[0];
      o = [t, ...o.filter((e) => e !== t && n(e) - n(t) >= 16)];
    }
    for (let [n, a] of o.entries()) {
      let s = i(a),
        c = e.geometry.strings.map((t) => {
          let n = (s / e.length - t.nut.x) / (t.bridge.x - t.nut.x);
          return (t.nut.y + (t.bridge.y - t.nut.y) * n) * e.breadth;
        }),
        l = r ? (Math.min(...c) + Math.max(...c)) / 2 : Math.min(...c) - 15,
        u =
          r || t.portrait
            ? t.flipY
              ? e.breadth - l
              : l
            : Math.min(...c.map((n) => (t.flipY ? e.breadth - n : n))) - 15,
        d = document.createElement(`span`);
      if (
        ((d.textContent = String(a)),
        r && d.classList.add(`short-fret-label--inboard`),
        !t.portrait && a > 10 && d.classList.add(`short-fret-label--upper`),
        r)
      ) {
        let e = Math.min(n ? s - i(o[n - 1]) : 1 / 0, n < o.length - 1 ? i(o[n + 1]) - s : 1 / 0),
          r = t.portrait ? 10 : 9,
          c = t.portrait ? 1 : Math.max(1, String(a).length * 0.65);
        ((d.style.fontSize = `${Math.min(r, Math.max(4, (e - 2) / c))}px`),
          e < 20 && (d.style.padding = `0`));
      }
      ((d.style.left = `${t.portrait ? e.breadth - u : t.neckRight ? e.length - s : s}px`),
        (d.style.top = `${t.portrait ? s : u}px`),
        this.labels.append(d));
    }
  }
  point(e) {
    let t = this.host.getBoundingClientRect(),
      n = this.layout,
      r = this.options;
    return {
      ...he(
        e.clientX - t.left,
        e.clientY - t.top,
        n.length,
        n.breadth,
        r.portrait,
        r.neckRight,
        r.flipY,
      ),
      t: e.timeStamp,
    };
  }
  down(e) {
    if (e.button !== 0 || !this.layout || !this.options) return;
    let t = this.layout,
      n = this.point(e),
      r = x(t.geometry, t.length, t.breadth),
      i = j(r, n.x, n.y),
      a = Me(r, n.x),
      o = n.x < G(t) && i.dist <= a * 0.8;
    if (
      this.onPinchZoom &&
      e.pointerType === `touch` &&
      this.pinch.down(e.pointerId, e.clientX, e.clientY, this.options.zoom ?? 1, !o && i.dist >= 15)
    ) {
      (e.preventDefault(), this.release(), this.host.setPointerCapture(e.pointerId));
      return;
    }
    (e.preventDefault(), this.deps.engine.unlock());
    let s = O();
    if (!s) {
      this.pinch.up(e.pointerId);
      return;
    }
    let c = je + e.pointerId,
      l = Pe(t, this.options, n.x),
      u = {
        id: c,
        sample: n,
        clientX: e.clientX,
        clientY: e.clientY,
        crossed: !1,
        crossings: 0,
        pick: !1,
        neck: !1,
      };
    if (l !== null && o) ((u.neck = !0), s.neckDown(c, i.string, l, e.timeStamp));
    else {
      let r = n.x >= G(t);
      (s.strumDown(c, e.timeStamp, r && i.dist <= a * 0.45 ? i.string : null),
        r && ((u.pick = !0), this.pick.setHold(!0), this.pick.follow(n.x / q, n.y / q, 0, !1)));
    }
    (this.pointers.set(e.pointerId, u), this.host.setPointerCapture(e.pointerId));
  }
  move(e) {
    if (this.onPinchZoom && e.pointerType === `touch`) {
      let t = this.pinch.move(e.pointerId, e.clientX, e.clientY);
      if (this.pinch.active) {
        (e.preventDefault(),
          t !== null &&
            ((this.pendingPinchZoom = t),
            (this.pinchFrame ||= requestAnimationFrame(() => {
              ((this.pinchFrame = 0), this.onPinchZoom?.(this.pendingPinchZoom));
            }))));
        return;
      }
    }
    let t = this.pointers.get(e.pointerId),
      n = this.layout;
    if (!t || !n || ((t.clientX = e.clientX), (t.clientY = e.clientY), t.neck)) return;
    let r = this.point(e);
    (this.strumSegment(t, r), t.crossed && this.pinch.playing(e.pointerId));
  }
  strumSegment(e, t) {
    let n = this.layout,
      r = e.sample;
    t.t = Math.max(t.t, r.t + 0.5);
    let i = G(n),
      a = n.length,
      o = ge(r, t, x(n.geometry, n.length, n.breadth), i, a);
    (o.length &&
      (O()?.strumCross(
        e.id,
        o.map((e) => ({ string: e.string, t: e.t, direction: e.direction, speed: e.speed })),
      ),
      (e.crossed = !0),
      (e.crossings += o.length)),
      (e.pick || (t.x >= i && t.x <= a) || o.length) &&
        ((e.pick = !0),
        this.pick.setHold(!0),
        this.pick.follow(t.x / q, t.y / q, this.options?.flipY ? r.y - t.y : t.y - r.y, !0)),
      (e.sample = t));
  }
  up(e) {
    if (this.onPinchZoom && e.pointerType === `touch` && this.pinch.up(e.pointerId)) {
      (e.preventDefault(),
        e.type !== `pointerup` && (cancelAnimationFrame(this.pinchFrame), (this.pinchFrame = 0)));
      return;
    }
    let t = this.pointers.get(e.pointerId),
      n = this.layout;
    if (!t || !n) return;
    this.pointers.delete(e.pointerId);
    let r = O();
    (t.neck
      ? r?.neckUp(t.id, e.timeStamp)
      : (e.type === `pointerup` && this.strumSegment(t, this.point(e)), r?.strumUp(t.id)),
      t.pick && (this.pick.release(), this.pick.setHold(O()?.pickHold() ?? this.songHold())),
      (this.host.dataset.lastSwipeCrossings = String(t.crossings)));
  }
  release() {
    let e = O(),
      t = !1;
    for (let n of this.pointers.values())
      (n.neck ? e?.neckUp(n.id, performance.now()) : e?.strumUp(n.id), (t ||= n.pick));
    (this.pointers.clear(),
      this.pick.reset(),
      t && this.pick.setHold(e?.pickHold() ?? this.songHold()));
  }
  songHold() {
    let e = this.deps.store;
    return e.bandGuitar.value && E(e.progression.value, e.transport.value);
  }
  destroy() {
    (cancelAnimationFrame(this.pinchFrame),
      this.pinch.reset(),
      this.release(),
      this.generation++,
      this.observer.disconnect(),
      this.renderer?.destroy(),
      this.pick.destroy(),
      this.unlistenVoice(),
      this.unlistenHold(),
      window.removeEventListener(`guitoro:short-render`, this.listen),
      (this.host.onpointerdown =
        this.host.onpointermove =
        this.host.onpointerup =
        this.host.onpointercancel =
        this.host.onlostpointercapture =
          null),
      this.scene.remove(),
      this.labels.remove(),
      this.nutMarks.remove(),
      this.strumBox.remove(),
      this.unlistenStrumHint(),
      this.strumHint.remove());
  }
};
function Ie(e, t, n, r, i = 4, a = 44) {
  let o = (e) => Math.max(1, Math.floor((e + i + 0.25) / (a + i))),
    s = o(t),
    c = o(n),
    l = Math.min(c, Math.max(Math.min(2, e), Math.ceil(e / s))),
    u = Math.max(1, Math.ceil(e / l));
  return {
    columns: r ? l : u,
    rows: r ? u : l,
    width: (r ? l : u) * a + ((r ? l : u) - 1) * i,
    height: (r ? u : l) * a + ((r ? u : l) - 1) * i,
    overflow: u > s,
  };
}
function Le(e, t, n, r, i) {
  let a = Ie(e, t, n, r, 4, i),
    o = (e) => (r ? e.columns : e.rows);
  if (!a.overflow && o(a) >= Math.min(2, e)) return { ...a, gap: 4 };
  let s = Ie(e, t, n, r, 2, i);
  return o(s) > o(a) || (a.overflow && !s.overflow) ? { ...s, gap: 2 } : { ...a, gap: 4 };
}
function Re(e, t, n, r = 44) {
  return Le(e, t, n, !0, r);
}
function ze(e, t, n, r = 44) {
  return Le(e, t, n, !1, r);
}
var Be = `guitoro.new.chordVisibility`;
function Ve() {
  try {
    return localStorage.getItem(Be) === `shown` ? `shown` : `hidden`;
  } catch {
    return `hidden`;
  }
}
var He = e(Ve());
t(() => {
  let e = He.value;
  try {
    localStorage.setItem(Be, e);
  } catch {}
});
var Ue = () => {
  He.value = `shown`;
};
function We(e, t) {
  return t ? (e >= 360 ? 44 : 36) : Math.max(30, Math.min(44, Math.round(e * 0.128)));
}
function Ge(e) {
  let t = 36 + 8 * Math.max(0, Math.min(1, (e - 290) / 70)),
    n = We(e, !1);
  return { key: t, pad: n, room: Math.max(2 * t + 16, 2 * n + 8), minRoom: 72 };
}
function Ke(e, t) {
  return Math.max(32, Math.min(Ge(t).pad, Math.floor((e - 8) / 2)));
}
function qe(e, t, n = !1, r = 360) {
  if (t) {
    let t = Math.max(50, e),
      r = n ? 1 : 2,
      i = (t - 6 - (r - 1) * 4) / r;
    return { width: t, height: Math.max(44, Math.min(r === 1 ? 48 : 64, i)), columns: r };
  }
  let i = Je(e);
  return { width: i + 6, height: i, columns: 1 };
}
function Je(e) {
  return Math.max(32, Math.min(48, Math.floor((e - 8) / 2)));
}
function Ye(e, t, n) {
  let r = new Set((e ?? ``).split(/\s+/).filter(Boolean)),
    i = new Set(t);
  for (let e of i) if (!r.has(e) && !n.has(e)) return !1;
  for (let e of r) if (!i.has(e) && !n.has(e)) return !1;
  return !0;
}
function Xe(e) {
  let n = document.getElementById(`pads`);
  if (!n) return () => {};
  let r = new Map(),
    i = null,
    a = [],
    o = null,
    s = new Map(),
    c = document.createElement(`canvas`).getContext(`2d`),
    l = [`is-cue`, `is-cue-blink`, `is-cue-soon`],
    u = (e) => e.querySelector(`.gs-pad-name`)?.textContent?.trim() ?? ``,
    d = location.pathname.startsWith(`/songs/`),
    f = d
      ? setTimeout(() => {
          ((d = !1), k());
        }, 4e3)
      : 0,
    p = new Map(),
    m = (e) => [...p.values()].includes(e),
    h = !1,
    g = () => e.chordLead.peek() && e.transport.peek() !== `playing`,
    v = (e) => {
      let t = e.closest(`.short-pad-list`);
      if (!t || m(t)) return;
      let n = e.getBoundingClientRect(),
        r = t.getBoundingClientRect(),
        i = r.top + t.clientTop,
        a = r.left + t.clientLeft,
        o =
          n.top < i ? n.top - i : n.bottom > i + t.clientHeight ? n.bottom - i - t.clientHeight : 0,
        s = n.left < a ? n.left - a : n.right > a + t.clientWidth ? n.right - a - t.clientWidth : 0;
      (s || o) &&
        t.scrollBy({
          left: s,
          top: o,
          behavior: matchMedia(`(prefers-reduced-motion: reduce)`).matches ? `auto` : `smooth`,
        });
    },
    y = (e) => {
      (e.isPrimary && p.clear(), p.set(e.pointerId, e.target.closest(`.short-pad-list`)));
    },
    b = (e) => {
      let t = p.get(e.pointerId);
      (p.delete(e.pointerId), g() && t?.querySelectorAll(`.gs-pad.is-cue`).forEach(v));
    },
    x = (e) => {
      let t = [...n.querySelectorAll(`.gs-pad`)],
        r = t.filter(
          (e) => e.closest(`.short-pad-list`) && !e.classList.contains(`short-pad-unused`),
        ),
        i = t.filter((e) => !r.includes(e)),
        a = new Set(e ? i.filter((e) => e.classList.contains(`is-ringing`)).map(u) : []);
      for (let t of r) {
        for (let n of l) {
          let r = e && i.some((e) => e.classList.contains(n) && u(e) === u(t));
          t.classList.contains(n) !== r && t.classList.toggle(n, r);
        }
        e && (g() || h) && t.classList.contains(`is-cue`) && v(t);
        let n = t.hasAttribute(`data-ring-mirror`),
          r = a.has(u(t));
        r && !t.classList.contains(`is-ringing`)
          ? (t.classList.add(`is-ringing`), t.setAttribute(`data-ring-mirror`, ``))
          : !r && n && (t.classList.remove(`is-ringing`), t.removeAttribute(`data-ring-mirror`));
      }
      h = !1;
    },
    S = 0,
    C = !1,
    w = !0,
    T = () => {
      if (((S = 0), P.disconnect(), i)) {
        let t = i.hasAttribute(`data-song`) ? null : e.activeChord.peek()?.name;
        for (let e of r.keys())
          e.classList.toggle(
            `short-pad-current`,
            !e.classList.contains(`short-pad-unused`) && !!t && E(e) === t,
          );
      }
      (x(!!i?.hasAttribute(`data-song`)), P.observe(n, M));
    },
    E = (e) =>
      e.dataset.code?.startsWith(`TouchChord`)
        ? (e.getAttribute(`aria-label`) ?? ``)
        : (e.querySelector(`.gs-pad-name`)?.textContent?.trim() ?? ``),
    D = () => {
      ((S = 0), (C = !1));
      let t = He.peek(),
        l = t === `hidden`;
      P.disconnect();
      let u = n.querySelector(`.gs-pads`);
      if (
        (u !== i &&
          (a.forEach((e) => e.remove()),
          r.clear(),
          (i = u),
          (a = i
            ? [`tools`, `hand`].map((e, t) => {
                let n = document.createElement(`div`);
                return (
                  (n.className = `short-pad-list short-pad-list--${e}`),
                  n.setAttribute(`role`, `group`),
                  n.setAttribute(`aria-label`, `Chord list ${t + 1}`),
                  i.append(n),
                  n
                );
              })
            : []),
          (o = i ? document.createElement(`button`) : null),
          o &&
            ((o.type = `button`),
            (o.className = `short-chords-toggle`),
            o.setAttribute(`aria-label`, N(`Hide chords`)),
            (o.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/></svg><span>Hide</span>`),
            (o.querySelector(`span`).textContent = N(`Hide`)),
            o.addEventListener(`click`, () => {
              He.value = `hidden`;
            }))),
        i)
      ) {
        let u = i.hasAttribute(`data-song`);
        u && d && ((d = !1), clearTimeout(f));
        let p = !u && t === `shown`;
        (p || o?.remove(), n.toggleAttribute(`data-short-chords-hidden`, l && !u));
        for (let e of i.querySelectorAll(`.gs-pad, .mobile-chord-edit`))
          r.has(e) || r.set(e, e.parentElement);
        let m = [];
        for (let [e, t] of r) {
          if (!i.contains(e)) {
            r.delete(e);
            continue;
          }
          let n = !u || e.dataset.code?.startsWith(`TouchChord`);
          !t.hidden &&
          !e.hidden &&
          n &&
          !(u && e.classList.contains(`mobile-chord-edit`)) &&
          getComputedStyle(e).display !== `none`
            ? m.push(e)
            : e.parentElement !== t && t.append(e);
        }
        let h = new Map(m.map((e) => [e.dataset.code, e])),
          g =
            !u &&
            document.documentElement.dataset.mobileLayout === `new` &&
            _.every((e) => h.has(e.left) && h.has(e.right)),
          v =
            g ||
            (i.classList.contains(`gs-pads--letters`) &&
              !i.classList.contains(`gs-pads--bass`) &&
              !i.hasAttribute(`data-song`) &&
              m.filter((e) =>
                /^[A-G][#b]?$/.test(e.querySelector(`.gs-pad-name`)?.textContent?.trim() ?? ``),
              ).length >= 10);
        w = !g;
        let y = v && innerHeight > innerWidth;
        a.forEach((e) => {
          (e.toggleAttribute(`data-paired`, y), e.toggleAttribute(`data-chromatic`, v));
        });
        let b = g
          ? [
              [
                ..._.map((e) => h.get(e.left)),
                ...m.filter((e) => e.classList.contains(`mobile-chord-edit`)),
              ],
              _.map((e) => h.get(e.right)),
            ]
          : v
            ? (() => {
                let e = [`C`, `C#`, `D`, `Eb`, `E`, `F`, `F#`, `G`, `Ab`, `A`, `Bb`, `B`],
                  t = new Map(),
                  n = new Map();
                for (let e of m) {
                  let r = E(e);
                  /^[A-G][#b]?$/.test(r) && !t.has(r)
                    ? t.set(r, e)
                    : /^[A-G][#b]?m$/.test(r) && !n.has(r) && n.set(r, e);
                }
                let r = [],
                  i = [];
                for (let a of e) {
                  let e = t.get(a);
                  if (!e) continue;
                  r.push(e);
                  let o = n.get(`${a}m`) ?? (a === `Ab` ? n.get(`G#m`) : void 0);
                  if (o) i.push(o);
                  else {
                    let e = s.get(a);
                    (e ||
                      ((e = document.createElement(`span`)),
                      (e.className = `short-pad-empty`),
                      e.setAttribute(`aria-hidden`, `true`),
                      s.set(a, e)),
                      i.push(e));
                  }
                }
                let a = new Set([...r, ...i]);
                return (
                  r.push(
                    ...m.filter((e) => !a.has(e) && e.classList.contains(`mobile-chord-edit`)),
                  ),
                  [r, i]
                );
              })()
            : (() => {
                m.sort(
                  (e, t) => Number(getComputedStyle(e).order) - Number(getComputedStyle(t).order),
                );
                let e =
                  (u && document.documentElement.dataset.mobileLayout === `new`
                    ? Math.min(m.length, Number(n.dataset.newSongPrimaryCount ?? m.length))
                    : null) ?? Math.ceil((m.length + Number(u)) / 2);
                return [m.slice(0, e), m.slice(e)];
              })();
        a.forEach((e, t) => {
          let n = b[t];
          (e.style.setProperty(
            `--short-pad-rows`,
            String(Math.max(1, n.length + Number(t === 1 && !u))),
          ),
            n.forEach((t, n) => {
              e.children[n] !== t && e.insertBefore(t, e.children[n] ?? null);
            }));
        });
        let x = a[1];
        if (g && y && c) {
          let e = 0;
          for (let t of b[1]) {
            let n = t.querySelector(`.gs-pad-name`);
            if (!n) continue;
            let r = getComputedStyle(n);
            c.font = `${r.fontWeight} ${r.fontSize} ${r.fontFamily}`;
            let i = (t.getAttribute(`aria-label`) ?? n.textContent ?? ``).replace(/[()]/g, ``);
            e = Math.max(e, Math.ceil(c.measureText(i).width + 10));
          }
          x.style.setProperty(`--new-hand-pad-width`, `${e}px`);
        } else x.style.removeProperty(`--new-hand-pad-width`);
        if (
          (a.forEach((e, t) => {
            let n = new Set(b[t]);
            for (let t of [...e.children])
              if (!n.has(t)) {
                if (t === o) continue;
                let e = r.get(t);
                e ? e.append(t) : t.remove();
              }
          }),
          p && o && a[1].lastElementChild !== o && a[1].append(o),
          document.documentElement.dataset.mobileLayout === `new` && !u)
        ) {
          let e = getComputedStyle(document.documentElement),
            t = innerHeight > innerWidth,
            n = (t, n) => Number.parseFloat(e.getPropertyValue(t)) || n,
            r = t ? We(innerWidth, !0) : n(`--new-chord-size`, 44),
            i = n(`--new-pad-edge`, 4),
            o = n(`--new-chord-toolbar-gap`, 12),
            s = l ? 1 : Math.max(...b.map((e, t) => e.length + Number(t === 1 && p))),
            c = [...document.querySelectorAll(`.short-fret-labels span`)].map((e) =>
              e.getBoundingClientRect(),
            ),
            u = n(`--new-neck-width`, 144),
            d = t
              ? Math.max(
                  r,
                  Math.min(
                    (innerWidth - u) / 2 - i - 4,
                    ...c.map((e) => innerWidth - e.right - i - 3),
                  ),
                )
              : Math.max(
                  r,
                  Math.min(
                    n(`--new-landscape-upper-room`, innerHeight * 0.3),
                    n(`--new-landscape-lower-room`, innerHeight * 0.3),
                  ) - i,
                ),
            f =
              document.querySelector(`.short-experiment`)?.getAttribute(`data-landscape-turn`) ===
              `right`,
            m = (e) => (f ? innerWidth - e.left : e.right),
            h = (e) => (f ? innerWidth - e.right : e.left),
            g = [
              ...document.querySelectorAll(`.new-key-row, .new-toolbar-meta, .new-chord-types`),
            ].filter((e) => getComputedStyle(e).visibility !== `hidden`),
            _ = document.querySelector(`.new-chord-types`);
          _ && ee.observe(_);
          let v = l ? void 0 : _?.lastElementChild?.getBoundingClientRect(),
            y = t
              ? n(`--new-toolbar-bottom`, 170)
              : Math.max(
                  4,
                  ...g.map((e) => (e === _ && v ? h(v) : m(e.getBoundingClientRect()) + o)),
                ),
            S = [...document.querySelectorAll(`.short-header, .new-guitar-zoom`)].map((e) =>
              e.getBoundingClientRect(),
            ),
            C = t
              ? Math.min(
                  innerHeight - n(`--new-safe-bottom`, 0) - 8,
                  ...S.filter((e) => e.top > y).map((e) => e.top - 8),
                )
              : innerWidth - 4,
            w = y,
            T = (e, n = s, i = !0) => {
              if (t) return Re(n, e, d, r);
              let a = ze(n, e, d, r);
              return i && v && a.rows > 1 ? ze(n + 1, e, d, r) : a;
            },
            E = T(C - w),
            D = a.map((e, t) => {
              let n = document
                .querySelector(t === 0 ? `.new-toolbar--left` : `.new-toolbar--right`)
                .getBoundingClientRect();
              return { top: n.top + n.height / 2 < innerHeight / 2 };
            }),
            O = (e) =>
              S.filter(
                (t) =>
                  t.top + t.height / 2 < innerHeight / 2 === e.top &&
                  h(t) < w + Math.min(E.width, C - w) &&
                  m(t) > w,
              );
          if (!t) {
            for (let e of D) for (let t of O(e)) C = Math.min(C, h(t) - 6);
            E = T(C - w);
          }
          let k =
              document.querySelector(`.short-experiment`)?.getAttribute(`data-side`) === `after`
                ? innerWidth - i - E.width
                : i,
            A = t && !!v && !l && k + r <= v.left - Math.min(3, E.gap) + 0.25;
          if (A && E.columns > 1) {
            let e = T(C - w, s + 1);
            e.overflow ? (A = !1) : (E = e);
          }
          t &&
            v &&
            !A &&
            !l &&
            ((w = Math.max(
              y,
              (document.querySelector(`.new-chord-types`)?.getBoundingClientRect().bottom ?? 0) + 8,
            )),
            (E = T(C - w)));
          let j = t
            ? []
            : a.map((e, t) => {
                let n = D[t],
                  r = (e) => e.top + e.height / 2 < innerHeight / 2 === n.top,
                  i = Math.max(
                    4,
                    ...g
                      .filter((e) => r(e.getBoundingClientRect()))
                      .map((e) => (e === _ && v ? h(v) : m(e.getBoundingClientRect()) + o)),
                  ),
                  a = Math.min(C, ...S.filter((e) => r(e) && h(e) > i).map((e) => h(e) - 6)),
                  s = l ? 1 : b[t].length + Number(t === 1 && p);
                return { railStart: i, railEnd: a, slots: s, rail: T(a - i, s, t === 0) };
              });
          if (j.length === 2 && !l) {
            let e = Math.max(...j.map((e) => e.rail.rows)),
              t = j.find((t) => t.rail.rows === e).rail.gap;
            j.forEach((n, i) => {
              if (n.rail.rows === e) return;
              let a = Math.ceil((n.slots + (i === 0 && v ? 1 : 0)) / e);
              n.rail = {
                ...n.rail,
                rows: e,
                columns: a,
                gap: t,
                width: a * r + (a - 1) * t,
                height: e * r + (e - 1) * t,
                overflow: !1,
              };
            });
            let [n, i] = j,
              a = Math.min(n.rail.gap, i.rail.gap);
            if (n.rail.rows === i.rail.rows)
              for (let e of j)
                e.rail.gap !== a &&
                  (e.rail = {
                    ...e.rail,
                    gap: a,
                    width: e.rail.columns * r + (e.rail.columns - 1) * a,
                    height: e.rail.rows * r + (e.rail.rows - 1) * a,
                  });
            let o = r + n.rail.gap;
            if (i.rail.gap === n.rail.gap && o > 0) {
              let e = n.railStart + Math.ceil((i.railStart - n.railStart) / o - 0.001) * o;
              e + i.rail.width <= i.railEnd + 0.5 && (i.railStart = e);
            }
          }
          (a.forEach((e, n) => {
            let a = E,
              o = w;
            if (t) e.style.setProperty(`--new-tap-room`, `${Math.max(r, C - w)}px`);
            else {
              let t = j[n];
              ((a = t.rail),
                (o = t.railStart),
                e.style.setProperty(`--new-tap-room`, `${Math.max(r, t.railEnd - t.railStart)}px`));
            }
            (e.style.removeProperty(`left`),
              e.style.removeProperty(`right`),
              (e.dataset.tapGrid = t ? `vertical` : `horizontal`),
              e.toggleAttribute(`data-tap-overflow`, a.overflow),
              e.toggleAttribute(
                `data-type-row-slot`,
                t ? A && a.columns > 1 : n === 0 && !!v && a.rows > 1,
              ));
            let s = !t && a.rows > 1,
              c = n === 0 && !!v;
            e.toggleAttribute(`data-ordered`, s);
            let l = [...e.children]
              .filter((e) => e instanceof HTMLElement && getComputedStyle(e).display !== `none`)
              .map((e, t) => ({
                el: e,
                k: t,
                order: Number.parseFloat(getComputedStyle(e).order) || 0,
              }))
              .sort((e, t) => e.order - t.order || e.k - t.k)
              .map((e) => e.el);
            if (s) {
              let e = D[n].top ? 1 : a.rows,
                t = [
                  e,
                  ...Array.from({ length: a.rows }, (e, t) => t + 1)
                    .filter((t) => t !== e)
                    .sort((t, n) => (e === 1 ? t - n : n - t)),
                ],
                r = 0;
              for (let n of t)
                for (let t = n === e || !c ? 1 : 2; t <= a.columns && r < l.length; t++, r++)
                  (l[r].style.setProperty(`grid-row`, String(n), `important`),
                    l[r].style.setProperty(`grid-column`, String(t), `important`));
            } else
              l.forEach((e) => {
                (e.style.removeProperty(`grid-row`), e.style.removeProperty(`grid-column`));
              });
            (e.style.setProperty(`--new-tap-columns`, String(a.columns)),
              e.style.setProperty(`--new-tap-rows`, String(a.rows)),
              e.style.setProperty(`--new-tap-gap`, `${a.gap}px`));
            let u = Number.parseFloat(x.style.getPropertyValue(`--new-hand-pad-width`)) || r,
              p = t && a.columns === 1 && n === 1 ? Math.min(d, Math.max(a.width, u)) : a.width;
            if (
              (e.style.setProperty(`--new-tap-width`, `${p}px`),
              e.style.setProperty(`--new-tap-height`, `${a.height}px`),
              e.style.setProperty(`--new-tap-start`, `${o}px`),
              !t)
            ) {
              let t = D[n];
              e.style.setProperty(
                `--new-tap-inset`,
                [
                  t.top ? `${i}px` : `auto`,
                  f ? `${o}px` : `auto`,
                  t.top ? `auto` : `${i}px`,
                  f ? `auto` : `${o}px`,
                ].join(` `),
              );
            }
          }),
            _ &&
              (_.style.setProperty(`--new-type-pad-gap`, `4px`),
              t && _.style.setProperty(`--new-type-pad-width`, `${r * 2 + 4}px`)));
        } else
          a.forEach((e) => {
            (delete e.dataset.tapGrid,
              delete e.dataset.tapOverflow,
              delete e.dataset.typeRowSlot,
              e.style.removeProperty(`left`),
              e.style.removeProperty(`right`));
          });
        let S = new Set(b.flat()),
          C = i.hasAttribute(`data-song`) ? null : e.activeChord.peek()?.name;
        for (let e of r.keys()) {
          let t = !S.has(e);
          (e.classList.toggle(`short-pad-unused`, t),
            e.classList.toggle(`short-pad-current`, !t && !!C && E(e) === C));
          let n = t || (!u && l);
          (e.inert !== n && (e.inert = n),
            n
              ? e.getAttribute(`aria-hidden`) !== `true` && e.setAttribute(`aria-hidden`, `true`)
              : e.removeAttribute(`aria-hidden`));
        }
      }
      (x(!!i?.hasAttribute(`data-song`)),
        n.toggleAttribute(`data-awaiting-song`, d),
        P.observe(n, M));
    },
    O = () => (C ? D() : T()),
    k = () => {
      ((C = !0), (S ||= requestAnimationFrame(O)));
    },
    A = new Set([...l, `is-pressed`, `is-ringing`, `is-sticky`]),
    j = (e) => {
      if (e.type === `childList`) {
        let t = e.target;
        return !w && !!t.closest?.(`.gs-pad-name`) && !t.closest(`.short-pad-list`);
      }
      return e.type !== `attributes` || e.attributeName !== `class`
        ? !1
        : Ye(e.oldValue, e.target.classList, A);
    },
    M = {
      subtree: !0,
      childList: !0,
      attributes: !0,
      attributeOldValue: !0,
      attributeFilter: [`class`, `style`, `hidden`, `data-new-song-primary-count`],
    },
    P = new MutationObserver((e) => {
      (e.every(j) || (C = !0), (S ||= requestAnimationFrame(O)));
    }),
    ee = new ResizeObserver(k);
  document
    .querySelectorAll(
      `.new-toolbar, .new-chord-types, .short-guitar, .short-header, .new-guitar-zoom`,
    )
    .forEach((e) => ee.observe(e));
  let te = new MutationObserver(() => {
    document.documentElement.dataset.mobileLayout === `new` && !i?.hasAttribute(`data-song`) && k();
  });
  (te.observe(document.documentElement, {
    attributes: !0,
    attributeFilter: [`style`, `data-app-ready`],
  }),
    window.addEventListener(`resize`, k),
    document.fonts?.addEventListener(`loadingdone`, k),
    D());
  let F = (e) => {
    !i?.hasAttribute(`data-song`) && e.target.closest(`.gs-pad`) && Ue();
  };
  (n.addEventListener(`pointerdown`, F, !0),
    n.addEventListener(`click`, F, !0),
    n.addEventListener(`pointerdown`, y, !0),
    window.addEventListener(`pointerup`, b, !0),
    window.addEventListener(`pointercancel`, b, !0));
  let I = t(() => {
      (e.progression.value, e.chordLead.value, He.value, k());
    }),
    ne = t(() => {
      (e.activeChord.value, (S ||= requestAnimationFrame(O)));
    }),
    re = t(() => {
      (e.transport.value === `stopped` && (h = !0), k());
    });
  return () => {
    (clearTimeout(f),
      n.removeAttribute(`data-awaiting-song`),
      I(),
      ne(),
      re(),
      P.disconnect(),
      te.disconnect(),
      ee.disconnect(),
      cancelAnimationFrame(S),
      window.removeEventListener(`resize`, k),
      document.fonts?.removeEventListener(`loadingdone`, k),
      n.removeEventListener(`pointerdown`, F, !0),
      n.removeEventListener(`click`, F, !0),
      n.removeEventListener(`pointerdown`, y, !0),
      window.removeEventListener(`pointerup`, b, !0),
      window.removeEventListener(`pointercancel`, b, !0),
      n.removeAttribute(`data-short-chords-hidden`));
    for (let [e, t] of r)
      (e.classList.remove(`short-pad-unused`, `short-pad-current`),
        (e.inert = !1),
        e.removeAttribute(`aria-hidden`),
        n.contains(e) && t.append(e));
    a.forEach((e) => e.remove());
  };
}
var Ze = `data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2032%2032'%3e%3cpath%20fill='%23f4dfb9'%20d='M12%208%2027%204v20c0%203-3%205-6%205-2%200-4-1-4-3%200-3%204-5%207-4V10l-9%203v14c0%203-3%205-6%205-2%200-4-1-4-3%200-3%204-5%207-4Z'/%3e%3c/svg%3e`,
  Qe = `data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2048%2048'%3e%3cdefs%3e%3clinearGradient%20id='ivory'%20x1='0'%20y1='0'%20x2='.8'%20y2='1'%3e%3cstop%20stop-color='%23fff0ce'/%3e%3cstop%20offset='.5'%20stop-color='%23f1d4a3'/%3e%3cstop%20offset='1'%20stop-color='%23daba82'/%3e%3c/linearGradient%3e%3c/defs%3e%3cpath%20d='M24%207C15%207%207%209%207%2016c0%208%2011%2027%2017%2027s17-19%2017-27C41%209%2033%207%2024%207Z'%20fill='url(%23ivory)'%20stroke='%23fce9c7'%20stroke-width='1'/%3e%3cpath%20d='M11%2015c0-4%206-5%2013-5%205%200%209%201%2012%203'%20fill='none'%20stroke='%23fff6df'%20stroke-width='1'%20opacity='.7'/%3e%3c/svg%3e`,
  $e = `data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2032%2032'%3e%3cg%20stroke='%23f4dfb9'%20stroke-width='1.5'%20stroke-linecap='round'%20stroke-linejoin='round'%3e%3cpath%20d='M5%209v16m-2%203%202-3%202%203M27%209v16m-2%203%202-3%202%203m-17-4-2%205m12-5%202%205'%20fill='none'/%3e%3cpath%20d='m1%208%208%202m14%200%208-2'%20stroke-width='2'/%3e%3cpath%20d='M10%2013v9c3%203%209%203%2012%200v-9Z'%20fill='%23d9c096'/%3e%3cellipse%20cx='16'%20cy='13'%20rx='6'%20ry='2'%20fill='%232b3030'/%3e%3cpath%20d='M12%2015v6m8-6v6'%20stroke='%232b3030'/%3e%3c/g%3e%3c/svg%3e`,
  et = `data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2048%2048'%3e%3cdefs%3e%3clinearGradient%20id='ivory'%20x2='.8'%20y2='1'%3e%3cstop%20stop-color='%23fff0d1'/%3e%3cstop%20offset='1'%20stop-color='%23d9b782'/%3e%3c/linearGradient%3e%3c/defs%3e%3cg%20stroke='url(%23ivory)'%20stroke-width='2'%20stroke-linecap='round'%3e%3cpath%20d='M5%2012h9m8%200h21M5%2024h22m8%200h8M5%2036h10m8%200h20'/%3e%3c/g%3e%3cg%20fill='url(%23ivory)'%20stroke='%23fff0d0'%20stroke-width='.6'%3e%3crect%20x='16'%20y='7'%20width='4'%20height='10'%20rx='1'/%3e%3crect%20x='29'%20y='19'%20width='4'%20height='10'%20rx='1'/%3e%3crect%20x='17'%20y='31'%20width='4'%20height='10'%20rx='1'/%3e%3c/g%3e%3c/svg%3e`;
function tt(e = navigator) {
  return e.userAgentData?.platform === `Android` || /Android/i.test(e.userAgent);
}
var nt = () =>
    tt() &&
    document.fullscreenEnabled === !0 &&
    typeof document.documentElement.requestFullscreen == `function`,
  rt = e(typeof document < `u` && !!document.fullscreenElement);
typeof document < `u` &&
  document.addEventListener(`fullscreenchange`, () => {
    rt.value = !!document.fullscreenElement;
  });
async function it() {
  try {
    document.fullscreenElement
      ? await document.exitFullscreen()
      : await document.documentElement.requestFullscreen({ navigationUI: `hide` });
  } catch {}
}
var at = [
  { field: `minor`, label: `Minor` },
  { field: `seventh`, label: `7th` },
  { field: `sus`, label: `sus4` },
  { field: `add9`, label: `add9` },
  { field: `maj7`, label: `maj7` },
];
function ot({ deps: e, portrait: t, onFrets: n }) {
  let { store: i } = e,
    c = ne(re(i)),
    d = z(i.recorderState.value, i.recordRequested.value, 0).live,
    h = d ? `${N(`Songs & recordings`)} · ${N(`Recording`)}` : N(`Songs & recordings`),
    g = i.progression.value !== null && !!i.sessionSong.value?.song,
    _ = (i.activeChord.value?.frets ?? []).some((e) => e !== 0),
    v =
      He.value === `shown` &&
      !g &&
      i.progression.value === null &&
      i.instrument.value !== `bass` &&
      i.chordLayout.value === `letters`,
    y = u(null),
    b = u(null),
    x = u(null),
    S = u(null),
    [C, w] = m(!1);
  (te(y, b, C),
    p(() => {
      let e = () => {
          if (!t) {
            document.documentElement.style.removeProperty(`--new-toolbar-bottom`);
            return;
          }
          let e = x.current?.querySelector(`.new-chord-types button:last-child`),
            n = x.current?.getBoundingClientRect().bottom ?? 0,
            r = S.current?.getBoundingClientRect().bottom ?? 0,
            i = e ? e.getBoundingClientRect().top : Math.max(n, r) + 16,
            a = document.documentElement.style;
          (a.setProperty(`--new-toolbar-bottom`, `${i}px`),
            a.setProperty(`--new-tools-bottom`, `${Math.ceil(n + 8)}px`),
            a.setProperty(`--new-play-bottom`, `${Math.ceil(r + 8)}px`));
        },
        n = new ResizeObserver(e);
      return (
        x.current && n.observe(x.current),
        S.current && n.observe(S.current),
        e(),
        () => {
          (n.disconnect(),
            document.documentElement.style.removeProperty(`--new-toolbar-bottom`),
            document.documentElement.style.removeProperty(`--new-tools-bottom`),
            document.documentElement.style.removeProperty(`--new-play-bottom`));
        }
      );
    }, [t]));
  let T = () => b.current?.hidePopover();
  return f(l, {
    children: [
      f(`nav`, {
        ref: x,
        class: `new-toolbar new-toolbar--left`,
        'data-chord-presentation': g ? void 0 : He.value,
        'aria-label': N(`Instrument and playing tools`),
        children: [
          f(`div`, {
            class: `new-key-row`,
            children: [
              f(`button`, {
                type: `button`,
                'data-learning-control': `instrument`,
                onClick: (e) => o(i, `sound`, e),
                children: [
                  f(`div`, {
                    class: `new-tool-instrument`,
                    'aria-hidden': `true`,
                    children: f(F, { id: c.instrument, guitar: c.guitar }),
                  }),
                  f(`span`, { children: N(`Guitar`) }),
                ],
              }),
              f(`button`, {
                type: `button`,
                class: `new-songs-button`,
                'data-learning-control': `songs`,
                'aria-label': h,
                title: h,
                onClick: (e) => o(i, `songs`, e),
                children: [
                  f(`img`, { class: `new-tool-icon`, src: Ze, alt: ``, 'aria-hidden': `true` }),
                  f(`span`, { children: N(`Songs`) }),
                  d && f(`i`, { class: `new-songs-recording`, 'aria-hidden': `true` }),
                ],
              }),
            ],
          }),
          !g &&
            He.value !== `shown` &&
            f(`div`, {
              class: `new-toolbar-meta new-chords-meta`,
              children: [
                f(`button`, {
                  type: `button`,
                  class: `new-more-trigger new-chords-trigger`,
                  'aria-label': N(`Show chords`),
                  'aria-controls': `pads`,
                  onClick: (e) => {
                    (Ue(),
                      e.detail === 0 &&
                        requestAnimationFrame(() =>
                          document.querySelector(`#pads .short-pad-list .gs-pad`)?.focus(),
                        ));
                  },
                  children: [
                    f(P, {
                      children: [
                        f(`path`, { d: `M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z` }),
                        f(`circle`, { cx: `12`, cy: `12`, r: `3` }),
                      ],
                    }),
                    f(`span`, { children: N(`Chords`) }),
                    f(`span`, { class: `new-chords-indicator`, 'aria-hidden': `true` }),
                  ],
                }),
                _ &&
                  f(`button`, {
                    type: `button`,
                    class: `new-more-trigger new-chords-reset`,
                    'aria-label': N(`Reset`),
                    onClick: () => i.chordResetRequest.value++,
                    children: [
                      f(P, { children: f(`path`, { d: `M3 10a9 9 0 1 1 2.6 8.4M3 4v6h6` }) }),
                      f(`span`, { children: N(`Reset`) }),
                    ],
                  }),
              ],
            }),
          v &&
            f(`div`, {
              class: `new-chord-types`,
              role: `group`,
              'aria-label': N(`Right chord types`),
              children: at.map(({ field: e, label: t }) =>
                f(
                  `button`,
                  {
                    type: `button`,
                    'aria-pressed': i.newChordMod.value[e],
                    onClick: () => {
                      Ue();
                      let t = i.newChordMod.peek();
                      i.newChordMod.value = t[e] ? { ...t, [e]: !1 } : s(t, e);
                    },
                    children: t === `Minor` ? N(`chord|Minor`) : t === `7th` ? N(`7th`) : t,
                  },
                  e,
                ),
              ),
            }),
        ],
      }),
      f(`nav`, {
        ref: S,
        class: `new-toolbar new-toolbar--right`,
        'aria-label': N(`Playback and settings`),
        children: [
          f(`div`, {
            class: `new-key-row`,
            children: [
              f(`div`, {
                class: `new-play-control`,
                role: `group`,
                'aria-label': N(`Playback`),
                children: f(ie, { deps: e, label: !0 }),
              }),
              g
                ? f(`button`, {
                    type: `button`,
                    class: `new-band-button`,
                    'data-learning-control': `band`,
                    'data-on': i.bandOn.value || void 0,
                    onClick: (e) => o(i, `rhythm`, e),
                    children: [
                      f(`img`, { class: `new-tool-icon`, src: $e, alt: ``, 'aria-hidden': `true` }),
                      f(`span`, { children: N(`Band`) }),
                    ],
                  })
                : f(`button`, {
                    type: `button`,
                    'data-learning-control': `strum`,
                    onClick: () => (I.value = `strum`),
                    children: [
                      f(`img`, { class: `new-tool-icon`, src: Qe, alt: ``, 'aria-hidden': `true` }),
                      f(`span`, { children: N(`Strum`) }),
                    ],
                  }),
            ],
          }),
          f(`div`, {
            class: `new-toolbar-meta new-speed-more`,
            children: [
              f(se, { store: i, id: `new-tempo`, compact: !0, metronomeDeps: e }),
              f(`button`, {
                type: `button`,
                class: `new-more-trigger`,
                ref: y,
                popovertarget: `new-more`,
                'aria-expanded': C,
                children: [
                  f(`svg`, {
                    class: `new-more-dots`,
                    viewBox: `0 0 18 12`,
                    fill: `currentColor`,
                    'aria-hidden': `true`,
                    children: [
                      f(`circle`, { cx: `3`, cy: `6`, r: `1.5` }),
                      f(`circle`, { cx: `9`, cy: `6`, r: `1.5` }),
                      f(`circle`, { cx: `15`, cy: `6`, r: `1.5` }),
                    ],
                  }),
                  f(`span`, { children: N(`More`) }),
                ],
              }),
            ],
          }),
        ],
      }),
      f(`div`, {
        class: `new-more-menu`,
        ref: b,
        id: `new-more`,
        popover: `auto`,
        role: `group`,
        'aria-label': N(`More guitar tools`),
        onToggle: (e) => w(e.newState === `open`),
        children: [
          f(`div`, {
            class: `new-more-group`,
            role: `group`,
            'aria-label': N(`Playing`),
            children: [
              f(`p`, { class: `new-more-label`, children: N(`Playing`) }),
              g &&
                f(`button`, {
                  type: `button`,
                  class: `new-song-stop`,
                  'aria-label': N(`Stop song`),
                  title: N(`Stop and return to beginning`),
                  onClick: () => {
                    (T(), oe(i));
                  },
                  children: [
                    f(P, {
                      children: f(`rect`, { x: `6`, y: `6`, width: `12`, height: `12`, rx: `1.5` }),
                    }),
                    f(`span`, { children: N(`Stop`) }),
                  ],
                }),
              !g &&
                f(`button`, {
                  type: `button`,
                  'data-learning-control': `band`,
                  onClick: (e) => {
                    (T(), o(i, `rhythm`, e));
                  },
                  children: [
                    f(`img`, {
                      src: `data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2032%2032'%3e%3cg%20stroke='%23f4dfb9'%20stroke-width='1.5'%20stroke-linecap='round'%20stroke-linejoin='round'%3e%3cpath%20d='M5%209v16m-2%203%202-3%202%203M27%209v16m-2%203%202-3%202%203m-17-4-2%205m12-5%202%205'%20fill='none'/%3e%3cpath%20d='m1%208%208%202m14%200%208-2'%20stroke-width='2'/%3e%3cpath%20d='M10%2013v9c3%203%209%203%2012%200v-9Z'%20fill='%23d9c096'/%3e%3cellipse%20cx='16'%20cy='13'%20rx='6'%20ry='2'%20fill='%232b3030'/%3e%3cpath%20d='M12%2015v6m8-6v6'%20stroke='%232b3030'/%3e%3c/g%3e%3c/svg%3e`,
                      alt: ``,
                      'aria-hidden': `true`,
                    }),
                    f(`span`, { children: N(`Band`) }),
                    f(`b`, { children: `›` }),
                  ],
                }),
              f(`div`, {
                class: `new-more-tempo`,
                children: [
                  f(P, { children: f(`path`, { d: `m8 3-4 18h16L16 3Zm4 13 5-13M9 18h6` }) }),
                  f(`span`, { children: N(`Speed`) }),
                  f(se, { store: i, id: `new-more-tempo`, compact: !0, metronomeDeps: e }),
                ],
              }),
              f(`button`, {
                type: `button`,
                onClick: () => {
                  (T(), n());
                },
                children: [
                  f(P, {
                    children: f(`path`, { d: `M5 3h14v18H5zM5 9h14M5 15h14M10 3v18M14 3v18` }),
                  }),
                  f(`span`, { children: N(`Frets`) }),
                  f(`b`, { children: `›` }),
                ],
              }),
              !g &&
                f(`button`, {
                  type: `button`,
                  'aria-haspopup': `dialog`,
                  onClick: () => {
                    (T(), (I.value = `chords`));
                  },
                  children: [
                    f(P, {
                      children: [
                        f(`path`, { d: `M4 20h4L19 9l-4-4L4 16v4Z` }),
                        f(`path`, { d: `m13.5 6.5 4 4` }),
                      ],
                    }),
                    f(`span`, { children: N(`Edit chords`) }),
                    f(`b`, { children: `›` }),
                  ],
                }),
            ],
          }),
          f(`div`, {
            class: `new-more-group`,
            role: `group`,
            'aria-label': N(`View and settings`),
            children: [
              f(`p`, { class: `new-more-label`, children: N(`View & settings`) }),
              nt() &&
                f(`button`, {
                  type: `button`,
                  class: `new-fullscreen`,
                  'aria-pressed': rt.value,
                  onClick: () => {
                    (T(), it());
                  },
                  children: [
                    f(P, {
                      children: rt.value
                        ? f(`path`, { d: `M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5` })
                        : f(`path`, { d: `M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5` }),
                    }),
                    f(`span`, { children: rt.value ? N(`Exit full screen`) : N(`Full screen`) }),
                  ],
                }),
              f(`button`, {
                type: `button`,
                onClick: (e) => {
                  (T(), o(i, `settings`, e));
                },
                children: [
                  f(`img`, { src: et, alt: ``, 'aria-hidden': `true` }),
                  f(`span`, { children: N(`Settings`) }),
                  f(`b`, { children: `›` }),
                ],
              }),
              f(`button`, {
                type: `button`,
                onClick: (e) => {
                  (T(), o(i, `help`, e));
                },
                children: [
                  f(P, {
                    children: [
                      f(`circle`, { cx: `12`, cy: `12`, r: `9` }),
                      f(`path`, { d: `M9 8a3 3 0 0 1 6 0c0 2-3 2-3 5m0 3h.01` }),
                    ],
                  }),
                  f(`span`, { children: N(`Help`) }),
                  f(`b`, { children: `›` }),
                ],
              }),
              f(`button`, {
                type: `button`,
                class: `new-feedback`,
                onClick: (e) => {
                  (T(), o(i, `feedback`, e));
                },
                children: [
                  f(P, {
                    children: [
                      f(`path`, { d: `M4 5h16v11H9l-5 4Z` }),
                      f(`path`, { d: `M8 9h8M8 12h5` }),
                    ],
                  }),
                  f(`span`, { children: N(`Feedback`) }),
                  f(`b`, { children: `›` }),
                ],
              }),
              r.value &&
                f(`button`, {
                  type: `button`,
                  class: `new-install`,
                  onClick: () => {
                    (T(), a(`menu`));
                  },
                  children: [
                    f(P, {
                      children: [
                        f(`path`, { d: `M12 4v11m-5-5 5 5 5-5` }),
                        f(`path`, { d: `M5 20h14` }),
                      ],
                    }),
                    f(`span`, { children: N(`Install app`) }),
                  ],
                }),
            ],
          }),
        ],
      }),
    ],
  });
}
var st = `.short-pad-list > :is(.gs-pad, .mobile-chord-edit, .short-chords-toggle), .new-toolbar .new-key-row, .new-toolbar-meta, .new-chord-types, .short-header, .new-guitar-zoom, .new-song-identity, .new-song-rhythm`;
function ct(e, t, n, r, i = 8) {
  let a = [n.bottom - t, ...r.map((e) => e.top - i - t)]
      .filter((e) => e >= n.top && e + t <= n.bottom)
      .sort((e, t) => t - e),
    o = [
      (n.left + n.right - e) / 2,
      ...r.flatMap((t) => [t.right + i, t.left - i - e]),
      n.left,
      n.right - e,
    ]
      .filter((t) => t >= n.left && t + e <= n.right)
      .sort(
        (t, r) =>
          Math.abs(t + e / 2 - (n.left + n.right) / 2) -
          Math.abs(r + e / 2 - (n.left + n.right) / 2),
      );
  for (let n of a)
    for (let a of o) {
      let o = { left: a, top: n, right: a + e, bottom: n + t };
      if (
        !r.some((e) =>
          ae(o, { left: e.left - i, top: e.top - i, right: e.right + i, bottom: e.bottom + i }),
        )
      )
        return { x: Math.round(a), y: Math.round(n) };
    }
  return null;
}
function lt({ deps: e }) {
  let { store: t } = e,
    n = u(null),
    r = t.recorderState.value !== `idle` || t.recordRequested.value,
    [i, a] = m(() => innerWidth > innerHeight),
    o = u(null);
  return (
    p(() => {
      if (!r) return;
      let e = () => {
        let e = n.current,
          t = document.querySelector(`.short-strum-zone`)?.getBoundingClientRect();
        if (!e || !t || !e.offsetWidth) return;
        let r = innerHeight > innerWidth;
        if (!r && !i) {
          a(!0);
          return;
        }
        let s = r
            ? { left: 8, right: innerWidth - 8, top: t.top, bottom: innerHeight - 8 }
            : {
                left: Math.max(8, t.left),
                right: Math.min(innerWidth - 8, t.right),
                top: 8,
                bottom: innerHeight - 8,
              },
          c = [...document.querySelectorAll(st)]
            .map((e) => e.getBoundingClientRect())
            .filter((e) => e.width > 0 && e.height > 0);
        if (r) {
          if ((i || (o.current = { w: e.offsetWidth, h: e.offsetHeight }), !o.current)) {
            a(!1);
            return;
          }
          let t = !ct(o.current.w, o.current.h, s, c);
          if (t !== i) {
            a(t);
            return;
          }
        }
        let l = ct(e.offsetWidth, e.offsetHeight, s, c) ?? {
          x: Math.round((innerWidth - e.offsetWidth) / 2),
          y: Math.round(innerHeight - e.offsetHeight - 8),
        };
        ((e.style.left = `${l.x}px`),
          (e.style.top = `${l.y}px`),
          e.setAttribute(`data-placed`, ``));
      };
      e();
      let t = setInterval(e, 500);
      return (
        addEventListener(`resize`, e),
        () => {
          (clearInterval(t), removeEventListener(`resize`, e));
        }
      );
    }, [r, i]),
    f(`div`, {
      ref: n,
      class: `new-rec-pill`,
      children: f(B, { deps: e, activeOnly: !0, brief: i }),
    })
  );
}
function ut(e, t) {
  let n = e.orientation,
    r = typeof n == `number` && Number.isFinite(n);
  if (!r && !e.matchMedia?.(`(pointer: coarse)`).matches) return !0;
  let i = e.screen?.orientation,
    a = i ? ((i.angle % 360) + 360) % 360 : 0,
    o =
      i &&
      (i.type.startsWith(`landscape`)
        ? a % 180 == 0
        : i.type.startsWith(`portrait`) && a % 180 == 90),
    s = r ? ((n % 360) + 360) % 360 : null,
    c = o
      ? s === 0
        ? `left`
        : s === 180
          ? `right`
          : null
      : s === 90
        ? `left`
        : s === 270
          ? `right`
          : null;
  if (r && (c === null) !== t) return !1;
  if (!i) return !0;
  if (i.type.startsWith(`portrait`)) return t;
  if (!i.type.startsWith(`landscape`)) return !0;
  if (t) return !1;
  let l = ft(i);
  return !r || l === c;
}
function dt(e) {
  let t = e.orientation;
  if (typeof t == `number` && Number.isFinite(t)) {
    let e = ((t % 360) + 360) % 360;
    if (e === 90) return `left`;
    if (e === 270) return `right`;
  }
  return ft(e.screen?.orientation);
}
function ft(e) {
  if (!e?.type.startsWith(`landscape`)) return null;
  let t = ((e.angle % 360) + 360) % 360;
  return t === 90 ? `left` : t === 270 || e.type === `landscape-secondary` ? `right` : `left`;
}
function pt(e, t) {
  let n = e.screen?.orientation;
  return (
    e.addEventListener(`orientationchange`, t),
    n?.addEventListener(`change`, t),
    () => {
      (e.removeEventListener(`orientationchange`, t), n?.removeEventListener(`change`, t));
    }
  );
}
function mt(e, t, n, r) {
  let i = !e && t === `right`,
    a = !e && t !== null ? i : r !== n,
    o = !r;
  return { neckRight: a, flipY: e ? n !== o : t === null ? r : (n !== a) !== o, rotatedRight: i };
}
var ht = [`top`, `right`, `bottom`, `left`],
  gt = {
    portrait: [`top`, `right`, `bottom`, `left`],
    left: [`left`, `top`, `right`, `bottom`],
    right: [`right`, `bottom`, `left`, `top`],
  },
  _t = `11px`;
function vt(e, t, n = !0, r = null) {
  let i = { top: `auto`, right: `auto`, bottom: `auto`, left: `auto` };
  return (
    ht.forEach((a, o) => {
      let s = e[a],
        c = gt[t][o];
      if (s === void 0) return;
      let l = `env(safe-area-inset-${c})`;
      n
        ? t === `portrait` && (c === `left` || c === `right`)
          ? (i[c] = `max(4px, ${l})`)
          : t === `portrait`
            ? (i[c] = `max(${s}, ${l})`)
            : c === `top` || c === `bottom`
              ? (i[c] = `4px`)
              : r === null
                ? (i[c] = `max(${s}, ${l})`)
                : c === r
                  ? (i[c] = `max(${s}, calc(${l} - ${_t}))`)
                  : (i[c] = `4px`)
        : (i[c] = s);
    }),
    i
  );
}
function yt(e, t, n, r) {
  let i = e ? `portrait` : (t ?? (n ? `right` : `left`)),
    a = r === `after` ? `right` : `left`,
    o = a === `left` ? `right` : `left`,
    s = gt[i][ht.indexOf(a)],
    c = gt[i][ht.indexOf(o)],
    l = gt[i][0],
    u = (n) => {
      let r = vt(n, i, !0, e ? null : t);
      return ht.map((e) => r[e]).join(` `);
    },
    d = { top: `auto`, right: `auto`, bottom: `auto`, left: `auto` },
    f = { top: `auto`, right: `auto`, bottom: `auto`, left: `auto` },
    p = { ...f };
  return (
    e ||
      ((d[c === `top` ? `top` : `bottom`] = `0px`),
      (d[l === `left` ? `left` : `right`] = `calc(100% + 6px)`),
      (f[s === `top` ? `top` : `bottom`] = `0px`),
      (p[s === `top` ? `top` : `bottom`] = `0px`),
      (p[l === `left` ? `left` : `right`] = `calc(100% + 6px)`),
      (f[l === `left` ? `left` : `right`] =
        `calc(100% + var(--new-chords-button-room, 0px) + var(--new-chord-toolbar-gap))`)),
    {
      rotation: i,
      toolsEdge: s,
      handEdge: c,
      startEdge: l,
      styles: {
        '--new-tools-inset': u({ top: `4px`, [a]: `8px` }),
        '--new-play-inset': u({ top: `4px`, [o]: `8px` }),
        '--new-logo-inset': u({ bottom: `6px`, right: `8px` }),
        '--new-zoom-inset': u({ bottom: `8px`, left: `8px` }),
        '--new-identity-inset': u({ top: `var(--new-identity-start)`, [a]: `8px` }),
        '--new-rhythm-inset': u({ top: `var(--new-rhythm-start)`, [o]: `8px` }),
        '--new-tools-list-inset': u({
          top: `var(--new-tools-list-start)`,
          [a]: `var(--new-pad-edge)`,
        }),
        '--new-hand-list-inset': u({
          top: `var(--new-hand-list-start)`,
          [o]: `var(--new-pad-edge)`,
        }),
        '--new-meta-inset': ht.map((e) => d[e]).join(` `),
        '--new-chord-types-inset': ht.map((e) => f[e]).join(` `),
        '--new-chords-meta-inset': ht.map((e) => p[e]).join(` `),
        '--new-key-direction': i === `left` ? `column-reverse` : `column`,
        '--new-more-order': i === `left` ? `-1` : `0`,
        '--new-list-direction': i === `right` ? `rtl` : `ltr`,
      },
    }
  );
}
var bt = [`data-short`, `data-short-portrait`, `data-short-song`];
function xt(e, t) {
  return { 'data-short': ``, 'data-short-portrait': String(e), 'data-short-song': t ? `` : null };
}
function St(e, t, n) {
  for (let [r, i] of Object.entries(xt(t, n)))
    e.getAttribute(r) !== i && (i === null ? e.removeAttribute(r) : e.setAttribute(r, i));
}
function Ct(e) {
  for (let t of bt) e.removeAttribute(t);
}
function wt(e, t) {
  return e < 24 || e > t - 24;
}
function Tt(e, t) {
  if (!e || t) return !1;
  if (e.closest(`.short-guitar`)) return !0;
  let n = e.closest(`.gs-pad`);
  if (!n) return !1;
  let r = n.closest(`.short-pad-list`);
  return !r || (r.scrollHeight <= r.clientHeight + 1 && r.scrollWidth <= r.clientWidth + 1);
}
function Et() {
  let e = (e) => {
    if (!e.cancelable) return;
    let t = e.changedTouches[0];
    t &&
      wt(t.clientX, window.innerWidth) &&
      Tt(
        e.target instanceof Element ? e.target : null,
        document.documentElement.hasAttribute(`data-mobile-reading`),
      ) &&
      e.preventDefault();
  };
  return (
    document.addEventListener(`touchstart`, e, { capture: !0, passive: !1 }),
    () => document.removeEventListener(`touchstart`, e, { capture: !0 })
  );
}
function Dt(e, t, n) {
  let r = e.boardEdges,
    i = r
      ? [0, 80].flatMap((e) => {
          let n = Math.max(0, Math.min(1, (e - t.x(t.nut)) / (t.x(t.end) - t.x(t.nut))));
          return [`top`, `bottom`].map((e) => t.y(r.nut[e] + (r.end[e] - r.nut[e]) * n));
        })
      : ((e) => [Math.min(...e) - 6, Math.max(...e) + 6])(
          t.geometry.strings.flatMap((e) =>
            [0, 80].map(
              (r) =>
                (e.nut.y +
                  ((e.bridge.y - e.nut.y) * (r / t.length - e.nut.x)) / (e.bridge.x - e.nut.x)) *
                n,
            ),
          ),
        );
  return Math.min(Math.min(...i) - 4, n - Math.max(...i) - 4);
}
function Ot(e, t, n) {
  let { minRoom: r } = Ge(t.breadth),
    i = (n) => Dt(e, W(e, { ...t, zoom: n }), t.breadth);
  if (i(n) >= r) return { maxZoom: n, crossOffset: 0 };
  let a = W(e, t).minZoom,
    o = n;
  for (let e = 0; e < 14; e++) {
    let e = (a + o) / 2;
    i(e) >= r ? (a = e) : (o = e);
  }
  return { maxZoom: a, crossOffset: 0 };
}
function kt(e, t, n, r, i = e.start) {
  if (e.start <= t[0] && e.stop >= t[1]) return e.start;
  let a = (e) => e.filter((e) => typeof e == `number` && e > 0).map((e) => e + r),
    o = a([...(n?.shown ?? n?.frets ?? []), ...(n?.reach?.slice(0, 2) ?? [])]),
    s = [...o, ...a(n?.frets ?? [])],
    c = s.length && Math.max(...s) - Math.min(...s) + 1 <= e.count ? s : o,
    l = c.length ? Math.min(...c) : i,
    u = c.length ? Math.max(...c) : l,
    d = l < i ? l : u >= i + e.count ? u - e.count + 1 : i;
  return Math.max(1, Math.min(d, e.geometry.frets.length - e.count));
}
function At(e, t, n, r) {
  let i = Math.max(1, n[0] - 1),
    a = W(e, { ...t, start: i, zoom: r }).minZoom;
  for (let o = r; o > a; o = Math.round((o - 0.01) * 100) / 100) {
    let r = W(e, { ...t, start: i, zoom: o });
    if (r.start <= n[0] && r.stop >= n[1]) return { start: r.start, zoom: o };
  }
  return { start: W(e, { ...t, start: i, zoom: a }).start, zoom: a };
}
var jt = e(null),
  Mt = null,
  Nt = () => (Mt ??= Pt());
async function Pt() {
  try {
    let e = await n(
      () => import(`./mobileShortSong-BpETjja5.js`),
      __vite__mapDeps([
        0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24,
        25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36,
      ]),
    );
    return ((jt.value = e), e);
  } catch {
    return ((Mt = null), null);
  }
}
var Ft = 1.1,
  It = null;
function Lt({ deps: e, onReady: t }) {
  let { store: n } = e,
    r = u(null),
    a = u(null),
    o = u(null),
    s = u(null),
    g = u(null),
    _ = u(null),
    v = u(null),
    [b, x] = m(!1),
    [S, C] = m(null),
    [w, T] = m(() => ({
      width: innerWidth,
      height: innerHeight,
      portrait: innerHeight > innerWidth,
      turn: dt(window),
    })),
    E = w.portrait,
    D = E ? w.height : w.width,
    O = E ? w.width : w.height,
    A = n.leftHanded.value,
    { neckRight: j, flipY: P } = mt(E, w.turn, A, !0),
    F = `original`,
    [I, ne] = m(1),
    ie = `before`,
    [ae, z] = m(null),
    [B, oe] = m(!0);
  (p(() => {
    g.current = document.querySelector(`.new-speed-more .new-more-trigger`);
  }, []),
    te(g, _, ae !== null),
    p(() => {
      v.current && i(v.current);
    }, [ae !== null]));
  let [V, se] = m(null),
    [ue, de] = m({ value: 1, fit: !1 }),
    H = n.progression.value !== null && n.sessionSong.value?.song ? n.sessionSong.value : null,
    U = jt.value,
    fe = !!H && !U;
  d(() => {
    H && Nt();
  }, [!!H]);
  let G = k(n),
    me = c(
      () =>
        H && U && n.instrument.value !== `bass`
          ? (It && U.newSongFretRangeOfBars(H, G, ...It)) || U.newSongFretRange(H, G)
          : null,
      [H, U, G, n.instrument.value],
    ),
    K = c(
      () =>
        S && me
          ? At(S, { length: D, breadth: O, start: 1, count: 0, mode: F, focusNeck: !0 }, me, Ft)
          : null,
      [S, me, D, O, 0, F],
    ),
    he = n.progression.value;
  d(() => {
    he !== null && oe(!0);
  }, [he]);
  let ge = B && K ? K.start : I,
    ve = u(null),
    [ye, be] = m(null),
    xe = K ? (ye?.song === H && ye?.guitar === S ? ye : { value: K.zoom / Ft, fit: !1 }) : ue,
    Se = (e) => {
      K ? be({ ...e, song: H, guitar: S }) : de(e);
    },
    Ce = c(
      () =>
        S ? W(S, { length: D, breadth: O, start: ge, count: 0, mode: F, focusNeck: !0 }) : null,
      [S, D, O, ge, 0, F],
    ),
    q = O <= 440 ? 1.3 : 1.4,
    we = c(
      () =>
        !E && S
          ? Ot(S, { length: D, breadth: O, start: ge, count: 0, mode: F, focusNeck: !0 }, q * Ft)
          : null,
      [S, E, D, O, ge, 0, F, q],
    ),
    Te = we ? we.maxZoom / Ft : q,
    J = we?.crossOffset ?? 0,
    Y = (Ce?.minZoom ?? 0.2) / Ft,
    Ee = c(() => pe(Y, Te), [Y, Te]),
    X = xe.fit ? Y : Math.max(Y, Math.min(xe.value, Te)),
    De = X * Ft,
    Z = n.activeChord.value,
    Oe = c(() => {
      if (!S || !K || !me || !B) return ge;
      let e = W(S, {
          length: D,
          breadth: O,
          start: ge,
          count: 0,
          mode: F,
          zoom: De,
          focusNeck: !0,
        }),
        t = ve.current?.song === H && ve.current.guitar === S ? ve.current.start : e.start;
      return kt(e, me, Z, G, t);
    }, [S, K, me, B, ge, D, O, 0, F, De, H, Z, G]);
  p(() => {
    ve.current = { song: H, guitar: S, start: Oe };
  }, [H, S, Oe]);
  let ke = u(() => {});
  ke.current = (e) => {
    let { value: t, fit: n } = _e(e, Ft, Y, Te);
    (xe.value !== t || xe.fit !== n) && Se({ value: t, fit: n });
  };
  let Q =
    V?.length === D &&
    V.breadth === O &&
    V.zoom === De &&
    V.crossOffset === J &&
    V.geometry.image.webp === S?.image.webp
      ? V
      : null;
  (d(() => {
    Q && !fe && requestAnimationFrame(() => t?.());
  }, [Q !== null && !fe]),
    d(() => {}, [0, I]));
  let Ae = (e) => {
      let t = X,
        n = e > 0 ? (Ee.find((e) => e > t + 1e-6) ?? Te) : (Ee.findLast((e) => e < t - 1e-6) ?? Y);
      Se({ value: n, fit: n <= Y + 1e-4 });
    },
    je = n.instrument.value,
    Me = re(n) === `electric-hb` ? `humbucker` : `single`,
    $ = c(() => yt(E, w.turn, j, ie), [E, w.turn, j, ie]);
  p(() => {
    let e = document.documentElement;
    for (let [t, n] of Object.entries($.styles)) e.style.setProperty(t, n);
    return (
      e.style.setProperty(`--new-chord-size`, `${E ? We(O, !0) : Ge(O).pad}px`),
      () => {
        for (let t of Object.keys($.styles)) e.style.removeProperty(t);
        e.style.removeProperty(`--new-chord-size`);
      }
    );
  }, [$, E, O]);
  let Ne = n.progression.value !== null && !!n.sessionSong.value?.song;
  St(document.documentElement, E, Ne);
  let Pe = () => {
    z(null);
  };
  (d(() => Xe(n), [n]),
    d(() => {
      if (!b) return;
      let e = (e) => {
        o.current?.contains(e.target) || x(!1);
      };
      return (
        document.addEventListener(`pointerdown`, e, !0),
        () => document.removeEventListener(`pointerdown`, e, !0)
      );
    }, [b]),
    p(() => {
      b && o.current?.querySelector(`button:not(:disabled)`)?.focus({ preventScroll: !0 });
    }, [b]));
  let Ie = () => {
    (x(!1), requestAnimationFrame(() => s.current?.focus({ preventScroll: !0 })));
  };
  (p(() => {
    if (!Q || !S) return;
    let e = Q.x(S.soundHole?.x ?? S.strumZone.x0) - 18;
    return (
      document.documentElement.style.setProperty(`--short-neck-room`, `${Math.max(160, e)}px`),
      () => {
        (document.documentElement.style.removeProperty(`--short-neck-room`),
          document.documentElement.style.removeProperty(`--new-landscape-upper-room`),
          document.documentElement.style.removeProperty(`--new-landscape-lower-room`));
      }
    );
  }, [Q, S]),
    p(() => {
      if (!Q || !r.current) return;
      let e = Q.geometry.strings.map((e) => {
          let t = E ? 150 : 80,
            n =
              (e.nut.y + ((e.bridge.y - e.nut.y) * (t / D - e.nut.x)) / (e.bridge.x - e.nut.x)) * O;
          return (E ? !P : P) ? O - n : n;
        }),
        t = S?.boardEdges,
        n = t
          ? [0, E ? 120 : 80].flatMap((e) => {
              let n = Math.max(0, Math.min(1, (e - Q.x(Q.nut)) / (Q.x(Q.end) - Q.x(Q.nut))));
              return [`top`, `bottom`].map((e) => {
                let r = Q.y(t.nut[e] + (t.end[e] - t.nut[e]) * n);
                return (E ? !P : P) ? O - r : r;
              });
            })
          : [Math.min(...e) - 6, Math.max(...e) + 6],
        i = Math.min(...n) - 4,
        a = O - Math.max(...n) - 4;
      if (S && Q.wholeGuitar) {
        let e = y(S);
        Q.x(e.x0) < 80 &&
          Q.x(e.x1) > 0 &&
          n.push(
            ...[e.y0, e.y1].map((e) => {
              let t = Q.y(e);
              return (E ? !P : P) ? O - t : t;
            }),
          );
      }
      let o = Math.min(...n) - 4,
        s = O - Math.max(...n) - 4,
        c = document.documentElement;
      c.style.setProperty(`--new-neck-width`, `${Math.max(...e) - Math.min(...e) + 8}px`);
      let l = t
          ? [t.nut, t.end].flatMap((e) =>
              [e.top, e.bottom].map((e) => {
                let t = Q.y(e);
                return (E ? !P : P) ? O - t : t;
              }),
            )
          : n,
        u = $.handEdge === `left` || $.handEdge === `top` ? Math.min(...l) : O - Math.max(...l);
      c.style.setProperty(`--new-pattern-room`, `${u}px`);
      let d = (e) =>
          $.toolsEdge === `left` || $.toolsEdge === `top` ? Math.min(...e) : O - Math.max(...e),
        f = (e) =>
          [e.top, e.bottom].map((e) => {
            let t = Q.y(e);
            return (E ? !P : P) ? O - t : t;
          });
      (t &&
        (c.style.setProperty(`--new-identity-room-nut`, `${d(f(t.nut))}px`),
        c.style.setProperty(`--new-identity-room-end`, `${d(f(t.end))}px`),
        c.style.setProperty(`--new-identity-end-along`, `${Q.x(Q.end)}px`),
        c.style.setProperty(`--new-identity-nut-along`, `${Q.x(Q.nut)}px`)),
        c.style.setProperty(`--new-identity-room`, `${d(l)}px`),
        c.style.setProperty(`--new-landscape-upper-room`, `${o}px`),
        c.style.setProperty(`--new-landscape-lower-room`, `${s}px`),
        E || c.style.setProperty(`--new-chord-size`, `${Ke(Math.min(i, a), O)}px`));
      let p = [
          { element: document.querySelector(`.new-toolbar--left`), edge: $.toolsEdge },
          { element: document.querySelector(`.new-toolbar--right`), edge: $.handEdge },
        ],
        m = E && O < 350,
        h =
          E && S && t && X < 1
            ? (() => {
                let e = W(S, {
                    length: D,
                    breadth: O,
                    start: Q.start,
                    count: 0,
                    mode: F,
                    zoom: Ft,
                    focusNeck: !0,
                  }),
                  n = [0, 120].flatMap((n) => {
                    let r = Math.max(0, Math.min(1, (n - e.x(e.nut)) / (e.x(e.end) - e.x(e.nut))));
                    return [`top`, `bottom`].map((n) => e.y(t.nut[n] + (t.end[n] - t.nut[n]) * r));
                  });
                return Math.min(Math.min(...n) - 4, O - Math.max(...n) - 4);
              })()
            : 1 / 0,
        g = (e) => Math.min(e, h),
        _ = qe(g(Math.min(i, a)) - (E ? 4 : 0), E, m, O);
      for (let { element: e, edge: t } of p) {
        let n = qe(g(t === `top` || t === `left` ? i : a) - (E ? 4 : 0), E, m, O);
        (e?.style.setProperty(`--new-toolbar-width`, `${E ? n.width : _.width}px`),
          e?.style.setProperty(`--new-key-height`, `${_.height}px`),
          e?.style.setProperty(`--new-key-columns`, `${n.columns}`));
      }
      return () => {
        (c.style.removeProperty(`--new-neck-width`), c.style.removeProperty(`--new-pattern-room`));
        for (let e of [
          `--new-identity-room`,
          `--new-identity-room-nut`,
          `--new-identity-room-end`,
          `--new-identity-end-along`,
          `--new-identity-nut-along`,
        ])
          c.style.removeProperty(e);
        for (let { element: e } of p)
          for (let t of [`--new-toolbar-width`, `--new-key-height`, `--new-key-columns`])
            e?.style.removeProperty(t);
      };
    }, [Q, S, E, O, D, P, $.toolsEdge, $.handEdge, X, 0, F]),
    d(() => {
      let e = (e) => {
        e.key === `Escape` && (z(null), x(!1));
      };
      return (
        window.addEventListener(`keydown`, e),
        () => window.removeEventListener(`keydown`, e)
      );
    }, []),
    d(() => {
      let e = !0;
      return (
        M(je, Me).then((t) => {
          e && C(t);
        }),
        () => {
          e = !1;
        }
      );
    }, [je, Me]),
    p(() => {
      if (!r.current) return;
      let t = 0,
        n = 0,
        i = () => {
          t = 0;
          let e = r.current?.clientWidth ?? 0,
            a = r.current?.clientHeight ?? 0;
          if (e < 1 || a < 1) return;
          let o = r.current?.parentElement,
            s = o ? o.clientHeight > o.clientWidth : a > e;
          if (ut(window, s)) n = 0;
          else if (((n ||= performance.now()), performance.now() - n < 250)) {
            t = requestAnimationFrame(i);
            return;
          }
          let c = dt(window);
          T((t) =>
            t.width === e && t.height === a && t.portrait === s && t.turn === c
              ? t
              : { width: e, height: a, portrait: s, turn: c },
          );
        },
        o = () => {
          t ||= requestAnimationFrame(i);
        };
      ((a.current = new Fe(r.current, e, se, o, (e) => ke.current(e))),
        window.addEventListener(`resize`, o));
      let s = pt(window, o);
      return (
        i(),
        () => {
          (cancelAnimationFrame(t),
            a.current?.destroy(),
            window.removeEventListener(`resize`, o),
            s());
        }
      );
    }, []),
    p(() => {
      S &&
        a.current?.update(S, {
          start: Oe,
          count: 0,
          mode: F,
          portrait: E,
          neckRight: j,
          flipY: P,
          zoom: De,
          crossOffset: J,
          focusNeck: !0,
          nutThickness: Math.max(7, Math.min(10, O * 0.022)),
        });
    }, [S, Oe, 0, F, E, j, P, G, De, J, D, O]),
    d(() => {
      if (K || !B || !Z || !Q || Q.wholeGuitar) return;
      let e = Z.frets.filter((e) => typeof e == `number` && e > 0).map((e) => e + G);
      if (!e.length) return;
      let t = Math.min(...e),
        n = Math.max(...e);
      t < Q.start ? ne(t) : n > Q.stop && ne(Math.max(1, n - Q.count + 1));
    }, [K, Z, G, B, Q?.count, F]));
  let Le = (e) => {
    (oe(!1),
      ne(Math.max(1, Math.min((S?.frets.length ?? 21) - (Q?.count ?? 8), (Q?.start ?? I) + e))));
  };
  return f(`section`, {
    class: `short-experiment`,
    'data-portrait': E,
    'data-side': ie,
    'data-neck-right': j,
    'data-landscape-turn': $.rotation === `portrait` ? void 0 : $.rotation,
    'data-song': Ne || void 0,
    children: [
      f(ce, { store: n }),
      f(le, { deps: e }),
      f(ee, { store: n, onOpen: Pe }),
      f(`div`, {
        class: `short-workspace`,
        children: [
          f(`div`, {
            class: `short-guitar`,
            ref: r,
            'aria-label': `Guitar: tap a fret or swipe the strings`,
          }),
          f(L, { store: n }),
          f(lt, { deps: e }),
          f(`p`, {
            class: `short-chord-status`,
            children: Z
              ? N(`{chord} chord, low E to high e: {frets}`, {
                  chord: Z.name,
                  frets: Z.frets.map((e) => (e == null ? `x` : e === 0 ? `o` : e)).join(` `),
                })
              : N(`Choose a chord`),
          }),
          f(ot, { deps: e, portrait: E, onFrets: () => z(`frets`) }),
          U &&
            f(U.NewSongRails, {
              store: n,
              portrait: E,
              toolsEdge: $.toolsEdge,
              startEdge: $.startEdge,
              neckEnd: Q?.x(Q.end) ?? Ce?.x(Ce.end),
            }),
          f(`div`, {
            class: `new-guitar-zoom`,
            ref: o,
            'data-horizontal': E,
            'data-expanded': b,
            role: `group`,
            'aria-label': N(`Zoom`),
            onKeyDown: (e) => {
              e.key === `Escape` && Ie();
            },
            style: { visibility: Q ? `visible` : `hidden` },
            children: b
              ? f(l, {
                  children: [
                    f(`button`, {
                      type: `button`,
                      'aria-label': N(`Zoom in`),
                      disabled: X >= Te,
                      onClick: () => Ae(0.1),
                      children: f(`svg`, {
                        viewBox: `0 0 24 24`,
                        'aria-hidden': `true`,
                        children: f(`path`, { d: `M6 12h12M12 6v12` }),
                      }),
                    }),
                    f(`button`, {
                      type: `button`,
                      class: `new-zoom-value`,
                      'aria-label': N(`Collapse zoom controls`),
                      onClick: Ie,
                      children: f(`output`, {
                        'aria-live': `polite`,
                        children: [Math.round(X * 100), `%`],
                      }),
                    }),
                    f(`button`, {
                      type: `button`,
                      'aria-label': N(`Zoom out`),
                      disabled: X <= Y + 1e-4,
                      onClick: () => Ae(-0.1),
                      children: f(`svg`, {
                        viewBox: `0 0 24 24`,
                        'aria-hidden': `true`,
                        children: f(`path`, { d: `M6 12h12` }),
                      }),
                    }),
                  ],
                })
              : f(`button`, {
                  type: `button`,
                  class: `new-zoom-toggle`,
                  ref: s,
                  'aria-label': N(`Zoom controls`),
                  'aria-expanded': `false`,
                  onClick: () => x(!0),
                  children: f(`svg`, {
                    viewBox: `0 0 24 24`,
                    fill: `none`,
                    stroke: `currentColor`,
                    'stroke-width': `1.8`,
                    'stroke-linecap': `round`,
                    'aria-hidden': `true`,
                    children: [
                      f(`circle`, { cx: `10`, cy: `10`, r: `6.5` }),
                      f(`path`, { d: `m15 15 5 5` }),
                    ],
                  }),
                }),
          }),
          ae &&
            h(
              f(`div`, {
                ref: v,
                class: `new-utility-layer`,
                children: [
                  f(`button`, {
                    type: `button`,
                    class: `short-dismiss`,
                    'aria-label': `Dismiss menu`,
                    onClick: Pe,
                  }),
                  ae === `frets` &&
                    f(`section`, {
                      ref: _,
                      class: `short-popover`,
                      role: `dialog`,
                      'aria-label': `Fret position`,
                      children: [
                        f(`header`, {
                          children: [
                            f(`strong`, { children: `Fret position` }),
                            f(`button`, {
                              type: `button`,
                              'aria-label': `Close fret menu`,
                              onClick: () => z(null),
                              children: `×`,
                            }),
                          ],
                        }),
                        f(`div`, {
                          class: `short-window`,
                          children: [
                            f(`button`, {
                              type: `button`,
                              'aria-label': `Lower fret window`,
                              disabled: !Q || Q.start <= 1,
                              onClick: () => Le(-1),
                              children: `−`,
                            }),
                            f(`output`, {
                              'aria-live': `polite`,
                              children: Q
                                ? `${Q.visible[0] ?? Q.start}–${Q.visible.at(-1) ?? Q.stop}`
                                : `…`,
                            }),
                            f(`button`, {
                              type: `button`,
                              'aria-label': `Higher fret window`,
                              disabled: !Q || Q.stop >= (S?.frets.length ?? 21) - 1,
                              onClick: () => Le(1),
                              children: `+`,
                            }),
                          ],
                        }),
                        f(`input`, {
                          'aria-label': `First visible fret`,
                          type: `range`,
                          min: `1`,
                          max: Math.max(1, (S?.frets.length ?? 21) - (Q?.count ?? 8)),
                          value: Q?.start ?? I,
                          onInput: (e) => {
                            (oe(!1), ne(Number(e.currentTarget.value)));
                          },
                        }),
                        f(R, {
                          id: `new-fret-follow`,
                          label: `Follow chord position`,
                          help: ``,
                          checked: B,
                          onChange: oe,
                        }),
                      ],
                    }),
                ],
              }),
              document.body,
            ),
        ],
      }),
    ],
  });
}
function Rt(e) {
  (document.documentElement.setAttribute(`data-mobile-short-test`, ``),
    (document.documentElement.dataset.mobileLayout = `new`),
    (location.pathname.startsWith(`/songs/`) || e.store.progression.peek() !== null) && Nt());
  let t = document.createElement(`div`);
  ((t.id = `mobile-short-root`), document.body.append(t), i(t));
  let n = Et(),
    r,
    a = new Promise((e) => {
      r = e;
    });
  return (
    g(f(Lt, { deps: e, onReady: () => r() }), t),
    {
      ready: a,
      dispose: () => {
        (r(),
          n(),
          g(null, t),
          t.remove(),
          document.documentElement.removeAttribute(`data-mobile-short-test`),
          Ct(document.documentElement),
          delete document.documentElement.dataset.mobileLayout);
      },
    }
  );
}
export { Rt as mountMobileShort, We as t };
