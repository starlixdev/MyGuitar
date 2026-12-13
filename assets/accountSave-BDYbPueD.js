import { t as e } from './rolldown-runtime-DK3Fl9T5.js';
import { u as t } from './i18n-S-B_ADX3.js';
import { a as n, c as r, i } from './library-KCiM85ux.js';
var a = e({ recordingSave: () => o });
async function o(e) {
  let [a, o] = await Promise.all([n(e), i(e)]);
  if (!a || !o) throw Error(t(`That take is no longer on this device.`));
  let { id: s, name: c, audioBytes: l, audioMime: u, ...d } = a;
  return (
    (d.arrangement ??= r(d.rhythm)),
    { id: s, document: { kind: `recording`, version: 1, title: c, performance: d, events: o } }
  );
}
export { o as n, a as t };
