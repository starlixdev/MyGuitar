// Keep DOM focus intact; only its presentation follows the input method.
export function mountFocusAppearance() {
  const root = document.documentElement;
  if (root.hasAttribute('data-focus-mode')) return;
  root.dataset.focusMode = 'pointer';
  const stylesheet = document.createElement('link');
  stylesheet.rel = 'stylesheet';
  stylesheet.href = '/MyGuitar/assets/focus-appearance.css';
  document.head.append(stylesheet);
  const directional = new Set([
    'ArrowUp',
    'ArrowDown',
    'ArrowLeft',
    'ArrowRight',
    'Home',
    'End',
    'PageUp',
    'PageDown',
  ]);
  const navigationWidgets = [
    '[role="menu"]',
    '[role="menubar"]',
    '[role="listbox"]',
    '[role="combobox"]',
    '[role="tablist"]',
    '[role="radiogroup"]',
    '[aria-haspopup="menu"]',
    '[aria-haspopup="listbox"]',
    '.myguitar-instruments',
    '.gui-select',
    '.gui-select-popup',
    '[data-piano-note]',
    '[popovertarget="myguitar-options-popup"]',
    '#myguitar-options-popup',
  ].join(',');
  const openOverlays =
    'dialog[open],[role="dialog"],[popover]:popover-open:not([role="tooltip"]),.myguitar-instruments[open],.guitar-view-switch[data-open],.new-guitar-zoom[data-expanded="true"]';
  window.addEventListener(
    'pointerdown',
    (event) => {
      if (event.isTrusted) root.dataset.focusMode = 'pointer';
    },
    { capture: true, passive: true },
  );
  window.addEventListener(
    'keydown',
    (event) => {
      if (!event.isTrusted || event.isComposing || event.ctrlKey || event.metaKey || event.altKey)
        return;
      // Playback shortcuts and field editing keep the current presentation.
      // Moving between controls or returning from an overlay needs a focus ring.
      if (
        event.key === 'Tab' ||
        (directional.has(event.key) && event.target.closest?.(navigationWidgets)) ||
        (event.key === 'Escape' &&
          [...document.querySelectorAll(openOverlays)].some((overlay) => overlay.checkVisibility()))
      )
        root.dataset.focusMode = 'keyboard';
    },
    true,
  );
}
