import { u as e } from './i18n-S-B_ADX3.js';
import { s as t } from './pages-BcWw82Rz.js';
function n(n, r, i, a = !0) {
  let o = t(n, r, i),
    s = a
      ? r
        ? e(`Key {key}, capo {capo}`, { key: n, capo: r })
        : e(`Key {key}`, { key: n })
      : r
        ? e(`{key}, capo {capo}`, { key: n, capo: r })
        : n;
  return o === n ? s : e(`{key}: sounds {sound}`, { key: s, sound: o });
}
export { n as keyText };
