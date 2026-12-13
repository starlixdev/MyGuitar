import { pianoIcon } from './controls.js';

function menu(id, title, content) {
  return `<div id="piano-${id}-options" class="piano-options" popover="auto" aria-labelledby="piano-${id}-title">
    <header>
      <h3 id="piano-${id}-title">${title}</h3>
      <button type="button" class="piano-close" aria-label="Fechar ${title}">${pianoIcon('close')}</button>
    </header>
    ${content}
  </div>`;
}

export function pianoOptions() {
  return [
    menu('hand', 'Definir mãos', `
      <div class="piano-fields">
        <label>Separação<select data-piano-hand-method>
          <option value="split">Por altura das notas</option><option value="tracks">Por pista</option>
        </select></label>
        <label data-piano-split-label>Direita a partir de<select data-piano-split></select></label>
        <p data-piano-hand-help></p>
      </div>
      <div class="piano-fields" role="group" aria-labelledby="piano-track-title">
        <h4 id="piano-track-title">Mão por pista</h4>
        <div data-piano-assignments></div>
      </div>
      <p data-piano-hand-count role="status"></p>`),
    menu('view', 'Visualização', `
      <div class="piano-fields" role="group" aria-labelledby="piano-keys-title">
        <h4 id="piano-keys-title">Teclado</h4>
        <label>Nomes das notas<select data-piano-labels>
          <option value="octaves">Somente os Dós</option><option value="all">Todas as notas</option><option value="none">Ocultar nomes</option>
        </select></label>
        <label class="piano-check"><input type="checkbox" data-piano-shortcuts>Mostrar atalhos nas teclas</label>
      </div>
      <div class="piano-fields piano-reading-controls" role="group" aria-labelledby="piano-roll-title" hidden>
        <h4 id="piano-roll-title">Notas da música</h4>
        <label>Pistas visíveis<select data-piano-track><option value="">Todas as pistas</option></select></label>
        <label>Antecipação<select data-piano-window aria-label="Antecipação das notas">
          <option value="2">2 segundos</option><option value="4" selected>4 segundos</option><option value="6">6 segundos</option><option value="10">10 segundos</option>
        </select></label>
      </div>`),
    menu('sound', 'Som do piano', `
      <div class="piano-fields">
        <label class="piano-volume">Volume <output data-piano-volume-label>65%</output>
          <input type="range" min="0" max="100" value="65" aria-label="Volume do piano" data-piano-volume>
        </label>
        <p>O volume geral também afeta o piano.</p>
      </div>
      <p class="piano-sustain-hint">Segure <kbd>Shift</kbd> para sustentar as notas.</p>`),
  ].join('');
}
