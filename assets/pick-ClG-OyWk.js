import { t as e } from './rolldown-runtime-DK3Fl9T5.js';
var t = 4.845,
  n = 19.38,
  r = 90,
  i = 180,
  a = 700;
function o(e) {
  return Math.max(i, Math.min(a, i * e));
}
var s = class {
    view;
    positionX = null;
    geometry = null;
    images = new Map();
    contacts = new Map();
    timers = new Set();
    flipY = !1;
    dead = !1;
    hold = !1;
    slowdown = 1;
    constructor(e) {
      this.view = e;
    }
    setPosition(e) {
      this.positionX = e;
    }
    setGeometry(e) {
      this.reset();
      for (let e of this.indicators()) e.remove();
      (this.images.clear(), this.contacts.clear(), (this.geometry = e));
    }
    setFlip(e) {
      (e.y !== this.flipY && this.reset(), (this.flipY = e.y));
    }
    setSlowdown(e) {
      this.slowdown = e;
    }
    setHold(e) {
      if (this.hold !== e && ((this.hold = e), !e)) {
        for (let e of this.timers) clearTimeout(e);
        (this.timers.clear(), this.fadeOut());
      }
    }
    fadeOut() {
      this.reset();
    }
    onVoice(e) {
      if (
        this.dead ||
        !this.geometry ||
        document.hidden ||
        e.type !== `start` ||
        !e.fingers ||
        e.chuck ||
        !this.geometry.strings[e.string]
      )
        return;
      this.image(e.string);
      let t = o(this.slowdown),
        n = Math.max(0, e.at - performance.timeOrigin - performance.now() - r),
        i = window.setTimeout(() => {
          (this.timers.delete(i), this.play(e, t));
        }, n);
      this.timers.add(i);
    }
    reset() {
      for (let e of this.timers) clearTimeout(e);
      (this.timers.clear(), this.hideActive());
    }
    hideActive() {
      for (let e of this.indicators()) for (let t of e.getAnimations()) t.cancel();
    }
    destroy() {
      ((this.dead = !0), this.reset());
      for (let e of this.indicators()) e.remove();
      (this.images.clear(), this.contacts.clear());
    }
    indicators() {
      return [...this.images.values(), ...this.contacts.values()];
    }
    image(e) {
      let t = this.images.get(e);
      if (!t) {
        ((t = document.createElement(`img`)),
          (t.className = `gs-fingertip`),
          (t.src = `/MyGuitar/guitar/fingertip.svg`),
          (t.dataset.digit = `finger`),
          (t.alt = ``),
          t.setAttribute(`aria-hidden`, `true`),
          (t.dataset.string = String(e)),
          (t.draggable = !1),
          this.view.appendChild(t),
          this.images.set(e, t));
        let n = document.createElement(`span`);
        ((n.className = `gs-finger-contact`),
          (n.dataset.string = String(e)),
          n.setAttribute(`aria-hidden`, `true`),
          this.view.appendChild(n),
          this.contacts.set(e, n));
      }
      return t;
    }
    play(e, i) {
      let a = this.geometry;
      if (this.dead || !a || document.hidden) return;
      let o = a.strings[e.string];
      if (!o) return;
      let s =
          this.positionX ??
          (a.soundHole
            ? a.soundHole.x + a.soundHole.width / 2
            : (a.strumZone.x0 + a.strumZone.x1) / 2),
        c = Math.max(0, Math.min(1, (s - o.nut.x) / (o.bridge.x - o.nut.x || 1))),
        l = s * a.image.width,
        u = (o.nut.y + (o.bridge.y - o.nut.y) * c) * a.image.height,
        d = this.flipY ? -1 : 1,
        f = (e) => `translate(${l - t}px, ${u - n + d * e}px) scaleY(${d})`,
        p = matchMedia(`(prefers-reduced-motion: reduce)`).matches,
        m = this.image(e.string),
        h = r + i,
        g = Math.max(0, performance.timeOrigin + performance.now() - (e.at - r));
      if (g >= h) return;
      let _ = p
        ? [
            { offset: 0, opacity: 0, transform: f(0), easing: `steps(1, end)` },
            { offset: r / h, opacity: 1, transform: f(0) },
            { offset: 0.65, opacity: 1, transform: f(0) },
            { offset: 1, opacity: 1, transform: f(0) },
          ]
        : [
            { offset: 0, opacity: 0, transform: f(0), easing: `steps(1, end)` },
            { offset: r / h, opacity: 1, transform: f(0) },
            { offset: 0.7, opacity: 1, transform: f(-1) },
            { offset: 1, opacity: 1, transform: f(-2) },
          ];
      m.dataset.string = String(e.string);
      for (let e of m.getAnimations()) e.cancel();
      let v = m.animate(_, { duration: h, easing: `linear`, fill: `none` });
      ((v.currentTime = g), (v.onfinish = () => v.cancel()));
      let y = this.contacts.get(e.string);
      ((y.style.left = `${l}px`), (y.style.top = `${u}px`));
      for (let e of y.getAnimations()) e.cancel();
      let b = y.animate(
        [
          { offset: 0, opacity: 0, easing: `steps(1, end)` },
          { offset: r / h, opacity: 1 },
          { offset: 0.65, opacity: 1 },
          { offset: 1, opacity: 1 },
        ],
        { duration: h, easing: `linear`, fill: `none` },
      );
      ((b.currentTime = v.currentTime), (b.onfinish = () => b.cancel()));
    }
  },
  c = 180,
  l = 0.16,
  u = 0.54,
  d = class {
    view;
    onContact;
    positionX = null;
    image = document.createElement(`img`);
    contacts = [];
    geometry = null;
    timers = new Set();
    constructor(e, t) {
      ((this.view = e),
        (this.onContact = t),
        (this.image.className = `gs-chuck-hand`),
        (this.image.src = `/MyGuitar/guitar/chuck-hand.webp`),
        (this.image.alt = ``),
        (this.image.draggable = !1),
        this.image.setAttribute(`aria-hidden`, `true`));
    }
    setGeometry(e) {
      (this.reset(),
        (this.geometry = e),
        this.contacts.forEach((e) => e.remove()),
        (this.contacts = e.strings.map(() => {
          let e = document.createElement(`span`);
          return (
            (e.className = `gs-finger-contact gs-chuck-contact`),
            e.setAttribute(`aria-hidden`, `true`),
            this.view.appendChild(e),
            e
          );
        })));
    }
    setPosition(e) {
      this.positionX = e;
    }
    onVoice(e) {
      let t = window.setTimeout(
        () => {
          (this.timers.delete(t), this.play(e));
        },
        Math.max(0, e - performance.timeOrigin - performance.now()),
      );
      this.timers.add(t);
    }
    reset() {
      (this.timers.forEach((e) => clearTimeout(e)), this.timers.clear());
      for (let e of [this.image, ...this.contacts]) e.getAnimations().forEach((e) => e.cancel());
    }
    destroy() {
      (this.reset(), this.image.remove(), this.contacts.forEach((e) => e.remove()));
    }
    play(e) {
      let t = this.geometry,
        n = Math.max(0, performance.timeOrigin + performance.now() - e);
      if (!t || document.hidden || n >= c) return;
      let r =
          this.positionX ??
          (t.soundHole
            ? t.soundHole.x + t.soundHole.width / 2
            : (t.strumZone.x0 + t.strumZone.x1) / 2),
        i = r * t.image.width,
        a = (e, n = r) => {
          let i = t.strings[e],
            a = Math.max(0, Math.min(1, (n - i.nut.x) / (i.bridge.x - i.nut.x || 1)));
          return (i.nut.y + (i.bridge.y - i.nut.y) * a) * t.image.height;
        },
        o = t.strings.map((e, t) => a(t)),
        s = t.soundHole
          ? (t.soundHole.y + t.soundHole.height / 2) * t.image.height
          : (Math.min(...o) + Math.max(...o)) / 2,
        d = (Math.max(...o) - Math.min(...o)) / 0.55,
        f = d * 1.5,
        p = o[0] > o[o.length - 1] ? -1 : 1;
      ((this.image.style.width = `${f}px`),
        (this.image.style.height = `${d}px`),
        (this.image.style.transformOrigin = `${l * 100}% ${u * 100}%`));
      let m = (e) => `translate(${i - f * l}px, ${s - d * u - p * e}px) scaleY(${p})`;
      (this.onContact(),
        this.image.isConnected || this.view.appendChild(this.image),
        this.image.getAnimations().forEach((e) => e.cancel()));
      let h = matchMedia(`(prefers-reduced-motion: reduce)`).matches,
        g = this.image.animate(
          [
            { offset: 0, opacity: 1, transform: m(0) },
            { offset: 0.55, opacity: 1, transform: m(0) },
            { offset: 1, opacity: 0, transform: m(h ? 0 : 5) },
          ],
          { duration: c, easing: `ease-out` },
        );
      ((g.currentTime = n),
        (g.onfinish = () => g.cancel()),
        this.contacts.forEach((e, t) => {
          ((e.style.left = `${i}px`),
            (e.style.top = `${a(t)}px`),
            e.getAnimations().forEach((e) => e.cancel()));
          let r = e.animate([{ opacity: 1 }, { opacity: 1, offset: 0.55 }, { opacity: 0 }], {
            duration: c,
          });
          ((r.currentTime = n), (r.onfinish = () => r.cancel()));
        }));
    }
  },
  f = e({ PickMotion: () => M }),
  p = 72,
  m = p * 0.5,
  h = p * 0.3,
  g = 46.8,
  _ = 145,
  v = 1,
  y = 0.2,
  b = 0.04,
  x = 22,
  S = 110,
  C = 1800,
  w = 1.5,
  T = 80,
  E = 45,
  D = 120,
  O = 20,
  k = 35,
  A = 8,
  j = `fade`,
  M = class {
    positionX = null;
    image;
    fingertips;
    chuck;
    geometry = null;
    starts = [];
    pending = [];
    flushQueued = !1;
    timers = new Set();
    motion = null;
    dead = !1;
    flipY = !1;
    hold = !1;
    following = !1;
    followDir = 1;
    swing = null;
    constructor(e) {
      ((this.fingertips = new s(e)),
        (this.image = document.createElement(`img`)),
        (this.image.className = `gs-pick`),
        (this.image.src = `/MyGuitar/guitar/guitar-pick-guitoro-v2-144.webp?v=charcoal-bull`),
        (this.image.alt = ``),
        this.image.setAttribute(`aria-hidden`, `true`),
        (this.image.decoding = `async`),
        e.appendChild(this.image),
        (this.chuck = new d(e, () => {
          this.fingertips.hideActive();
          for (let e of this.image.getAnimations()) e.cancel();
          ((this.motion = null), (this.swing = null));
        })));
    }
    setGeometry(e) {
      (this.cancel(),
        (this.geometry = e),
        this.fingertips.setGeometry(e),
        this.chuck.setGeometry(e));
    }
    setPosition(e) {
      ((this.positionX = e), this.fingertips.setPosition(e), this.chuck.setPosition(e));
    }
    setFlip(e) {
      (this.flipY !== e.y && this.reset(), (this.flipY = e.y), this.fingertips.setFlip(e));
    }
    setSlowdown(e) {
      this.fingertips.setSlowdown(e);
    }
    setAirOpacity(e) {
      this.airOpacity = e;
    }
    airOpacity = y;
    setHold(e) {
      this.hold !== e &&
        ((this.hold = e),
        this.fingertips.setHold(e),
        e || this.chuck.reset(),
        !e && !this.following && this.fadeOut(!0));
    }
    fadeOut(e = this.hold) {
      let t = this.motion;
      if (this.dead || !t || t.id === j || (!e && t.playState !== `running`)) return;
      let { transform: n, opacity: r } = getComputedStyle(this.image);
      for (let e of this.image.getAnimations()) e.cancel();
      ((this.image.style.opacity = ``), (this.image.style.transform = ``));
      let i = this.image.animate(
        [
          { opacity: r, transform: n },
          { opacity: 0, transform: n },
        ],
        { duration: 220, easing: `ease-out`, fill: `forwards` },
      );
      ((i.id = j),
        (i.onfinish = () => {
          (i.cancel(), this.motion === i && (this.motion = null));
        }),
        (this.motion = i));
    }
    onVoice(e) {
      if (!(this.dead || !this.geometry || document.hidden) && !this.following) {
        if (e.type === `cancel`) {
          this.cancelAfter(e.at);
          return;
        }
        if (e.type === `chuck`) {
          this.chuck.onVoice(e.at);
          return;
        }
        if (e.type === `swing`) {
          if (e.single) {
            this.singles.push(e.at);
            return;
          }
          this.pendulum() &&
            this.announce({
              at: e.at,
              direction: e.direction,
              durationMs: e.durationMs,
              touch: e.touch,
              ...(e.beforeMs ? { beforeMs: e.beforeMs } : {}),
              ...(e.afterMs ? { afterMs: e.afterMs } : {}),
            });
          return;
        }
        e.type !== `start` ||
          (e.chuck && !e.fretMute) ||
          e.lift ||
          (this.fingertips.onVoice(e),
          this.starts.push(e),
          !this.flushQueued && ((this.flushQueued = !0), queueMicrotask(() => this.flush())));
      }
    }
    follow(e, t, n, r = !0) {
      let i = this.geometry;
      if (!i || this.dead) return;
      (this.following ||
        (this.cancel(), (this.following = !0), (this.image.style.opacity = String(v))),
        n !== 0 && (this.followDir = n > 0 ? 1 : -1));
      let a = e / i.image.width,
        o = (e) => {
          let t = i.strings[e],
            n = Math.max(0, Math.min(1, (a - t.nut.x) / (t.bridge.x - t.nut.x || 1)));
          return (t.nut.y + (t.bridge.y - t.nut.y) * n) * i.image.height;
        },
        s = o(0),
        c = o(i.strings.length - 1),
        l = (t - s) / (c - s || 1),
        u = this.flipY ? l : 1 - l,
        d = Math.max(-0.2, Math.min(1.2, this.followDir > 0 ? u : 1 - u)),
        f = r ? this.rock(this.followDir, d, !0) : this.rock(this.followDir, 0.5, !1);
      this.image.style.transform = this.pose(e, t, f);
    }
    release() {
      if (!this.following || this.dead) return;
      this.following = !1;
      let e = this.image.style.transform;
      ((this.image.style.opacity = ``),
        (this.image.style.transform = ``),
        (this.image.style.transition = ``));
      let t = this.image.animate(
        [
          { opacity: v, transform: e },
          { opacity: 0, transform: e },
        ],
        { duration: 220, easing: `ease-out`, fill: `forwards` },
      );
      ((t.id = j),
        (t.onfinish = () => {
          (t.cancel(), this.motion === t && (this.motion = null));
        }),
        (this.motion = t));
    }
    pose(e, t, n) {
      let r = this.flipY ? -1 : 1,
        i = (n * Math.PI) / 180;
      return `translate(${e - m + r * g * Math.sin(i)}px, ${t - h - r * g * Math.cos(i)}px) rotate(${n}deg)${this.flipY ? ` scale(1, -1)` : ``}`;
    }
    rock(e, t, n) {
      let r = n ? 90 - e * (55 - 75 * t) : 90 - e * (30 - 15 * t);
      return this.flipY ? -r : r;
    }
    destroy() {
      ((this.dead = !0),
        this.cancel(),
        this.image.remove(),
        this.fingertips.destroy(),
        this.chuck.destroy());
    }
    reset() {
      this.cancel();
    }
    cancelAfter(e) {
      if (
        this.timers.size ||
        this.pending.some((t) => t.at > e) ||
        this.starts.some((t) => t.at > e)
      ) {
        ((this.pending = this.pending.filter((t) => t.at <= e)),
          (this.starts = this.starts.filter((t) => t.at <= e)));
        for (let e of this.timers) clearTimeout(e);
        (this.timers.clear(), this.chuck.reset(), this.fingertips.reset(), this.fadeOut(!0));
      }
    }
    cancel() {
      (this.chuck.reset(), this.fingertips.reset(), (this.starts = []), (this.pending = []));
      for (let e of this.timers) clearTimeout(e);
      this.timers.clear();
      for (let e of this.image.getAnimations()) e.cancel();
      ((this.motion = null),
        (this.swing = null),
        (this.following = !1),
        (this.followDir = 1),
        (this.image.style.opacity = ``),
        (this.image.style.transform = ``),
        (this.image.style.transition = ``));
    }
    flush() {
      if (((this.flushQueued = !1), this.dead || !this.geometry || !this.starts.length)) return;
      let e = this.starts.sort((e, t) => e.at - t.at);
      this.starts = [];
      let t = [],
        n = [];
      for (let r of e)
        (n.length && r.at - n[n.length - 1].at > _ && (t.push(n), (n = [])), n.push(r));
      n.length && t.push(n);
      let r = this.stringY(this.geometry),
        i = new Set();
      if (this.pending.length) {
        let e = performance.timeOrigin + performance.now();
        this.pending = this.pending.filter((t) => t.at > e - 2e3);
        for (let e of t) {
          let t = e.filter((e) => !e.fingers);
          if (!t.length) continue;
          let n = t[0],
            a = null;
          for (let e of this.pending)
            e.contact ||
              Math.abs(e.at - n.at) > T ||
              ((!a || Math.abs(e.at - n.at) < Math.abs(a.at - n.at)) && (a = e));
          if (!a) continue;
          i.add(e);
          let o = t[t.length - 1];
          ((a.contact = { firstY: r(n.string), lastY: r(o.string), at: n.at, until: o.at }),
            t.length === e.length && this.fingertips.fadeOut(),
            a.started && this.plan(a));
        }
      }
      for (let e of t) i.has(e) || this.schedule(e);
    }
    schedule(e) {
      let t = e[0].at,
        n = this.singles.some((e) => Math.abs(e - t) < T) ? E : 8,
        r = Math.max(0, t - (performance.timeOrigin + performance.now()) - n),
        i = window.setTimeout(() => {
          if ((this.timers.delete(i), this.following)) return;
          let t = e.filter((e) => !e.fingers);
          if (t.length) {
            t.length === e.length && this.fingertips.fadeOut();
            let n = t[0].at;
            ((this.singles = this.singles.filter((e) => e > n - 2e3)),
              this.play(
                t,
                this.singles.some((e) => Math.abs(e - n) < T),
              ));
          } else this.fadeOut();
        }, r);
      this.timers.add(i);
    }
    pendulum() {
      return (
        this.hold && !this.following && !matchMedia(`(prefers-reduced-motion: reduce)`).matches
      );
    }
    spotX(e) {
      return this.positionX ?? e.pickX ?? e.strumZone.x0 + (e.strumZone.x1 - e.strumZone.x0) * 0.2;
    }
    offsetX(e) {
      return this.positionX === null && e.pickX !== void 0 ? 0 : A;
    }
    stringY(e) {
      let t = this.spotX(e);
      return (n) => {
        let r = e.strings[n];
        if (!r) return e.image.height / 2;
        let i = Math.max(0, Math.min(1, (t - r.nut.x) / (r.bridge.x - r.nut.x || 1)));
        return (r.nut.y + (r.bridge.y - r.nut.y) * i) * e.image.height;
      };
    }
    currentPose(e) {
      let t = this.swing;
      if (!t?.length) return null;
      if (e <= t[0].t) return { pose: t[0].pose, opacity: t[0].opacity };
      let n = t[t.length - 1];
      if (e >= n.t) return { pose: n.pose, opacity: n.opacity };
      for (let n = 1; n < t.length; n++) {
        let r = t[n];
        if (e > r.t) continue;
        let i = t[n - 1],
          a = r.t > i.t ? (e - i.t) / (r.t - i.t) : 1,
          o = (e, t) => e + (t - e) * a;
        return {
          pose: {
            x: o(i.pose.x, r.pose.x),
            y: o(i.pose.y, r.pose.y),
            angle: o(i.pose.angle, r.pose.angle),
          },
          opacity: o(i.opacity, r.opacity),
        };
      }
      return { pose: n.pose, opacity: n.opacity };
    }
    announce(e) {
      if (this.pending.some((t) => Math.abs(t.at - e.at) < O)) return;
      let t = { ...e, contact: null, started: !1, startedAt: 0 };
      this.pending.push(t);
      let n = Math.max(S, Math.min(C, e.beforeMs ?? e.durationMs)),
        r = e.at - (n - k) / 2,
        i = window.setTimeout(
          () => {
            (this.timers.delete(i),
              (t.started = !0),
              (t.startedAt = performance.now()),
              this.plan(t));
          },
          Math.max(0, r - (performance.timeOrigin + performance.now()) - 8),
        );
      this.timers.add(i);
    }
    plan(e) {
      let t = this.geometry;
      if (!t || this.dead || this.following || document.hidden || !this.hold) return;
      let n = this.stringY(t),
        r = n(0),
        i = n(t.strings.length - 1),
        a = e.direction === `down` ? r : i,
        o = e.direction === `down` ? i : r,
        s = Math.sign(o - a) || 1,
        c = a - s * x,
        l = o + s * x,
        u = (this.flipY ? -s : s) > 0 ? 1 : -1,
        d = this.spotX(t) * t.image.width + this.offsetX(t),
        f = (e) => ({
          x: d + 6 * ((e - c) / (l - c) - 0.5),
          y: e,
          angle: this.rock(u, (e - a) / (o - a || 1), !0),
        }),
        p = Math.max(S, Math.min(C, e.durationMs)),
        m = e.contact,
        h = m ? m.firstY : a,
        g = m ? m.lastY : o,
        _ = performance.timeOrigin,
        y = performance.now(),
        T = Math.max(y, (m ? m.at : e.at) - _),
        E = Math.min(p * 0.6, Math.max(0, m ? m.until - m.at : k)),
        D = Math.max(S, Math.min(C, e.afterMs ?? e.durationMs)),
        O = Math.max(0, (D - E) / 2),
        A = m || e.touch ? v : this.airOpacity,
        j = m || e.touch ? A : v,
        M = this.currentPose(y),
        N = M?.pose ?? f(c),
        P = M?.opacity ?? (this.motion ? v : 0),
        F = [{ t: y, pose: N, opacity: P }],
        I = f(h),
        L = e.startedAt > 0 && e.startedAt < T ? e.startedAt : y,
        R = Math.max(0, Math.min(0.98, (y - L) / (T - L || 1))),
        z = (e) => e ** +w,
        B = z(R);
      for (let e = 1; e <= 5; e++) {
        let t = R + (1 - R) * (e / 5),
          n = (z(t) - B) / (1 - B);
        F.push({
          t: Math.max(y, L + (T - L) * t),
          pose: {
            x: N.x + (I.x - N.x) * n,
            y: N.y + (I.y - N.y) * n,
            angle: N.angle + (I.angle - N.angle) * n,
          },
          opacity: e < 5 ? j : A,
        });
      }
      F.push({ t: T + E, pose: f(g), opacity: A });
      for (let e = 1; e <= 5; e++) {
        let t = e / 5,
          n = 1 - (1 - t) ** w;
        F.push({ t: T + E + O * t, pose: f(g + (l - g) * n), opacity: A });
      }
      let V = F[F.length - 1].t - y;
      if (V <= 0) return;
      let H = F.map((e) => ({
        offset: Math.min(1, (e.t - y) / V),
        opacity: e.opacity,
        transform: this.pose(e.pose.x, e.pose.y, e.pose.angle),
      }));
      P !== j && H.splice(1, 0, { offset: Math.min(H[1].offset ?? 1, b), opacity: j });
      for (let e of this.image.getAnimations()) e.cancel();
      ((this.motion = this.image.animate(H, { duration: V, easing: `linear`, fill: `forwards` })),
        (this.swing = F));
    }
    singles = [];
    play(e, t = !1) {
      let n = this.geometry;
      if (!n || this.dead || document.hidden || this.following) return;
      let r = this.spotX(n),
        i = (e) => {
          let t = n.strings[e.string];
          if (!t) return n.image.height / 2;
          let i = Math.max(0, Math.min(1, (r - t.nut.x) / (t.bridge.x - t.nut.x || 1)));
          return (t.nut.y + (t.bridge.y - t.nut.y) * i) * n.image.height;
        },
        a = e[0],
        o = e[e.length - 1],
        s = e.length > 1 && a.string !== o.string,
        c = (s && Math.sign(i(o) - i(a))) || -1,
        l = i(a),
        u = i(o),
        d = r * n.image.width + this.offsetX(n),
        f = (e, t, n) => this.pose(e, t, n),
        p = (this.flipY ? -c : c) > 0 ? 1 : -1,
        m = (e) => this.rock(p, e, s),
        h = matchMedia(`(prefers-reduced-motion: reduce)`).matches,
        g = this.hold && !t,
        _ = g ? v : 0,
        y = Math.max(0, o.at - a.at),
        b = t && s && !h,
        x = Math.max(0, Math.min(E, a.at - (performance.timeOrigin + performance.now()))),
        S = h ? 180 : b ? x + y + D : s ? Math.min(420, Math.max(260, y + 180)) : 240,
        C = (e) => Math.max(0, Math.min(1, e / S)),
        w = h
          ? [
              { offset: 0, opacity: _, transform: f(d, l, m(0)) },
              { offset: 0.35, opacity: v, transform: f(d, l, m(0)) },
              { offset: 1, opacity: _, transform: f(d, l, m(0)) },
            ]
          : b
            ? [
                { offset: 0, opacity: _, transform: f(d - 3, l - c * 20, m(-0.2)) },
                { offset: C(x), opacity: v, transform: f(d - 1, l, m(0)) },
                { offset: C(x + y), opacity: v, transform: f(d + 2, u, m(1)) },
                {
                  offset: C(x + y + D * 0.45),
                  opacity: v,
                  transform: f(d + 3, u + c * 15, m(1.12)),
                },
                { offset: 1, opacity: _, transform: f(d + 4, u + c * 22, m(1.2)) },
              ]
            : s
              ? [
                  { offset: 0, opacity: _, transform: f(d - 3, l - c * 20, m(-0.2)) },
                  { offset: 0.1, opacity: v, transform: f(d - 1, l - c * 12, m(-0.1)) },
                  { offset: 0.5, opacity: v, transform: f(d + 1, (l + u) / 2, m(0.5)) },
                  { offset: 0.9, opacity: v, transform: f(d + 3, u + c * 12, m(1.1)) },
                  { offset: 1, opacity: _, transform: f(d + 4, u + c * 20, m(1.2)) },
                ]
              : [
                  { offset: 0, opacity: _, transform: f(d - 4, l - c * 13, m(-0.1)) },
                  { offset: 0.18, opacity: v, transform: f(d, l, m(0)) },
                  { offset: 0.5, opacity: v, transform: f(d + 2, l, m(0.5)) },
                  { offset: 0.82, opacity: 0.85, transform: f(d + 4, l + c * 6, m(1)) },
                  { offset: 1, opacity: _, transform: f(d + 5, l + c * 13, m(1.1)) },
                ];
      for (let e of this.image.getAnimations()) e.cancel();
      this.motion = this.image.animate(w, {
        duration: S,
        easing: s && !h ? `linear` : `ease-out`,
        fill: g ? `forwards` : `none`,
      });
    }
  };
export { f as n, M as t };
