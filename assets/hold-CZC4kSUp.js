function e(e, t) {
  typeof e.cancelAndHoldAtTime == `function`
    ? e.cancelAndHoldAtTime(t)
    : e.cancelScheduledValues(t);
}
function t(e, t) {
  if (typeof e.cancelAndHoldAtTime == `function`) e.cancelAndHoldAtTime(t);
  else {
    let n = e.value;
    (e.cancelScheduledValues(t), e.setValueAtTime(n, t));
  }
}
export { t as n, e as t };
