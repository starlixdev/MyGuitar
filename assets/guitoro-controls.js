// Presentation adapter. Original select elements remain the source of values, validation and events.
const SELECTOR = 'select:not([multiple]):not([data-guitoro-native])';
const normalized = (value) =>
  value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLocaleLowerCase();
const nativeValue = Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype, 'value');
const nativeIndex = Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype, 'selectedIndex');
let nextId = 0;

export function mountGuitoroControls() {
  if (document.documentElement.dataset.guitoroControls || window.__guitoroOriginalComponents)
    return;
  document.documentElement.dataset.guitoroControls = 'ready';
  const css = document.createElement('link');
  css.rel = 'stylesheet';
  css.href = '/MyGuitar/assets/guitoro-controls.css';
  document.head.append(css);
  const pt = document.documentElement.lang.startsWith('pt');
  const copy = (a, b) => (pt ? a : b);
  const controls = new Map();
  const tempos = new Map();
  const tablists = new Map();
  const ownedKeys = new Set();
  let opened = null;
  let nativeOpened = null;
  let positionFrame = 0;
  const setText = (element, value) => {
    if (element.textContent !== value) element.textContent = value;
  };
  const labelFor = (select) => {
    const labelled = select.getAttribute('aria-labelledby');
    if (labelled) {
      const text = labelled
        .split(/\s+/)
        .map((id) => document.getElementById(id)?.textContent || '')
        .join(' ')
        .trim();
      if (text) return text;
    }
    if (select.getAttribute('aria-label')) return select.getAttribute('aria-label');
    for (const label of select.labels || []) {
      const clone = label.cloneNode(true);
      clone.querySelectorAll('select,button,.gui-select').forEach((node) => node.remove());
      const text = clone.textContent.trim();
      if (text) return text;
    }
    return select.title || select.name || copy('Selecionar opção', 'Select an option');
  };
  const caret = () =>
    document.querySelector('.rb-speed > svg, .guitar-view-caret')?.cloneNode(true);
  function position(surface, trigger, preferredWidth = 248) {
    if (!surface.isConnected || !trigger.isConnected) return;
    const rect = trigger.getBoundingClientRect();
    if (!rect.width || rect.bottom < 0 || rect.top > innerHeight) {
      if (opened?.popup === surface) opened.close(false);
      return;
    }
    const viewport = window.visualViewport;
    const left = viewport?.offsetLeft || 0,
      top = viewport?.offsetTop || 0;
    const width = Math.min(viewport?.width || innerWidth, document.documentElement.clientWidth),
      height = viewport?.height || innerHeight;
    const margin = 12,
      gap = 6;
    const popupWidth = Math.min(Math.max(rect.width, preferredWidth), width - margin * 2);
    surface.style.setProperty('--gui-popup-width', `${popupWidth}px`);
    const below = top + height - rect.bottom - margin - gap;
    const above = rect.top - top - margin - gap;
    const up = below < Math.min(surface.scrollHeight, 280) && above > below;
    const available = Math.max(1, up ? above : below);
    const popupHeight = Math.min(surface.scrollHeight, available, 380);
    const x = Math.max(left + margin, Math.min(rect.left, left + width - popupWidth - margin));
    const y = up ? Math.max(top + margin, rect.top - gap - popupHeight) : rect.bottom + gap;
    surface.style.setProperty('--gui-popup-x', `${x}px`);
    surface.style.setProperty('--gui-popup-y', `${y}px`);
    surface.style.setProperty('--gui-popup-height', `${Math.min(available, 380)}px`);
    surface.dataset.side = up ? 'above' : 'below';
  }
  function queuePosition() {
    if ((!opened && !nativeOpened) || positionFrame) return;
    positionFrame = requestAnimationFrame(() => {
      positionFrame = 0;
      if (opened) position(opened.popup, opened.button);
      if (nativeOpened?.popup.matches(':popover-open'))
        position(nativeOpened.popup, nativeOpened.trigger, nativeOpened.width);
    });
  }
  function enhance(select, initialHidden) {
    if (controls.has(select) || select.size > 1) return;
    const id = `guitoro-select-${++nextId}`;
    const original = {
      tab: select.getAttribute('tabindex'),
      aria: select.getAttribute('aria-hidden'),
    };
    const button = document.createElement('button');
    button.type = 'button';
    button.id = id;
    button.dataset.guitoroSelect = id;
    button.setAttribute('role', 'combobox');
    button.setAttribute('aria-haspopup', 'listbox');
    button.setAttribute('aria-expanded', 'false');
    button.setAttribute('aria-controls', `${id}-list`);
    const value = document.createElement('span');
    value.className = 'gui-select-value';
    button.append(value);
    const arrow = document.createElement('span');
    arrow.className = 'gui-select-caret';
    arrow.setAttribute('aria-hidden', 'true');
    button.append(arrow);
    select.classList.add('gui-native-select');
    select.tabIndex = -1;
    select.setAttribute('aria-hidden', 'true');
    select.dataset.guitoroNative = id;
    select.after(button);
    const popup = document.createElement('div');
    popup.className = 'gui-select-popup';
    popup.id = `${id}-popup`;
    // Manual popovers preserve an enclosing tempo/rhythm popover. Outside dismissal is handled below.
    if ('showPopover' in popup) popup.popover = 'manual';
    else popup.hidden = true;
    const heading = document.createElement('div');
    heading.className = 'gui-select-heading';
    popup.append(heading);
    const list = document.createElement('div');
    list.id = `${id}-list`;
    list.setAttribute('role', 'listbox');
    list.className = 'gui-select-options';
    popup.append(list);
    let items = [],
      active = -1,
      signature = '',
      buffer = '',
      typedAt = 0,
      queued = false;
    let originalOwnValue = Object.getOwnPropertyDescriptor(select, 'value');
    let originalOwnIndex = Object.getOwnPropertyDescriptor(select, 'selectedIndex');
    const api = { button, popup, select, close, open, sync, destroy };
    controls.set(select, api);
    const disabled = (option) => option.disabled || option.parentElement?.disabled || option.hidden;
    function sync(knownHidden) {
      queued = false;
      if (!select.isConnected) return;
      // Read source visibility before changing classes or inserting its mirrored control.
      const sourceHidden =
        knownHidden ?? (select.hidden || getComputedStyle(select).display === 'none');
      if (button.previousElementSibling !== select) select.after(button);
      if (!select.classList.contains('gui-native-select'))
        select.classList.add('gui-native-select');
      const name = labelFor(select);
      const text =
        select.selectedOptions[0]?.label?.trim() || copy('Escolha uma opção', 'Choose an option');
      setText(value, text);
      value.lang = select.selectedOptions[0]?.lang || select.lang || document.documentElement.lang;
      setText(heading, name);
      list.setAttribute('aria-label', name);
      button.className = `${select.className.replace(/\bgui-native-select\b/g, '').trim()} gui-select`;
      button.disabled = select.disabled || select.matches(':disabled');
      button.hidden = sourceHidden;
      button.setAttribute('aria-label', name);
      button.setAttribute('aria-required', String(select.required));
      button.setAttribute(
        'aria-invalid',
        select.getAttribute('aria-invalid') || String(!select.validity.valid),
      );
      const description =
        select.getAttribute('aria-describedby') || select.getAttribute('aria-description');
      if (select.hasAttribute('aria-describedby'))
        button.setAttribute('aria-describedby', description);
      else if (description) button.setAttribute('aria-description', description);
      if (!arrow.firstChild) {
        const icon = caret();
        if (icon) arrow.append(icon);
      }
      const next = JSON.stringify(
        [...select.options].map((option) => [
          option.label,
          option.value,
          disabled(option),
          option.parentElement?.label || '',
          option.parentElement?.hidden || false,
          option.hidden,
        ]),
      );
      if (next !== signature) {
        signature = next;
        if (opened === api) render();
      }
      if (opened === api) {
        if (button.disabled || !button.checkVisibility()) close(false);
        else {
          paint();
          queuePosition();
        }
      }
    }
    function queueSync() {
      if (!queued) {
        queued = true;
        queueMicrotask(sync);
      }
    }
    // Preact and the MCP bridge assign these properties without changing HTML attributes.
    for (const [property, descriptor] of [
      ['value', nativeValue],
      ['selectedIndex', nativeIndex],
    ]) {
      Object.defineProperty(select, property, {
        configurable: true,
        get() {
          return descriptor.get.call(this);
        },
        set(next) {
          descriptor.set.call(this, next);
          queueSync();
        },
      });
    }
    const observer = new MutationObserver(queueSync);
    observer.observe(select, {
      childList: true,
      subtree: true,
      characterData: true,
      attributes: true,
      attributeFilter: [
        'disabled',
        'selected',
        'label',
        'hidden',
        'class',
        'aria-label',
        'aria-labelledby',
        'aria-describedby',
        'aria-invalid',
        'required',
        'title',
      ],
    });
    select.addEventListener('change', queueSync);
    select.addEventListener('input', queueSync);
    select.addEventListener('focus', () => button.focus({ preventScroll: true }));
    select.addEventListener('invalid', (event) => {
      event.preventDefault();
      sync();
      button.focus();
    });
    const form = select.form;
    const onReset = () => setTimeout(sync, 0);
    form?.addEventListener('reset', onReset);
    button.addEventListener('click', (event) => {
      // The captured chrome blurs ordinary buttons after a pointer click. A combobox keeps focus.
      event.stopPropagation();
      opened === api ? close(false) : open();
    });
    button.addEventListener('blur', () => {
      if (opened === api) close(true, false);
    });
    list.addEventListener('pointerdown', (event) => {
      if (event.target.closest('[role="option"]')) event.preventDefault();
    });
    list.addEventListener('click', (event) => {
      const option = event.target.closest('[role="option"]');
      if (!option || option.getAttribute('aria-disabled') === 'true') return;
      active = Number(option.dataset.index);
      close(true);
    });
    list.addEventListener('pointermove', (event) => {
      const option = event.target.closest('[role="option"]');
      if (
        option &&
        option.getAttribute('aria-disabled') !== 'true' &&
        active !== Number(option.dataset.index)
      ) {
        active = Number(option.dataset.index);
        paint();
      }
    });
    function render() {
      const fragment = document.createDocumentFragment();
      items = [];
      let group = null,
        container = fragment;
      [...select.options].forEach((option, index) => {
        if (option.hidden || option.parentElement?.hidden) return;
        const parent = option.parentElement;
        if (parent !== group) {
          group = parent;
          if (parent.tagName === 'OPTGROUP') {
            container = document.createElement('div');
            container.setAttribute('role', 'group');
            container.setAttribute('aria-label', parent.label);
            const title = document.createElement('div');
            title.className = 'gui-option-group';
            title.setAttribute('aria-hidden', 'true');
            title.textContent = parent.label;
            container.append(title);
            fragment.append(container);
          } else container = fragment;
        }
        const row = document.createElement('div');
        row.className = 'gui-option';
        row.id = `${id}-option-${index}`;
        row.setAttribute('role', 'option');
        if (option.lang) row.lang = option.lang;
        row.setAttribute('aria-disabled', String(disabled(option)));
        row.dataset.index = index;
        const text = document.createElement('span');
        text.textContent = option.label.trim();
        row.append(text);
        const state = document.createElement('span');
        state.className = 'gui-option-current';
        state.setAttribute('aria-hidden', 'true');
        state.textContent = copy('Atual', 'Current');
        row.append(state);
        container.append(row);
        items.push({ index, option, row });
      });
      if (!items.length) {
        const empty = document.createElement('p');
        empty.className = 'gui-option-empty';
        empty.textContent = copy('Nenhuma opção disponível.', 'No options available.');
        fragment.append(empty);
      }
      list.replaceChildren(fragment);
      if (!items.some((item) => item.index === active && !disabled(item.option)))
        active = items.find((item) => !disabled(item.option))?.index ?? -1;
    }
    function paint(scroll = false) {
      for (const item of items) {
        item.row.setAttribute('aria-selected', String(item.index === select.selectedIndex));
        item.row.dataset.active = String(item.index === active);
      }
      const row = items.find((item) => item.index === active)?.row;
      if (row) {
        button.setAttribute('aria-activedescendant', row.id);
        if (scroll) row.scrollIntoView({ block: 'nearest' });
      } else button.removeAttribute('aria-activedescendant');
    }
    function open() {
      sync();
      if (button.disabled) return;
      opened?.close(false, false);
      active = select.selectedIndex;
      buffer = '';
      typedAt = 0;
      render();
      // A click in the list belongs to the piano menu, not to the page behind it.
      (select.closest('.piano-options, dialog[open]') || document.body).append(popup);
      opened = api;
      button.setAttribute('aria-expanded', 'true');
      if (popup.showPopover) popup.showPopover({ source: button });
      else popup.hidden = false;
      position(popup, button);
      paint(true);
      button.focus({ preventScroll: true });
    }
    function close(commit, focus = true) {
      if (opened !== api) return;
      const option = select.options[active];
      const changed = commit && option && !disabled(option) && select.selectedIndex !== active;
      opened = null;
      button.setAttribute('aria-expanded', 'false');
      button.removeAttribute('aria-activedescendant');
      if (popup.hidePopover) {
        if (popup.matches(':popover-open')) popup.hidePopover();
      } else popup.hidden = true;
      if (changed) {
        select.selectedIndex = active;
        select.dispatchEvent(new Event('input', { bubbles: true }));
        select.dispatchEvent(new Event('change', { bubbles: true }));
      }
      sync();
      if (focus && button.isConnected && button.checkVisibility())
        button.focus({ preventScroll: true });
    }
    api.key = (event) => {
      const key = event.key;
      if (key === 'Tab') {
        close(true, false);
        return;
      }
      if (key === 'Escape') {
        if (opened === api) {
          event.preventDefault();
          close(false);
        }
        return;
      }
      if (event.ctrlKey || event.metaKey || (event.altKey && !key.startsWith('Arrow'))) return;
      const printable = key.length === 1 && key !== ' ';
      if (
        !['ArrowDown', 'ArrowUp', 'Home', 'End', 'PageDown', 'PageUp', 'Enter', ' ', 'F4'].includes(
          key,
        ) &&
        !printable
      )
        return;
      event.preventDefault();
      const wasOpen = opened === api;
      if (!wasOpen) open();
      else if (
        key === 'Enter' ||
        key === ' ' ||
        key === 'F4' ||
        (key === 'ArrowUp' && event.altKey)
      ) {
        close(true);
        return;
      }
      const available = items.filter((item) => !disabled(item.option));
      let at = available.findIndex((item) => item.index === active);
      if (key === 'Home') at = 0;
      else if (key === 'End') at = available.length - 1;
      else if (wasOpen && key === 'ArrowDown') at = Math.min(at + 1, available.length - 1);
      else if (wasOpen && key === 'ArrowUp') at = Math.max(0, at - 1);
      else if (key === 'PageDown') at = Math.min(at + 10, available.length - 1);
      else if (key === 'PageUp') at = Math.max(0, at - 10);
      else if (printable) {
        const now = performance.now();
        buffer = now - typedAt > 700 ? key : buffer + key;
        typedAt = now;
        const query = normalized(buffer);
        const repeated = [...query].every((char) => char === query[0]);
        const term = repeated ? query[0] : query;
        const start = repeated ? at + 1 : at;
        for (let i = 0; i < available.length; i++) {
          const index = (Math.max(0, start) + i) % available.length;
          if (normalized(available[index].option.label.trim()).startsWith(term)) {
            at = index;
            break;
          }
        }
      }
      active = available[at]?.index ?? -1;
      paint(true);
    };
    function destroy() {
      close(false, false);
      observer.disconnect();
      form?.removeEventListener('reset', onReset);
      button.remove();
      popup.remove();
      select.classList.remove('gui-native-select');
      delete select.dataset.guitoroNative;
      if (original.tab === null) select.removeAttribute('tabindex');
      else select.setAttribute('tabindex', original.tab);
      if (original.aria === null) select.removeAttribute('aria-hidden');
      else select.setAttribute('aria-hidden', original.aria);
      if (originalOwnValue) Object.defineProperty(select, 'value', originalOwnValue);
      else delete select.value;
      if (originalOwnIndex) Object.defineProperty(select, 'selectedIndex', originalOwnIndex);
      else delete select.selectedIndex;
      controls.delete(select);
    }
    sync(initialHidden);
  }
  // Register before the shortcut remapper. Only UI-owned keydowns have their keyups consumed.
  for (const type of ['keydown', 'keyup'])
    window.addEventListener(
      type,
      (event) => {
        const component = [...controls.values()].find((control) => control.button === event.target);
        if (type === 'keyup') {
          if (ownedKeys.delete(event.code)) event.stopImmediatePropagation();
          return;
        }
        if (!component) {
          const editing = event.target?.closest?.(
            '.sheet, .mobile-sheet, .style-pop, [popover], .main-menu-list',
          );
          if (
            editing &&
            event.key.length === 1 &&
            event.key !== ' ' &&
            !event.ctrlKey &&
            !event.metaKey &&
            !event.target.closest('input, textarea, select, [contenteditable=true]')
          ) {
            ownedKeys.add(event.code);
            event.stopImmediatePropagation();
          }
          return;
        }
        if (event.key === 'Escape' && opened !== component) return;
        ownedKeys.add(event.code);
        component.key(event);
        event.stopImmediatePropagation();
      },
      true,
    );
  document.addEventListener(
    'pointerdown',
    (event) => {
      if (opened && !opened.popup.contains(event.target) && !opened.button.contains(event.target))
        opened.close(false, false);
      for (const menu of document.querySelectorAll('.main-menu[open]'))
        if (!menu.contains(event.target)) menu.open = false;
    },
    true,
  );
  document.addEventListener('click', (event) => {
    const label = event.target.closest?.('label');
    if (!label || event.target.closest('.gui-select')) return;
    const control = controls.get(label.control || label.querySelector('select'));
    if (control) {
      event.preventDefault();
      control.button.focus();
      control.open();
    }
  });
  window.addEventListener('resize', () => {
    for (const control of controls.values()) control.sync();
    queuePosition();
  });
  window.addEventListener('scroll', queuePosition, true);
  window.visualViewport?.addEventListener('resize', queuePosition);
  window.visualViewport?.addEventListener('scroll', queuePosition);
  window.addEventListener('blur', () => {
    opened?.close(false, false);
    ownedKeys.clear();
  });
  function enhanceTempo(range) {
    if (tempos.has(range)) return;
    const container = range.closest('.song-speed');
    if (!container || !range.closest('.speed-menu')) return;
    const row = document.createElement('label');
    row.className = 'gui-tempo-entry';
    const caption = document.createElement('span');
    const percent = range.getAttribute('aria-valuetext')?.includes('%');
    caption.textContent = percent
      ? copy('Velocidade exata (%)', 'Exact speed (%)')
      : copy('Andamento exato (BPM)', 'Exact tempo (BPM)');
    const number = document.createElement('input');
    number.type = 'number';
    number.inputMode = 'decimal';
    number.setAttribute('aria-label', caption.textContent);
    row.append(caption, number);
    container.after(row);
    const descriptor = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value');
    const own = Object.getOwnPropertyDescriptor(range, 'value');
    function sync() {
      if (!range.isConnected) return;
      if (!row.isConnected) container.after(row);
      number.min = range.min;
      number.max = range.max;
      number.step = range.step || '1';
      number.disabled = range.disabled;
      if (document.activeElement !== number) number.value = range.value;
    }
    Object.defineProperty(range, 'value', {
      configurable: true,
      get() {
        return descriptor.get.call(this);
      },
      set(value) {
        descriptor.set.call(this, value);
        sync();
      },
    });
    const change = (commit) => {
      if (number.value.trim() === '') {
        if (commit) {
          number.value = range.value;
        }
        return;
      }
      const value = Number(number.value),
        min = Number(range.min || 0),
        max = Number(range.max || 100);
      if (!Number.isFinite(value)) return;
      if (!commit && (value < min || value > max)) return;
      const step = Number(range.step) || 1;
      const next = Math.min(max, Math.max(min, min + Math.round((value - min) / step) * step));
      if (Number(range.value) !== next) {
        range.value = String(next);
        range.dispatchEvent(new Event('input', { bubbles: true }));
      }
      if (commit) number.value = range.value;
    };
    number.addEventListener('input', () => change(false));
    number.addEventListener('change', () => change(true));
    number.addEventListener('blur', () => change(true));
    number.addEventListener('keydown', (event) => {
      if (event.key === 'Enter') {
        event.preventDefault();
        change(true);
      }
    });
    range.addEventListener('input', sync);
    range.addEventListener('change', sync);
    const observer = new MutationObserver(sync);
    observer.observe(range, {
      attributes: true,
      attributeFilter: ['min', 'max', 'step', 'disabled'],
    });
    tempos.set(range, {
      row,
      sync,
      destroy() {
        observer.disconnect();
        row.remove();
        if (own) Object.defineProperty(range, 'value', own);
        else delete range.value;
        tempos.delete(range);
      },
    });
    sync();
  }
  // Native popovers retain their handlers. Only their floating surface is clamped to the viewport.
  const nativeTrigger = (popup) =>
    [...document.querySelectorAll('[popovertarget]')].find(
      (button) => button.getAttribute('popovertarget') === popup.id && button.checkVisibility(),
    );
  const closingTempo = new WeakSet();
  document.addEventListener(
    'keydown',
    (event) => {
      if (
        event.key !== 'Escape' ||
        opened ||
        !nativeOpened?.popup.matches('.speed-menu:popover-open')
      )
        return;
      const { popup, trigger } = nativeOpened;
      // Let native dismissal run first. A fading popover still has display:grid,
      // so focus must follow its logical closed state, not the exit animation.
      requestAnimationFrame(() => {
        if (popup.matches(':popover-open') || !trigger.checkVisibility()) return;
        const focused = document.activeElement;
        if (focused === document.body || popup.contains(focused))
          trigger.focus({ preventScroll: true });
      });
    },
    true,
  );
  document.addEventListener(
    'beforetoggle',
    (event) => {
      const popup = event.target;
      if (!(popup instanceof HTMLElement) || !popup.matches('.speed-menu')) return;
      if (event.newState !== 'open') {
        if (!popup.inert) {
          closingTempo.add(popup);
          popup.inert = true;
        }
        return;
      }
      if (closingTempo.delete(popup)) popup.inert = false;
      const trigger = nativeTrigger(popup);
      if (!trigger) return;
      // Measure without painting or changing layout flow. Clear only our own
      // anchor while measuring, so zoom does not shrink the menu on every reopen.
      const properties = ['display', 'visibility'].map((name) => [
        name,
        popup.style.getPropertyValue(name),
        popup.style.getPropertyPriority(name),
      ]);
      popup.style.setProperty('visibility', 'hidden', 'important');
      popup.style.setProperty('display', 'grid', 'important');
      delete popup.dataset.guiAnchored;
      try {
        const width = Math.max(248, popup.getBoundingClientRect().width);
        popup.dataset.guiAnchored = 'true';
        nativeOpened = { popup, trigger, width };
        position(popup, trigger, width);
      } finally {
        for (const [name, value, priority] of properties) {
          if (value) popup.style.setProperty(name, value, priority);
          else popup.style.removeProperty(name);
        }
      }
    },
    true,
  );
  document.addEventListener(
    'toggle',
    (event) => {
      const popup = event.target;
      if (
        !(popup instanceof HTMLElement) ||
        !popup.matches('.metro-menu, .new-more-menu, .song-more')
      )
        return;
      if (event.newState !== 'open') {
        if (nativeOpened?.popup === popup) nativeOpened = null;
        if (opened && popup.contains(opened.select)) opened.close(false, false);
        return;
      }
      const trigger = nativeTrigger(popup);
      if (!trigger) return;
      const anchor = () => {
        if (!popup.matches(':popover-open')) return;
        const width =
          popup.matches('.speed-menu') && nativeOpened?.popup === popup
            ? nativeOpened.width
            : Math.max(248, popup.getBoundingClientRect().width);
        popup.dataset.guiAnchored = 'true';
        nativeOpened = { popup, trigger, width };
        position(popup, trigger, width);
      };
      // Tempo opens with a transition. Resolve its final anchor before the
      // first painted frame rather than moving a visible menu one frame later.
      if (popup.matches('.speed-menu')) anchor();
      else requestAnimationFrame(anchor);
    },
    true,
  );
  document.addEventListener(
    'keydown',
    (event) => {
      const menu = event.target.closest?.('.main-menu');
      if (!menu) return;
      const summary = menu.querySelector('summary');
      if (event.key === 'Escape' && menu.open) {
        event.preventDefault();
        event.stopPropagation();
        menu.open = false;
        summary.focus();
        return;
      }
      if (
        !['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key) ||
        event.target.closest('.gui-select, input, select, textarea')
      )
        return;
      event.preventDefault();
      event.stopPropagation();
      menu.open = true;
      const items = [...menu.querySelectorAll('nav a[href], nav button:not(:disabled)')].filter(
        (item) => item.checkVisibility(),
      );
      if (!items.length) return;
      const index = items.indexOf(document.activeElement);
      const next =
        event.key === 'Home'
          ? 0
          : event.key === 'End'
            ? items.length - 1
            : event.key === 'ArrowUp'
              ? Math.max(0, index - 1)
              : Math.min(items.length - 1, index + 1);
      items[next].focus();
    },
    true,
  );
  // The original pattern handlers remain in charge; roving focus completes their tab semantics.
  function enhanceTabs(list) {
    if (tablists.has(list)) return;
    const tabs = () => [...list.querySelectorAll('[role="tab"]')];
    const sync = () =>
      tabs().forEach((tab) => {
        const index = tab.getAttribute('aria-selected') === 'true' ? 0 : -1;
        if (tab.tabIndex !== index) tab.tabIndex = index;
      });
    list.addEventListener('keydown', (event) => {
      if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
      const enabled = tabs().filter(
        (tab) => !tab.disabled && tab.getAttribute('aria-disabled') !== 'true',
      );
      const current = enabled.indexOf(document.activeElement);
      if (current < 0) return;
      event.preventDefault();
      event.stopPropagation();
      const backwards =
        (event.key === 'ArrowLeft') !== (getComputedStyle(list).direction === 'rtl');
      const index =
        event.key === 'Home'
          ? 0
          : event.key === 'End'
            ? enabled.length - 1
            : (current + (backwards ? -1 : 1) + enabled.length) % enabled.length;
      enabled[index].click();
      enabled[index].focus({ preventScroll: true });
    });
    const observer = new MutationObserver(sync);
    observer.observe(list, { attributes: true, subtree: true, attributeFilter: ['aria-selected'] });
    tablists.set(list, observer);
    sync();
  }
  function cleanMenuButtons(node) {
    const buttons = node.matches('.new-more-group > button')
      ? [node]
      : [...node.querySelectorAll('.new-more-group > button')];
    for (const button of buttons)
      for (const child of [...button.childNodes]) {
        if (child.nodeType === Node.TEXT_NODE && child.textContent.trim() === '›') child.remove();
        else if (child instanceof HTMLElement && child.textContent.trim() === '›') {
          child.hidden = true;
          child.setAttribute('aria-hidden', 'true');
        }
      }
  }
  function discover(node) {
    if (
      !(node instanceof Element) ||
      node.closest('.gui-select-popup, .gui-select, .gui-tempo-entry')
    )
      return;
    const selects = node.matches(SELECTOR) ? [node] : [...node.querySelectorAll(SELECTOR)];
    // Batch style reads for a newly mounted panel before inserting any controls.
    const visibility = selects.map(
      (select) => select.hidden || getComputedStyle(select).display === 'none',
    );
    cleanMenuButtons(node);
    if (node.matches('.sp-tabs[role=tablist]')) enhanceTabs(node);
    node.querySelectorAll('.sp-tabs[role=tablist]').forEach(enhanceTabs);
    selects.forEach((select, index) => enhance(select, visibility[index]));
    if (node.matches('.speed-menu input[type=range]')) enhanceTempo(node);
    node.querySelectorAll('.speed-menu input[type=range]').forEach(enhanceTempo);
  }
  discover(document.body);
  const observer = new MutationObserver((records) => {
    let structural = false;
    for (const record of records) {
      for (const node of record.addedNodes) discover(node);
      if ([...record.removedNodes].some((node) => node.nodeType === Node.ELEMENT_NODE))
        structural = true;
    }
    if (structural)
      for (const [select, control] of controls)
        if (!select.isConnected) control.destroy();
        else if (!control.button.isConnected) control.sync();
    if (structural)
      for (const [list, observer] of tablists) {
        if (!list.isConnected) {
          observer.disconnect();
          tablists.delete(list);
        }
      }
    if (structural)
      for (const [range, control] of tempos) {
        if (!range.isConnected) control.destroy();
        else if (!control.row.isConnected) control.sync();
      }
  });
  observer.observe(document.body, { childList: true, subtree: true });
  const stateObserver = new MutationObserver(() => {
    for (const control of controls.values()) control.sync();
  });
  stateObserver.observe(document.documentElement, {
    attributes: true,
    attributeFilter: [
      'data-mode',
      'data-instrument',
      'data-chord-mode',
      'data-practice',
      'data-mobile-layout',
    ],
  });
}
