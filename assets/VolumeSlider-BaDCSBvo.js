import { n as e } from './preact-DQLwzdTU.js';
import { i as t } from './format-Bi_fdRK5.js';
function n({ label: n, title: r, value: i, onChange: a }) {
  return e(`label`, {
    class: `vol`,
    children: [
      e(`span`, { class: `vol-label`, children: n }),
      e(`input`, {
        type: `range`,
        min: `0`,
        max: `1`,
        step: `0.01`,
        title: r,
        value: String(i),
        style: { '--volume-position': `${i * 100}%` },
        'aria-valuetext': t(i),
        onInput: (e) => a(Number(e.currentTarget.value)),
      }),
      e(`span`, { class: `vol-value`, 'aria-hidden': `true`, children: t(i) }),
    ],
  });
}
export { n as t };
