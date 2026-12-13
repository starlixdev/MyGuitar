import { showNotice } from '../notice.js';
import { r as effect } from '../signals-CSqnLZAQ.js';
import { mountPianoWaterfall, TRACK_COLORS } from './waterfall.js';
import { importPianoFile } from './import.js';
import { getPianoPreferences, PIANO_TYPES } from './preferences.js';
import { mountMidiPractice } from './midi-practice.js';
import { decoratePianoTabs, pianoIcon } from './controls.js';
import { pianoOptions } from './options.js';

const codes = [
  'KeyA',
  'KeyW',
  'KeyS',
  'KeyE',
  'KeyD',
  'KeyF',
  'KeyT',
  'KeyG',
  'KeyY',
  'KeyH',
  'KeyU',
  'KeyJ',
  'KeyK',
  'KeyO',
  'KeyL',
  'KeyP',
  'Semicolon',
];
const names = ['Dó', 'Dó♯', 'Ré', 'Ré♯', 'Mi', 'Fá', 'Fá♯', 'Sol', 'Sol♯', 'Lá', 'Lá♯', 'Si'];
const english = ['C', 'C♯', 'D', 'D♯', 'E', 'F', 'F♯', 'G', 'G♯', 'A', 'A♯', 'B'];
const black = (midi) => [1, 3, 6, 8, 10].includes(midi % 12);
// Scientific pitch names: middle C is C4 (MIDI 60). Size never transposes notes.
const keyboardRanges = { 88: [21, 108], 76: [28, 103], 61: [36, 96] };
export const pianoNote = (midi) => `${names[midi % 12]} ${Math.floor(midi / 12) - 1}`;
const labelFor = (code) => (code === 'Semicolon' ? ';' : code.replace('Key', ''));
const edit =
  'input,textarea,select,summary,a[href],[contenteditable],[role=combobox],[role=menu],[role=listbox],[role=slider]';

export function mountPiano({ store, engine, startup, music }) {
  const root = document.documentElement;
  const preferences = getPianoPreferences(engine);
  const style = document.createElement('link');
  style.rel = 'stylesheet';
  style.href = '/MyGuitar/assets/piano.css';
  let cssLoading = false,
    pendingSurface = false;
  function loadingLabel(text) {
    const label = document.querySelector('.myguitar-instruments [data-instrument-label]');
    if (label) label.textContent = text;
    const button = document.querySelector('[data-piano-mobile]');
    if (button) {
      button.textContent = text.startsWith('Carregando') ? 'Piano…' : text;
      button.setAttribute('aria-label', text);
      button.setAttribute('aria-busy', String(text.startsWith('Carregando')));
    }
  }
  style.onload = () => {
    cssLoading = false;
    loadingLabel('Piano');
    const choice = document.querySelector('[data-piano-select]');
    if (choice) choice.textContent = 'Piano';
    if (pendingSurface) select(true);
    else window.dispatchEvent(new Event('myguitar:surface-updated'));
  };
  style.onerror = () => {
    cssLoading = false;
    pendingSurface = false;
    loadingLabel('Tentar piano');
    const choice = document.querySelector('[data-piano-select]');
    if (choice) choice.textContent = 'Piano · tentar novamente';
    window.dispatchEvent(new Event('myguitar:surface-updated'));
    style.remove();
  };
  const panel = document.createElement('section');
  panel.id = 'myguitar-piano';
  panel.hidden = true;
  panel.setAttribute('aria-label', 'Piano virtual');
  panel.innerHTML = `<div class="piano-session">
    <div class="piano-mode" role="group" aria-label="Modo do piano"><button type="button" data-piano-free aria-pressed="true">Tocar livre</button><button type="button" data-piano-follow aria-pressed="false" disabled>Notas da música</button></div>
    <div class="piano-feedback">
      <output data-piano-notes aria-label="Notas tocadas no teclado" aria-live="off"></output>
      <output data-piano-summary aria-label="Notas da reprodução" aria-live="off"></output>
    </div>
    <div class="piano-source-actions" role="group" aria-label="Teclado MIDI">
      <input type="file" accept=".mid,.midi,.json" aria-label="Arquivo MIDI para piano" data-piano-file hidden>
      <button type="button" data-piano-audition hidden>Ouvir no piano</button><button type="button" data-piano-original hidden>Restaurar original</button>
    </div>
  </div>
  <div data-piano-transport hidden></div>
  <div class="piano-controls" role="group" aria-label="Controles do piano">
    <label class="piano-size">Teclado<select data-piano-zoom aria-label="Tamanho do teclado"><option value="88">88 teclas</option><option value="76">76 teclas</option><option value="61">61 teclas</option></select></label>
    <div class="piano-reading-actions" hidden>
      <div class="piano-parts" role="group" aria-label="Parte da música">
        <button type="button" data-piano-hand="all" aria-pressed="true">As duas mãos</button>
        <button type="button" data-piano-hand="left" aria-pressed="false">Mão esquerda</button>
        <button type="button" data-piano-hand="right" aria-pressed="false">Mão direita</button>
      </div>
      <button type="button" popovertarget="piano-hand-options" aria-expanded="false">${pianoIcon('hands')}Definir mãos</button>
    </div>
    <div class="piano-settings-actions">
      <label class="piano-pedal"><input type="checkbox" data-piano-sustain> Sustain</label>
      <button type="button" popovertarget="piano-view-options" aria-expanded="false">${pianoIcon('view')}Visualização</button>
      <button type="button" popovertarget="piano-sound-options" aria-expanded="false">${pianoIcon('sound')}Som</button>
    </div>
  </div>
  <div class="piano-guide" hidden>
    <div data-piano-track-legend role="group" aria-label="Cores das pistas"></div>
  </div>
  ${pianoOptions()}
  <div class="piano-rack"><div class="piano-roll" hidden></div><div class="piano-keybed" role="group" aria-label="Teclas do piano. Setas navegam; Espaço ou Enter toca a tecla em foco."></div></div>
  <div class="piano-offscreen" hidden><button type="button" data-piano-left hidden></button><button type="button" data-piano-right hidden></button></div>
  <div class="piano-notices"><span data-piano-status role="status"></span><button type="button" data-piano-retry hidden>Tentar novamente</button><button type="button" data-piano-cancel hidden>Cancelar</button><button type="button" data-piano-unmute hidden>Ativar volume geral</button></div>`;
  document.querySelector('.stage-card').append(panel);
  const q = (s) => panel.querySelector(s),
    keybed = q('.piano-keybed');
  const sizeChooser = q('.piano-size');
  const sizeSelect = sizeChooser.querySelector('select');
  const sizeCaption = document.createElement('span');
  sizeCaption.textContent = 'Teclas';
  sizeChooser.firstChild.replaceWith(sizeCaption);
  const typeChooser = document.createElement('label');
  typeChooser.className = 'piano-type-chooser';
  typeChooser.hidden = true;
  typeChooser.innerHTML =
    '<span>Tipo</span><select aria-label="Tipo de piano" data-piano-type></select>';
  const typeSelect = typeChooser.querySelector('select');
  for (const type of PIANO_TYPES) typeSelect.add(new Option(type.name, type.id));
  const keyboardSettings = document.createElement('div');
  keyboardSettings.className = 'piano-keyboard-settings';
  keyboardSettings.hidden = true;
  keyboardSettings.append(sizeChooser, typeChooser);
  const parts = q('.piano-parts');
  for (let pitch = 22; pitch <= 108; pitch++)
    q('[data-piano-split]').add(new Option(pianoNote(pitch), String(pitch)));
  q('[data-piano-split]').value = '60';
  q('[data-piano-labels]').value = 'all';
  function updateHands({ reschedule = false } = {}) {
    const settings = preferences.state();
    for (const button of parts.querySelectorAll('[data-piano-hand]'))
      button.setAttribute('aria-pressed', String(button.dataset.pianoHand === settings.hand));
    const splitMode = settings.method === 'split';
    q('[data-piano-split-label]').hidden = !splitMode;
    q('[data-piano-hand-help]').textContent = splitMode
      ? `Abaixo de ${pianoNote(settings.split)}, as notas ficam na esquerda. A divisão não determina o dedilhado. A escolha por pista tem prioridade.`
      : 'Escolha uma mão para cada pista. Sem indicação de mão, a pista só toca em “As duas mãos”.';
    const count =
      currentScore?.notes.filter((note) => preferences.accepts(note, currentScore)).length || 0;
    q('[data-piano-hand-count]').textContent =
      count || settings.hand === 'all'
        ? `${count} notas nesta seleção`
        : 'Nenhuma nota nesta mão · ajuste a divisão ou as pistas';
    panel.dataset.hand = settings.hand;
    scene?.configure({ accepts: (note) => preferences.accepts(note, currentScore) });
    automaticKey = '';
    updateAutomatic();
    midiPractice?.rebase();
    if (reschedule && currentScore?.kind === 'piano') music.seek(music.getState().position);
  }
  for (const button of parts.querySelectorAll('[data-piano-hand]'))
    button.onclick = () => {
      preferences.configure({ hand: button.dataset.pianoHand });
      updateHands({ reschedule: true });
    };
  q('[data-piano-hand-method]').onchange = (event) => {
    preferences.configure({ method: event.target.value });
    updateHands({ reschedule: true });
  };
  q('[data-piano-split]').onchange = (event) => {
    preferences.configure({ split: Number(event.target.value) });
    updateHands({ reschedule: true });
  };
  typeSelect.onchange = () => {
    allOff();
    preferences.configure({ type: typeSelect.value });
    typeChooser.dataset.type = typeSelect.value;
    if (currentScore?.kind === 'piano') music.seek(music.getState().position);
    void warm();
  };
  const mobile = matchMedia('(max-width:767px),(max-height:550px)');
  function placeInstrumentSelector() {
    const selector = document.querySelector('.myguitar-instruments');
    const toolbar = document.querySelector('.guitar-toolbar');
    if (!selector || !toolbar) return;
    if (mobile.matches && root.dataset.instrumentSurface === 'piano') {
      selector.dataset.pianoMobileSelector = '';
      if (
        selector.parentElement !== panel.parentElement ||
        (selector.nextElementSibling !== panel && selector.nextElementSibling !== keyboardSettings)
      )
        panel.before(selector);
    } else if (selector.hasAttribute('data-piano-mobile-selector')) {
      delete selector.dataset.pianoMobileSelector;
      toolbar.prepend(selector);
    }
    if (selector.nextElementSibling !== keyboardSettings) selector.after(keyboardSettings);
    keyboardSettings.hidden = root.dataset.instrumentSurface !== 'piano';
    typeChooser.hidden = root.dataset.instrumentSurface !== 'piano';
  }
  function place() {
    if (mobile.matches) document.querySelector('main.play').before(panel);
    else document.querySelector('.stage-card').append(panel);
    placeInstrumentSelector();
  }
  mobile.addEventListener('change', place);
  place();
  let selected = false,
    keyboardSize = 88,
    audio,
    audioPromise,
    volume = 0.65,
    pedal = false,
    shift = false,
    midiPedal = false,
    follow = false,
    currentScore = null,
    currentAvailabilityReason = '',
    musicFrame = null,
    musicState = null,
    automatic = new Map(),
    pedalNotes = new Set(),
    automaticKey = '',
    manualSceneKey = '',
    pianoImport = null;
  const owners = new Map(),
    notes = new Map(),
    guitarKeys = new Map(),
    shifts = new Set();
  let pointers = new Map();
  let scene;
  let midiPractice;
  const status = (text) => {
    q('[data-piano-status]').textContent = text;
  };
  function getAudio() {
    return (audioPromise ||= import('./audio.js')
      .then(({ getPianoAudio }) => {
        audio = getPianoAudio(engine);
        return audio;
      })
      .catch((error) => {
        audioPromise = null;
        throw error;
      }));
  }
  let warmTicket = 0;
  async function warm() {
    const ticket = ++warmTicket,
      first = firstPitch(),
      last = lastPitch();
    status('Carregando timbres do piano…');
    try {
      const instrument = await getAudio();
      const queue = [];
      for (let midi = first; midi <= last; midi += 3) queue.push(midi);
      await Promise.all(
        Array.from({ length: 3 }, async () => {
          while (queue.length) await instrument.prefetch(queue.shift());
        }),
      );
      if (ticket === warmTicket && selected && !notes.size) status('');
    } catch (error) {
      if (ticket === warmTicket && selected && !notes.size) {
        status('Alguns timbres não carregaram. Tente novamente ou toque uma tecla.');
        q('[data-piano-retry]').hidden = false;
      }
    }
  }
  function lastPitch() {
    return keyboardRanges[keyboardSize][1];
  }
  function firstPitch() {
    return keyboardRanges[keyboardSize][0];
  }
  // Changing keyboard size preserves the familiar A = C4 mapping.
  function inputPitch() {
    return 60;
  }
  const preparing = 'Preparando o piano…';
  let loadingNotice;
  function updateLoadingNotice() {
    const cancel = q('[data-piano-cancel]');
    const waiting = [...notes.values()].some((note) => !note.voice);
    if (!waiting || pianoImport) {
      clearTimeout(loadingNotice);
      if (loadingNotice !== undefined && q('[data-piano-status]').textContent === preparing) status('');
      loadingNotice = undefined;
      cancel.hidden = !pianoImport;
    } else if (loadingNotice === undefined) {
      // Cached attacks resolve immediately. Only display the extra row for
      // a real wait, without delaying the note name or the audio attack.
      loadingNotice = setTimeout(() => {
        status(preparing);
        cancel.hidden = false;
      }, 180);
    }
  }
  function refresh() {
    for (const key of keybed.children) {
      const midi = Number(key.dataset.pianoNote),
        active = notes.has(midi) || automatic.has(midi);
      key.setAttribute('aria-pressed', String(active));
      key.toggleAttribute('data-manual', notes.has(midi));
      key.toggleAttribute('data-automatic', automatic.has(midi));
      key.toggleAttribute('data-pedal', pedalNotes.has(midi));
      if (automatic.has(midi)) key.style.setProperty('--track-color', automatic.get(midi));
    }
    const pitches = [...notes.keys()].sort((a, b) => a - b);
    q('[data-piano-notes]').textContent = pitches.length ? pitches.map(pianoNote).join(' · ') : '';
    updateLoadingNotice();
    panel.dataset.held = String(owners.size);
    if (manualSceneKey !== pitches.join(',')) {
      manualSceneKey = pitches.join(',');
      scene?.manual(pitches);
    }
  }
  function sustain() {
    audio?.setSustain(pedal || shift || midiPedal);
  }
  function allOff() {
    warmTicket++;
    midiPractice?.reset();
    owners.clear();
    notes.clear();
    pointers.clear();
    pedal = shift = midiPedal = false;
    shifts.clear();
    q('[data-piano-sustain]').checked = false;
    audio?.stop('manual');
    status('');
    refresh();
  }
  function off(owner) {
    const midi = owners.get(owner);
    if (midi === undefined) return;
    owners.delete(owner);
    const note = notes.get(midi);
    note?.owners.delete(owner);
    if (note && !note.owners.size) {
      if (note.voice) audio?.release(note.voice);
      notes.delete(midi);
    }
    if (!notes.size) status('');
    refresh();
  }
  function on(owner, midi, trusted, velocity = 0.8) {
    if (!trusted || !selected || owners.has(owner)) return;
    owners.set(owner, midi);
    if (notes.has(midi)) {
      notes.get(midi).owners.add(owner);
      refresh();
      return;
    }
    const note = { owners: new Set([owner]), voice: null };
    notes.set(midi, note);
    refresh();
    q('[data-piano-retry]').hidden = true;
    // Resume happens on this real gesture, before imports/downloads/decoding.
    let resumed;
    try {
      const context = engine.context();
      if (!context) throw Error('Web Audio não está disponível.');
      resumed = context.state === 'running' ? Promise.resolve() : context.resume();
    } catch (error) {
      failure(error);
      return;
    }
    void Promise.all([getAudio(), resumed])
      .then(async ([instrument]) => {
        await instrument.load(midi);
        if (!selected || notes.get(midi) !== note) return;
        instrument.setVolume(volume);
        sustain();
        note.voice = instrument.attack(midi, velocity);
        if (!note.voice)
          throw Error('O navegador suspendeu o áudio. Toque novamente para retomar.');
        status('');
        refresh();
      })
      .catch(failure);
    function failure(error) {
      if (notes.get(midi) !== note) return;
      for (const id of note.owners) owners.delete(id);
      notes.delete(midi);
      refresh();
      status(error.message || 'O som do piano falhou. Tente novamente.');
      q('[data-piano-retry]').hidden = false;
    }
  }
  function draw() {
    const first = firstPitch(),
      last = lastPitch();
    let white = 0;
    keybed.replaceChildren();
    for (let midi = first; midi <= last; midi++) {
      const key = document.createElement('button');
      key.type = 'button';
      key.dataset.pianoNote = String(midi);
      key.className = black(midi) ? 'piano-black' : 'piano-white';
      key.style.setProperty('--key-position', black(midi) ? white - 0.31 : white++);
      key.tabIndex = midi === first ? 0 : -1;
      const code = codes[midi - inputPitch()];
      if (midi % 12 === 0) key.dataset.octaveStart = '';
      if (code) key.setAttribute('aria-keyshortcuts', labelFor(code));
      key.setAttribute(
        'aria-label',
        `${pianoNote(midi)} (${english[midi % 12]}${Math.floor(midi / 12) - 1})${code ? ', tecla ' + labelFor(code) : ''}`,
      );
      key.innerHTML = `<span class="piano-pitch">${names[midi % 12]}<small>${Math.floor(midi / 12) - 1}</small></span>${code ? `<kbd>${labelFor(code)}</kbd>` : ''}`;
      keybed.append(key);
    }
    keybed.style.setProperty('--white-keys', white);
    q('.piano-rack').style.setProperty('--white-keys', white);
    panel.dataset.extent = keyboardSize === 88 ? 'full' : 'region';
    panel.dataset.keys = String(keyboardSize);
    sizeSelect.value = String(keyboardSize);
    refresh();
    scene?.measure();
    scrollToPitch(inputPitch(), 'auto');
  }
  function scrollToPitch(pitch, behavior = 'smooth') {
    const key = keybed.querySelector(`[data-piano-note="${pitch}"]`);
    if (!key) return;
    const rack = q('.piano-rack');
    rack.scrollTo({
      left: key.offsetLeft - rack.clientWidth / 2 + key.offsetWidth / 2,
      behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : behavior,
    });
  }
  let restoreTabs;
  function select(value) {
    if (!value) {
      pianoImport?.abort();
      pianoImport = null;
      for (const popover of panel.querySelectorAll('.piano-options:popover-open'))
        popover.hidePopover();
    }
    if (value && !style.sheet) {
      pendingSurface = true;
      loadingLabel('Carregando piano…');
      if (!cssLoading) {
        cssLoading = true;
        document.head.append(style);
      }
      return;
    }
    pendingSurface = false;
    if (selected === value) return;
    allOff();
    startup.cancel({ stopPlayback: false });
    if (value) {
      for (const [code, key] of guitarKeys)
        window.dispatchEvent(new KeyboardEvent('keyup', { code, key, bubbles: true }));
      guitarKeys.clear();
      engine.releaseChord({ handMute: true });
    }
    selected = value;
    if (!value) scene?.cancelNavigation();
    restoreTabs?.();
    music?.setSurfaceHost(value ? q('[data-piano-transport]') : null);
    restoreTabs = value ? decoratePianoTabs() : null;
    root.dataset.instrumentSurface = value ? 'piano' : 'guitar';
    panel.hidden = !value;
    placeInstrumentSelector();
    const returnToInstrument = document.querySelector('.score-mobile-return');
    if (returnToInstrument) returnToInstrument.textContent = value ? 'Ver piano' : 'Ver violão';
    if (value) {
      draw();
      void warm();
      scene?.measure();
    }
    window.dispatchEvent(new Event('myguitar:surface-updated'));
    (value
      ? keybed.querySelector('button')
      : document.querySelector(
          mobile.matches ? '[data-piano-mobile]' : '.myguitar-instruments summary',
        )
    )?.focus({ preventScroll: true });
  }
  window.addEventListener('myguitar:instrument-surface', (event) =>
    select(event.detail?.surface === 'piano'),
  );
  q('[data-piano-cancel]').onclick = () => {
    pianoImport?.abort();
    pianoImport = null;
    allOff();
  };
  q('[data-piano-unmute]').onclick = () => {
    store.volume.value = 0.7;
  };
  q('[data-piano-retry]').onclick = () => {
    allOff();
    q('[data-piano-retry]').hidden = true;
    void warm();
  };
  q('[data-piano-sustain]').onchange = (event) => {
    pedal = event.target.checked;
    sustain();
  };
  q('[data-piano-volume]').oninput = (event) => {
    volume = Number(event.target.value) / 100;
    q('[data-piano-volume-label]').textContent = `${event.target.value}%`;
    audio?.setVolume(volume);
  };
  keybed.addEventListener('focusin', ({ target }) => {
    if (!target.matches('[data-piano-note]') || target.tabIndex === 0) return;
    const previous = keybed.querySelector('[tabindex="0"]');
    if (previous) previous.tabIndex = -1;
    target.tabIndex = 0;
  });
  keybed.addEventListener('lostpointercapture', (event) => {
    off(`p${event.pointerId}`);
    pointers.delete(event.pointerId);
  });
  function input(event) {
    if (!selected) {
      if (
        event.type === 'keydown' &&
        event.isTrusted &&
        /^(Key|Digit|Backquote)/.test(event.code) &&
        !event.target.closest?.(edit)
      )
        guitarKeys.set(event.code, event.key);
      if (event.type === 'keyup') guitarKeys.delete(event.code);
      return false;
    }
    const target = event.target;
    // Pointer voices are owned by pointer ID, independent of keyboard fingers.
    if (
      event.type === 'pointerdown' &&
      target.closest?.('[data-piano-note]') &&
      event.button === 0
    ) {
      const key = target.closest('[data-piano-note]'),
        owner = `p${event.pointerId}`;
      event.preventDefault();
      event.stopImmediatePropagation();
      key.focus({ preventScroll: true });
      key.setPointerCapture(event.pointerId);
      pointers.set(event.pointerId, Number(key.dataset.pianoNote));
      on(owner, Number(key.dataset.pianoNote), event.isTrusted);
      return true;
    }
    if (event.type === 'pointermove' && pointers.has(event.pointerId)) {
      const key = document
        .elementFromPoint(event.clientX, event.clientY)
        ?.closest('[data-piano-note]');
      const midi = key ? Number(key.dataset.pianoNote) : null;
      if (midi !== pointers.get(event.pointerId)) {
        off(`p${event.pointerId}`);
        pointers.set(event.pointerId, midi);
        if (midi !== null) on(`p${event.pointerId}`, midi, event.isTrusted);
      }
      event.preventDefault();
      event.stopImmediatePropagation();
      return true;
    }
    if (['pointerup', 'pointercancel'].includes(event.type) && pointers.has(event.pointerId)) {
      off(`p${event.pointerId}`);
      pointers.delete(event.pointerId);
      event.preventDefault();
      event.stopImmediatePropagation();
      return true;
    }
    if (event.type === 'click' && target.closest?.('[data-piano-note]')) {
      event.preventDefault();
      event.stopImmediatePropagation();
      // Assistive technologies can activate a native button without a keydown.
      if (event.isTrusted && event.detail === 0) {
        const owner = `accessible-${performance.now()}`;
        on(owner, Number(target.closest('[data-piano-note]').dataset.pianoNote), true);
        setTimeout(() => off(owner), 500);
      }
      return true;
    }
    if (!event.type.startsWith('key')) return false;
    const owner = `k${event.code}`;
    if (event.type === 'keyup' && owners.has(owner)) {
      off(owner);
      event.preventDefault();
      event.stopImmediatePropagation();
      return true;
    }
    if (/^Shift/.test(event.code) && event.type === 'keyup') {
      shifts.delete(event.code);
      shift = shifts.size > 0;
      sustain();
    }
    if (
      target.closest?.(edit) ||
      event.ctrlKey ||
      event.metaKey ||
      event.altKey ||
      event.isComposing ||
      document.querySelector('dialog[open],[popover]:popover-open,.myguitar-instruments[open]')
    ) {
      // Let fields and custom menus receive their keys; the document bubble
      // boundary below isolates the original guitar's window listeners.
      if (/^(Key|Digit|Backquote)/.test(event.code)) {
        return true;
      }
      return false;
    }
    const key = target.closest?.('[data-piano-note]');
    if (
      event.type === 'keydown' &&
      key &&
      ['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.code)
    ) {
      const keys = [...keybed.children],
        index = keys.indexOf(key);
      const next =
        event.code === 'Home'
          ? keys[0]
          : event.code === 'End'
            ? keys.at(-1)
            : keys[
                Math.max(
                  0,
                  Math.min(keys.length - 1, index + (event.code === 'ArrowRight' ? 1 : -1)),
                )
              ];
      key.tabIndex = -1;
      next.tabIndex = 0;
      next.focus();
      event.preventDefault();
      event.stopImmediatePropagation();
      return true;
    }
    if (event.type === 'keydown' && /^Shift/.test(event.code)) {
      shifts.add(event.code);
      shift = true;
      sustain();
      return true;
    }
    if (event.code === 'Escape' && event.type === 'keydown') {
      allOff();
      return false;
    }
    if (target.closest?.('button') && !key) return false;
    const offset = codes.indexOf(event.code);
    const midi =
      key && ['Space', 'Enter'].includes(event.code)
        ? Number(key.dataset.pianoNote)
        : offset < 0
          ? null
          : inputPitch() + offset;
    if (midi !== null && midi <= lastPitch()) {
      event.preventDefault();
      event.stopImmediatePropagation();
      if (event.type === 'keydown' && !event.repeat) on(owner, midi, event.isTrusted);
      return true;
    }
    // Reserve guitar's letter/number shortcuts while the piano surface is selected.
    if (/^(Key|Digit|Backquote)/.test(event.code)) {
      event.preventDefault();
      event.stopImmediatePropagation();
      return true;
    }
    return false;
  }
  startup.setInputHandler(input);
  for (const type of ['keydown', 'keyup'])
    document.addEventListener(type, (event) => {
      if (selected) event.stopPropagation();
    });
  window.addEventListener('blur', () => {
    allOff();
    if (currentScore?.kind === 'piano') music.pause();
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) allOff();
  });
  document.addEventListener('focusin', (event) => {
    if (selected && !panel.contains(event.target)) allOff();
  });
  window.addEventListener('pagehide', () => {
    allOff();
    audio?.destroy();
  });
  function moveTo(pitch) {
    if (!Number.isFinite(pitch)) return;
    if (pitch < firstPitch() || pitch > lastPitch()) {
      allOff();
      keyboardSize = 88;
      draw();
      void warm();
    }
    scrollToPitch(pitch);
  }
  scene = mountPianoWaterfall(q('.piano-roll'), {
    keybed,
    seek: (tick) => music.seek(tick),
    onNavigateStart() {
      const document = currentScore;
      const resume = music.getState().status === 'playing';
      music.pause();
      return ({ cancelled }) => {
        const state = music.getState();
        if (
          !cancelled &&
          resume &&
          selected &&
          follow &&
          currentScore === document &&
          state.status === 'paused' &&
          state.position < document.duration &&
          (!state.options.selectionOnly || state.position < state.options.end)
        )
          void music.play({ countIn: false });
      };
    },
    onOutside({ left, right, leftPitch, rightPitch }) {
      for (const [direction, count, pitch] of [
        ['left', left, leftPitch],
        ['right', right, rightPitch],
      ]) {
        const button = q(`[data-piano-${direction}]`);
        button.hidden = !count;
        button.textContent = `${count} ${count === 1 ? 'nota' : 'notas'} ${direction === 'left' ? 'à esquerda' : 'à direita'}`;
        button.onclick = () => moveTo(pitch);
      }
    },
  });
  function showMode(value) {
    scene.cancelNavigation();
    follow = !!value && currentScore?.kind === 'piano';
    if (!follow) midiPractice?.stop();
    panel.dataset.mode = follow ? 'song' : 'free';
    q('[data-piano-free]').setAttribute('aria-pressed', String(!follow));
    q('[data-piano-follow]').setAttribute('aria-pressed', String(follow));
    q('[data-piano-transport]').hidden =
      !currentScore || (currentScore.kind === 'piano' && !follow);
    for (const selector of [
      '.piano-roll',
      '.piano-guide',
      '.piano-reading-controls',
      '.piano-reading-actions',
      '.piano-offscreen',
    ])
      q(selector).hidden = !follow;
    automatic.clear();
    pedalNotes.clear();
    refresh();
    scene.measure();
  }
  q('[data-piano-free]').onclick = () => {
    if (currentScore?.kind === 'piano') music.pause();
    allOff();
    showMode(false);
  };
  q('[data-piano-follow]').onclick = () => {
    allOff();
    showMode(true);
  };
  q('[data-piano-audition]').onclick = () =>
    void music.auditionPiano().catch((error) => showNotice('piano', error.message, 'warning'));
  q('[data-piano-original]').onclick = () =>
    void music.restoreOriginal().catch((error) => showNotice('piano', error.message, 'warning'));
  q('[data-piano-file]').onchange = async (event) => {
    const file = event.target.files[0];
    if (!file) return;
    pianoImport?.abort();
    const controller = new AbortController();
    pianoImport = controller;
    showNotice('piano', '');
    allOff();
    music.pause();
    status('Lendo a música para o piano…');
    try {
      const score = await importPianoFile(file, { signal: controller.signal });
      if (pianoImport !== controller || controller.signal.aborted) return;
      await music.loadPiano(score);
      if (pianoImport === controller) status('');
    } catch (error) {
      if (pianoImport === controller && error.name !== 'AbortError') {
        status('');
        showNotice('piano', error.message, 'warning');
      }
    } finally {
      if (pianoImport === controller) {
        pianoImport = null;
        event.target.value = '';
        refresh();
      }
    }
  };
  q('[data-piano-window]').onchange = (event) =>
    scene.configure({ seconds: Number(event.target.value) });
  q('[data-piano-track]').onchange = (event) => {
    scene.configure({ track: event.target.value });
    updateAutomatic();
  };
  sizeSelect.onchange = (event) => {
    const size = Number(event.target.value);
    if (!keyboardRanges[size]) return;
    allOff();
    keyboardSize = size;
    draw();
    void warm();
  };
  panel.dataset.labels = 'all';
  q('[data-piano-labels]').onchange = (event) => {
    panel.dataset.labels = event.target.value;
  };
  q('[data-piano-shortcuts]').onchange = (event) => {
    panel.toggleAttribute('data-shortcuts', event.target.checked);
  };
  function positionOptions(popover) {
    const trigger = q(`[popovertarget="${popover.id}"]`);
    const anchor = trigger.getBoundingClientRect();
    const rect = popover.getBoundingClientRect();
    popover.style.left = `${Math.max(12, Math.min(innerWidth - rect.width - 12, anchor.right - rect.width))}px`;
    popover.style.top = `${Math.max(12, anchor.bottom + rect.height + 10 < innerHeight ? anchor.bottom + 8 : anchor.top - rect.height - 8)}px`;
  }
  const menuResize = new ResizeObserver((entries) => {
    for (const { target } of entries) if (target.matches(':popover-open')) positionOptions(target);
  });
  for (const popover of panel.querySelectorAll('.piano-options')) {
    const trigger = q(`[popovertarget="${popover.id}"]`);
    popover.querySelector('.piano-close').onclick = () => {
      popover.hidePopover();
      trigger.focus({ preventScroll: true });
    };
    popover.addEventListener('toggle', (event) => {
      const open = event.newState === 'open';
      trigger.setAttribute('aria-expanded', String(open));
      if (open) {
        positionOptions(popover);
        menuResize.observe(popover);
      } else menuResize.unobserve(popover);
    });
  }
  window.addEventListener('resize', () => {
    for (const popover of panel.querySelectorAll('.piano-options:popover-open'))
      positionOptions(popover);
  });
  function updateAutomatic() {
    const activeKey = JSON.stringify([
      follow,
      musicState?.status,
      q('[data-piano-track]').value,
      (musicFrame?.active || []).map((n) => [n.id, musicFrame.position < n.keyEnd]),
    ]);
    if (activeKey === automaticKey) return;
    automaticKey = activeKey;
    automatic.clear();
    pedalNotes.clear();
    if (follow && musicState?.status === 'playing' && !musicFrame?.counting) {
      const track = q('[data-piano-track]').value;
      for (const note of musicFrame?.active || []) {
        if (track && track !== note.trackId) continue;
        if (!preferences.accepts(note, currentScore)) continue;
        if (musicFrame.position < note.keyEnd)
          automatic.set(
            note.pitch,
            TRACK_COLORS[
              Math.max(
                0,
                currentScore.tracks.findIndex((t) => t.id === note.trackId),
              ) % TRACK_COLORS.length
            ],
          );
        else pedalNotes.add(note.pitch);
      }
    }
    refresh();
  }
  const unsubscribe = music.subscribe(
    ({ score, frame, state, originalAvailable, availability }) => {
      const reason = availability?.reason || '';
      const changed = currentScore !== score || currentAvailabilityReason !== reason;
      currentAvailabilityReason = reason;
      currentScore = score;
      musicFrame = frame;
      if (musicState?.status !== state.status) panel.dataset.playback = state.status;
      musicState = state;
      q('[data-piano-transport]').hidden = !score || (score.kind === 'piano' && !follow);
      q('[data-piano-follow]').disabled = score?.kind !== 'piano';
      q('[data-piano-audition]').hidden = !score || score.kind === 'piano';
      q('[data-piano-original]').hidden = !originalAvailable;
      if (changed) {
        const selectTrack = q('[data-piano-track]');
        selectTrack.replaceChildren(new Option('Todas as pistas', ''));
        const legend = q('[data-piano-track-legend]');
        legend.replaceChildren();
        const assignments = q('[data-piano-assignments]');
        assignments.replaceChildren();
        preferences.configure({ hand: 'all', assignments: {} });
        if (score?.kind === 'piano')
          for (const [i, track] of score.tracks.entries()) {
            selectTrack.add(new Option(track.name, track.id));
            const label = document.createElement('span');
            label.textContent = track.name;
            label.style.setProperty('--track-color', TRACK_COLORS[i % TRACK_COLORS.length]);
            legend.append(label);
            const row = document.createElement('label');
            const name = document.createElement('span');
            name.textContent = track.name;
            name.style.setProperty('--track-color', TRACK_COLORS[i % TRACK_COLORS.length]);
            row.append(name);
            const assign = document.createElement('select');
            assign.dataset.pianoAssign = track.id;
            assign.setAttribute('aria-label', `Mão da pista ${track.name}`);
            for (const [value, title] of [
              ['auto', 'Automático'],
              ['left', 'Mão esquerda'],
              ['right', 'Mão direita'],
              ['both', 'As duas mãos'],
              ['none', 'Não atribuir'],
            ])
              assign.add(new Option(title, value));
            assign.onchange = () => {
              preferences.configure({
                assignments: { ...preferences.state().assignments, [track.id]: assign.value },
              });
              updateHands({ reschedule: true });
            };
            row.append(assign);
            assignments.append(row);
          }
        scene.load(score?.kind === 'piano' ? score : null);
        updateHands();
        showMode(score?.kind === 'piano');
      }
      if (score?.kind === 'piano' && state.status === 'playing' && !follow) showMode(true);
      updateAutomatic();
      if (follow) {
        scene.present(frame, state);
        const held = [...automatic.keys()].map(pianoNote).join(' · ');
        q('[data-piano-summary]').textContent =
          held ||
          (pedalNotes.size
            ? 'Pedal sustentando'
            : state.status === 'playing'
              ? 'Acompanhe a linha de chegada'
              : '');
      }
    },
  );
  midiPractice = mountMidiPractice({
    panel,
    music,
    preferences,
    noteName: pianoNote,
    onNote: ({ owner, pitch, velocity }) => on(owner, pitch, true, velocity),
    onRelease: ({ owner }) => off(owner),
    onPedal: (value) => {
      midiPedal = value;
      sustain();
    },
    showSong: () => showMode(true),
    activateAudio: () => {
      const context = engine.context();
      if (context?.state === 'suspended') void context.resume().catch(() => {});
    },
  });
  window.addEventListener('pagehide', () => {
    midiPractice.destroy();
    unsubscribe();
    scene.destroy();
  });
  function decorate() {
    placeInstrumentSelector();
    const choices = document.querySelector('.myguitar-instrument-options');
    if (choices && !choices.querySelector('[data-piano-select]')) {
      const button = document.createElement('button');
      button.type = 'button';
      button.dataset.pianoSelect = '';
      button.textContent = 'Piano';
      button.setAttribute('aria-pressed', 'false');
      button.onclick = () => {
        select(true);
        choices.closest('details').open = false;
        keybed.querySelector('button').focus({ preventScroll: true });
      };
      choices.append(button);
    }
    const row = document.querySelector('.new-toolbar--left .new-key-row');
    if (row && !row.querySelector('[data-piano-mobile]')) {
      const button = document.createElement('button');
      button.type = 'button';
      button.dataset.pianoMobile = '';
      button.textContent = 'Piano';
      button.onclick = () => select(true);
      // The original Songs entry is retired. Share its existing two-column row
      // instead of adding a line above the chord trigger and music entry.
      row.style.setProperty('grid-template-columns', 'repeat(2,minmax(0,1fr))');
      row.append(button);
    }
  }
  const observer = new MutationObserver(decorate);
  observer.observe(document.body, { childList: true, subtree: true });
  decorate();
  // Global volume controls the existing mixer; no separate AudioContext is created.
  effect(() => {
    const value = store.volume.value;
    panel.dataset.masterVolume = String(value);
    q('[data-piano-unmute]').hidden = value > 0;
  });
  draw();
  return { select, allOff };
}
