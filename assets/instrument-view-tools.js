import { r as effect } from './signals-CSqnLZAQ.js';

// Presentation adapter: the original nodes, refs and handlers remain the owners
// of orientation, persistence, zoom bounds, animation and keyboard behavior.
export function mountInstrumentViewTools({ store }) {
  const group = document.createElement('div');
  group.className = 'instrument-view-tools';
  group.setAttribute('role', 'group');
  group.setAttribute('aria-label', 'Visualização do instrumento');
  const slot = document.createElement('div');
  slot.className = 'instrument-view-slot';
  slot.setAttribute('aria-hidden', 'true');
  group.append(slot);
  const moved = new Map();
  const tabIndices = new Map();
  let frame = 0,
    destroyed = false,
    headerActions = null,
    keyboardClose = 0;
  const set = (node, name, value) => {
    if (node && node.getAttribute(name) !== value) node.setAttribute(name, value);
  };
  // Preserve Preact's text-node identity when clarifying an existing label.
  const text = (node, value) => {
    const child = node?.firstChild;
    if (child?.nodeType === Node.TEXT_NODE && child.data !== value) child.data = value;
  };
  const label = (button, value) => {
    let span = button.querySelector('.instrument-view-label');
    if (!span) {
      span = document.createElement('span');
      span.className = 'instrument-view-label';
      span.setAttribute('aria-hidden', 'true');
      button.append(span);
    }
    if (span.textContent !== value) span.textContent = value;
  };
  function move(node) {
    if (!node || node.parentElement === group) return;
    if (!moved.has(node)) {
      const anchor = document.createComment('instrument view control');
      node.before(anchor);
      moved.set(node, anchor);
    }
    group.append(node);
  }
  function sync() {
    frame = 0;
    if (destroyed) return;
    const options = document.querySelector('.myguitar-options-entry');
    // Never reparent a Preact-owned component. Its sibling pointers belong to
    // the captured overlay tree and are also used when a rhythm is selected.
    // The original selector stays in its Preact root and follows this header slot.
    // Only the independent zoom node and our own Options button are reparented.
    if (options && !headerActions) {
      headerActions = document.createElement('div');
      headerActions.className = 'instrument-header-actions';
      options.before(headerActions);
      headerActions.append(group, options);
      options.closest('.topbar')?.append(headerActions);
    }
    for (const [node, anchor] of moved) {
      if (!anchor.isConnected) {
        node.remove();
        moved.delete(node);
      }
    }
    move(document.querySelector('.gs-zoom-toggle'));
    const view = document.querySelector('.guitar-view-switch');
    if (view) {
      view.classList.add('instrument-view-selector');
      if (!view.id) view.id = 'instrument-view-selector';
      set(group, 'aria-owns', view.id);
      if (group.getBoundingClientRect().width) {
        const target = slot.getBoundingClientRect();
        const parent = view.offsetParent;
        const origin = parent?.getBoundingClientRect() || { left: 0, top: 0 };
        const x = target.left - origin.left - (parent?.clientLeft || 0) + (parent?.scrollLeft || 0);
        const y = target.top - origin.top - (parent?.clientTop || 0) + (parent?.scrollTop || 0);
        view.style.setProperty('--instrument-view-x', `${x}px`);
        view.style.setProperty('--instrument-view-y', `${y}px`);
      }
    }
    const tab = store.stageView.value === 'tab';
    text(view?.querySelector('.guitar-view-heading'), 'Vista');
    const toggle = view?.querySelector('.guitar-view-toggle');
    if (toggle) {
      if (!tabIndices.has(toggle)) tabIndices.set(toggle, toggle.getAttribute('tabindex'));
      set(toggle, 'tabindex', '-1');
    }
    text(toggle?.querySelector('span'), tab ? 'Como tablatura' : 'De frente');
    const name = `Vista do instrumento: ${tab ? 'como tablatura' : 'de frente'}`;
    set(toggle, 'aria-label', name);
    set(toggle, 'title', name);
    const menu = view?.querySelector('.guitar-view-menu');
    set(menu, 'aria-label', 'Vista do instrumento');
    view?.querySelectorAll('.guitar-view-option').forEach((option, index) => {
      text(option, index ? 'Como tablatura' : 'De frente');
      set(
        option,
        'aria-description',
        index
          ? 'Orientação de leitura da tablatura; não altera a partitura.'
          : 'Instrumento visto de frente.',
      );
    });
    const zoom = group.querySelector('.gs-zoom-toggle');
    if (zoom) {
      const enlarged = zoom.getAttribute('aria-pressed') === 'true';
      const name = enlarged ? 'Ver instrumento inteiro' : 'Aproximar cordas';
      label(zoom, enlarged ? 'Ver inteiro' : 'Aproximar cordas');
      set(zoom, 'aria-label', name);
      set(zoom, 'title', name);
    }
    // The phone renderer has its own scale controls and a fixed orientation.
    // Do not expose the desktop orientation selector where it has no effect.
    document.querySelectorAll('.new-guitar-zoom').forEach((mobile) => {
      mobile.classList.add('instrument-view-mobile');
      set(mobile, 'aria-label', 'Ampliação do instrumento');
      const buttons = [...mobile.querySelectorAll('button')];
      if (mobile.dataset.expanded === 'true') {
        buttons.forEach((button, index) => {
          const name = ['Ampliar instrumento', 'Fechar controles de zoom', 'Reduzir instrumento'][
            index
          ];
          set(button, 'aria-label', name);
          label(button, ['Ampliar', 'Fechar', 'Reduzir'][index]);
        });
      } else if (buttons[0]) {
        set(buttons[0], 'aria-label', 'Zoom do instrumento');
        label(buttons[0], 'Zoom');
      }
    });
  }
  function schedule() {
    if (!frame && !destroyed) frame = requestAnimationFrame(sync);
  }
  const observer = new MutationObserver((records) => {
    // Exclude musical animation/text changes; watch only control lifecycle/state.
    if (
      records.some((record) => {
        const target = record.target.nodeType === 1 ? record.target : record.target.parentElement;
        if (target?.closest('.guitar-view-switch,.gs-zoom-toggle,.new-guitar-zoom')) return true;
        return [...record.addedNodes, ...record.removedNodes].some(
          (node) =>
            node.nodeType === 1 &&
            (node.matches('#stage,.guitar-view-switch,.gs-zoom-toggle,.new-guitar-zoom') ||
              node.querySelector('.guitar-view-switch,.gs-zoom-toggle,.new-guitar-zoom')),
        );
      })
    )
      schedule();
  });
  observer.observe(document.body, {
    subtree: true,
    childList: true,
    characterData: true,
    attributes: true,
    attributeFilter: ['aria-pressed', 'aria-expanded', 'aria-checked', 'data-expanded'],
  });
  const dispose = effect(() => {
    group.hidden = !['acoustic', 'nylon', 'electric', 'bass'].includes(store.instrument.value);
    store.stageView.value;
    store.leftHanded.value;
    schedule();
  });
  const resize = new ResizeObserver(schedule);
  function headerTab(event) {
    const closing =
      event.key === 'Escape' && event.target.closest?.('.guitar-view-switch[data-open]');
    if (closing) {
      const toggle = closing.querySelector('.guitar-view-toggle'),
        ticket = ++keyboardClose;
      // Native open/close effects may run in the same paint when Escape is fast.
      // Restore only this keyboard closure, after that commit, without taking
      // focus from an outside click or a subsequent Tab.
      requestAnimationFrame(() =>
        requestAnimationFrame(() => {
          if (
            destroyed ||
            ticket !== keyboardClose ||
            !toggle?.isConnected ||
            toggle.getAttribute('aria-expanded') === 'true'
          )
            return;
          if (document.activeElement === document.body || closing.contains(document.activeElement))
            toggle.focus({ preventScroll: true });
        }),
      );
      return;
    }
    if (event.key !== 'Tab' || !event.target.closest?.('.topbar,.guitar-view-toggle')) return;
    const toggle = document.querySelector('.guitar-view-toggle');
    const zoom = group.querySelector('.gs-zoom-toggle');
    // Preserve visual Tab order across the native selector's rendering root.
    const previous = [...document.querySelectorAll('.topbar a[href],.topbar button')]
      .filter((node) => node.checkVisibility() && !headerActions?.contains(node) && !node.disabled)
      .at(-1);
    let target = null;
    if (event.target === toggle) {
      target = event.shiftKey ? previous : zoom;
    } else if (event.shiftKey && event.target === zoom) target = toggle;
    else if (!event.shiftKey && event.target === previous) target = toggle;
    if (target?.checkVisibility()) {
      event.preventDefault();
      event.stopImmediatePropagation();
      target.focus({ preventScroll: true });
    }
  }
  document.addEventListener('keydown', headerTab, true);
  const stage = document.querySelector('#stage');
  if (stage) {
    resize.observe(stage);
    resize.observe(stage.parentElement);
  }
  const header = document.querySelector('.topbar');
  if (header) resize.observe(header);
  sync();
  return () => {
    destroyed = true;
    observer.disconnect();
    resize.disconnect();
    document.removeEventListener('keydown', headerTab, true);
    dispose();
    cancelAnimationFrame(frame);
    for (const [node, anchor] of moved) {
      if (anchor.isConnected) anchor.replaceWith(node);
    }
    document.querySelectorAll('.instrument-view-label').forEach((node) => node.remove());
    document
      .querySelectorAll('.instrument-view-mobile')
      .forEach((node) => node.classList.remove('instrument-view-mobile'));
    document.querySelectorAll('.instrument-view-selector').forEach((node) => {
      node.classList.remove('instrument-view-selector');
      node.style.removeProperty('--instrument-view-x');
      node.style.removeProperty('--instrument-view-y');
      if (node.id === 'instrument-view-selector') node.removeAttribute('id');
    });
    group.remove();
    for (const [node, value] of tabIndices) {
      if (value === null) node.removeAttribute('tabindex');
      else node.setAttribute('tabindex', value);
    }
    if (headerActions) {
      const options = headerActions.querySelector('.myguitar-options-entry');
      if (options) headerActions.before(options);
      headerActions.remove();
    }
  };
}
