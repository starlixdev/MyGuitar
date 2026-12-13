// The captured effects panel owns the sliders and their keyboard handlers.
// Values here are edited in the same units that the panel displays.
import { a as snap, i as stepValue, n as frameQueue } from './Knob-iO8abSuG.js';
import { $t as rigDrive, Xt as toDriveGain, Zt as displayedGain } from './main-BBPtJzU8.js';
import { i as defaults, s as matchingPreset } from './presets-DyRXxPv2.js';

const controls = {
  eq: ['eq.low', 'eq.mid', 'eq.high'],
  reverb: ['reverb.mix'],
  delay: ['delay.mix', 'delay.timeMs', 'delay.feedback'],
  amp: ['drive.gain', 'drive.tone', 'drive.level'],
};
const mounted = new WeakMap();

function mountField(face, path, store) {
  const [group, property] = path.split('.');
  const db = group === 'eq',
    ms = property === 'timeMs',
    amp = group === 'drive';
  const scale = amp ? 10 : db || ms ? 1 : 100;
  const unit = db ? 'dB' : ms ? 'ms' : amp ? '' : '%';
  const range = {
    min: Number(face.ariaValueMin),
    max: Number(face.ariaValueMax),
    step: db ? 0.5 : ms ? 10 : 0.01,
    pageStep: db ? 3 : ms ? 100 : 0.1,
  };
  const format = (value) => Number((value * scale).toFixed(1));
  const knob = face.parentElement;
  const field = document.createElement('label');
  field.className = 'fx-entry';
  const input = document.createElement('input');
  input.type = 'text';
  input.inputMode = 'decimal';
  input.autocomplete = 'off';
  input.spellcheck = false;
  input.setAttribute('role', 'spinbutton');
  input.setAttribute('aria-label', face.ariaLabel + (unit ? ' (' + unit + ')' : ''));
  input.setAttribute('aria-valuemin', format(range.min));
  input.setAttribute('aria-valuemax', format(range.max));
  input.dataset.effect = path;
  field.append(input);
  if (unit) {
    const suffix = document.createElement('span');
    suffix.textContent = unit;
    field.append(suffix);
  }
  knob.prepend(field);
  const pt = document.documentElement.lang.startsWith('pt');
  face.title = pt
    ? 'Arraste para ajustar. Clique duas vezes para redefinir.'
    : 'Drag to adjust. Double-click to reset.';
  let dirty = false;
  function read(fx) {
    const raw = fx[group][property];
    return path === 'drive.gain'
      ? displayedGain(raw, store.songDrive.peek(), rigDrive(fx.rig, store.songRecord.peek()))
      : raw;
  }
  const sync = () => {
    const value = read(store.fx.peek());
    const shown = format(value);
    const formatted = pt ? String(shown).replace('.', ',') : String(shown);
    if (!dirty && input.value !== formatted) input.value = formatted;
    if (input.ariaValueNow !== String(shown)) input.setAttribute('aria-valuenow', shown);
    input.setAttribute('aria-valuetext', formatted + ' ' + unit);
    face.style.setProperty(
      '--fx-fill',
      (100 * (value - range.min)) / (range.max - range.min) + '%',
    );
  };
  function apply(value) {
    const fx = store.fx.peek();
    // The amp's displayed gain includes the song/rig adjustment.
    if (path === 'drive.gain')
      value = toDriveGain(value, store.songDrive.peek(), rigDrive(fx.rig, store.songRecord.peek()));
    if (fx[group][property] === value) return;
    const next = { ...fx, [group]: { ...fx[group], [property]: value } };
    store.fx.value = next;
    store.soundPreset.value = matchingPreset(store.instrument.peek(), next);
  }
  function commit() {
    if (!dirty) return;
    dirty = false;
    const text = input.value.trim().replace(',', '.');
    if (/^[+-]?(?:\d+\.?\d*|\.\d+)$/.test(text)) {
      const raw = Number(text) / scale;
      if (Number.isFinite(raw)) apply(snap(raw, range));
    }
    sync();
  }
  input.onfocus = () => input.select();
  input.oninput = () => {
    dirty = true;
  };
  input.onblur = commit;
  input.oncancel = () => {
    dirty = false;
    sync();
    input.blur();
  };
  input.onkeydown = (event) => {
    if (event.key === 'Enter') {
      event.preventDefault();
      input.blur();
    } else if (['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown'].includes(event.key)) {
      event.preventDefault();
      commit();
      apply(stepValue(event.key, read(store.fx.peek()), range));
      sync();
      input.select();
    }
  };
  // The original keyboard path remains intact. Pointer input follows the flat track.
  let drag;
  const updates = frameQueue((value) => {
    if (face.isConnected) apply(value);
  });
  function change(event) {
    const { left, width } = drag;
    const span = range.max - range.min;
    const raw = event.shiftKey
      ? drag.start + (span * (event.clientX - drag.x)) / (5 * width)
      : range.min + (span * (event.clientX - left)) / width;
    updates.push(snap(raw, range));
  }
  face.addEventListener(
    'pointerdown',
    (event) => {
      event.stopImmediatePropagation();
      if (event.button !== 0 || !event.isPrimary) return;
      event.preventDefault();
      face.focus({ preventScroll: true });
      face.setPointerCapture(event.pointerId);
      const { left, width } = face.getBoundingClientRect();
      drag = { id: event.pointerId, x: event.clientX, start: read(store.fx.peek()), left, width };
      change(event);
    },
    true,
  );
  face.addEventListener('pointermove', (event) => {
    if (drag?.id === event.pointerId) change(event);
  });
  face.addEventListener('lostpointercapture', () => {
    drag = null;
    updates.flush();
  });
  face.ondblclick = () => {
    updates.cancel();
    apply(read(defaults(store).fx));
  };
  // Preact rewrites the knob class when the delay switches on or off.
  knob.dataset.fxField = path;
  return sync;
}

export function syncEffectFields(panel, store) {
  for (const section of panel.querySelectorAll('.pedal[data-fx]')) {
    const paths = controls[section.dataset.fx];
    if (!paths) continue;
    section.querySelectorAll('.knob-face').forEach((face, index) => {
      if (!paths[index]) return;
      if (!mounted.has(face)) mounted.set(face, mountField(face, paths[index], store));
      mounted.get(face)();
    });
  }
}
