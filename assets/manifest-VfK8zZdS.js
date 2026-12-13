import { h as e } from './notes-BHX5YtbP.js';
function t(e) {
  try {
    return e(`audio/ogg; codecs=opus`) ? `opus` : `aac`;
  } catch {
    return `aac`;
  }
}
function n(e, t) {
  return t === `opus` ? (e.codecs?.opus?.ext ?? `.ogg`) : (e.codecs?.aac?.ext ?? `.m4a`);
}
function r(e) {
  if (!e || typeof e != `object`) return !1;
  let t = e;
  return (
    Array.isArray(t.zones) &&
    t.zones.every((e) => typeof e?.midi == `number` && Array.isArray(e.layers))
  );
}
var i = [`pick`, `release`, `dead`, `squeak`, `palm`, `fretmute`];
function a(e, t) {
  return t === 0 ? e : Math.max(2, e);
}
var o = 0.6,
  s = 40,
  c = 64;
function l(e, t) {
  if (t.kind !== `zone`) return 0;
  let n = e.zones[t.zone],
    r = n.layers[t.layer],
    i = Math.abs((r.velLo + r.velHi) / 2 - o),
    a = n.midi < s ? s - n.midi : n.midi > c ? n.midi - c : 0;
  return i * 1e3 + a;
}
function u(e, t) {
  let n = [],
    r = [];
  e.zones.forEach((e, i) => {
    e.layers.forEach((e, o) => {
      e.files.forEach((s, c) => {
        if (a(e.tier, c) !== t) return;
        let l = {
          kind: `zone`,
          zone: i,
          layer: o,
          file: s,
          gainDb: e.gainDb ?? 0,
          voiceDb: e.voiceDb?.[c] ?? 0,
          hitDb: e.hitDb?.[c] ?? 0,
        };
        e.hitSlope &&
          typeof e.hitAt == `number` &&
          Object.assign(l, { hitAt: e.hitAt, hitSlope: e.hitSlope });
        let u = e.glideCents?.[c];
        u && Object.assign(l, { glideCents: u, glideSec: e.glideSec?.[c] ?? 0.1 });
        let d = e.ringDb?.[c];
        (d?.some((e) => e > 0) && (l.ringDb = d), (c === 0 ? n : r).push(l));
      });
    });
  });
  let o = [];
  for (let n of i)
    for (let r of e.noises?.[n] ?? []) {
      if (r.tier !== t) continue;
      let e = { kind: `noise`, noise: n, file: r.file, gainDb: r.gainDb ?? 0 };
      (typeof r.midi == `number` && (e.midi = r.midi), o.push(e));
    }
  if (t >= 2) {
    let t = (t, n) => l(e, t) - l(e, n);
    (n.sort(t), r.sort(t));
  }
  return [...n, ...o, ...r];
}
function d(t, n, r) {
  let i = t.zones.map((e) => ({ midi: e.midi, string: e.string, available: !0 })),
    a = new Set(r.map((t) => e(i, t)).filter((e) => e >= 0)),
    o = [];
  for (let e of [1, 2, 3])
    for (let r of u(t, e))
      if (r.kind === `zone`) {
        let e = t.zones[r.zone].layers,
          i = Math.min(n, e.length - 1);
        a.has(r.zone) && r.layer === i && r.file === e[i].files[0] && o.push(r);
      } else (r.midi === void 0 || [...a].some((e) => t.zones[e].midi === r.midi)) && o.push(r);
  return o;
}
export { t as a, d as i, a as n, u as o, r, n as t };
