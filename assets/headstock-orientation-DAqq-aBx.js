var e = {
    bass: { cutX: 477 / 2400, axisY: 400 / 800 },
    electric: { cutX: 468 / 2400, axisY: 383 / 800 },
  },
  t = `M370 340 C389 347 398 353 413 354 C437 356 459 357 477 357 L477 400 L370 400Z`;
function n(e) {
  return e === `electric`
    ? [
        { from: 0, to: 400, scaleX: 468 / 447, shear: 0.056, offset: -25.984 },
        {
          from: 400,
          to: 447,
          scaleX: 468 / 447,
          shear: 0.056 - 3 / 47,
          offset: -25.984 + 1200 / 47,
        },
      ]
    : [
        { from: 0, to: 410, scaleX: 1, shear: 0.08, offset: -14.72 },
        { from: 410, to: 477, scaleX: 1, shear: -19.08 / 67, offset: 134.83820895522388 },
      ];
}
export { e as n, n as r, t };
