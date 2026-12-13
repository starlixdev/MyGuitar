import { showNotice } from '../notice.js';
import { createMidiInput } from './midi-input.js';
import { createWaitSequence } from './wait-sequence.js';
import { pianoIcon } from './controls.js';

export function mountMidiPractice({
  panel,
  music,
  preferences,
  noteName,
  onNote,
  onRelease,
  onPedal,
  showSong,
  activateAudio = () => {},
}) {
  const connect = document.createElement('button');
  connect.type = 'button';
  connect.dataset.pianoMidiConnect = '';
  const caption = document.createElement('span');
  connect.innerHTML = pianoIcon('keyboard');
  connect.append(caption);
  panel.querySelector('.piano-source-actions').append(connect);
  const row = document.createElement('div');
  row.className = 'piano-midi-practice';
  row.hidden = true;
  row.innerHTML =
    '<button type="button" data-piano-wait aria-pressed="false">Espera Toque</button><select aria-label="Entrada MIDI" data-piano-midi-device hidden></select><span data-piano-midi-device-name></span><span data-piano-wait-status role="status" aria-live="polite"></span>';
  panel.querySelector('.piano-controls').before(row);
  const q = (s) => row.querySelector(s),
    button = q('[data-piano-wait]');
  let snapshot = null,
    active = false,
    sequence = null,
    cursor = 0;
  let moving = false,
    rebasing = false,
    configKey = '',
    message = '';
  let inputState = { status: 'idle', devices: [] },
    lastUI = '';
  const selected = () => document.documentElement.dataset.instrumentSurface === 'piano';
  const optionsKey = (s) =>
    JSON.stringify([
      s?.options?.start,
      s?.options?.end,
      s?.options?.selectionOnly,
      s?.options?.loop,
    ]);
  function render() {
    const key = JSON.stringify([
      inputState,
      snapshot?.score?.kind,
      active,
      message,
      active && sequence?.state(),
    ]);
    if (key === lastUI) return;
    lastUI = key;
    const connected = inputState.status === 'connected';
    caption.textContent =
      connected || inputState.status === 'empty'
        ? 'Desconectar MIDI'
        : inputState.status === 'connecting'
          ? 'Conectando MIDI…'
          : 'Conectar teclado MIDI';
    connect.disabled = inputState.status === 'connecting' || inputState.status === 'unsupported';
    if (inputState.status === 'unsupported') caption.textContent = 'MIDI indisponível';
    connect.setAttribute('aria-busy', String(inputState.status === 'connecting'));
    connect.title =
      inputState.status === 'unsupported' ? 'Este navegador não oferece entrada MIDI.' : '';
    row.hidden = !connected;
    button.hidden = !connected;
    button.disabled = snapshot?.score?.kind !== 'piano';
    button.setAttribute('aria-pressed', String(active));
    q('[data-piano-midi-device]').hidden = inputState.devices.length < 2;
    const device = inputState.devices.find((d) => d.id === inputState.deviceId);
    q('[data-piano-midi-device-name]').textContent =
      inputState.devices.length < 2 ? device?.name || '' : '';
    q('[data-piano-wait-status]').textContent = active ? message : '';
    panel.toggleAttribute('data-wait-touch', active);
    if (active) {
      panel.dataset.waitTick = String(sequence.state().tick);
      panel.dataset.waitNotes = sequence.state().missing.join(',');
    } else {
      delete panel.dataset.waitTick;
      delete panel.dataset.waitNotes;
    }
  }
  function stop(text = '') {
    active = false;
    sequence = null;
    message = '';
    if (text && selected()) showNotice('midi', text);
    render();
  }
  function prompt(result, wrong = false) {
    message = `${wrong ? 'Nota diferente. ' : ''}Toque ${result.missing.map(noteName).join(' + ')}${result.expected.length > 1 ? ' · acorde completo' : ''}`;
    render();
  }
  function move(tick) {
    cursor = tick;
    moving = true;
    try {
      music.seek(tick);
    } finally {
      moving = false;
    }
  }
  function begin() {
    const score = snapshot?.score;
    if (!selected() || inputState.status !== 'connected' || score?.kind !== 'piano') return;
    showNotice('midi', '');
    // Pause before arming: automatic sound must never be mistaken for input.
    active = false;
    music.pause();
    const state = music.getState(),
      options = state.options;
    const bounded = options.loop || options.selectionOnly;
    sequence = createWaitSequence(score, {
      position: state.position,
      start: bounded ? options.start : 0,
      end: bounded ? options.end : score.duration,
      loop: options.loop,
      accepts: (note) => preferences.accepts(note, score),
    });
    configKey = optionsKey(state);
    const result = sequence.state();
    if (result.done) {
      stop(
        result.empty
          ? 'Nenhuma nota nesta seleção.'
          : 'Fim da seleção. Volte ao início para praticar.',
      );
      return;
    }
    active = true;
    showSong();
    move(result.tick);
    prompt(result);
  }
  const midi = createMidiInput({
    onState(state) {
      const previous = inputState;
      inputState = state;
      const deviceSelect = q('[data-piano-midi-device]');
      deviceSelect.replaceChildren(...state.devices.map((d) => new Option(d.name, d.id)));
      deviceSelect.value = state.deviceId;
      const interrupted = active && state.status !== 'connected';
      if (interrupted) stop();
      if (selected() && (previous.status !== state.status || previous.error !== state.error)) {
        if (state.error) showNotice('midi', state.error, 'warning');
        else if (state.status === 'empty')
          showNotice('midi', 'Nenhum teclado MIDI conectado. Conecte um teclado USB/MIDI.', 'warning');
        else if (interrupted) showNotice('midi', 'Espera Toque interrompida pela troca de entrada.');
        else showNotice('midi', '');
      }
      render();
    },
    onNote(note) {
      if (!selected()) return;
      if (note.pitch >= 21 && note.pitch <= 108) onNote(note);
      if (!active) return;
      const result = sequence.press(note.owner, note.pitch);
      if (result.advanced) {
        move(result.tick);
        if (result.done) {
          stop('Seleção concluída.');
          return;
        }
      }
      prompt(result, result.wrongPitch !== undefined);
    },
    onRelease(note) {
      onRelease(note);
      if (active) {
        sequence.release(note.owner);
        prompt(sequence.state());
      }
    },
    onPedal: (enabled) => onPedal(selected() && enabled),
  });
  inputState = midi.state();
  connect.onclick = () => {
    if (['connected', 'empty'].includes(inputState.status)) midi.disconnect();
    else {
      activateAudio();
      void midi.connect();
    }
  };
  q('[data-piano-midi-device]').onchange = (event) => {
    void midi.select(event.target.value);
  };
  button.onclick = () => {
    if (active) stop();
    else {
      activateAudio();
      begin();
    }
  };
  const unsubscribe = music.subscribe((value) => {
    const previous = snapshot;
    snapshot = value;
    if (active) {
      if (
        value.score !== previous?.score ||
        !selected() ||
        ['playing', 'loading'].includes(value.state.status)
      )
        stop();
      else if (
        !moving &&
        (Math.abs(value.state.position - cursor) > 1e-5 || optionsKey(value.state) !== configKey)
      )
        rebase();
    }
    render();
  });
  function rebase() {
    if (!active || rebasing) return;
    rebasing = true;
    queueMicrotask(() => {
      rebasing = false;
      if (active) begin();
    });
  }
  function reset() {
    midi.reset();
    if (active) sequence.resetHeld();
  }
  function surface() {
    if (!selected()) {
      showNotice('midi', '');
      stop();
      reset();
    }
  }
  function blur() {
    reset();
    if (active) stop('Espera Toque pausada. Ative novamente para continuar.');
  }
  window.addEventListener('myguitar:surface-updated', surface);
  window.addEventListener('blur', blur);
  const visibility = () => {
    if (document.hidden) blur();
  };
  document.addEventListener('visibilitychange', visibility);
  render();
  return {
    stop,
    reset,
    rebase,
    destroy() {
      unsubscribe();
      midi.disconnect();
      window.removeEventListener('myguitar:surface-updated', surface);
      window.removeEventListener('blur', blur);
      document.removeEventListener('visibilitychange', visibility);
      connect.remove();
      row.remove();
    },
  };
}
