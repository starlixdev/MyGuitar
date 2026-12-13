import { o as e } from './signals-CSqnLZAQ.js';
import { h as t, v as n } from './register-BTPuKY8-.js';
import { d as r, i, l as a, n as o, s } from './preact-DQLwzdTU.js';
import { n as c } from './brand-kbYwbHc1.js';
import { o as l } from './link-BcVYThMr.js';
import { u } from './i18n-S-B_ADX3.js';
import { d, l as f, o as p, r as m, t as h } from './library-D8XbmPgM.js';
import { v as g } from './presets-DyRXxPv2.js';
import { n as _ } from './format-VBfQu45A.js';
function v({
  prepare: e,
  disabled: t,
  onSaved: n,
  onSignIn: r,
  kind: l = `recording`,
  alreadySaved: d = !1,
  changeKey: p,
}) {
  let [m, h] = s(!1),
    [g, _] = s(!1),
    [v, y] = s(``),
    b = i(!1),
    x = i(p);
  ((x.current = p), a(() => y(``), [p]));
  async function S() {
    if (b.current) return;
    b.current = !0;
    let t = x.current;
    (h(!0), y(``));
    try {
      if (r) {
        await r();
        return;
      }
      let t = await f(await e());
      t && (n?.(t.revision), _(l === `recording`));
    } catch (e) {
      t === x.current &&
        y(e instanceof Error ? e.message : u(`Could not reach Guitoro. Please try again.`));
    } finally {
      ((b.current = !1), h(!1));
    }
  }
  return c.accounts
    ? o(`span`, {
        class: `library-save`,
        children: [
          o(`button`, {
            type: `button`,
            class: `btn`,
            disabled: t || m || g || d,
            onClick: S,
            children: u(
              g || d
                ? `Saved to My Library`
                : m
                  ? `Saving…`
                  : r
                    ? l === `song`
                      ? `Sign in to save your song`
                      : `Sign in to save your recording`
                    : `Save to My Library`,
            ),
          }),
          v && o(`span`, { role: `alert`, children: v }),
        ],
      })
    : null;
}
function y(e = 0) {
  let [t, n] = s([]),
    [r, i] = s(null),
    [o, u] = s(`loading`),
    d = m.value,
    f = l.value;
  return (
    a(() => {
      if (!c.accounts) return;
      let e = !0;
      return (
        p()
          .then((t) => {
            e && (n(t.items), i(null), u(`ready`));
          })
          .catch((t) => {
            e &&
              (n([]),
              i(t instanceof h ? t : null),
              u(t instanceof h && t.status === 401 ? `guest` : `error`));
          }),
        () => {
          e = !1;
        }
      );
    }, [d, f, e]),
    { items: t, state: o, error: r }
  );
}
var b = e({ id: null, source: ``, notes: [] }),
  x = e(null),
  S = new Map();
function C(e) {
  return e.libraryRevision ? `library:` + e.id + `:` + e.libraryRevision : (e.id ?? ``);
}
function w(e, t, n) {
  let r = C(e),
    i = S.get(r),
    a = { ...e, source: t, libraryRevision: n };
  (S.delete(r), i !== void 0 && i !== t && S.set(C(a), i));
  let o = b.peek();
  o.id === e.id && o.libraryRevision === e.libraryRevision && (b.value = a);
}
function T(e) {
  (_(e.progression.peek()) || _(e.sessionSong.peek()?.id)) &&
    (e.recorderState.peek() !== `idle` ||
      e.recordRequested.peek() ||
      ((e.playRequested.value = !1), g(e)));
}
function E(e, n) {
  let r = b.peek();
  (((n.id ?? null) !== r.id || (r.id === null && n.source !== r.source)) && T(e),
    (x.value = null),
    (b.value = { id: null, notes: [], ...n }),
    t(e, `songEditor`));
}
function D(e) {
  ((n.value = `mine`), t(e, `songs`));
}
function O(e, t) {
  return { kind: `song`, version: 1, title: e, source: t };
}
function k({ title: e, source: t, revision: n, state: r, prepare: i, disabled: c, onSaved: l }) {
  let [u, f] = s(null);
  return (
    a(() => {
      if (!n) return;
      let r = !0,
        i = new TextEncoder().encode(JSON.stringify(O(e, t)));
      return (
        crypto.subtle
          .digest(`SHA-256`, i)
          .then((i) => {
            let a = Array.from(new Uint8Array(i), (e) => e.toString(16).padStart(2, `0`)).join(``);
            r && a === n && f({ source: t, title: e, revision: n });
          })
          .catch(() => {}),
        () => {
          r = !1;
        }
      );
    }, [n, e, t]),
    o(v, {
      kind: `song`,
      prepare: i,
      changeKey: JSON.stringify([e, t, n ?? ``]),
      disabled: c || r === `loading`,
      alreadySaved: !!u && u.revision === n && u.title === e && u.source === t,
      onSignIn: r === `guest` ? () => d(i()) : void 0,
      onSaved: l,
    })
  );
}
var A = `.gp,.gp3,.gp4,.gp5,.gpx`,
  j =
    typeof navigator < `u` &&
    (/iPhone|iPad|iPod/.test(navigator.userAgent) ||
      (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1)),
  M = e(!1);
function N({ onFile: e, class: t, title: n, children: a }) {
  let s = i(null),
    c = M.value;
  return o(r, {
    children: [
      o(`input`, {
        ref: s,
        type: `file`,
        accept: j ? void 0 : A,
        hidden: !0,
        onChange: (t) => {
          let n = t.currentTarget.files?.[0];
          ((t.currentTarget.value = ``), n && !M.peek() && e(n));
        },
      }),
      o(`button`, {
        type: `button`,
        class: t,
        title: n,
        disabled: c,
        'aria-busy': c || void 0,
        onClick: () => s.current?.click(),
        children: c ? u(`Opening the file...`) : a,
      }),
    ],
  });
}
var P = () =>
    o(`svg`, {
      viewBox: `0 0 24 24`,
      'aria-hidden': `true`,
      children: o(`path`, { d: `m8 5 12 7-12 7Z`, fill: `currentColor` }),
    }),
  F = () =>
    o(`svg`, {
      viewBox: `0 0 24 24`,
      'aria-hidden': `true`,
      children: o(`rect`, {
        x: `6`,
        y: `6`,
        width: `12`,
        height: `12`,
        rx: `2`,
        fill: `currentColor`,
      }),
    });
export {
  k as a,
  D as c,
  b as d,
  x as f,
  v as g,
  y as h,
  M as i,
  S as l,
  E as m,
  F as n,
  O as o,
  T as p,
  N as r,
  w as s,
  P as t,
  C as u,
};
