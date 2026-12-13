import './audio-CMaXBdLq.js';
import { K as e, at as t } from './main-BBPtJzU8.js';
import { a as n, i as r, n as i, o as a, r as o, t as s } from './post-wrap-BAdkcQg7.js';
import { t as c } from './off-shape-fingers-BJ3QR04N.js';
import { n as l, r as u } from './string-image-BMVGmF-q.js';
function d(e, t, n, r, i, a, o, s) {
  (e.save(), e.translate(t, n), e.rotate(r));
  let c = a,
    l = i,
    u = (t, n, r, i, a) => {
      (e.beginPath(),
        e.moveTo(t + a, n),
        e.lineTo(t + r - a, n),
        e.quadraticCurveTo(t + r, n, t + r, n + a),
        e.lineTo(t + r, n + i - a),
        e.quadraticCurveTo(t + r, n + i, t + r - a, n + i),
        e.lineTo(t + a, n + i),
        e.quadraticCurveTo(t, n + i, t, n + i - a),
        e.lineTo(t, n + a),
        e.quadraticCurveTo(t, n, t + a, n),
        e.closePath());
    };
  (u(-c * 0.04, -c * 0.39, l + c * 0.16, c * 1.02, c * 0.26),
    (e.fillStyle = `#00000040`),
    e.fill(),
    u(0, -c * 0.52, l, c * 1.04, c * 0.24),
    (e.fillStyle = `#191c1b`),
    e.fill(),
    u(c * 0.035, -c * 0.47, l - c * 0.07, c * 0.94, c * 0.15));
  let d = e.createLinearGradient(0, -c * 0.47, 0, c * 0.47);
  for (let [e, t] of [
    [0, `#818e95`],
    [0.055, `#c6d1d6`],
    [0.19, `#edf2f3`],
    [0.5, `#e5ecee`],
    [0.81, `#d4dfe3`],
    [0.95, `#aebcc3`],
    [1, `#738188`],
  ])
    d.addColorStop(e, t);
  ((e.fillStyle = d), e.fill(), (e.strokeStyle = `#657177`), (e.lineWidth = c * 0.025), e.stroke());
  let f = e.createLinearGradient(0, 0, l, 0);
  if (
    (f.addColorStop(0, `#ffffff32`),
    f.addColorStop(0.35, `#ffffff00`),
    f.addColorStop(1, `#32444d18`),
    (e.fillStyle = f),
    e.fill(),
    e.beginPath(),
    e.moveTo(c * 0.2, -c * 0.4),
    e.lineTo(l - c * 0.2, -c * 0.4),
    (e.strokeStyle = `#ffffff80`),
    (e.lineWidth = c * 0.022),
    e.stroke(),
    e.translate(l * 0.54, 0),
    s)
  ) {
    let t = Math.cos(r) * s.scaleX,
      n = Math.sin(r) * s.scaleY;
    (Math.cos(-s.angle) * t - Math.sin(-s.angle) * n < 0 && e.rotate(Math.PI),
      s.scaleX * s.scaleY < 0 && e.scale(1, -1));
  } else (r > Math.PI / 2 || r < -Math.PI / 2) && e.rotate(Math.PI);
  ((e.font = `500 ${c * 0.36}px Arial, sans-serif`),
    (e.textAlign = `center`),
    (e.textBaseline = `middle`),
    (e.fillStyle = `#ffffff65`),
    e.fillText(`Capo ${o}`, 0, c * 0.025, l * 0.64),
    (e.fillStyle = `#46505a`),
    e.fillText(`Capo ${o}`, 0, 0, l * 0.64),
    e.restore());
}
var f = [`#f49b75`, `#e5bf63`, `#9ed674`, `#62cbbb`, `#72baff`, `#bf9ce8`];
function p(e, t, n) {
  let r = n - e.startAt;
  return r < 0 ||
    r >= 100 ||
    t <= 0 ||
    (e.dampAt !== void 0 && e.dampAt >= e.startAt && n >= e.dampAt)
    ? 0
    : 1;
}
var m = 1.5;
function h(e, t = !1) {
  return t ? 3 : m + 0.5 * Math.max(0, Math.min(1, ((Number.isFinite(e) ? e : 0) - 0.7) / 0.3));
}
function g(e) {
  return Number.isFinite(e) ? Math.max(0, Math.min(6, e)) : m;
}
var _ = 0.5;
function v(e) {
  return Number.isFinite(e) ? Math.max(_, Math.min(6, e)) : 2;
}
function y(e) {
  return Number.isFinite(e) ? Math.max(0, Math.min(4, e)) : 2;
}
var b = 0.3,
  x = 0.8,
  S = 0.155,
  C = 1.9,
  w = 0.025,
  ee = 0.7,
  te = 0.55,
  T = 0.5,
  ne = 0.6,
  re = 4,
  E = 2.5 / Math.log(1e3),
  D = { acoustic: 6 };
function O(e) {
  return Math.min(10, D[e] ?? 10);
}
var ie = [
  { dtMs: 0, alpha: 1 },
  { dtMs: 4, alpha: 0.12 },
  { dtMs: 8, alpha: 0.04 },
];
function k(e, t = 0, n = 1) {
  let r = v(n),
    i = 6 + 0.8 * e;
  return t <= 0 ? i * r : Math.max(i, Math.min(12, i * 2 ** (t / 24))) * r;
}
function A(e, t) {
  let n = Math.max(1, t) / 4,
    r = 0.6 * n;
  return e <= r ? e : r + (n - r) * (1 - Math.exp(-(e - r) / (n - r)));
}
function j(e) {
  let t = (e - 22) / 8;
  return t <= 0 ? 1 : t >= 1 ? 0 : 1 - t * t * (3 - 2 * t);
}
function ae(e, t, n = 60) {
  let r = Math.min(0.95, Math.max(0.05, e)),
    i = [];
  for (let e = 1; e <= 4; e++) {
    let a = e > 1 && t !== void 0 ? j(e * t * Math.max(1, 60 / n)) : 1;
    i.push((Math.sin(e * Math.PI * r) / (e * e)) * a);
  }
  let a = i.reduce((e, t) => e + Math.abs(t), 0) || 1;
  return i.map((e) => e / a);
}
function M(e, t, n, r, i = 0) {
  let a = 0,
    o = 0;
  for (let s = 1; s <= n.length; s++) {
    let c = n[s - 1],
      l = s > 1 ? c * Math.exp(-((s - 1) * t) / b) : c;
    ((o += Math.abs(l)),
      (a += l * Math.sin(s * Math.PI * e) * Math.cos(2 * Math.PI * s * (r * t + i))));
  }
  return o <= 0 ? a : (a / o) * x;
}
var N = 0.045,
  oe = 0.03;
function P(e) {
  let t = Math.max(0, Math.min(1, e));
  return t * t * (3 - 2 * t);
}
function se(e) {
  return P(e / N);
}
function ce(e, t, n, r, i, a = 1, o = 1, s = 0) {
  if (t <= 0 || e <= 0 || e >= 1) return 0;
  let c = Math.max(0.05, Math.min(0.95, n)),
    l = (e <= c ? e / c : (1 - e) / (1 - c)) * o;
  if (t < 0.045) return a * l * se(t);
  let u = t - N,
    d = P(u / oe),
    f = M(e, u, r, i, s);
  return a * (l * Math.cos(2 * Math.PI * (i * u + s)) * (1 - d) + f * d);
}
function F(e, t) {
  if (e.dampAt === void 0 || t <= e.dampAt || e.dampAt < e.startAt) return 1;
  let n = Math.max(0.005, e.dampTauSec ?? 0.05);
  return Math.exp(-(t - e.dampAt) / 1e3 / n);
}
function le(e, t) {
  if (t < e.startAt) return 0;
  let n = Math.max(0.01, Math.min(ee, e.tauSec));
  return Math.exp(-(t - e.startAt) / 1e3 / n) * F(e, t);
}
function ue(e, t) {
  if (t < e.startAt) return 0;
  let n = Math.max(0.005, e.tauSec * E);
  return Math.exp(-(t - e.startAt) / 1e3 / n) * F(e, t);
}
function de(e, t) {
  let n = (t - e.startAt) / 1e3,
    r = Math.min(10, e.maxSec ?? 10);
  if (n < 0 || n >= r) return 0;
  let i = ue(e, t);
  if (i <= 0) return 0;
  let a = (20 * Math.log10(i)) / -50;
  if (a >= 1) return 0;
  let o = Math.min(1, (r - n) / 2);
  return (1 - a * a) * o;
}
function I(e, t) {
  let n = de(e, t);
  if (n <= 0) return 0;
  let r = Math.max(0, (t - e.startAt) / 1e3 - N),
    i = Math.max(0.005, e.tauSec * E);
  return n * Math.exp(-r / (i * re)) * F(e, t);
}
function fe(e, t = 1) {
  return Math.max(0, Math.min(e * T, te * t));
}
function pe(e, t, n, r, i = 1) {
  let a = Math.min(n, r),
    o = (n - a) * le(e, t) + a * de(e, t),
    s = P(((t - e.startAt) / 1e3 - N) / oe),
    c = a * ne * I(e, t) * y(i);
  return o * (1 - s) + c * s;
}
function me(e, t, n = 1) {
  let r = Math.min(S * t, C * n);
  return Math.max(0, Math.min(1, e)) * Math.max(0, r);
}
function L(e, t) {
  let n = 1 - e;
  return n <= 0.001 ? 0.5 : Math.min(0.95, Math.max(0.05, (t - e) / n));
}
function he(e, t, n, r, i) {
  return r <= 0 || i >= n + r ? t : i <= n ? e : e + ((t - e) * (i - n)) / r;
}
var R = 0.03,
  ge = 0.6,
  z = 0.35,
  B = 140,
  V = 280,
  H = 40,
  _e = 140,
  ve = 70,
  ye = 80,
  U = 5e3;
function be(e) {
  return e.at + Math.max(e.ms, _e);
}
function xe(e, t) {
  let n = e.slide;
  if (!n) return e.fret;
  let r = Math.max(n.ms, _e),
    i = Math.min(n.hold, r * 0.3);
  if (t <= n.at + i) return n.from;
  if (t >= n.at + r) return n.to;
  let a = (t - n.at - i) / (r - i);
  return n.from + (n.to - n.from) * a * a * (3 - 2 * a);
}
var Se = 0.0015,
  Ce = 60,
  we = 0.25,
  Te = 0.08,
  Ee = 120,
  De = 40;
function W() {
  return performance.timeOrigin + performance.now();
}
function G(e, t) {
  if (t <= 0) return 0;
  let n = e.frets[t];
  return n === void 0 ? 1 - 2 ** (-t / 12) : n;
}
var Oe = 80,
  ke = 400,
  Ae = 10;
function je(e, t) {
  let n = (e, t) =>
      (e ?? []).length === (t ?? []).length && (e ?? []).every((e, n) => e === (t ?? [])[n]),
    r = e.barre ?? null,
    i = t.barre ?? null;
  return (
    n(e.frets, t.frets) &&
    n(e.fingers, t.fingers) &&
    n(e.light, t.light) &&
    !!e.picked == !!t.picked &&
    (r === i || (!!r && !!i && r.fret === i.fret && r.from === i.from && r.to === i.to))
  );
}
function K(e, t, n = []) {
  if (!e) return null;
  let r = (r) => {
      let i = t[r];
      return i != null && (i < e.fret || (!!n[r] && i !== e.fret));
    },
    { from: i, to: a } = e;
  for (; i <= a && r(i);) i++;
  for (; a >= i && r(a);) a--;
  for (let e = i + 1; e < a; e++) if (r(e)) return null;
  return i < a ? { ...e, from: i, to: a } : null;
}
function Me(e, t) {
  for (let n = e.from; n <= e.to; n++) {
    let r = t[n];
    if (r == null || r === e.fret) return n;
  }
  return e.from;
}
var q = 300,
  J = 40;
function Y(e) {
  return e < 0 || e >= 300 ? 0 : e <= J ? 1 : 1 - (e - J) / 260;
}
function Ne(e, t) {
  let n = e.struck ? 0 : Y(t - e.env.startAt),
    r = e.slide?.land;
  return r === void 0 ? n : Math.max(n, Y(t - r));
}
var Pe = `rgba(238, 230, 212, 0.46)`,
  Fe = `#cbd0d3`,
  X = [0, -1.7, 1.7, 2, -2.2, -0.7],
  Ie = class {
    canvas;
    geometry;
    dpr;
    reducedMotion;
    theme;
    now;
    displayDpr;
    onWires;
    ctx;
    coilPicture = null;
    markReady = null;
    ready = new Promise((e) => {
      this.markReady = e;
    });
    wirePoints = [];
    voices = [];
    queued = [];
    carry = [];
    lifted = [];
    bends = [];
    glide = [];
    vibratos = [];
    bendShift = [];
    bendQueue = [];
    vibQueue = [];
    ends = [];
    positions = [];
    shapesOn = !1;
    shapes = [];
    chord = null;
    inner = [];
    chordAt = -1 / 0;
    hand = Object.assign(new c(), { together: Ae });
    solo = [];
    own = [];
    capo = 0;
    running = !1;
    frameHz = 165;
    lastFrameAt = 0;
    scheduled = !1;
    pickStretch;
    vibrationSpeed = 2;
    vibrationSize = 2;
    muteFrom = 0;
    muteUntil = 0;
    chordAlpha = 1;
    deadFrom = [0, 0, 0, 0, 0, 0];
    touched = [!1, !1, !1, !1, !1, !1];
    deadUntil = [0, 0, 0, 0, 0, 0];
    pressedAt = [
      -0xe8d4a51000, -0xe8d4a51000, -0xe8d4a51000, -0xe8d4a51000, -0xe8d4a51000, -0xe8d4a51000,
    ];
    drawAt = 0;
    raf;
    constructor(e, t, n, r, i, a, o, s = W, c = i, l = () => {}, u = null) {
      ((this.canvas = e),
        (this.geometry = t),
        (this.dpr = i),
        (this.reducedMotion = a),
        (this.theme = o),
        (this.now = s),
        (this.displayDpr = c),
        (this.onWires = l));
      let d = e.getContext(`2d`);
      if (!d) throw Error(`2D canvas not available`);
      ((this.ctx = d),
        (this.raf =
          typeof requestAnimationFrame == `function`
            ? (e) =>
                void requestAnimationFrame((t) =>
                  e(this.now === W ? performance.timeOrigin + t : this.now()),
                )
            : (e) => void setTimeout(() => e(this.now()), 16)),
        this.resize(n, r, i, u),
        typeof requestAnimationFrame == `function` && setTimeout(() => this.calibrate(), 0));
    }
    calibrate(e = 20, t = 0, n = []) {
      typeof requestAnimationFrame == `function` &&
        requestAnimationFrame((r) => {
          if ((t && n.push(r - t), e > 0)) return this.calibrate(e - 1, r, n);
          n.sort((e, t) => e - t);
          let i = n[n.length >> 1];
          (i && i > 4 && i < 100 && (this.frameHz = 1e3 / i), this.warmShaders());
        });
    }
    warmShaders() {
      if (typeof OffscreenCanvas != `function`) return;
      let e = this.ctx;
      try {
        let e = new OffscreenCanvas(256, 256),
          t = e.getContext(`2d`);
        if (!t) return;
        this.ctx = t;
        for (let e of [1, 0.5]) ((t.globalAlpha = e), this.playedRing(128, 128, 20 * this.dpr));
        t.globalAlpha = 1;
        let n = [
          [
            { x: 40, y: 60 },
            { x: 128, y: 70 },
            { x: 216, y: 60 },
          ],
        ];
        for (let e of [1, 0.5])
          this.paintCoil(t, {
            turns: n,
            width: 4 * this.dpr,
            x: 128,
            y: 64,
            radius: 24,
            gold: !1,
            alpha: e,
          });
        e.transferToImageBitmap().close();
      } catch {
      } finally {
        this.ctx = e;
      }
    }
    handle(t) {
      switch (t.type) {
        case `vibrationSize`:
          ((this.vibrationSize = y(t.amount)), this.requestDraw());
          break;
        case `vibrationSpeed`: {
          this.vibrationSpeed = v(t.amount);
          let e = this.now(),
            n = (t, n) => {
              let r = A(k(n, t.fret, this.vibrationSpeed), t.frameHz),
                i = Math.max(0, (e - t.env.startAt) / 1e3 - N);
              ((t.phaseOffset += (t.fVis - r) * i),
                (t.fVis = r),
                (t.weights = ae(t.pluck, r, t.frameHz)));
            };
          (this.voices.forEach((e, t) => {
            e && n(e, t);
          }),
            this.queued.forEach((e, t) => e.forEach((e) => n(e, t))),
            this.requestDraw());
          break;
        }
        case `pickStretch`:
          ((this.pickStretch = g(t.amount)), this.requestDraw());
          break;
        case `voice`:
          this.onVoice(t.event);
          break;
        case `frets`: {
          let n = t.frets ? t : null,
            r = !!n && !!this.chord && je(this.chord, n);
          if (!r) {
            this.carry = [];
            let e = n?.full;
            (e &&
              this.voices.forEach((t, r) => {
                let i = e[r];
                t &&
                  i != null &&
                  i > 0 &&
                  t.fret - this.capo === i &&
                  n.frets[r] !== i &&
                  (this.carry[r] = t.env.startAt);
              }),
              n?.frets &&
                n.frets.every((e) => e === null || e <= 0) &&
                this.voices.forEach((e, t) => {
                  e &&
                    e.fret > this.capo &&
                    e.env.dampAt === void 0 &&
                    this.carry[t] === void 0 &&
                    (this.carry[t] = e.env.startAt);
                }));
          }
          if (
            ((this.chord = n), (this.inner = t.frets && !t.picked ? e(t.frets, t.fingers) : []), !r)
          ) {
            let e = this.now(),
              t = n?.at;
            ((this.chordAt = t !== void 0 && t < e && e - t < ke ? t : e),
              (this.lifted = this.lifted.map((e) => (e && e.at >= this.chordAt ? e : void 0))));
          }
          (this.hand.chord(n?.frets, n?.reach, r, r ? void 0 : this.chordAt - Ae),
            this.requestDraw());
          break;
        }
        case `finger`:
          if (((this.solo[t.string] = t.fret), t.fret !== null)) {
            let e = this.queued[t.string],
              n = e?.length ? e[e.length - 1] : this.voices[t.string];
            this.own[t.string] = n ? n.env.startAt : null;
          }
          this.requestDraw();
          break;
        case `resize`:
          ((this.displayDpr = t.displayDpr ?? t.dpr),
            this.resize(t.width, t.height, t.dpr, t.view ?? null));
          break;
        case `geometry`:
          (this.setGeometry(t.geometry), this.requestDraw());
          break;
        case `layout`:
          (this.setGeometry(t.geometry),
            (this.theme = { ...this.theme, fingerTextTurn: t.fingerTextTurn }),
            (this.displayDpr = t.displayDpr ?? t.dpr),
            this.resize(t.width, t.height, t.dpr, null, !1),
            this.draw(this.now()));
          break;
        case `capo`:
          ((this.capo = Math.max(0, Math.round(t.fret) || 0)), this.requestDraw());
          break;
        case `preview`:
          ((this.preview = t.strings ? new Set(t.strings) : null), this.requestDraw());
          break;
        case `regrip`:
          ((this.lifted = []),
            this.hand.chord(this.chord?.frets, this.chord?.reach, !1),
            this.requestDraw());
      }
    }
    preview = null;
    fullW = 1;
    fullH = 1;
    ox = 0;
    oy = 0;
    setGeometry(e) {
      (e.strings.length !== this.geometry.strings.length &&
        ((this.voices = []),
        (this.queued = []),
        (this.bends = []),
        (this.bendShift = []),
        (this.bendQueue = []),
        (this.vibQueue = []),
        (this.ends = []),
        (this.positions = []),
        (this.hand.position = null),
        (this.vibratos = []),
        (this.solo = []),
        (this.own = [])),
        (this.geometry = e));
    }
    resize(e, t, n, r = null, i = !0) {
      ((this.dpr = n),
        (this.fullW = Math.max(1, Math.round(e * n))),
        (this.fullH = Math.max(1, Math.round(t * n))),
        (this.ox = r ? Math.round(r.x * n) : 0),
        (this.oy = r ? Math.round(r.y * n) : 0));
      let a = r ? Math.max(1, Math.round(r.w * n)) : this.fullW,
        o = r ? Math.max(1, Math.round(r.h * n)) : this.fullH;
      ((i || this.canvas.width !== a) && (this.canvas.width = a),
        (i || this.canvas.height !== o) && (this.canvas.height = o),
        i && this.requestDraw());
    }
    onVoice(e) {
      if (e.type === `shape`) {
        if (e.hold) {
          let t = this.shapes.filter((t) => t.at <= e.at && e.at < t.until + Q).pop();
          ((this.shapes = t ? [{ ...t, until: 1 / 0, held: !0 }] : []), this.requestDraw());
          return;
        }
        this.shapesOn = e.places.length > 0;
        let t = this.shapes[this.shapes.length - 1],
          n =
            !!t &&
            t.index === e.index &&
            t.places.length === e.places.length &&
            e.places.every((e) => t.places.some((t) => t.s === e.s && t.f === e.f && t.k === e.k));
        if (t && n && t.until >= e.at - Le && t.at < e.at) {
          let n = [
            ...t.notes,
            ...e.notes.filter(
              (e) => !t.notes.some((t) => t.s === e.s && t.f === e.f && Math.abs(t.at - e.at) < 5),
            ),
          ].sort((e, t) => e.at - t.at);
          this.shapes[this.shapes.length - 1] = {
            ...t,
            notes: n,
            until: t.held ? e.until : Math.max(t.until, e.until),
            held: !1,
          };
        } else
          ((this.shapes = this.shapes.map((t) =>
            t.until > e.at && t.at < e.at ? { ...t, until: e.at, held: !1 } : t,
          )),
            this.shapes.push({
              index: e.index,
              places: e.places,
              notes: e.notes,
              at: e.at,
              until: e.until,
            }));
        this.startLoop();
        return;
      }
      if (e.type === `position`) {
        ((this.positions = this.positions.filter((t) => t.at <= e.at)),
          this.positions.push({ fret: e.fret, at: e.at }),
          this.positions.length > 1 && this.positions.sort((e, t) => e.at - t.at),
          this.startLoop());
        return;
      }
      let t = e.type === `start` && e.fretMute === !0;
      if (t) {
        this.fretMute(e.at);
        for (let t = 0; t < this.deadFrom.length; t++)
          Math.abs(e.at - this.pressedAt[t]) <= H ||
            (e.at > this.deadUntil[t] && (this.deadFrom[t] = e.at),
            (this.deadUntil[t] = Math.max(this.deadUntil[t], e.at + V)));
      }
      let n = e.type === `start` && e.touch === !0 && !t;
      if (e.type === `chuck` || e.type === `swing` || (e.type === `start` && e.chuck && !t)) return;
      if (
        (e.type === `start` &&
          !e.lift &&
          !t &&
          !n &&
          !e.chuck &&
          ((this.pressedAt[e.string] = e.at),
          e.at - this.deadFrom[e.string] >= -40 &&
            e.at < this.deadUntil[e.string] &&
            (this.deadUntil[e.string] = e.at)),
        e.type === `cancel`)
      ) {
        this.cancelAfter(e.at, e.timeConstantSec, e.strings);
        return;
      }
      let r = e.string;
      if (e.type === `start`) {
        let i = this.geometry,
          a = i.strings[r],
          o = i.pickX ?? (i.strumZone.x0 + i.strumZone.x1) / 2,
          s = a ? (o - a.nut.x) / (a.bridge.x - a.nut.x || 1) : 0.8,
          c = e.fret + this.capo,
          l = L(G(i, c), s),
          u = A(k(r, c, this.vibrationSpeed), this.frameHz),
          d = {
            env: {
              startAt: e.at,
              tauSec: t ? Math.min(e.decaySec, R) : e.decaySec,
              maxSec: O(i.id),
            },
            velocity: e.velocity,
            weights: ae(l, u, this.frameHz),
            pluck: l,
            direction: e.direction,
            pickStretch: h(e.velocity, e.fingers),
            fret: c,
            fVis: u,
            frameHz: this.frameHz,
            phaseOffset: 0,
            ...(e.lift ? { lift: !0 } : {}),
            ...(n ? { touch: !0 } : {}),
            ...(e.direction && !e.plucked ? { struck: !0 } : {}),
            ...(e.finger ? { finger: e.finger } : {}),
          };
        !t && this.solo[r] !== null && this.solo[r] !== void 0 && (this.own[r] = e.at);
        let f = (this.queued[r] ??= []),
          p = this.bends[r];
        p && p.at < e.at && (p.cut === void 0 || e.at < p.cut) && (p.cut = e.at);
        let m = this.vibratos[r];
        if (
          (m && m.at < e.at && (m.cut === void 0 || e.at < m.cut) && (m.cut = e.at),
          (this.voices[r] || f.some((t) => t.env.startAt < e.at)) && e.at > this.now())
        ) {
          let t = f.filter((t) => t.env.startAt < e.at);
          (t.push(d),
            (this.queued[r] = t),
            t.length - 1 < f.length &&
              (this.ends[r] = (this.ends[r] ?? []).filter((t) => t <= e.at)));
        } else ((this.voices[r] = d), (this.queued[r] = f.filter((t) => t.env.startAt > e.at)));
        this.addEnd(r, e.at);
      } else if (e.type === `damp`) {
        let t =
          [...(this.queued[r] ?? [])].reverse().find((t) => t.env.startAt < e.at) ?? this.voices[r];
        (t &&
          (t.env.dampAt === void 0 || e.at < t.env.dampAt) &&
          ((t.env.dampAt = e.at), (t.env.dampTauSec = e.timeConstantSec)),
          t && e.letGo && (this.lifted[r] = { at: e.at, fret: t.slide ? t.slide.to : t.fret }));
        let n = this.bends[r];
        n && n.at < e.at && (n.cut === void 0 || e.at < n.cut) && (n.cut = e.at);
        let i = this.vibratos[r];
        (i && i.at < e.at && (i.cut === void 0 || e.at < i.cut) && (i.cut = e.at),
          this.addEnd(r, e.at));
      } else if (e.type === `slide`) {
        let t = this.queued[r] ?? [],
          n = this.voices[r];
        for (let r = t.length - 1; r >= 0; r--)
          if (t[r].env.startAt <= e.at + Z) {
            n = t[r];
            break;
          }
        if (n) {
          let t = Math.abs(n.env.startAt - e.at) <= Z,
            r = t ? e.from + this.capo : (n.slide?.finger ?? n.fret);
          n.slide = {
            from: e.from + this.capo,
            to: e.to + this.capo,
            at: e.handAt ?? e.at,
            hold: e.holdMs,
            ms: Math.max(1, e.ms),
            finger: r,
            ...(t ? {} : { land: be({ at: e.handAt ?? e.at, ms: Math.max(1, e.ms) }) }),
          };
        }
      } else if (e.type === `bend`) {
        let t = (this.bendQueue[r] ??= []);
        (t.push({ to: e.semitones, at: e.at, ms: e.glideMs }),
          t.length > 1 && t.sort((e, t) => e.at - t.at));
      } else if (e.type === `vibrato`) {
        let t = Math.max(this.now(), e.at),
          n = e.on
            ? {
                at: t,
                ...(e.hz === void 0 ? {} : { hz: e.hz }),
                ...(e.cents === void 0 ? {} : { cents: e.cents }),
                ...(e.centred ? { centred: !0 } : {}),
              }
            : null,
          i = (this.vibQueue[r] ??= []);
        (i.push({ at: t, vib: n }), i.length > 1 && i.sort((e, t) => e.at - t.at));
      }
      this.startLoop();
    }
    addEnd(e, t) {
      let n = this.now() - U,
        r = (this.ends[e] ??= []).filter((e) => e >= n),
        i = r.length;
      for (; i > 0 && r[i - 1] > t;) i--;
      (r[i - 1] !== t && r.splice(i, 0, t), (this.ends[e] = r));
    }
    endAfter(e, t) {
      return this.ends[e]?.find((e) => e > t);
    }
    cancelAfter(e, t, n) {
      ((this.shapes = this.shapes
        .filter((t) => t.at <= e)
        .map((t) => (t.until > e && !t.held ? { ...t, until: e } : t))),
        (this.lifted = this.lifted.map((t) => (t && t.at > e ? void 0 : t))));
      for (let t = 0; t < this.deadFrom.length; t++)
        (this.deadFrom[t] > e && (this.deadFrom[t] = this.deadUntil[t] = 0),
          this.pressedAt[t] > e && (this.pressedAt[t] = -0xe8d4a51000));
      this.positions = this.positions.filter((t) => t.at <= e);
      for (let r of n) {
        ((this.queued[r] = []),
          (this.bendQueue[r] = (this.bendQueue[r] ?? []).filter((t) => t.at <= e)),
          (this.vibQueue[r] = (this.vibQueue[r] ?? []).filter((t) => t.at <= e)),
          (this.ends[r] = (this.ends[r] ?? []).filter((t) => t <= e)),
          this.addEnd(r, e));
        let n = this.bends[r];
        n && n.at < e && (n.cut === void 0 || e < n.cut) && (n.cut = e);
        let i = this.vibratos[r];
        i && i.at < e && (i.cut === void 0 || e < i.cut) && (i.cut = e);
        let a = this.voices[r];
        if (a) {
          if (a.env.startAt > e) {
            this.voices[r] = null;
            continue;
          }
          (a.env.dampAt === void 0 || a.env.dampAt > e) &&
            ((a.env.dampAt = e), (a.env.dampTauSec = t));
        }
      }
      this.startLoop();
    }
    fretMute(e) {
      if ((e > this.muteUntil && (this.muteFrom = e), e + B <= this.muteUntil)) return;
      this.muteUntil = e + B;
      let t = this.now();
      (setTimeout(() => this.requestDraw(), Math.max(0, e - t)),
        setTimeout(() => this.requestDraw(), Math.max(0, this.muteUntil - t) + 1),
        setTimeout(() => this.requestDraw(), Math.max(0, e + V - t) + 1));
    }
    requestDraw() {
      this.running ||
        this.scheduled ||
        ((this.scheduled = !0),
        this.raf((e) => {
          ((this.scheduled = !1), this.running || this.draw(e));
        }));
    }
    startLoop() {
      this.running || ((this.running = !0), (this.lastFrameAt = 0), this.raf(this.frame));
    }
    frame = (e) => {
      let t = e - this.lastFrameAt;
      ((this.lastFrameAt = e),
        t > 4 && t < 100 && (this.frameHz += (1e3 / t - this.frameHz) * 0.05),
        this.draw(e) ? this.raf(this.frame) : (this.running = !1));
    };
    draw(e) {
      this.markReady &&= (this.markReady(), null);
      let { ctx: t, canvas: i, geometry: s } = this,
        c = this.fullW,
        d = this.fullH;
      (t.setTransform(1, 0, 0, 1, -this.ox, -this.oy),
        t.clearRect(this.ox, this.oy, i.width, i.height));
      let m = s.strings.length;
      if (m < 2) return !1;
      let h = this.spacingPx(),
        g = w * this.dpr,
        _ = c / s.image.width,
        v = !1,
        y = [],
        b = [],
        x = [],
        S = [],
        C = [];
      this.glide.length = 0;
      let ee = [],
        te = [];
      this.drawBridgePins(_);
      for (let i = 0; i < m; i++) {
        let w = s.strings[i],
          T = this.queued[i];
        for (; T?.length && T[0].env.startAt <= e;) this.voices[i] = T.shift();
        T?.length && (v = !0);
        let ne = this.voices[i],
          re = !!ne && ne.env.startAt >= this.chordAt - Oe && ne.env.startAt <= e,
          E =
            this.chord?.frets?.length === m && this.chord.frets[i] === null && !re
              ? this.inner[i]
                ? 0.4
                : 0.17
              : 1,
          D = w.nut.x * c,
          O = w.nut.y * d,
          k = w.bridge.x * c,
          A = w.bridge.y * d,
          j = s.id === `acoustic`,
          ae = j ? 0.6 : this.nylon ? 0.48 : w.wound ? 0.65 : 0.8,
          M = Math.max(ae * this.dpr, w.gaugePx * _ + (j || this.nylon ? 0 : 0.12 * this.dpr)),
          N = j ? 0.08 : this.nylon ? 0.07 : 0.16,
          oe = (j || this.nylon ? 0.3 : 0.7) * this.dpr,
          P = this.voices[i] ?? null,
          ce = P ? p(P.env, P.velocity, e) : 0,
          F = Math.max(ce, this.preview?.has(i) ? ge : 0),
          le = i >= m / 2 ? s.strings[0] : s.strings[m - 1],
          ue = Math.sign(le.nut.y - w.nut.y) || (i >= m / 2 ? -1 : 1),
          I = this.bendQueue[i];
        for (; I?.length && I[0].at <= e;) {
          let e = I.shift(),
            t = this.bends[i],
            n = t && (t.cut === void 0 || e.at < t.cut) ? he(t.from, t.to, t.at, t.ms, e.at) : 0,
            r = this.endAfter(i, e.at);
          this.bends[i] = {
            from: n,
            to: e.to,
            at: e.at,
            ms: e.ms,
            ...(r === void 0 ? {} : { cut: r }),
          };
        }
        I?.length && (v = !0);
        let L = this.bends[i],
          R = 0;
        if (
          (L &&
            L.cut !== void 0 &&
            e >= L.cut &&
            ((L = { from: he(L.from, L.to, L.at, L.ms, L.cut), to: 0, at: L.cut, ms: Ce }),
            (this.bends[i] = L)),
          L)
        ) {
          let t = he(L.from, L.to, L.at, L.ms, e);
          (e < L.at + L.ms && (v = !0),
            Math.abs(t) < 0.001 && L.to === 0 && e >= L.at + L.ms && (this.bends[i] = null),
            (R = t * we * h * ue));
        }
        let z = this.vibQueue[i];
        for (; z?.length && z[0].at <= e;) {
          let { vib: e } = z.shift(),
            t = e ? this.endAfter(i, e.at) : void 0;
          this.vibratos[i] = e && t !== void 0 ? { ...e, cut: t } : e;
        }
        z?.length && (v = !0);
        let B = this.vibratos[i];
        if (B && B.cut !== void 0 && e >= B.cut) this.vibratos[i] = null;
        else if (B && this.voices[i] && e >= B.at) {
          if (B.hz !== void 0 && B.cents !== void 0) {
            let t = Math.sin(((e - B.at) / 1e3) * B.hz * 2 * Math.PI),
              n = B.centred ? t / 2 : (t + 1) / 2,
              r = Math.min(1, (e - B.at) / Ee);
            R += n * r * B.cents * Se * h * ue;
          } else R += Math.sin(((e - B.at) / 1e3) * 6 * 2 * Math.PI) * Te * h * ue;
          v = !0;
        }
        let V = P ? xe(P, e) : (this.solo[i] ?? 0) + this.capo,
          H = Math.round(V),
          _e = !!P?.slide && e < be(P.slide) + ve;
        _e && (v = !0);
        let U = Math.floor(V),
          De = G(s, U) + (G(s, U + 1) - G(s, U)) * (V - U),
          W = D + (k - D) * De,
          ke = O + (A - O) * De + R;
        this.bendShift[i] = R;
        let je = 0,
          K = 0,
          Me = P && P.velocity > 0 ? de(P.env, e) : 0;
        P &&
          ((je = me(P.velocity, h, this.dpr)),
          (K = pe(P.env, e, je, fe(je, this.dpr), this.vibrationSize)),
          P.env.startAt > e || Me > 0 || F > 0 ? (v = !0) : (this.voices[i] = null));
        let q = P !== null && Me > 0,
          J = P !== null && P.env.startAt >= this.chordAt - Oe;
        q && !J && this.carry[i] === P.env.startAt && (x[i] = !0);
        let Y = this.lifted[i];
        Y && P && P.env.startAt > Y.at && P.env.startAt <= e
          ? (this.lifted[i] = void 0)
          : Y && Y.at <= e + Ae && (S[i] = Y.fret);
        let Ne =
          (!!Y && S[i] !== void 0 && P !== null && P.env.startAt <= Y.at) ||
          (P !== null &&
            P.env.dampAt !== void 0 &&
            P.env.dampAt >= P.env.startAt &&
            P.env.dampAt <= e);
        ((y[i] = q && !Ne && this.chord && !P.lift && (J || x[i]) ? H : null),
          (C[i] = y[i] !== null && !!P?.slide),
          (this.touched[i] = y[i] !== null && !!P?.touch),
          y[i] !== null && P && !this.mine(i)
            ? this.touched[i] ||
              b.push({
                s: i,
                f: this.fingerFret(i, P),
                at: P.env.startAt,
                ...(P.finger ? { k: P.finger } : {}),
                ...(P.slide
                  ? {
                      cur: Math.max(0, H - this.capo),
                      slideFrom: Math.max(0, P.slide.from - this.capo),
                    }
                  : {}),
              })
            : q &&
                !Ne &&
                !P.lift &&
                this.chord?.frets?.[i] === 0 &&
                P.fret === this.capo &&
                !this.mine(i)
              ? b.push({ s: i, f: 0, at: P.env.startAt })
              : q &&
                !Ne &&
                !P.lift &&
                !J &&
                !this.mine(i) &&
                (this.chord?.frets?.[i] ?? 0) > 0 &&
                H - this.capo === this.chord.frets[i] &&
                b.push({ s: i, f: H - this.capo, at: P.env.startAt }),
          _e && y[i] !== null && (this.glide[i] = { fret: H, pos: V, tail: xe(P, e - ve) }));
        let X = P && P.env.startAt > e ? P : T?.[0];
        y[i] === null &&
          X?.slide &&
          this.chord &&
          !this.mine(i) &&
          e >= this.chordAt &&
          Math.abs(X.env.startAt - this.chordAt) <= ye &&
          !b.some((e) => e.s === i) &&
          ((y[i] = X.slide.from),
          (C[i] = !0),
          b.push({
            s: i,
            f: this.fingerFret(i, X),
            at: X.env.startAt,
            ...(X.finger ? { k: X.finger } : {}),
          }),
          (v = !0));
        let Ie = P ? Math.max(0, (e - P.env.startAt) / 1e3) : 0,
          Z = q && K >= g && !this.reducedMotion ? P.weights : null,
          Le = P ? P.fVis : 0,
          Q = s.strings[0],
          Re = s.strings[m - 1],
          ze = Re.bridge.y + Re.nut.y >= Q.bridge.y + Q.nut.y ? 1 : -1,
          Be = P?.direction ? (P.direction === `down` ? ze : -ze) : 1,
          $ = [];
        if (
          (w.bridgePin &&
            ($.push([k, A, w.bridgePin.x * c, w.bridgePin.y * d]),
            this.nylon && this.drawTie(w, _, E)),
          w.tuner)
        ) {
          (t.save(), (t.lineCap = `round`), (t.lineJoin = `round`));
          let e = w.tuner.x * c,
            l = w.tuner.y * d,
            u = this.nutExit(i, _),
            f = s.neckCrop
              ? void 0
              : s.id === `bass`
                ? r(i)
                : s.id === `electric` && s.artVariant !== `humbucker`
                  ? n(i)
                  : void 0,
            p = f ? this.bassHeadPoint(f) : void 0;
          if (this.nylon) ({ x: e, y: l } = this.drawRollerWrap(i, w.wound ? Fe : Pe, M, _, E));
          else {
            let t = s.artVariant === `humbucker` ? 11 : o[s.id];
            if (t) {
              let n = s.strings.reduce((e, t) => e + (t.tuner?.y ?? t.nut.y), 0) / s.strings.length,
                r =
                  s.id === `acoustic` || s.artVariant === `humbucker`
                    ? Math.sign(n - w.tuner.y) || 1
                    : Math.sign(s.strings[s.strings.length - 1].nut.y - s.strings[0].nut.y) || -1,
                i = a(
                  { x: e, y: l },
                  p ?? u ?? { x: D, y: O },
                  t * _,
                  r,
                  s.id === `bass` ? M : void 0,
                );
              (s.id === `acoustic` &&
                i.turns.length &&
                te.push({
                  turns: i.turns,
                  width: i.width,
                  x: e,
                  y: l,
                  radius: t * _,
                  gold: j && w.wound,
                  alpha: E,
                }),
                ({ x: e, y: l } = i.contact));
            }
          }
          ($.push([e, l, ...(p ? [p.x, p.y] : []), ...(u ? [u.x, u.y] : []), D, O]), t.restore());
        }
        let Ve =
          Z && K >= 0.6 * this.dpr
            ? ie
                .filter((e) => e.dtMs > 0)
                .map(
                  (e) => (
                    this.path(
                      D,
                      O,
                      W,
                      ke,
                      k,
                      A,
                      Z,
                      Le,
                      Math.max(0, Ie - e.dtMs / 1e3),
                      K,
                      P?.pluck,
                      Be,
                      P?.phaseOffset,
                      P?.pickStretch,
                    ),
                    { alpha: e.alpha, run: this.wirePoints.flatMap((e) => [e.x, e.y]) }
                  ),
                )
            : [];
        (this.path(D, O, W, ke, k, A, Z, Le, Ie, K, P?.pluck, Be, P?.phaseOffset, P?.pickStretch),
          $.push(this.wirePoints.flatMap((e) => [e.x, e.y])));
        let He = Z ? Math.min(1, K / (0.5 * this.dpr)) * se(Ie) : 0,
          Ue = l(M);
        ee.push({
          kind: w.wound ? (j ? `bronze` : `silver`) : this.nylon ? `nylon` : `steel`,
          width: M,
          opacity: E,
          runs: $,
          ghosts: Ve,
          motion: He,
          coils: w.wound ? u(Ue / this.dpr) : 0,
          pitch: Ue,
          rest: [D, O, k, A],
          shadow: { alpha: N, lift: oe },
          highlight:
            F > 0
              ? {
                  color: f[i % f.length],
                  alpha: F,
                  width: Math.max(M, 1.5 * this.dpr),
                  glowWidth: M + 3 * this.dpr,
                  run: $[$.length - 1].slice(2),
                }
              : void 0,
        });
      }
      return (
        this.drawCoils(te),
        (t.globalAlpha = 1),
        !s.neckCrop &&
          s.strings.some((e) => e.tuner) &&
          (s.id === `bass` && this.drawBassHeadHardware(_),
          s.id === `electric` && s.artVariant !== `humbucker` && this.drawElectricStringGuide(_)),
        this.drawCapo(h),
        (this.chordAlpha = 1),
        (this.drawAt = e),
        this.drawShapes(e, h, b) && (v = !0),
        (t.globalAlpha = this.chordAlpha),
        this.drawChord(h, y, b, x, S, C),
        (t.globalAlpha = 1),
        (this.chordAlpha = 1),
        this.drawSolo(h),
        this.onWires(
          {
            w: c,
            h: d,
            dpr: this.dpr,
            strings: ee,
            nut: this.nutShape(_) ?? void 0,
            ...(this.ox || this.oy ? { offset: [this.ox, this.oy] } : {}),
          },
          this.ctx,
        ),
        v
      );
    }
    paintCoil(e, t) {
      ((e.lineCap = `round`), (e.lineJoin = `round`));
      for (let n of t.turns) {
        (e.beginPath(), e.moveTo(n[0].x, n[0].y));
        for (let t of n.slice(1)) e.lineTo(t.x, t.y);
        ((e.globalAlpha = t.alpha * 0.7),
          (e.strokeStyle = `#211910`),
          (e.lineWidth = t.width * 1.7),
          e.stroke());
        let r = e.createLinearGradient(t.x, t.y - t.radius, t.x, t.y + t.radius);
        (r.addColorStop(0, t.gold ? `#e6bb68` : `#b6b8b6`),
          r.addColorStop(0.28, t.gold ? `#fff0bb` : `#ffffff`),
          r.addColorStop(0.55, t.gold ? `#9e6e2b` : `#707b83`),
          r.addColorStop(0.82, t.gold ? `#e7b963` : `#e2e7e8`),
          r.addColorStop(1, t.gold ? `#865622` : `#737c81`),
          (e.globalAlpha = t.alpha),
          (e.strokeStyle = r),
          (e.lineWidth = t.width),
          e.stroke());
      }
    }
    drawCoils(e) {
      if (!e.length) return;
      let t = this.ctx,
        n = () => {
          t.save();
          for (let n of e) this.paintCoil(t, n);
          t.restore();
        };
      if (typeof OffscreenCanvas != `function`) return n();
      let r = 1 / 0,
        i = 1 / 0,
        a = -1 / 0,
        o = -1 / 0,
        s = 0;
      for (let t of e) {
        let e = t.width * 0.85 + 2;
        for (let n of t.turns)
          for (let t of n)
            ((r = Math.min(r, t.x - e)),
              (a = Math.max(a, t.x + e)),
              (i = Math.min(i, t.y - e)),
              (o = Math.max(o, t.y + e)),
              (s = (Math.imul(s, 31) + Math.round(t.x * 64)) | 0),
              (s = (Math.imul(s, 31) + Math.round(t.y * 64)) | 0));
        for (let e of [t.x, t.y, t.radius, t.width, t.alpha * 1e3, +!!t.gold])
          s = (Math.imul(s, 31) + Math.round(e * 64)) | 0;
      }
      let c = Math.floor(r - this.ox),
        l = Math.floor(i - this.oy),
        u = Math.ceil(a - this.ox) - c,
        d = Math.ceil(o - this.oy) - l;
      if (
        !(u > 0 && d > 0) ||
        c >= this.canvas.width ||
        l >= this.canvas.height ||
        c + u <= 0 ||
        l + d <= 0
      )
        return;
      let f = [s, c, l, u, d, this.ox, this.oy].join(`:`),
        p = this.coilPicture;
      if (!p || p.key !== f) {
        let t = p?.canvas ?? new OffscreenCanvas(u, d);
        ((t.width = u), (t.height = d));
        let r = t.getContext(`2d`);
        if (!r) return n();
        r.setTransform(1, 0, 0, 1, -(c + this.ox), -(l + this.oy));
        for (let t of e) this.paintCoil(r, t);
        p = this.coilPicture = { key: f, canvas: t };
      }
      (t.save(),
        (t.globalAlpha = 1),
        t.setTransform(1, 0, 0, 1, 0, 0),
        t.drawImage(p.canvas, c, l),
        t.restore());
    }
    bassHeadPoint(e) {
      let t = this.geometry,
        n = t.strings[0].bridge.x < t.strings[0].nut.x,
        r = t.strings[0].nut.y < t.strings[t.strings.length - 1].nut.y;
      return {
        x: (n ? 1 - e.x / 2400 : e.x / 2400) * this.fullW,
        y: (r ? 1 - e.y / 800 : e.y / 800) * this.fullH,
      };
    }
    drawElectricStringGuide(e) {
      let t = this.ctx,
        { x: n, y: r } = this.bassHeadPoint(i);
      (t.save(),
        (t.globalAlpha = 1),
        (t.fillStyle = `#41484a`),
        t.fillRect(n - 4 * e, r - 11 * e, 9 * e, 23 * e));
      let a = t.createLinearGradient(n - 4 * e, r, n + 4 * e, r);
      (a.addColorStop(0, `#b7bfbd`),
        a.addColorStop(0.3, `#f9faf0`),
        a.addColorStop(0.6, `#848f94`),
        a.addColorStop(1, `#cbd0ca`),
        (t.fillStyle = a),
        t.fillRect(n - 4 * e, r - 11 * e, 8 * e, 22 * e),
        t.beginPath(),
        t.ellipse(n, r, 4 * e, 4 * e, 0, 0, Math.PI * 2),
        (t.fillStyle = `#d4d9d4`),
        t.fill(),
        (t.strokeStyle = `#697477`),
        (t.lineWidth = 0.7 * e),
        t.stroke(),
        t.beginPath(),
        t.moveTo(n - 2 * e, r),
        t.lineTo(n + 2 * e, r),
        (t.strokeStyle = `#41494c`),
        (t.lineWidth = 1 * e),
        t.stroke(),
        t.restore());
    }
    drawBassHeadHardware(e) {
      let t = this.ctx,
        n = (n, r, i, a, o = !1) => {
          (t.beginPath(),
            t.ellipse(n + e * 0.5, r + e, i, a, 0, 0, Math.PI * 2),
            (t.fillStyle = `#42494a`),
            t.fill());
          let s = t.createLinearGradient(n - i, r - a, n + i, r + a);
          for (let [e, t] of [
            [0, `#747c7c`],
            [0.23, `#f9faf2`],
            [0.42, `#bcc3c2`],
            [0.58, `#626d72`],
            [0.77, `#f1f3ed`],
            [1, `#929b9b`],
          ])
            s.addColorStop(e, t);
          (t.beginPath(),
            t.ellipse(n, r, i, a, 0, 0, Math.PI * 2),
            (t.fillStyle = s),
            t.fill(),
            (t.lineWidth = 0.7 * e),
            (t.strokeStyle = `#e4e6dc`),
            t.stroke(),
            t.beginPath(),
            t.moveTo(n - i * (o ? 0.2 : 0.96), r + (o ? a * 0.13 : 0)),
            t.lineTo(n + i * (o ? 0.2 : 0.96), r - (o ? a * 0.13 : 0)),
            (t.lineCap = `butt`),
            (t.strokeStyle = o ? `#40494c` : `#252d31`),
            (t.lineWidth = (o ? 1.2 : 2.9) * e),
            t.stroke(),
            o ||
              (t.beginPath(),
              t.moveTo(n - i * 0.94, r + 1.55 * e),
              t.lineTo(n + i * 0.94, r + 1.55 * e),
              (t.strokeStyle = `#f6f8ee`),
              (t.lineWidth = 0.65 * e),
              t.stroke()));
        };
      (t.save(), (t.globalAlpha = 1));
      for (let t of this.geometry.strings)
        t.tuner && n(t.tuner.x * this.fullW, t.tuner.y * this.fullH, 8 * e, 9.2 * e);
      let r = this.bassHeadPoint(s);
      (n(r.x, r.y, s.radius * e, s.radius * 0.88 * e, !0), t.restore());
    }
    drawBridgePins(e) {
      let t = this.geometry;
      if (
        t.id !== `acoustic` ||
        !t.image.webp.includes(`acoustic-detail-v2`) ||
        t.hardware?.bridgePinsBaked
      )
        return;
      let n = t.strings.filter((e) => e.bridgePin);
      if (n.length !== 6) return;
      let r = this.ctx,
        i = this.fullW,
        a = this.fullH,
        o = Math.sign(n[0].bridge.x - n[0].nut.x) || 1,
        s = n[0].bridgePin.x * i + o * 6 * e,
        c = ((n[0].nut.y < n[5].nut.y ? 310 : 286) / 724) * a;
      ((r.globalAlpha = 1), (r.fillStyle = `#211912`), r.fillRect(s - 10 * e, c, 20 * e, 128 * e));
      for (let t of n) {
        let n = t.bridgePin.x * i + o * 6 * e,
          s = t.bridgePin.y * a,
          c = (t, i, a, o) => {
            ((r.fillStyle = o),
              r.beginPath(),
              r.arc(n + t * e, s + i * e, a * e, 0, Math.PI * 2),
              r.fill());
          };
        (c(0.5, 1, 6.6, `rgba(0,0,0,0.6)`),
          c(0, 0, 6, `#b9af96`),
          c(0, -0.5, 5.2, `#eee9d6`),
          c(-0.6, -1, 4, `#fffbea`),
          c(0, 0, 2.3, `#252d30`));
      }
    }
    nutExit(e, t) {
      let n = this.geometry,
        r =
          n.hardware?.nutRunPx ??
          (n.id === `bass`
            ? 7
            : n.id === `electric`
              ? 8
              : n.id === `nylon`
                ? 17
                : n.id === `acoustic` && n.image.webp.includes(`acoustic-detail-v2`)
                  ? 12
                  : 0);
      if (!r) return null;
      let i = n.strings[e],
        a = i.nut.x * this.fullW,
        o = i.nut.y * this.fullH,
        s = (i.bridge.x - i.nut.x) * this.fullW,
        c = (i.bridge.y - i.nut.y) * this.fullH,
        l = a - (Math.sign(s) || 1) * r * t;
      return { x: l, y: o + (s === 0 ? 0 : ((l - a) * c) / s) };
    }
    drawRollerWrap(e, t, n, r, i) {
      let a = this.geometry,
        o = a.strings[e],
        s = this.ctx,
        c = this.fullW,
        l = this.fullH,
        u = Math.sign(o.nut.x - o.tuner.x) || 1,
        d = o.tuner.x * c + (a.hardware?.rollerOffsetsPx?.[e] ?? X[e] ?? 0) * r * u,
        f = o.tuner.y * l,
        p = 0;
      for (let e of a.strings) p += (e.tuner?.y ?? 0) / a.strings.length;
      let m = Math.sign(o.tuner.y - p) || 1,
        h = u,
        g = Math.max(1, (a.hardware?.rollerHalfWidthPx ?? 15.5) * r - n / 2),
        _ = o.wound ? 3 : 4,
        v = Math.max(n * 1.05, 1.2 * this.dpr),
        y = d + h * g,
        b = d - h * g,
        x = (e) => f + m * (e - (_ - 1) / 2) * v,
        S = (e, t, n = 0, r = 1) => {
          let i = x(e) + t,
            a = i + m * v * 0.5,
            o = (e) => {
              let t = 1 - e;
              return {
                x: t * t * y + 2 * t * e * d + e * e * b,
                y: t * t * i + 2 * t * e * ((i + a) / 2 + m * v * 0.18) + e * e * a,
              };
            },
            c = o(n),
            l = o((n + r) / 2),
            u = o(r);
          (s.beginPath(),
            s.moveTo(c.x, c.y),
            s.quadraticCurveTo(2 * l.x - (c.x + u.x) / 2, 2 * l.y - (c.y + u.y) / 2, u.x, u.y));
        },
        C = o.wound ? `rgba(150, 156, 162, 0.95)` : `rgba(196, 186, 166, 0.9)`,
        w = s.createLinearGradient(y, 0, b, 0);
      (w.addColorStop(0, C), w.addColorStop(0.1, t), w.addColorStop(0.9, t), w.addColorStop(1, C));
      let ee = s.lineCap;
      s.lineCap = `round`;
      for (let e = _ - 1; e >= 0; e--)
        ((s.globalAlpha = 0.35 * i),
          (s.strokeStyle = `#1a120a`),
          (s.lineWidth = n * 1.15),
          S(e, m * n * 0.5),
          s.stroke(),
          (s.globalAlpha = i),
          (s.strokeStyle = w),
          (s.lineWidth = n),
          S(e, 0),
          s.stroke(),
          o.wound
            ? n / this.dpr >= 1.1 &&
              (s.setLineDash([0.3 * this.dpr, 0.85 * this.dpr]),
              (s.strokeStyle = `rgba(42, 50, 59, 0.35)`),
              (s.lineWidth = n * 0.9),
              S(e, 0),
              s.stroke(),
              s.setLineDash([]))
            : ((s.strokeStyle = `rgba(120, 104, 80, 0.3)`),
              (s.lineWidth = n * 0.45),
              S(e, 0, 0.06, 0.94),
              s.stroke()),
          (s.globalAlpha = (o.wound ? 0.85 : 0.6) * i),
          (s.strokeStyle = `rgba(255, 252, 240, 0.9)`),
          (s.lineWidth = Math.max(0.5, n * 0.28)),
          S(e, -m * n * 0.22, 0.12, 0.88),
          s.stroke());
      return ((s.lineCap = ee), (s.globalAlpha = i), { x: y, y: x(0) });
    }
    drawTie(e, t, n) {
      let r = this.ctx,
        i = this.fullW,
        a = this.fullH,
        o = this.geometry,
        s = e.bridgePin.x * i,
        c = e.bridgePin.y * a,
        l = (e.bridge.x - e.nut.x) * i,
        u = (e.bridge.y - e.nut.y) * a,
        d = Math.sign(l) || 1,
        f = o.strings[0].nut.y > o.strings[o.strings.length - 1].nut.y ? 1 : -1,
        p = s + d * (o.hardware?.tieRunPx ?? 40.8) * t,
        m = c + (l === 0 ? 0 : ((p - s) * u) / l),
        h = (e) => d * e * t,
        g = (e) => f * e * t;
      ((r.globalAlpha = (e.wound ? 0.9 : 0.65) * n),
        (r.strokeStyle = e.wound ? `#c6c9c1` : `#ddd7c1`),
        (r.lineWidth = Math.max(0.5 * this.dpr, e.gaugePx * 0.8 * t)),
        r.beginPath(),
        r.moveTo(s, c),
        r.lineTo(p, m),
        r.quadraticCurveTo(p + h(5), m, p + h(2), m + g(4)),
        r.quadraticCurveTo(p + h(0), m + g(7), p + h(-5), m + g(5)),
        r.lineTo(p + h(-15), m + g(0)),
        r.stroke(),
        (r.globalAlpha = n));
    }
    nutShape(e) {
      let t = this.geometry;
      if (
        t.hardware?.nutBaked ||
        t.artVariant === `humbucker` ||
        (t.id !== `bass` &&
          t.id !== `electric` &&
          (t.id !== `acoustic` || !t.image.webp.includes(`acoustic-detail-v2`))) ||
        t.image.webp.includes(`acoustic-detail-v2-headstock`)
      )
        return null;
      let n = this.fullW,
        r = this.fullH,
        i = t.strings[0],
        a = Math.sign(i.bridge.x - i.nut.x) || 1,
        o = i.nut.x * n,
        s = t.id === `bass` || t.id === `electric`,
        c = (s ? 14 : 12) * e,
        l = s ? o - c / 2 : a > 0 ? o - c : o,
        u = t.strings.map((e) => e.nut.y * r),
        d = (t.id === `bass` ? 6 : 10) * e,
        f = Math.min(...u) - d,
        p = Math.max(...u) - Math.min(...u) + d * 2;
      if (s && t.neckCrop) {
        let e = (Math.max(...u) - Math.min(...u)) / Math.max(1, u.length - 1),
          n = t.strings[0].nut.y < t.strings[t.strings.length - 1].nut.y,
          [r, i] = t.id === `bass` ? [0.3, 0.3] : [0.5, 0.4];
        ((f = Math.min(...u) - e * (n ? i : r)),
          (p = Math.max(...u) - Math.min(...u) + e * (r + i)));
      } else if (s) {
        let n = t.strings[0].nut.y < t.strings[t.strings.length - 1].nut.y,
          r = t.id === `bass` ? { top: 357, bottom: 443 } : { top: 329, bottom: 435 };
        ((f = (n ? 800 - r.bottom : r.top) * e), (p = (r.bottom - r.top) * e));
      }
      return {
        rects: [
          { x: l, y: f, w: c, h: p, fill: `#d6ccb0` },
          { x: l + c * 0.18, y: f, w: c * 0.64, h: p, fill: `#eee6cc` },
          { x: l + c * 0.35, y: f, w: c * 0.24, h: p, fill: `#faf3dc` },
        ],
        slots: t.strings.map((t, i) => {
          let c = t.nut.y * r,
            l = this.nutExit(i, e),
            u = s ? o + a * 7 * e : o,
            d = s ? c + ((u - o) * ((t.bridge.y - t.nut.y) * r)) / ((t.bridge.x - t.nut.x) * n) : c;
          return {
            x1: l.x,
            y1: l.y,
            x2: u,
            y2: d,
            width: Math.max(0.5 * this.dpr, t.gaugePx * e + 0.3 * this.dpr),
          };
        }),
      };
    }
    get nylon() {
      return this.geometry.id === `nylon`;
    }
    path(e, t, n, r, i, a, o, s, c, l, u = 0.8, d = 1, f = 0, p = m) {
      let h = this.ctx;
      if (
        (h.beginPath(),
        h.moveTo(e, t),
        h.lineTo(n, r),
        (this.wirePoints = [
          { x: e, y: t },
          { x: n, y: r },
        ]),
        !o || l <= 0)
      ) {
        (h.lineTo(i, a), this.wirePoints.push({ x: i, y: a }));
        return;
      }
      for (let e = 1; e <= De; e++) {
        let t = e / De,
          m = n + (i - n) * t,
          g = r + (a - r) * t + l * ce(t, c, u, o, s, d, this.pickStretch ?? p, f);
        (h.lineTo(m, g), this.wirePoints.push({ x: m, y: g }));
      }
    }
    spacingPx() {
      let e = this.geometry,
        t = e.strings[0],
        n = e.strings[e.strings.length - 1],
        r = (t.nut.y + t.bridge.y) / 2,
        i = (n.nut.y + n.bridge.y) / 2;
      return (Math.abs(r - i) * this.fullH) / Math.max(1, e.strings.length - 1);
    }
    stringPoint(e, t) {
      let n = this.geometry.strings[e],
        r = this.fullW,
        i = this.fullH;
      return {
        x: (n.nut.x + (n.bridge.x - n.nut.x) * t) * r,
        y: (n.nut.y + (n.bridge.y - n.nut.y) * t) * i,
      };
    }
    fingerFret(e, t) {
      let n = t.slide,
        r = n
          ? (this.chord?.full ?? this.chord?.frets)?.[e] === n.to - this.capo
            ? n.to
            : n.finger
          : t.fret;
      return Math.max(0, r - this.capo);
    }
    drawShapes(e, t, n = []) {
      if (
        ((this.shapes = this.shapes.filter((t) => e < t.until + Q)),
        !(this.shapes.length > 0) && !this.shapesOn)
      )
        return !1;
      let r = this.ctx,
        i = Math.max(t * 0.42, 3.5 * this.dpr),
        a = (e) => this.fretPoint(e.s, e.f + this.capo),
        o = this.shapesOn
          ? n
              .filter((e) => e.slideFrom !== void 0 && e.slideFrom !== (e.cur ?? e.f))
              .map((e) => ({ a: a({ s: e.s, f: e.slideFrom }), b: a({ s: e.s, f: e.cur ?? e.f }) }))
          : [],
        s = (e, t) =>
          o.some(({ a: n, b: r }) => {
            let i = r.x - n.x,
              a = r.y - n.y,
              o = Math.max(
                0,
                Math.min(1, ((e.x - n.x) * i + (e.y - n.y) * a) / (i * i + a * a || 1)),
              );
            return Math.hypot(n.x + i * o - e.x, n.y + a * o - e.y) < t * 1.3;
          });
      for (let o of this.shapes) {
        if (e < o.at || o.places.length < 2) continue;
        let c = Math.min(1, (e - o.at) / 120, Math.max(0, (o.until + Q - e) / Q));
        if (c <= 0) continue;
        let l = Re(o.places).map(a),
          u = Math.max(2 * this.dpr, t * 0.14);
        (r.save(),
          (r.lineJoin = `round`),
          (r.lineCap = `round`),
          (r.lineWidth = u),
          r.setLineDash([0.01, u * 1.9]),
          (r.strokeStyle = `rgba(255, 196, 92, 1)`),
          (r.fillStyle = `rgba(255, 196, 92, 1)`),
          r.beginPath(),
          r.moveTo(l[0].x, l[0].y));
        for (let e of l.slice(1)) r.lineTo(e.x, e.y);
        (l.length >= 3 && (r.closePath(), (r.globalAlpha = 0.1 * c), r.fill()),
          (r.globalAlpha = 0.75 * c),
          r.stroke(),
          r.restore(),
          r.save(),
          (r.globalAlpha = c));
        let d = (e) => n.some((t) => t.s === e.s && (t.cur ?? t.f) === e.f) || s(a(e), i),
          f = o.places,
          p = (e, t) =>
            o.notes.some(
              (n) =>
                n.s === e.s &&
                n.f === e.f &&
                n.k === e.k &&
                o.notes.some(
                  (e) => e.s === t.s && e.f === t.f && e.k === t.k && Math.abs(e.at - n.at) < 20,
                ),
            ),
          m = new Set(
            n
              .filter(
                (e) =>
                  e.k !== void 0 &&
                  !f.some((t) => t.s === e.s && t.f === (e.cur ?? e.f) && t.k === e.k),
              )
              .map((e) => e.k),
          ),
          h = new Set();
        (f.forEach((e, t) => {
          if (h.has(t)) return;
          if (m.has(e.k)) {
            h.add(t);
            return;
          }
          let n = e.k === 1 && e.f === o.index,
            r = f
              .map((e, t) => ({ o: e, j: t }))
              .filter(({ o: t }) => t.k === e.k && t.f === e.f && (t === e || n || p(t, e))),
            s = r.map(({ o: e }) => e.s).sort((e, t) => e - t);
          if (s.length > 1 && s.every((e, t) => t === 0 || e === s[t - 1] + 1)) {
            for (let { j: e } of r) h.add(e);
            let t = r.some(({ o: e }) => d(e));
            this.waitingBand(
              a({ s: s[0], f: e.f }),
              a({ s: s[s.length - 1], f: e.f }),
              i,
              t ? `` : String(e.k),
            );
            return;
          }
          if ((h.add(t), d(e))) return;
          let c = a(e);
          this.waitingDot(c.x, c.y, i, String(e.k));
        }),
          r.restore());
      }
      for (let { a: e, b: t } of o) this.moveArrow(e, t, i);
      return this.shapes.some((e) => !e.held);
    }
    moveArrow(e, t, n) {
      let r = t.x - e.x,
        i = t.y - e.y,
        a = Math.hypot(r, i);
      if (a < n * 2.6) return;
      let o = r / a,
        s = i / a,
        c = { x: e.x + o * n * 1.25, y: e.y + s * n * 1.25 },
        l = { x: t.x - o * n * 1.3, y: t.y - s * n * 1.3 },
        u = n * 0.7,
        d = this.ctx,
        f = Math.max(2.5 * this.dpr, n * 0.28),
        p = (e, t) => {
          ((d.strokeStyle = e),
            (d.fillStyle = e),
            (d.lineWidth = t),
            (d.lineCap = `round`),
            (d.lineJoin = `round`),
            d.beginPath(),
            d.moveTo(c.x, c.y),
            d.lineTo(l.x - o * u * 0.6, l.y - s * u * 0.6),
            d.stroke(),
            d.beginPath(),
            d.moveTo(l.x, l.y),
            d.lineTo(l.x - o * u - s * u * 0.6, l.y - s * u + o * u * 0.6),
            d.lineTo(l.x - o * u + s * u * 0.6, l.y - s * u - o * u * 0.6),
            d.closePath(),
            d.fill(),
            d.stroke());
        };
      (p(`rgba(20, 16, 12, 0.6)`, f + 2 * Math.max(1, this.dpr)),
        p(`rgba(52, 150, 255, 1)`, f),
        (d.lineCap = `butt`),
        (d.lineJoin = `miter`));
    }
    waitingBand(e, t, n, r) {
      let i = this.ctx;
      ((i.lineCap = `round`),
        (i.strokeStyle = `rgba(20, 20, 20, 0.45)`),
        (i.lineWidth = n * 2),
        i.beginPath(),
        i.moveTo(e.x, e.y),
        i.lineTo(t.x, t.y),
        i.stroke(),
        (i.lineCap = `butt`));
      let a = Math.atan2(t.y - e.y, t.x - e.x);
      ((i.strokeStyle = `rgba(255, 255, 255, 0.55)`),
        (i.lineWidth = Math.max(1, n * 0.12)),
        i.beginPath(),
        i.arc(e.x, e.y, n, a + Math.PI / 2, a + Math.PI * 1.5),
        i.arc(t.x, t.y, n, a - Math.PI / 2, a + Math.PI / 2),
        i.closePath(),
        i.stroke(),
        r && this.waitingLabel(e.x, e.y, n, r));
    }
    waitingLabel(e, t, n, r) {
      let i = this.ctx;
      ((i.fillStyle = `rgba(255, 255, 255, 0.6)`),
        (i.font = `700 ${Math.round(n * 1.3)}px system-ui, sans-serif`),
        (i.textAlign = `center`),
        (i.textBaseline = `middle`));
      let a = this.theme.fingerTextTurn;
      a
        ? (i.save(),
          i.translate(e, t),
          i.scale(a.scaleX, a.scaleY),
          i.rotate(a.angle),
          i.fillText(r, 0, n * 0.05),
          i.restore())
        : i.fillText(r, e, t + n * 0.05);
    }
    waitingDot(e, t, n, r) {
      let i = this.ctx;
      ((i.fillStyle = `rgba(20, 20, 20, 0.45)`),
        i.beginPath(),
        i.arc(e, t, n, 0, Math.PI * 2),
        i.fill(),
        (i.strokeStyle = `rgba(255, 255, 255, 0.55)`),
        (i.lineWidth = Math.max(1, n * 0.12)),
        i.stroke(),
        r && this.waitingLabel(e, t, n, r));
    }
    fingerPoint(e, t) {
      let n = this.glide[e],
        r = n && n.fret === t && n.pos !== t ? this.glidePoint(e, n.pos) : this.fretPoint(e, t),
        i = this.bendShift[e] ?? 0;
      return i ? { x: r.x, y: r.y + i } : r;
    }
    glidePoint(e, t) {
      let n = Math.floor(t),
        r = this.fretPoint(e, n);
      if (t === n) return r;
      let i = this.fretPoint(e, n + 1),
        a = t - n;
      return { x: r.x + (i.x - r.x) * a, y: r.y + (i.y - r.y) * a };
    }
    fretPoint(e, t) {
      let n = this.geometry,
        r = G(n, t - 1),
        i = G(n, t);
      return this.stringPoint(e, r + (i - r) * 0.6);
    }
    dot(e, t, n, r, i = !0) {
      let a = this.ctx;
      if (
        (i &&
          ((a.fillStyle = `rgba(0, 0, 0, 0.35)`),
          a.beginPath(),
          a.arc(e, t + n * 0.15, n * 1.05, 0, Math.PI * 2),
          a.fill()),
        (a.fillStyle = this.theme.fingerDot),
        a.beginPath(),
        a.arc(e, t, n, 0, Math.PI * 2),
        a.fill(),
        (a.strokeStyle = `rgba(0, 0, 0, 0.5)`),
        (a.lineWidth = Math.max(1, n * 0.12)),
        a.stroke(),
        r)
      ) {
        ((a.fillStyle = this.theme.fingerText),
          (a.font = `700 ${Math.round(n * 1.3)}px system-ui, sans-serif`),
          (a.textAlign = `center`),
          (a.textBaseline = `middle`));
        let i = this.theme.fingerTextTurn;
        i
          ? (a.save(),
            a.translate(e, t),
            a.scale(i.scaleX, i.scaleY),
            a.rotate(i.angle),
            a.fillText(r, 0, n * 0.05),
            a.restore())
          : a.fillText(r, e, t + n * 0.05);
      }
    }
    drawChord(e, t = [], n = [], r = [], i = [], a = []) {
      let o = this.chord;
      if (!o || !o.frets) return;
      let s = o.frets.map((e, t) => {
          let n = r[t] && o.full ? (o.full[t] ?? e) : e;
          return n !== null && n > 0 && i[t] === n + this.capo ? 0 : n;
        }),
        c = Math.max(e * 0.42, 3.5 * this.dpr),
        l = t.map((e, t) =>
          e === null && o.frets[t] !== null && o.frets[t] > 0 && s[t] === 0 ? 0 : e,
        ),
        u = K(o.barre ? { ...o.barre, fret: o.barre.fret + this.capo } : null, l, a),
        d = [...(o.light ?? [])];
      for (let e = 0; e < this.deadFrom.length; e++)
        this.drawAt >= this.deadFrom[e] &&
          this.drawAt < this.deadUntil[e] &&
          !d.includes(e) &&
          d.push(e);
      for (let e = 0; e < this.touched.length; e++) this.touched[e] && !d.includes(e) && d.push(e);
      u && u.to < this.geometry.strings.length && this.barreSplit(u.from, u.to, u.fret, c, d);
      let f = this.geometry.strings.length;
      for (
        this.inner.forEach((e, n) => {
          let r = e?.lean;
          if (!r || n >= f || r.string >= f) return;
          let i = t[r.string] ?? null;
          (t[n] ?? null) !== null ||
            (i !== null && i !== r.fret + this.capo) ||
            this.leanBand(n, r, c);
        });
        this.positions.length && this.positions[0].at <= this.drawAt;
      )
        this.hand.position = this.positions.shift().fret;
      let p = o.hideFingerNumbers
          ? null
          : this.hand.numbers(s.slice(0, f), o.fingers, n, o.full ?? o.frets),
        m = u ? [u] : [],
        h = [],
        g = new Map(),
        _ = (e) => (e === 1 ? !!p : !!e && e > 1),
        v = p ?? o.fingers;
      if (v) {
        let e = new Map();
        v.forEach((n, r) => {
          if (!_(n) || r >= f) return;
          let i = t[r] ?? (s[r] !== null && s[r] > 0 ? s[r] + this.capo : null);
          if (i === null || i <= this.capo) return;
          let a = e.get(`${n}@${i}`) ?? { f: i, ss: [] };
          (a.ss.push(r), e.set(`${n}@${i}`, a));
        });
        for (let { f: t, ss: n } of e.values()) {
          let e = Math.min(...n),
            r = Math.max(...n);
          if (n.length > 1 && !(u && u.fret === t && u.from <= e && u.to >= r)) {
            this.barreSplit(e, r, t, c, d);
            let n = { fret: t, from: e, to: r };
            (m.push(n), h.push(n));
          }
        }
      }
      for (let e = 0; e < this.glide.length && e < f; e++) {
        let t = this.glide[e];
        if (
          !t ||
          Math.abs(t.pos - t.tail) < 0.05 ||
          t.tail <= this.capo ||
          m.some((n) => n.fret === t.fret && e >= n.from && e <= n.to)
        )
          continue;
        let n = this.glidePoint(e, t.tail),
          r = this.glidePoint(e, t.pos),
          i = this.ctx;
        (i.save(),
          (i.globalAlpha = 0.45 * this.chordAlpha),
          (i.strokeStyle = this.theme.fingerDot),
          (i.lineWidth = c * 1.4),
          (i.lineCap = `round`),
          i.beginPath(),
          i.moveTo(n.x, n.y),
          i.lineTo(r.x, r.y),
          i.stroke(),
          i.restore());
      }
      let y = (e, t) => m.some((n) => n.fret === t && e > n.from && e <= n.to),
        b = (e) =>
          this.mine(e) || this.touched[e]
            ? null
            : (p?.[e] ?? (a[e] ? (o.fingers?.[e] ?? null) : null)),
        x = (e, n) => {
          let r = this.voices[e];
          return r && !r.lift && t[e] === n ? Ne(r, this.drawAt) : 0;
        },
        S = new Map();
      s.forEach((e, n) => {
        if (n >= f) return;
        this.ctx.globalAlpha = (d.includes(n) ? z : 1) * this.chordAlpha;
        let r = e === null ? null : e + this.capo,
          i = t[n];
        if (i != null && i !== r) {
          let e = h.find((e) => e.fret === i && n >= e.from && n <= e.to);
          if (e) {
            let t = g.get(e) ?? new Map();
            if ((t.set(n, x(n, i)), g.set(e, t), n === e.from && i > this.capo)) {
              let e = this.fingerPoint(n, i),
                t = b(n);
              this.dot(e.x, e.y, c, t ? String(t) : null, !1);
            }
            return;
          }
          if (y(n, i)) {
            let e = x(n, i);
            if (i > this.capo && e > 0) {
              let t = this.fingerPoint(n, i);
              this.playedRing(t.x, t.y, c, e);
            }
            return;
          }
          this.playedDot(n, i, c, b(n), x(n, i));
          return;
        }
        if (e === null) {
          if (o.hideMutedMarks) return;
          this.inner[n] ? this.dampedMark(n, c) : this.mutedMark(n, c);
          return;
        }
        if (e <= 0 || this.hand.isLeft(n)) return;
        let a = e + this.capo,
          s = u && a === u.fret && n >= u.from && n <= u.to,
          l = o.hideFingerNumbers ? null : ((p ? p[n] : o.fingers?.[n]) ?? null),
          m = this.fingerPoint(n, a);
        if (s) {
          (S.set(n, x(n, a)), n === u.from && l && this.dot(m.x, m.y, c, String(l)));
          return;
        }
        let _ = h.find((e) => e.fret === a && n >= e.from && n <= e.to);
        if (_) {
          let e = g.get(_) ?? new Map();
          (e.set(n, x(n, a)), g.set(_, e));
        }
        if (y(n, a) || (this.dot(m.x, m.y, c, l ? String(l) : null), _)) return;
        let v = x(n, a);
        v > 0 && this.playedRing(m.x, m.y, c, v);
      });
      let C = u ? t[u.from] : null;
      if (u && C != null && C > u.fret && u.fret > this.capo && !o.hideFingerNumbers) {
        let e = Me(u, t),
          n = e === u.from ? null : ((p ? p[e] : o.fingers?.[e]) ?? null);
        if (n) {
          let e = this.fingerPoint(u.from, u.fret);
          this.dot(e.x, e.y, c, String(n));
        }
      }
      this.ctx.globalAlpha = this.chordAlpha;
      let w = (e, t) => {
        if (e.fret <= this.capo) return;
        let n = [];
        for (let r = e.from; r <= e.to; r++) n.push(t.get(r) ?? 0);
        if (n.every((e) => e > 0)) return this.bandRing(e.from, e.to, e.fret, c, Math.min(...n));
        for (let [n, r] of t) {
          if (r <= 0) continue;
          let t = this.fingerPoint(n, e.fret);
          this.playedRing(t.x, t.y, c, r);
        }
      };
      for (let [e, t] of g) w(e, t);
      u && w(u, S);
    }
    bandRing(e, t, n, r, i = 1) {
      let a = this.ctx,
        o = a.globalAlpha;
      a.globalAlpha = o * i;
      let s = this.fingerPoint(e, n),
        c = this.fingerPoint(t, n),
        l = r * 1.25,
        u = Math.atan2(c.y - s.y, c.x - s.x);
      ((a.strokeStyle = this.theme.glow),
        (a.lineWidth = Math.max(1, r * 0.25)),
        a.beginPath(),
        a.arc(s.x, s.y, l, u + Math.PI / 2, u + Math.PI * 1.5),
        a.arc(c.x, c.y, l, u - Math.PI / 2, u + Math.PI / 2),
        a.closePath(),
        a.stroke(),
        (a.globalAlpha = o));
    }
    barreSplit(e, t, n, r, i) {
      if (!i.some((n) => n >= e && n <= t)) {
        this.barreLine(e, t, n, r);
        return;
      }
      let a = this.ctx;
      ((a.globalAlpha = z * this.chordAlpha),
        this.barreLine(e, t, n, r),
        (a.globalAlpha = this.chordAlpha));
      for (let a = e; a <= t; a++) {
        if (i.includes(a)) continue;
        let e = a;
        for (; e + 1 <= t && !i.includes(e + 1);) e++;
        (this.barreLine(a, e, n, r), (a = e));
      }
    }
    barreLine(e, t, n, r) {
      let i = this.ctx,
        a = this.fingerPoint(e, n),
        o = this.fingerPoint(t, n);
      ((i.lineCap = `round`),
        (i.strokeStyle = `rgba(0, 0, 0, 0.35)`),
        (i.lineWidth = r * 2.1),
        i.beginPath(),
        i.moveTo(a.x, a.y + r * 0.15),
        i.lineTo(o.x, o.y + r * 0.15),
        i.stroke(),
        (i.strokeStyle = this.theme.fingerDot),
        (i.lineWidth = r * 2),
        i.beginPath(),
        i.moveTo(a.x, a.y),
        i.lineTo(o.x, o.y),
        i.stroke(),
        (i.lineCap = `butt`));
    }
    playedDot(e, t, n, r, i = 0) {
      if (t <= this.capo) return;
      let a = this.fingerPoint(e, t);
      (this.dot(a.x, a.y, n, r ? String(r) : null, !1), i > 0 && this.playedRing(a.x, a.y, n, i));
    }
    playedRing(e, t, n, r = 1) {
      let i = this.ctx,
        a = i.globalAlpha;
      i.globalAlpha = a * r;
      let o = Math.max(1, n * 0.25) / 2,
        s = n * 1.25 - o,
        c = n * 1.25 + o,
        l = Math.min(o, 0.65 * this.dpr),
        u = i.createRadialGradient(e, t, s - l, e, t, c + l),
        d = c - s + l * 2;
      (u.addColorStop(0, `transparent`),
        u.addColorStop((l * 2) / d, this.theme.glow),
        u.addColorStop(1 - (l * 2) / d, this.theme.glow),
        u.addColorStop(1, `transparent`),
        (i.fillStyle = u),
        i.beginPath(),
        i.arc(e, t, c + l, 0, Math.PI * 2),
        i.fill(),
        (i.globalAlpha = a));
    }
    mine(e) {
      if (this.solo[e] != null) return !0;
      let t = this.voices[e];
      return !!t && this.own[e] !== null && this.own[e] !== void 0 && t.env.startAt === this.own[e];
    }
    drawSolo(e) {
      let t = Math.max(e * 0.34, 3 * this.dpr),
        n = this.geometry.strings.length;
      this.solo.forEach((e, r) => {
        if (e === null || e <= 0 || r >= n) return;
        let i = this.fingerPoint(r, e + this.capo);
        this.dot(i.x, i.y, t, null, !1);
        let a = this.voices[r],
          o = a && Math.round(xe(a, this.drawAt)) === e + this.capo ? Ne(a, this.drawAt) : 0;
        o > 0 && this.playedRing(i.x, i.y, t, o);
      });
    }
    drawCapo(e) {
      let t = this.capo,
        n = this.geometry;
      if (t <= 0 || n.strings.length < 2) return;
      let r = G(n, t - 1),
        i = G(n, t),
        a = r + (i - r) * 0.72,
        o = this.stringPoint(n.strings.length - 1, a),
        s = this.stringPoint(0, a),
        c = s.x - o.x,
        l = s.y - o.y,
        u = Math.hypot(c, l) || 1,
        f = e * 0.9,
        p = o.x - (c / u) * f,
        m = o.y - (l / u) * f,
        h = s.x + (c / u) * f,
        g = s.y + (l / u) * f,
        _ = Math.abs(i - r) * Math.abs(n.strings[0].bridge.x - n.strings[0].nut.x) * this.fullW,
        v = Math.max(3 * this.dpr, Math.min(_ * 0.42, e * 1.35)),
        y = m <= g;
      d(
        this.ctx,
        y ? p : h,
        y ? m : g,
        y ? Math.atan2(g - m, h - p) : Math.atan2(m - g, p - h),
        u + f * 2,
        v,
        t,
        this.theme.fingerTextTurn,
      );
    }
    leanBand(e, t, n) {
      let r = t.fret + this.capo,
        i = this.fingerPoint(t.string, r),
        a = this.fingerPoint(e, r),
        o = this.ctx;
      ((o.lineCap = `round`),
        (o.globalAlpha = 0.32 * this.chordAlpha),
        (o.strokeStyle = this.theme.fingerDot),
        (o.lineWidth = n * 1.5),
        o.beginPath(),
        o.moveTo(i.x, i.y),
        o.lineTo(a.x, a.y),
        o.stroke(),
        (o.globalAlpha = 0.85 * this.chordAlpha),
        (o.lineWidth = Math.max(1, n * 0.16)),
        o.beginPath(),
        o.arc(a.x, a.y, n * 0.75, 0, Math.PI * 2),
        o.stroke(),
        (o.globalAlpha = this.chordAlpha),
        (o.lineCap = `butt`));
    }
    strumPoint(e) {
      let t = this.geometry.strings[e],
        n = this.geometry.strumZone,
        r = (n.x0 + n.x1) / 2,
        i = t.bridge.x - t.nut.x,
        a = i === 0 ? 0 : Math.max(0, Math.min(1, (r - t.nut.x) / i));
      return this.stringPoint(e, a);
    }
    dampedMark(e, t) {
      let { x: n, y: r } = this.strumPoint(e),
        i = this.ctx,
        a = t * 0.75;
      ((i.globalAlpha = 0.32 * this.chordAlpha),
        (i.fillStyle = this.theme.fingerDot),
        i.beginPath(),
        i.arc(n, r, a, 0, Math.PI * 2),
        i.fill(),
        (i.globalAlpha = 0.85 * this.chordAlpha),
        (i.strokeStyle = this.theme.fingerDot),
        (i.lineWidth = Math.max(1, t * 0.16)),
        i.stroke());
      let o = a * 0.42;
      ((i.globalAlpha = this.chordAlpha),
        (i.lineCap = `round`),
        (i.lineWidth = Math.max(1, t * 0.18)),
        i.beginPath(),
        i.moveTo(n - o, r - o),
        i.lineTo(n + o, r + o),
        i.moveTo(n + o, r - o),
        i.lineTo(n - o, r + o),
        i.stroke(),
        (i.lineCap = `butt`));
    }
    mutedMark(e, t) {
      let { x: n, y: r } = this.strumPoint(e),
        i = t * 0.55,
        a = this.ctx;
      ((a.lineCap = `round`),
        (a.strokeStyle = `rgba(0, 0, 0, 0.55)`),
        (a.lineWidth = Math.max(2, t * 0.45)),
        a.beginPath(),
        a.moveTo(n - i, r - i),
        a.lineTo(n + i, r + i),
        a.moveTo(n + i, r - i),
        a.lineTo(n - i, r + i),
        a.stroke(),
        (a.strokeStyle = this.theme.fingerDot),
        (a.lineWidth = Math.max(1, t * 0.25)),
        a.stroke(),
        (a.lineCap = `butt`));
    }
  },
  Z = 6,
  Le = 30,
  Q = 80;
function Re(e) {
  let t = [...new Map(e.map((e) => [`${e.s}:${e.f}`, { s: e.s, f: e.f }])).values()].sort(
    (e, t) => e.f - t.f || e.s - t.s,
  );
  if (t.length < 3) return t;
  let n = (e, t, n) => (t.f - e.f) * (n.s - e.s) - (t.s - e.s) * (n.f - e.f),
    r = [];
  for (let e of t) {
    for (; r.length >= 2 && n(r[r.length - 2], r[r.length - 1], e) <= 0;) r.pop();
    r.push(e);
  }
  let i = [];
  for (let e of [...t].reverse()) {
    for (; i.length >= 2 && n(i[i.length - 2], i[i.length - 1], e) <= 0;) i.pop();
    i.push(e);
  }
  let a = [...r.slice(0, -1), ...i.slice(0, -1)];
  return a.length >= 3 ? a : [t[0], t[t.length - 1]];
}
export {
  t as DEFAULT_THEME,
  q as PLUCK_RING_MS,
  Ie as StringRenderer,
  Me as barreLabelAt,
  W as epochNow,
  G as fretFraction,
  Re as gridHull,
  K as liftBarre,
  Y as pluckRingAlpha,
  xe as slidePos,
};
