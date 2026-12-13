import { r as effect } from '../signals-CSqnLZAQ.js';
import { r as soloPosition } from '../solo-COz9wXWL.js';
import { noteAt, tuningFor, chordRows, physicalKeys } from './music-context.js';

const VIEW = 'guitoro-practice-view-v1';
const essential = ['C', 'D', 'E', 'G', 'A', 'Am', 'Dm', 'Em'];
const commonChordNames = {
  C: 'Dó maior',
  D: 'Ré maior',
  E: 'Mi maior',
  G: 'Sol maior',
  A: 'Lá maior',
  Am: 'Lá menor',
  Dm: 'Ré menor',
  Em: 'Mi menor',
};
const actions = ['KeyH', 'KeyJ', 'Backquote'];

// Labels and fingering for the original buttons, without replacing musical handlers.
export function mountPracticeWorkbench({ store, getShortcuts }) {
  const pads = document.querySelector('.pads-col');
  if (!pads || pads.dataset.practiceWorkbench) return;
  pads.dataset.practiceWorkbench = 'ready';
  const css = document.createElement('link');
  css.rel = 'stylesheet';
  css.href = '/MyGuitar/assets/practice-workbench.css';
  document.head.append(css);
  const guide = document.createElement('details');
  guide.className = 'practice-chord-guide';
  guide.hidden = true;
  guide.open = false;
  guide.innerHTML = `<summary data-chord-title>Digitação do acorde</summary><table><caption>Casas e dedos por corda</caption><thead><tr><th>Corda</th><th>Casa</th><th>Dedo</th><th>Nota</th></tr></thead><tbody></tbody></table><p data-barre></p><p>0 = corda solta · X = não tocar.<br>Dedos: 1 indicador, 2 médio, 3 anelar, 4 mínimo.</p>`;
  const guideHost = () => document.querySelector('.workspace-summary') || pads;
  guideHost().append(guide);
  let view = 'essential',
    frame = 0,
    chordSignature = '';
  try {
    if (localStorage.getItem(VIEW) === 'complete') view = 'complete';
  } catch {}
  const read = () => ({
    instrument: store.instrument.value,
    tuning: store.tuning.value,
    capo: store.capo.value,
    musicalKey: store.musicalKey.value,
    soloPosition: store.soloPosition.value,
    soloLowStrings: store.soloLowStrings.value,
    soloStringsFlip: store.soloStringsFlip.value,
    stageView: store.stageView.value,
    playMode: store.playMode.value,
    activeChord: store.activeChord.value,
    progression: store.progression.value,
    chordLayout: store.chordLayout.value,
    chordAssignments: store.chordAssignments.value,
  });
  const text = (node, value) => {
    if (node.textContent !== value) node.textContent = value;
  };
  function render() {
    frame = 0;
    const state = read(),
      shortcuts = getShortcuts();
    const solo = state.playMode === 'solo';
    const free = state.progression === null && state.instrument !== 'bass' && !solo;
    const compact = free && view === 'essential';
    pads.dataset.practiceView = compact ? 'essential' : 'complete';
    // Retain the original button and input handlers. Its ::after belongs to ringing feedback.
    for (const button of pads.querySelectorAll('#pads .gs-pad')) {
      const code = button.dataset.code;
      const name = button.querySelector('.gs-pad-name')?.textContent.trim();
      const chord = !button.classList.contains('gs-pad--action');
      const chosen = state.activeChord && name === state.activeChord.name;
      const assigned = state.chordAssignments?.[code];
      const role =
        chord &&
        (essential.includes(name) ||
          chosen ||
          assigned ||
          state.chordLayout === 'key' ||
          (button.classList.contains('gs-pad--user') && !button.classList.contains('is-empty')))
          ? 'chord'
          : actions.includes(code)
            ? 'action'
            : 'advanced';
      if (button.dataset.practiceRole !== role) button.dataset.practiceRole = role;
      if (button.dataset.practiceChord !== name) button.dataset.practiceChord = name;
      const key = physicalKeys(code || '', shortcuts);
      const label = key ? `Tecla ${key}` : 'Na tela';
      if (button.dataset.physicalKey !== label) button.dataset.physicalKey = label;
      let legend = button.querySelector('.practice-shortcut');
      if (!legend) {
        legend = document.createElement('span');
        legend.className = 'practice-shortcut';
        legend.setAttribute('aria-hidden', 'true');
        button.append(legend);
      }
      text(legend, label);
      let meaning = button.querySelector('.practice-chord-meaning');
      if (!meaning) {
        meaning = document.createElement('span');
        meaning.className = 'practice-chord-meaning';
        meaning.setAttribute('aria-hidden', 'true');
        button.insertBefore(meaning, legend);
      }
      const description = chord ? commonChordNames[name] : '';
      meaning.hidden = !description;
      text(meaning, description || '');
      const accessibleHelp = description ? `${description}. ${label}.` : label;
      if (button.getAttribute('aria-description') !== accessibleHelp)
        button.setAttribute('aria-description', accessibleHelp);
      if (role === 'action') {
        const label = {
          KeyH: 'Batida para baixo',
          KeyJ: 'Batida para cima',
          Backquote: 'Soltar acorde',
        }[code];
        if (button.dataset.practiceAction !== label) button.dataset.practiceAction = label;
      }
    }
    for (const row of pads.querySelectorAll('.solo-row:not(.solo-row--head)')) {
      const code = row.querySelector('[data-code]')?.dataset.code;
      const position =
        code &&
        soloPosition(
          code,
          state.soloLowStrings !== state.soloStringsFlip,
          state.soloPosition,
          tuningFor(state).length,
          state.stageView === 'front',
        );
      if (!position) continue;
      const note = noteAt(state, position.string, 0);
      const label = `${note.stringNumber}ª · ${note.name}`;
      if (row.dataset.stringLabel !== label) row.dataset.stringLabel = label;
      for (const button of row.querySelectorAll('.solo-cap')) {
        const pos = soloPosition(
          button.dataset.code,
          state.soloLowStrings !== state.soloStringsFlip,
          state.soloPosition,
          tuningFor(state).length,
          state.stageView === 'front',
        );
        if (pos) {
          const description = `${tuningFor(state).length - pos.string}ª corda, casa ${pos.fret}${state.capo && state.instrument !== 'bass' ? ` após o capotraste ${state.capo}` : ''}`;
          if (button.getAttribute('aria-description') !== description)
            button.setAttribute('aria-description', description);
        }
      }
    }
    const nextChord = JSON.stringify([
      state.instrument,
      state.tuning,
      state.capo,
      state.musicalKey,
      state.activeChord,
      solo,
    ]);
    if (chordSignature !== nextChord) {
      chordSignature = nextChord;
      const chord = state.activeChord;
      guide.hidden = !chord?.frets || solo || state.instrument === 'bass';
      if (chord?.frets) {
        text(
          guide.querySelector('[data-chord-title]'),
          `Digitação de ${chord.name || 'acorde selecionado'}${commonChordNames[chord.name] ? ` · ${commonChordNames[chord.name]}` : ''}`,
        );
        guide.querySelector('tbody').replaceChildren(
          ...chordRows(state, chord).map((row) => {
            const tr = document.createElement('tr');
            for (const value of [
              `${row.number}ª`,
              row.fret === null ? 'X' : row.fret,
              row.finger,
              row.note ? `${row.note.name}${row.note.octave}` : '—',
            ]) {
              const cell = document.createElement('td');
              cell.textContent = value;
              tr.append(cell);
            }
            return tr;
          }),
        );
        text(
          guide.querySelector('[data-barre]'),
          chord.barre
            ? `Pestana na casa ${chord.barre.fret}, da ${tuningFor(state).length - Math.min(chord.barre.from, chord.barre.to)}ª à ${tuningFor(state).length - Math.max(chord.barre.from, chord.barre.to)}ª corda.`
            : '',
        );
      }
    }
  }
  const schedule = () => {
    if (!frame) frame = requestAnimationFrame(render);
  };
  const stop = effect(() => {
    read();
    schedule();
  });
  const observer = new MutationObserver(schedule);
  observer.observe(pads, { subtree: true, childList: true, characterData: true });
  window.addEventListener('guitoro:shortcuts-change', schedule);
  render();
  window.addEventListener('pagehide', (event) => {
    if (!event.persisted) {
      stop();
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener('guitoro:shortcuts-change', schedule);
    }
  });
}
