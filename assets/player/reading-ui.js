// Presentation preferences only. Score ticks, audio and selection stay with view/transport.
export function mountReadingUI(panel) {
  const css = document.createElement('link');
  css.rel = 'stylesheet';
  css.href = '/MyGuitar/assets/music-reading.css';
  document.head.append(css);
  const toolsCss = document.createElement('link');
  toolsCss.rel = 'stylesheet';
  toolsCss.href = '/MyGuitar/assets/music-tools.css';
  document.head.append(toolsCss);
  panel.dataset.toolsUi = 'ready';
  const pick = panel.querySelector('[data-practice-pick]');
  pick.onclick = () => {
    const original = panel.querySelector('[data-select-range]');
    if (original.getAttribute('aria-pressed') !== 'true') original.click();
    const table = panel.querySelector('.score-tab');
    table.scrollIntoView({ block: 'center' });
    table.focus({ preventScroll: true });
  };
  panel.dataset.readingUi = 'ready';
  const options = panel.querySelector('.score-tab-size');
  const menu = options.querySelector('.score-reading-options');
  function position() {
    if (!options.open) return;
    const anchor = options.querySelector('summary').getBoundingClientRect();
    const box = menu.getBoundingClientRect();
    menu.style.left = `${Math.max(12, Math.min(innerWidth - box.width - 12, anchor.right - box.width))}px`;
    menu.style.top = `${Math.max(12, anchor.bottom + box.height + 8 < innerHeight - 12 ? anchor.bottom + 6 : anchor.top - box.height - 6)}px`;
  }
  options.addEventListener('toggle', position);
  window.addEventListener('resize', position);
  const scrolled = () => {
    if (!options.open) return;
    const anchor = options.querySelector('summary').getBoundingClientRect();
    if (anchor.bottom < 0 || anchor.top > innerHeight) options.open = false;
    else position();
  };
  panel.addEventListener('scroll', scrolled);
  for (const [selector, attribute] of [
    ['[data-tab-durations]', 'data-show-durations'],
    ['[data-tab-indications]', 'data-show-indications'],
    ['[data-tab-precise]', 'data-show-precise'],
  ]) {
    const input = panel.querySelector(selector);
    const update = () => panel.toggleAttribute(attribute, input.checked);
    input.addEventListener('change', update);
    update();
  }
  const outside = (event) => {
    if (!options.contains(event.target) && !event.target.closest('.gui-select-popup'))
      options.open = false;
  };
  const key = (event) => {
    if (event.key !== 'Escape' || !options.open || !options.contains(event.target)) return;
    if (event.target.closest('[aria-expanded=true],[role=listbox]')) return;
    event.preventDefault();
    event.stopPropagation();
    options.open = false;
    options.querySelector('summary').focus({ preventScroll: true });
  };
  document.addEventListener('pointerdown', outside, true);
  panel.addEventListener('keydown', key);
  return {
    destroy() {
      document.removeEventListener('pointerdown', outside, true);
      panel.removeEventListener('keydown', key);
      options.removeEventListener('toggle', position);
      window.removeEventListener('resize', position);
      panel.removeEventListener('scroll', scrolled);
    },
  };
}
