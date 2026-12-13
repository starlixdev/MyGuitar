const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      'assets/assignments-CItFlODN.js',
      'assets/levels-D14XIcuv.js',
      'assets/music-B3Lp4KF_.js',
      'assets/notes-B0u1JHH8.js',
      'assets/keys-BmcoUeIG.js',
      'assets/main-BBPtJzU8.js',
      'assets/signals-CSqnLZAQ.js',
      'assets/msg-Dfvzj6n2.js',
      'assets/audio-CMaXBdLq.js',
      'assets/notes-BHX5YtbP.js',
      'assets/analytics-BOt-bZiq.js',
      'assets/catalog-CrWjazFb.js',
      'assets/rolldown-runtime-DK3Fl9T5.js',
      'assets/hold-CZC4kSUp.js',
      'assets/early-F-7VY4IS.js',
      'assets/register-BTPuKY8-.js',
      'assets/preact-DQLwzdTU.js',
      'assets/headstock-orientation-DAqq-aBx.js',
      'assets/acoustic-art-BB5Lb9jE.js',
      'assets/brand-kbYwbHc1.js',
      'assets/main-X2IgubV8.css',
      'assets/chordSymbol-BUnYjfCz.js',
    ]),
) => i.map((i) => d[i]);
import { r as e } from './signals-CSqnLZAQ.js';
import { c as t } from './analytics-BOt-bZiq.js';
import { o as n, r } from './dist-Cm-Jdib2.js';
var i = `vg-chord-assignments-v2`,
  a = `vg-chord-assignments-v1`,
  o = (e) => !!e && typeof e == `object` && Object.keys(e).length > 0;
async function s() {
  let e = await r(i),
    n = e ? void 0 : await r(a),
    s = e && typeof e == `object` ? e : { key: n };
  if (!o(s.letters) && !o(s.key)) return { letters: {}, key: {} };
  let { parseAssignments: c } = await t(
    async () => {
      let { parseAssignments: e } = await import(`./assignments-CItFlODN.js`);
      return { parseAssignments: e };
    },
    __vite__mapDeps([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21]),
  );
  return { letters: o(s.letters) ? c(s.letters) : {}, key: o(s.key) ? c(s.key) : {} };
}
async function c(t) {
  let r = t.chordAssignments.value,
    a = { letters: {}, key: {} };
  try {
    a = await s();
  } catch {}
  let o = t.chordLayout.peek();
  (t.chordAssignments.value === r
    ? (t.chordAssignments.value = a[o])
    : ((a = { ...a, [o]: t.chordAssignments.value }), n(i, a).catch(() => {})),
    e(() => {
      let e = t.chordLayout.value;
      e !== o && ((o = e), (t.chordAssignments.value = a[e]));
    }),
    e(() => {
      let e = t.chordAssignments.value;
      a[o] !== e && ((a = { ...a, [o]: e }), n(i, a).catch(() => {}));
    }));
}
export { c as loadAssignments };
