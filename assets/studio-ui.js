import { r as effect } from './signals-CSqnLZAQ.js';
import { mountMyGuitarBrand } from './myguitar-brand.js';

let connectStore = null;
// Presentation boots independently; musical signals attach when the bridge is ready.
export function mountStudioUI({ store } = {}) {
  if (document.documentElement.dataset.studioUi === 'ready') {
    if (store) connectStore?.(store);
    return;
  }
  document.documentElement.dataset.studioUi = 'ready';
  if (!window.__guitoroOriginalComponents) document.documentElement.dataset.myguitar = 'ready';
  if (
    !document.querySelector('style[data-myguitar-presentation],link[href="/MyGuitar/assets/studio-ui.css"]')
  ) {
    const css = document.createElement('link');
    css.rel = 'stylesheet';
    css.href = '/MyGuitar/assets/studio-ui.css';
    document.head.append(css);
  }
  if (!window.__guitoroOriginalComponents) {
    if (
      !document.querySelector(
        'style[data-myguitar-presentation],link[href="/MyGuitar/assets/myguitar-shell.css"]',
      )
    ) {
      const shellCSS = document.createElement('link');
      shellCSS.rel = 'stylesheet';
      shellCSS.href = '/MyGuitar/assets/myguitar-shell.css';
      document.head.append(shellCSS);
    }
    mountMyGuitarBrand();
  }
  const pt = document.documentElement.lang.toLowerCase().startsWith('pt');
  const copy = (a, b) => (pt ? a : b);
  const main = document.querySelector('main.play');
  if (!main) return;
  const caption = document.createElement('div');
  caption.className = 'performance-caption';
  caption.innerHTML = `<output data-current-chord aria-label="${copy('Acorde selecionado', 'Selected chord')}" aria-live="off" hidden></output><span data-current-song hidden></span><p class="performance-strum-help"><kbd>H</kbd> ${copy('baixo', 'down')} <kbd>J</kbd> ${copy('cima', 'up')}</p><p class="workspace-solo-hint" hidden>${copy('Linhas = cordas · Colunas = casas', 'Rows = strings · Columns = frets')}</p>`;
  document.querySelector('.pads-col')?.prepend(caption);
  // The optional practice module owns its fingering guide and mounts it here.
  const guideHost = document.createElement('div');
  guideHost.className = 'workspace-summary';
  document.querySelector('.pads-col')?.append(guideHost);
  const actions = document.createElement('nav');
  actions.className = 'identity-actions';
  actions.setAttribute('aria-label', 'Música e instrumento');
  actions.innerHTML = '<button type="button" data-import-song>Importar música</button>';
  document.querySelector('.topbar')?.append(actions);
  actions.querySelector('button').onclick = () =>
    window.dispatchEvent(new Event('myguitar:import'));
  const current = caption.querySelector('[data-current-chord]'),
    songName = caption.querySelector('[data-current-song]');
  const setText = (el, text) => {
    if (el.textContent !== text) el.textContent = text;
  };
  let stop = () => {},
    boundStore = null;
  connectStore = (next) => {
    if (!next || boundStore === next) return;
    boundStore = next;
    stop();
    stop = effect(() => {
      const store = next;
      const chord = store.activeChord.value,
        song = store.sessionSong.value,
        solo = store.playMode.value === 'solo';
      const name = chord?.name || chord?.label || (typeof chord === 'string' ? chord : '');
      setText(current, name);
      current.hidden = solo || !name;
      const loaded = store.progression.value !== null && !!song?.name;
      setText(songName, loaded ? song.name : '');
      songName.hidden = !loaded;
      caption.querySelector('.performance-strum-help').hidden = solo;
      caption.querySelector('.workspace-solo-hint').hidden = !solo;
    });
  };
  connectStore(store);
  const desktop = matchMedia('(min-width:768px) and (min-height:551px)');
  let instruments = null;
  function mountInstruments() {
    const toolbar = document.querySelector('.guitar-toolbar');
    const originals = [...document.querySelectorAll('#studio-root .instrument-cards button')];
    if (!toolbar || !originals.length || instruments || window.__guitoroOriginalComponents) return;
    instruments = document.createElement('details');
    instruments.className = 'myguitar-instruments';
    instruments.innerHTML =
      '<summary aria-label="' +
      copy('Escolher instrumento', 'Choose instrument') +
      '"><span data-instrument-label></span></summary><div class="myguitar-instrument-options" role="group" aria-label="' +
      copy('Instrumentos', 'Instruments') +
      '"></div>';
    const options = instruments.querySelector('div');
    const chevron = document.querySelector('.session-pick > svg, .rb-speed > svg');
    if (chevron) instruments.querySelector('summary').append(chevron.cloneNode(true));
    originals.forEach((original, index) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.dataset.instrumentIndex = String(index);
      button.setAttribute('aria-pressed', original.getAttribute('aria-checked') || 'false');
      button.disabled = original.disabled;
      button.textContent = original.getAttribute('aria-label') || original.textContent.trim();
      const art = original.querySelector('picture');
      if (art) button.prepend(art.cloneNode(true));
      button.onclick = () => {
        window.dispatchEvent(
          new CustomEvent('myguitar:instrument-surface', {
            detail: { surface: 'guitar' },
          }),
        );
        original.click();
        instruments.open = false;
        instruments.querySelector('summary').focus({ preventScroll: true });
      };
      options.append(button);
    });
    instruments.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        event.stopPropagation();
        instruments.open = false;
        instruments.querySelector('summary').focus();
      }
      if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) return;
      event.preventDefault();
      instruments.open = true;
      const choices = [...options.querySelectorAll('button')],
        at = choices.indexOf(document.activeElement);
      const next =
        event.key === 'Home'
          ? 0
          : event.key === 'End'
            ? choices.length - 1
            : event.key === 'ArrowDown'
              ? (at + 1) % choices.length
              : (at - 1 + choices.length) % choices.length;
      choices[next].focus();
    });
    toolbar.prepend(instruments);
  }
  function syncInstruments() {
    mountInstruments();
    if (!instruments) return;
    const originals = [...document.querySelectorAll('#studio-root .instrument-cards button')];
    const piano = document.documentElement.dataset.instrumentSurface === 'piano';
    originals.forEach((original, index) => {
      const active = !piano && original.getAttribute('aria-checked') === 'true';
      instruments
        .querySelector(`[data-instrument-index="${index}"]`)
        ?.setAttribute('aria-pressed', String(active));
      const choice = instruments.querySelector(`[data-instrument-index="${index}"]`);
      if (choice) choice.disabled = original.disabled;
      if (active)
        setText(
          instruments.querySelector('[data-instrument-label]'),
          original.getAttribute('aria-label') || original.textContent.trim(),
        );
    });
    if (piano) setText(instruments.querySelector('[data-instrument-label]'), 'Piano');
    instruments.querySelector('[data-piano-select]')?.setAttribute('aria-pressed', String(piano));
  }
  window.addEventListener('myguitar:surface-updated', syncInstruments);
  let panelOpener = null;
  function restoreAfterClose() {
    const dialog = document.querySelector('#ui-layer [role="dialog"]'),
      opener = panelOpener;
    if (!dialog || !opener) return;
    requestAnimationFrame(() => {
      if (!dialog.isConnected && opener.isConnected && opener.checkVisibility())
        opener.focus({ preventScroll: true });
    });
  }
  function click(event) {
    if (instruments?.open && !instruments.contains(event.target)) instruments.open = false;
    const trigger = event.target.closest?.(
      '.guitar-tool,.session-pick,.rb-band-edit,[data-workspace-help],[data-mg-repertoire],[popovertarget="myguitar-options-popup"]',
    );
    if (trigger?.checkVisibility()) panelOpener = trigger;
    if (event.target.closest?.('#ui-layer .sheet-close')) restoreAfterClose();
  }
  function key(event) {
    if (event.target.matches?.('[popovertarget="myguitar-options-popup"]'))
      panelOpener = event.target;
    if (event.key !== 'Escape') return;
    restoreAfterClose();
    // Captured panels register their key handlers after a lazy mount. Preserve
    // nested menu dismissal, then cover an Escape pressed in that short gap by
    // invoking the existing close button rather than mutating panel state.
    if (event.target.closest?.('#guitoro-learning,#codex-chat,dialog[open]')) return;
    const nested = document.querySelector(
      '[popover]:popover-open,[role="combobox"][aria-expanded="true"],.myguitar-instruments[open]',
    );
    const dialog = document.querySelector('#ui-layer [role="dialog"]');
    if (nested || !dialog) return;
    requestAnimationFrame(() => {
      if (dialog.isConnected && dialog.checkVisibility())
        dialog.querySelector('.sheet-close')?.click();
    });
  }
  document.addEventListener('click', click, true);
  document.addEventListener('keydown', key, true);
  function decorate() {
    syncInstruments();
    const menu = document.querySelector('#studio-root .main-menu > summary');
    if (menu && !menu.querySelector('.workspace-menu-label')) {
      const label = document.createElement('span');
      label.className = 'workspace-menu-label';
      label.textContent = copy('Opções', 'Options');
      menu.append(label);
    }
  }
  const observer = new MutationObserver(decorate),
    header = document.querySelector('.topbar');
  if (header)
    observer.observe(header, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ['aria-checked'],
    });
  decorate();
  window.addEventListener('pagehide', (event) => {
    if (event.persisted) return;
    stop();
    observer.disconnect();
    document.removeEventListener('click', click, true);
    document.removeEventListener('keydown', key, true);
  });
}
