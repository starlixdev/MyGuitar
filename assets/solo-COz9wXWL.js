var e = [
    [
      `Digit1`,
      `Digit2`,
      `Digit3`,
      `Digit4`,
      `Digit5`,
      `Digit6`,
      `Digit7`,
      `Digit8`,
      `Digit9`,
      `Digit0`,
    ],
    [`KeyQ`, `KeyW`, `KeyE`, `KeyR`, `KeyT`, `KeyY`, `KeyU`, `KeyI`, `KeyO`, `KeyP`],
    [`KeyA`, `KeyS`, `KeyD`, `KeyF`, `KeyG`, `KeyH`, `KeyJ`, `KeyK`, `KeyL`, `Semicolon`],
    [`KeyZ`, `KeyX`, `KeyC`, `KeyV`, `KeyB`, `KeyN`, `KeyM`, `Comma`, `Period`, `Slash`],
  ],
  t = new Map();
e.forEach((e, n) => e.forEach((e, r) => t.set(e, { row: n, col: r })));
function n(t, n, r = 6, i = !1) {
  let a = e.length;
  if (t < 0 || t >= a) return null;
  if (i) {
    let e = t + (r > a && n ? r - a : 0);
    return e < r ? e : null;
  }
  let o = (r > a && n ? a - 1 : r - 1) - t;
  return o >= 0 && o < r ? o : null;
}
function r(e, r, a, o = 6, s = !1) {
  let c = t.get(e);
  if (!c) return null;
  let l = n(c.row, r, o, s);
  return l === null ? null : { string: l, fret: i(a) + c.col };
}
function i(e) {
  return Math.max(0, Math.min(12, Math.round(e)));
}
export { i as n, r, e as t };
