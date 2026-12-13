import { Gt as e } from './main-BBPtJzU8.js';
var t = {
  room: { rt60: 1.2, preDelaySec: 0.006, brightHz: 9e3, darkHz: 2500 },
  hall: { rt60: 2.8, preDelaySec: 0.02, brightHz: 8e3, darkHz: 1500 },
};
function n(t, n, r = 1) {
  let i = Math.round(n.preDelaySec * t),
    a = i + Math.round(n.rt60 * t),
    o = [new Float32Array(a), new Float32Array(a)],
    s = Math.max(1, Math.round(0.003 * t)),
    c = -6.907755 / (n.rt60 * t);
  for (let l = 0; l < 2; l++) {
    let u = e(r * 2 + l + 1),
      d = o[l],
      f = 0;
    for (let e = i; e < a; e++) {
      let r = (e - i) / (a - i),
        o = n.brightHz * (n.darkHz / n.brightHz) ** +r,
        l = 1 - Math.exp((-2 * Math.PI * o) / t),
        p = u() * 2 - 1;
      f += l * (p - f);
      let m = Math.exp(c * (e - i)) * Math.min(1, (e - i) / s);
      d[e] = f * m;
    }
  }
  return o;
}
export { t as REVERB_SPECS, n as generateImpulse };
