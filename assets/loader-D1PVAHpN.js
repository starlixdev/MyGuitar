// Edição local: Carregamento progressivo, decodificação e seleção das amostras originais.
// Caminhos originais preservados. Consulte docs/ARQUITETURA.md antes de renomear módulos.
const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      'assets/loopBuilder-oHK0q8cD.js',
      'assets/notes-BHX5YtbP.js',
      'assets/main-BBPtJzU8.js',
      'assets/signals-CSqnLZAQ.js',
      'assets/msg-Dfvzj6n2.js',
      'assets/audio-CMaXBdLq.js',
      'assets/music-B3Lp4KF_.js',
      'assets/analytics-BOt-bZiq.js',
      'assets/catalog-CrWjazFb.js',
      'assets/rolldown-runtime-DK3Fl9T5.js',
      'assets/notes-B0u1JHH8.js',
      'assets/hold-CZC4kSUp.js',
      'assets/early-F-7VY4IS.js',
      'assets/register-BTPuKY8-.js',
      'assets/preact-DQLwzdTU.js',
      'assets/levels-D14XIcuv.js',
      'assets/keys-BmcoUeIG.js',
      'assets/headstock-orientation-DAqq-aBx.js',
      'assets/acoustic-art-BB5Lb9jE.js',
      'assets/brand-kbYwbHc1.js',
      'assets/main-X2IgubV8.css',
    ]),
) => i.map((i) => d[i]);
import { o as e } from './notes-BHX5YtbP.js';
import { c as t } from './analytics-BOt-bZiq.js';
import { Ht as n, Lt as r, Rt as i } from './main-BBPtJzU8.js';
import { a, i as o, o as s, r as c, t as l } from './manifest-VfK8zZdS.js';
import { n as u, t as d } from './onset-D5ua4l1M.js';
function f(e) {
  let t = [],
    n = [];
  for (let r of e.zones) {
    let e = [],
      i = [];
    for (let t of r.layers) {
      let n = i.findIndex((e) => e.velLo === t.velLo && e.velHi === t.velHi);
      (n < 0 && ((n = i.length), i.push({ velLo: t.velLo, velHi: t.velHi })), e.push(n));
    }
    (t.push(e), n.push(i));
  }
  return { map: t, groups: n };
}
function p(e) {
  if (e.length === 0) return NaN;
  let t = [...e].sort((e, t) => e - t),
    n = t.length >> 1;
  return t.length % 2 ? t[n] : (t[n - 1] + t[n]) / 2;
}
function m(t, n, r = 1, i = 12) {
  let a = p(t.filter((e) => e > 1e-5));
  if (!(a > 0)) return { gain: 1, trims: t.map(() => 1) };
  let o = (e, t) => Math.max(-t, Math.min(t, e));
  return {
    gain: e(o(20 * Math.log10(n / a), 24)),
    trims: t.map((t) => (t > 1e-5 ? e(o(r * 20 * Math.log10(a / t), i)) : 1)),
  };
}
function h(e) {
  let t = Math.tan((Math.PI * 1681.974450955533) / e),
    n = 0.7071752369554196,
    r = 10 ** (3.999843853973347 / 20),
    i = r ** 0.4996667741545416,
    a = 1 + t / n + t * t,
    o = [
      (r + (i * t) / n + t * t) / a,
      (2 * (t * t - r)) / a,
      (r - (i * t) / n + t * t) / a,
      (2 * (t * t - 1)) / a,
      (1 - t / n + t * t) / a,
    ];
  t = Math.tan((Math.PI * 38.13547087602444) / e);
  let s = 0.5003270373238773;
  return ((a = 1 + t / s + t * t), [o, [1, -2, 1, (2 * (t * t - 1)) / a, (1 - t / s + t * t) / a]]);
}
function g(e, t, n, r) {
  let i = Math.min(e.length, n + r);
  if (i <= n) return 0;
  let [a, o] = h(t),
    s = 0,
    c = 0,
    l = 0,
    u = 0,
    d = 0,
    f = 0,
    p = 0;
  for (let t = n; t < i; t++) {
    let n = e[t],
      r = a[0] * n + a[1] * s + a[2] * c - a[3] * l - a[4] * u,
      i = r - 2 * l + u - o[3] * d - o[4] * f;
    ((c = s), (s = n), (f = d), (d = i), (u = l), (l = r), (p += i * i));
  }
  return Math.sqrt(p / (i - n));
}
function _(e, t) {
  let { map: n, groups: r } = f(t);
  return (
    e.stats.clear(),
    (e.splits = [
      ...new Set(t.zones.flatMap((e) => e.layers.map((e) => Math.min(1, e.velHi)))),
    ].sort((e, t) => e - t)),
    (e.zones = t.zones.map((t, n) => ({
      midi: t.midi,
      string: t.string,
      available: !1,
      layers: (r[n] ?? []).map((t) => {
        let n = `${t.velLo}:${t.velHi}`,
          r = e.stats.get(n);
        return (
          r || e.stats.set(n, (r = { velHi: t.velHi, takes: [], gain: 1 })),
          { ...t, takes: [], rr: 0, available: !1, stats: r }
        );
      }),
    }))),
    { map: n }
  );
}
function v(e, t, n, i) {
  let a = e.zones[t],
    o = a?.layers[n];
  a &&
    o &&
    (o.takes.push(i),
    (o.available = !0),
    (a.available = !0),
    (e.available = !0),
    o.stats.takes.push(i),
    b(e, o.stats),
    r[e.id] && e.loopQueue.push({ take: i, midi: a.midi }));
}
function y(e, t, n) {
  let r = e.noises.get(t);
  (r || e.noises.set(t, (r = [])), r.push(n));
}
function b(e, t) {
  let { gain: n, trims: r } = m(
    t.takes.map((e) => e.rms),
    i,
  );
  ((t.gain = n), t.takes.forEach((e, t) => (e.trim = r[t] ?? 1)));
  let a = null;
  for (let t of e.stats.values()) t.takes.length && (!a || t.velHi > a.velHi) && (a = t);
  e.noiseRef = a ? a.gain * p(a.takes.map((e) => e.voice ?? 1)) : 1;
}
var x = 0.3,
  S = { ring: !0 },
  C = typeof location < `u` && new URLSearchParams(location.search).get(`glide`) === `old`;
function w(e, n) {
  r[n.id] &&
    n.loopQueue.length !== 0 &&
    t(
      () => import(`./loopBuilder-oHK0q8cD.js`).then((t) => t.scheduleLoops(e, n)),
      __vite__mapDeps([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20]),
    ).catch((e) => console.warn(`[audio] sustain loops unavailable:`, e));
}
function T(e) {
  return new Promise((t) => {
    typeof requestIdleCallback == `function`
      ? requestIdleCallback(() => t(), { timeout: e })
      : setTimeout(t, Math.min(e, 300));
  });
}
function E(e) {
  return e.interacted?.()
    ? Promise.resolve()
    : new Promise((e) => {
        let t = [`pointerdown`, `keydown`],
          n = () => {
            for (let e of t) window.removeEventListener(e, n, !0);
            e();
          };
        for (let e of t) window.addEventListener(e, n, { capture: !0, passive: !0 });
      });
}
function D() {
  return navigator.connection ?? {};
}
async function O(e, t, n) {
  let r = 0;
  await Promise.all(
    Array.from({ length: Math.min(t, e.length) }, async () => {
      for (; r < e.length;) {
        let t = e[r++];
        await n(t);
      }
    }),
  );
}
function k(e) {
  return `/MyGuitar/samples/${e}/`;
}
var A = class {
  ctx;
  bank;
  manifest;
  hooks;
  codec;
  failures = 0;
  fetched = !1;
  map;
  constructor(e, t, n, r) {
    ((this.ctx = e),
      (this.bank = t),
      (this.manifest = n),
      (this.hooks = r),
      (this.codec = a((e) => document.createElement(`audio`).canPlayType(e))),
      (this.map = _(t, n).map));
  }
  url(e, t) {
    return k(this.bank.dir) + e + l(this.manifest, t);
  }
  async fetchDecode(e, t) {
    let n = await fetch(this.url(e, t));
    if (!n.ok) throw Error(`HTTP ${n.status}`);
    let r = await n.arrayBuffer();
    return ((this.fetched = !0), { buffer: await this.ctx.decodeAudioData(r), codec: t });
  }
  async decode(e) {
    try {
      return await this.fetchDecode(e, this.codec);
    } catch (t) {
      if (this.codec === `opus`)
        try {
          let t = await this.fetchDecode(e, `aac`);
          return ((this.codec = `aac`), t);
        } catch {}
      return (this.failures++ < 3 && console.warn(`[audio] could not load sample ${e}:`, t), null);
    }
  }
  primingHint(e, t) {
    let n =
        (e === `opus` ? this.manifest.codecs?.opus : this.manifest.codecs?.aac)?.primingSamples ??
        0,
      r = this.manifest.sampleRate || t.sampleRate;
    return n > 0 ? Math.round((n * t.sampleRate) / r) : 0;
  }
  async job(t) {
    let r = await this.decode(t.file);
    if ((this.bank.progress.loaded++, r)) {
      let { buffer: i, codec: a } = r,
        o = i.getChannelData(0),
        s = u(o, i.sampleRate, { hintSamples: this.primingHint(a, i) }),
        c = {
          buffer: i,
          offset: s / i.sampleRate,
          lead: d(o, i.sampleRate, s),
          gain: e(t.gainDb),
          rms: g(o, i.sampleRate, s, Math.round(x * i.sampleRate)),
          trim: 1,
        };
      t.kind === `zone`
        ? ((c.file = t.file),
          t.voiceDb && (c.voice = e(t.voiceDb)),
          t.glideCents &&
            !(C && this.bank.id !== `bass`) &&
            (c.glide = { cents: t.glideCents, sec: t.glideSec ?? 0.1 }),
          t.ringDb && S.ring && (c.ring = n(t.ringDb) ?? void 0),
          (t.hitDb || t.hitSlope) &&
            ((c.hit = t.hitDb),
            t.hitSlope && Object.assign(c, { hitAt: t.hitAt, hitSlope: t.hitSlope })),
          v(this.bank, t.zone, this.map[t.zone]?.[t.layer] ?? 0, c))
        : (t.midi !== void 0 && (c.midi = t.midi), y(this.bank, t.noise, c));
    }
    this.bank.status === `loading` && this.hooks.changed(this.bank);
  }
  async part(e, t, n) {
    let r = o(this.manifest, e, t);
    ((this.bank.progress.total += r.length),
      await O(r, n, async (e) => {
        (this.hooks.wanted?.() ?? `now`) !== `never` && (await this.job(e));
      }));
  }
  async tier(e, t) {
    let n = s(this.manifest, e);
    ((this.bank.progress.total += n.length),
      await O(n, t, async (t) => {
        (await this.wanted(e)) && (await this.job(t));
      }));
  }
  async wanted(e) {
    for (;;) {
      let t = this.hooks.wanted?.() ?? `now`;
      if (t === `never`) return !1;
      if (t === `now` || e === 1) return !0;
      await new Promise((e) => setTimeout(e, 1e3));
    }
  }
};
async function j(e, t, n, r) {
  ((t.status = `loading`), (t.progress = { loaded: 0, total: 0, tier: 0 }), n.changed(t));
  let i;
  try {
    let e = await fetch(k(t.dir) + `manifest.json`, { cache: `no-cache` });
    if (!e.ok) throw Error(`HTTP ${e.status}`);
    let n = await e.json();
    if (!c(n)) throw Error(`invalid manifest`);
    i = n;
  } catch (e) {
    (console.warn(`[audio] no samples for ${t.id}, using the fallback voice:`, e),
      (t.progress.unavailable = `network`),
      (t.status = `ready`),
      n.changed(t));
    return;
  }
  let a = new A(e, t, i, n);
  if (r) {
    (await a.part(r.layer, r.notes, 4),
      (t.progress.tier = +!!t.available),
      t.available || (t.progress.unavailable = a.fetched ? `decode` : `network`),
      (t.progress.complete = !0),
      (t.status = `ready`),
      n.changed(t),
      t.available && w(e, t));
    return;
  }
  (await a.tier(1, 6),
    (t.progress.tier = +!!t.available),
    t.available || (t.progress.unavailable = a.fetched ? `decode` : `network`),
    (t.status = `ready`),
    n.changed(t),
    t.available &&
      (w(e, t),
      (async () => {
        let r = D(),
          i = () => {
            ((t.progress.complete = !0), n.changed(t));
          };
        if (r.saveData) {
          i();
          return;
        }
        let o = r.effectiveType !== void 0 && /2g|3g/.test(r.effectiveType),
          s = navigator.deviceMemory,
          c =
            /Android|iPhone|iPad|Mobile/i.test(navigator.userAgent) ||
            (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
        if (
          ((o || c || (s !== void 0 && s < 4)) && (await E(n)),
          await T(3e3),
          await a.tier(2, 3),
          t.available && (t.progress.tier = 2),
          n.changed(t),
          w(e, t),
          o || c || (s !== void 0 && s < 4))
        ) {
          i();
          return;
        }
        (await T(5e3), await a.tier(3, 2), n.changed(t), w(e, t), i());
      })().catch((e) => console.warn(`[audio] background sample load failed:`, e))));
}
export { S as LOAD_DEV, j as loadBank };
