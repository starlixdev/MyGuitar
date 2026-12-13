import { r as effect } from './signals-CSqnLZAQ.js';
import { u as render } from './preact-DQLwzdTU.js';

// This dependency is evaluated before the captured entry installs its listeners.
let handle = null;
for (const type of [
  'pointerdown',
  'pointermove',
  'pointerup',
  'pointercancel',
  'keydown',
  'keyup',
  'click',
  'submit',
])
  window.addEventListener(type, (event) => handle?.(event), { capture: true, passive: false });

const editable =
  'input,textarea,select,summary,a[href],[contenteditable],[role=combobox],[role=menu],[role=listbox],.gui-select,.gui-select-popup';
const manual =
  '.gs-pad[data-code],.keyboard-key[data-code],.gs-strum,.gs-neck,.short-strum-zone,.short-guitar';
const musical =
  '[data-play],[data-work-play],#music-mobile-play,[data-repeat-selection],[data-play-selection],[data-tab-repeat],[data-tab-once],[data-preview],[data-preview-event],[data-record-start],.rb-play,.new-play-control';

export function prepareInstrumentStartup({ store, engine }) {
  const root = document.documentElement,
    originalUnlock = engine.unlock.bind(engine);
  let activated = false,
    allowed = false,
    replaying = false,
    pending = null,
    generation = 0,
    shortcuts = {},
    inputHandler = null;
  const status = document.createElement('div');
  status.className = 'myguitar-audio-status';
  status.hidden = true;
  status.innerHTML =
    '<span role="status"></span><button type="button" data-cancel-audio hidden>Cancelar</button><button type="button" data-retry-audio hidden>Recarregar</button>';
  const message = status.querySelector('span'),
    cancelButton = status.querySelector('[data-cancel-audio]'),
    retry = status.querySelector('[data-retry-audio]');
  (document.querySelector('.stage-card') || document.body).append(status);
  function tell(text, { cancel = false, error = false } = {}) {
    if (text) {
      const modal = document.querySelector('dialog[open]');
      const form = modal?.querySelector('[data-note-form]');
      const location = modal?.querySelector('.score-location');
      if (form && status.parentElement !== form) form.append(status);
      else if (location && status.previousElementSibling !== location) location.after(status);
      else if (modal) {
        const owner = document.activeElement?.closest('form,fieldset,section') || modal;
        if (status.parentElement !== owner) owner.append(status);
      } else if (matchMedia('(max-width:767px),(max-height:550px)').matches) {
        // The original desktop stage is display:none in the mobile instrument.
        if (status.parentElement !== document.body) document.body.append(status);
      } else if (!modal && status.parentElement !== document.querySelector('.stage-card'))
        document.querySelector('.guitar-toolbar')?.after(status);
    }
    status.hidden = !text;
    message.textContent = text;
    cancelButton.hidden = !cancel;
    retry.hidden = !error;
  }
  function cancel({ stopPlayback = true } = {}) {
    generation++;
    if (stopPlayback && activated && store.engineState.peek() !== 'ready') {
      store.playRequested.value = false;
      store.holdLoop.value = false;
    }
    if (pending) {
      if (pending.replayed && !pending.finished)
        dispatch({
          ...pending.first,
          type: pending.code ? 'keyup' : 'pointercancel',
          time: performance.now(),
          init: { ...pending.first.init, buttons: 0, pressure: 0 },
        });
      pending.target?.classList?.remove('is-audio-pending');
      pending.target?.removeAttribute?.('aria-busy');
    }
    pending = null;
    tell('');
  }
  cancelButton.onclick = () => cancel();
  retry.onclick = () => location.reload();
  engine.unlock = () => {
    if (!activated && !allowed) return;
    activated = true;
    const result = originalUnlock();
    root.dataset.audioState = store.engineState.peek() === 'ready' ? 'ready' : 'loading';
    if (store.engineState.peek() === 'ready' && store.loadProgress.peek().unavailable)
      tell(
        'Som de apoio ativo: não foi possível carregar o timbre. Recarregue para tentar novamente.',
        { error: true },
      );
    return result;
  };
  root.dataset.audioState = 'awaiting-gesture';
  // `started` controls presentation and editing, not permission to emit sound.
  // No resume/unlock is performed here. Preact removes the desktop gate normally.
  store.started.value = true;
  let waiting = 0;
  async function ensureAudioReady() {
    if (!activated && !allowed)
      throw Error('Escolha Reproduzir ou toque uma nota para ativar o som.');
    const ticket = generation;
    engine.unlock();
    waiting++;
    if (store.engineState.peek() !== 'ready') tell('Preparando o som…', { cancel: true });
    const deadline = performance.now() + 30000;
    try {
      while (store.engineState.peek() !== 'ready') {
        if (ticket !== generation) throw new DOMException('Ação cancelada.', 'AbortError');
        if (store.engineState.peek() === 'error')
          throw Error('Não foi possível iniciar o áudio neste navegador.');
        if (performance.now() > deadline)
          throw Error('O som ainda não ficou pronto. Confira a conexão e tente novamente.');
        await new Promise((resolve) => setTimeout(resolve, 30));
      }
      if (ticket !== generation) throw new DOMException('Ação cancelada.', 'AbortError');
    } catch (error) {
      if (error.name !== 'AbortError') tell(error.message, { error: true });
      throw error;
    } finally {
      waiting--;
      if (!waiting && ticket === generation && store.engineState.peek() === 'ready')
        tell(
          store.loadProgress.peek().unavailable
            ? 'Som de apoio ativo: não foi possível carregar o timbre. Recarregue para tentar novamente.'
            : '',
          { error: !!store.loadProgress.peek().unavailable },
        );
    }
  }
  function keyIsMusical(event) {
    if (/^(Tab|ShiftLeft|ShiftRight|CapsLock|Escape|Backquote)$/.test(event.code)) return false;
    if (
      event.ctrlKey ||
      event.metaKey ||
      event.altKey ||
      event.isComposing ||
      // A focused effect slider owns its keys even before samples have loaded.
      event.target.closest?.(editable + ',#panel-sound [role=slider]')
    )
      return false;
    if (event.target.closest?.('button') && !event.target.closest(manual + ',' + musical))
      return false;
    if (document.querySelector('dialog[open]') && !event.target.closest('#music-mobile-controls'))
      return false;
    if (document.querySelector('[popover]:popover-open,details.myguitar-instruments[open]'))
      return false;
    const code = shortcuts[event.code] || event.code;
    return (
      (event.code === 'Space' && document.documentElement.hasAttribute('data-score-loaded')) ||
      !!document.querySelector(`[data-code="${code}"]`) ||
      (store.playMode.peek() === 'solo' && /^(Key[A-Z]|Digit[1-7])$/.test(code))
    );
  }
  function snapshot(event) {
    const fields = [
      'key',
      'code',
      'repeat',
      'ctrlKey',
      'shiftKey',
      'altKey',
      'metaKey',
      'clientX',
      'clientY',
      'screenX',
      'screenY',
      'button',
      'buttons',
      'pointerId',
      'pointerType',
      'isPrimary',
      'pressure',
      'width',
      'height',
    ];
    return {
      type: event.type,
      target: event.target,
      time: event.timeStamp,
      init: Object.fromEntries(fields.filter((k) => k in event).map((k) => [k, event[k]])),
    };
  }
  function dispatch(record) {
    if (!record.target?.isConnected) return;
    const event = record.type.startsWith('key')
      ? new KeyboardEvent(record.type, { ...record.init, bubbles: true, cancelable: true })
      : new PointerEvent(record.type, { ...record.init, bubbles: true, cancelable: true });
    Object.defineProperty(event, 'timeStamp', { value: record.time });
    // A completed physical gesture no longer owns an active browser pointer.
    // Only this synchronous replay skips native capture; geometry/handlers are unchanged.
    const capture = Element.prototype.setPointerCapture,
      release = Element.prototype.releasePointerCapture;
    replaying = true;
    Element.prototype.setPointerCapture = function (id) {
      if (!replaying) capture.call(this, id);
    };
    Element.prototype.releasePointerCapture = function (id) {
      if (!replaying) release.call(this, id);
    };
    try {
      record.target.dispatchEvent(event);
    } finally {
      replaying = false;
      Element.prototype.setPointerCapture = capture;
      Element.prototype.releasePointerCapture = release;
    }
  }
  function consume(event) {
    event.preventDefault();
    event.stopImmediatePropagation();
  }
  function replay(action) {
    if (pending !== action || action.ticket !== generation) return;
    const records = action.records.splice(0);
    action.replayed = true;
    for (const record of records) dispatch(record);
    action.target.classList.remove('is-audio-pending');
    action.target.removeAttribute('aria-busy');
    if (action.finished) pending = null;
  }
  handle = (event) => {
    if (inputHandler?.(event)) return;
    if (replaying) return;
    if (root.dataset.myguitarBoot && root.dataset.myguitarBoot !== 'ready') return;
    if (event.type === 'keydown' && event.key === 'Escape' && pending) {
      consume(event);
      cancel();
      return;
    }
    if (
      pending?.nativeControl &&
      event.target.closest?.('.rb-play') === pending.nativeControl &&
      ['click', 'keydown', 'keyup'].includes(event.type)
    ) {
      consume(event);
      return;
    }
    const same =
      pending &&
      ((event.type.startsWith('key') && event.code === pending.code) ||
        (event.type.startsWith('pointer') && event.pointerId === pending.pointerId));
    if (same) {
      if (event.type === 'pointercancel') {
        consume(event);
        cancel();
        return;
      }
      if (!pending.replayed) {
        consume(event);
        const ending = ['keyup', 'pointerup'].includes(event.type);
        if (ending && pending.records.length >= 256) pending.records.pop();
        if (!event.repeat && pending.records.length < 256)
          pending.records.push({ ...snapshot(event), target: pending.first.target });
        if (ending) pending.finished = true;
        return;
      }
      if (['keyup', 'pointerup'].includes(event.type)) pending = null;
    }
    const target = event.target;
    const nativeControl = target.closest?.('.rb-play');
    const nativeKey =
      nativeControl && event.type === 'keydown' && ['Space', 'Enter'].includes(event.code);
    const isKey = event.type === 'keydown' && keyIsMusical(event);
    const isPointer =
      event.type === 'pointerdown' &&
      event.button === 0 &&
      !target.closest?.(editable) &&
      !!target.closest?.(manual + ',.rb-play');
    const isControl =
      ['pointerdown', 'click', 'keydown'].includes(event.type) &&
      target.closest?.(musical) &&
      (event.type !== 'keydown' || ['Space', 'Enter'].includes(event.code));
    const isSubmit = event.type === 'submit' && target.matches?.('[data-note-form]');
    if (!event.isTrusted || !(isKey || isPointer || isControl || isSubmit)) return;
    if (pending && !same) cancel({ stopPlayback: false });
    allowed = true;
    queueMicrotask(() => {
      allowed = false;
    });
    engine.unlock();
    if (store.engineState.peek() !== 'ready') tell('Preparando o som…', { cancel: true });
    const importedKey =
      isKey &&
      root.hasAttribute('data-score-loaded') &&
      ['Space', 'ArrowLeft', 'ArrowRight'].includes(event.code);
    if (
      (!isKey && !isPointer && !nativeKey) ||
      importedKey ||
      event.repeat ||
      store.engineState.peek() === 'ready'
    )
      return;
    cancel({ stopPlayback: false });
    consume(event);
    const keyPad = isKey
      ? [...document.querySelectorAll(`[data-code="${shortcuts[event.code] || event.code}"]`)].find(
          (node) => node.checkVisibility(),
        )
      : null;
    const first = nativeKey
      ? { ...snapshot(event), type: 'click', init: { button: 0, detail: 0 } }
      : snapshot(event);
    const action = (pending = {
      records: [first],
      first,
      nativeControl,
      code: nativeKey ? undefined : event.code,
      pointerId: event.pointerId,
      target: keyPad || target.closest?.(manual) || target,
      ticket: generation,
      finished: !!nativeKey,
      replayed: false,
    });
    action.target.classList.add('is-audio-pending');
    action.target.setAttribute('aria-busy', 'true');
    void ensureAudioReady()
      .then(() => replay(action))
      .catch((error) => {
        if (error.name !== 'AbortError') {
          action.target.classList.remove('is-audio-pending');
          action.target.removeAttribute('aria-busy');
        }
      });
  };
  let signature = '';
  effect(() => {
    const audioPhase = store.engineState.value,
      progress = store.loadProgress.value;
    const next = JSON.stringify([
      store.instrument.value,
      store.sampleSets.value,
      store.tuning.value,
      store.capo.value,
      store.playMode.value,
    ]);
    if (signature && signature !== next) cancel();
    signature = next;
    root.dataset.audioState = !activated
      ? 'awaiting-gesture'
      : audioPhase === 'ready'
        ? 'ready'
        : audioPhase === 'error'
          ? 'error'
          : 'loading';
    if (activated && audioPhase === 'ready' && !waiting && !pending)
      tell(
        progress.unavailable
          ? 'Som de apoio ativo: não foi possível carregar o timbre. Recarregue para tentar novamente.'
          : '',
        { error: !!progress.unavailable },
      );
  });
  window.addEventListener('blur', cancel);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) cancel();
  });
  document.addEventListener(
    'click',
    (event) => {
      if (
        event.target.closest?.(
          '[data-import-song],[data-close-song],[data-close-explorer],.myguitar-instrument-options button',
        )
      )
        cancel();
    },
    true,
  );
  for (const type of ['cancel', 'close'])
    document.addEventListener(
      type,
      (event) => {
        if (event.target.matches?.('#practice-mobile-dialog,#music-editor')) cancel();
      },
      true,
    );
  document.addEventListener(
    'input',
    (event) => {
      if (waiting && event.target.closest?.('#practice-tools')) cancel();
    },
    true,
  );
  let song = root.hasAttribute('data-score-loaded');
  let uiMounted = false;
  function ready() {
    const mobile =
      matchMedia('(max-width:767px),(max-height:550px)').matches &&
      typeof HTMLElement.prototype.togglePopover === 'function' &&
      !/[?&](mobileLayout=old|demo(?:=|&|$)|shorts=1)/.test(location.search);
    if (mobile && !document.querySelector('.short-strum-zone')?.getBoundingClientRect().width)
      return;
    const styles = [...document.querySelectorAll('link[href]')].filter((link) =>
      /^\/assets\/(design-tokens|myguitar-fonts|studio-ui|myguitar-shell)\.css$/.test(
        link.getAttribute('href'),
      ),
    );
    if (
      root.dataset.myguitarBoot === 'loading' &&
      uiMounted &&
      root.hasAttribute('data-app-ready') &&
      document.querySelector('.gs-strum') &&
      (document.querySelector('style[data-myguitar-presentation]')?.sheet ||
        (styles.length === 4 && styles.every((link) => link.sheet)))
    ) {
      root.dataset.myguitarBoot = 'ready';
      root.dataset.musicPlayer = 'ready';
      document.querySelector('#myguitar-boot-status')?.setAttribute('hidden', '');
      document.querySelector('.app-loader')?.remove();
    }
  }
  const observer = new MutationObserver(() => {
    // Unmount the independent mobile onboarding component, including its hooks.
    const phone = document.getElementById('phone-start-root');
    if (phone) {
      render(null, phone);
      phone.remove();
    }
    const next = root.hasAttribute('data-score-loaded');
    if (next !== song) {
      song = next;
      cancel();
    }
    ready();
  });
  observer.observe(document.body, { childList: true, subtree: true });
  observer.observe(root, {
    attributes: true,
    attributeFilter: ['data-app-ready', 'data-music-player', 'data-score-loaded'],
  });
  return {
    ensureAudioReady,
    ready: () => {
      uiMounted = true;
      ready();
    },
    cancel,
    setShortcuts: (values) => {
      shortcuts = values;
    },
    setInputHandler: (handler) => {
      inputHandler = handler;
    },
    fail: (message) => window.__myguitarBoot?.fail(message),
  };
}
