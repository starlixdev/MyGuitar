import { mountStudioUI } from './studio-ui.js';
import { mountGuitoroControls } from './guitoro-controls.js';
import { mountPracticeWorkbench } from './practice/workbench.js';
import { mountMusicPlayer } from './player/view.js';
import { mountFocusAppearance } from './focus-appearance.js';
import { mountInstrumentViewTools } from './instrument-view-tools.js';
import { mountInstrumentMenus } from './instrument-menus.js';
import { settings, validateSettings, keyCode } from './instrument-settings.js';
import { a as batch, r as effect } from './signals-CSqnLZAQ.js';
import { mountPiano } from './piano/view.js';

// Instrument-only bootstrap. No chat, educational runtime, microphone or remote polling.
export async function mountPlayerApp({ store, engine, startup }) {
  if (window.__guitoroOriginalComponents) return;
  mountFocusAppearance();
  mountStudioUI({ store });
  mountGuitoroControls();
  mountInstrumentMenus(store);
  mountInstrumentViewTools({ store });
  let saved = {},
    shortcuts = {};
  try {
    saved = JSON.parse(localStorage.getItem('guitoro-codex-settings-v1') || '{}');
    validateSettings(saved);
  } catch {
    saved = {};
  }
  try {
    shortcuts = JSON.parse(localStorage.getItem('guitoro-codex-shortcuts-v1') || '{}');
    if (!shortcuts || Array.isArray(shortcuts)) shortcuts = {};
    shortcuts = Object.fromEntries(
      Object.entries(shortcuts).map(([a, b]) => [keyCode(a), keyCode(b)]),
    );
  } catch {
    shortcuts = {};
  }
  startup?.setShortcuts(shortcuts);
  if (Object.keys(saved).length) {
    const presets = await import('./presets-DyRXxPv2.js');
    batch(() => {
      if (saved.instrument) presets.c.switchInstrument(store, saved.instrument);
      const preset = presets.t.find((p) => p.id === saved.preset);
      if (preset) presets.c.applyPreset(store, preset);
      for (const [k, v] of Object.entries(saved)) {
        if (!store[k] || ['preset', 'instrument', 'guitarModel'].includes(k)) continue;
        if (k === 'fx') {
          const fx = { ...store.fx.value };
          for (const [group, change] of Object.entries(v))
            fx[group] = typeof change === 'object' ? { ...fx[group], ...change } : change;
          store.fx.value = fx;
        } else if (k === 'sampleSets') store[k].value = { ...store[k].value, ...v };
        else store[k].value = v;
      }
    });
  }
  const held = new Map(),
    forwarded = new WeakSet();
  const relay = (type, code) => {
    const key = code.startsWith('Key')
      ? code.slice(3).toLowerCase()
      : code.startsWith('Digit')
        ? code.slice(5)
        : { Space: ' ', Backquote: '`', Period: '.', Comma: ',', Slash: '/', Semicolon: ';' }[
            code
          ] || code;
    const e = new KeyboardEvent(type, { key, code, bubbles: true, cancelable: true });
    forwarded.add(e);
    window.dispatchEvent(e);
  };
  for (const type of ['keydown', 'keyup'])
    window.addEventListener(
      type,
      (e) => {
        if (
          forwarded.has(e) ||
          document.documentElement.dataset.instrumentSurface === 'piano' ||
          (document.documentElement.hasAttribute('data-score-loaded') &&
            ['Space', 'ArrowLeft', 'ArrowRight'].includes(e.code)) ||
          e.ctrlKey ||
          e.metaKey ||
          e.target.closest?.(
            'input,textarea,select,[contenteditable],#music-player,#music-import,#music-playback-dock',
          )
        )
          return;
        const code = type === 'keyup' ? held.get(e.code) : shortcuts[e.code];
        if (!code) return;
        if (type === 'keydown' && e.isTrusted) {
          store.started.value = true;
          void Promise.resolve(engine.unlock()).catch(() => {});
        }
        e.preventDefault();
        e.stopImmediatePropagation();
        if (type === 'keydown') held.set(e.code, code);
        else held.delete(e.code);
        relay(type, code);
      },
      true,
    );
  window.addEventListener('blur', () => {
    for (const code of held.values()) relay('keyup', code);
    held.clear();
  });
  const ensureAudioReady = startup.ensureAudioReady;
  mountPracticeWorkbench({ store, engine, ensureAudioReady, getShortcuts: () => shortcuts });
  const music = mountMusicPlayer({ store, engine, ensureAudioReady });
  mountPiano({ store, engine, startup, music });
  startup.ready();
  // Keep legacy user preferences, but never persist temporary song tuning/transport.
  let first = true;
  effect(() => {
    const next = Object.fromEntries(
      Object.keys(saved)
        .filter((k) => store[k] && k in settings)
        .map((k) => [k, store[k].value]),
    );
    if (first) {
      first = false;
      return;
    }
    if (!document.documentElement.hasAttribute('data-score-active')) {
      try {
        localStorage.setItem('guitoro-codex-settings-v1', JSON.stringify({ ...saved, ...next }));
      } catch {}
    }
  });
}
