// Presentation only. File readers and session replacement stay in the player.
export function createImportDialog() {
  const dialog = document.createElement('dialog');
  dialog.id = 'music-import';
  dialog.setAttribute('aria-labelledby', 'music-import-title');
  dialog.innerHTML = `
    <form method="dialog" class="music-import-heading">
      <h2 id="music-import-title">Importar música</h2>
      <button value="cancel">Fechar</button>
    </form>
    <div class="score-file">
      <div class="score-file-selection">
        <label class="score-file-picker">
          <span>Escolher arquivo</span>
          <input data-file type="file" aria-describedby="music-import-formats music-import-filename"
            accept=".json,.myguitar.json,.gp,.gp3,.gp4,.gp5,.gpx,.gp7,.xml,.musicxml,.mxl,.mid,.midi">
        </label>
        <span id="music-import-filename" data-file-name>Nenhum arquivo selecionado</span>
      </div>
      <p id="music-import-formats">MyGuitar JSON · Guitar Pro · MusicXML/MXL · MIDI</p>
    </div>
    <p data-import-status role="status" aria-live="polite"></p>
    <p data-error role="alert"></p>
    <button type="button" data-cancel-import hidden>Cancelar importação</button>
    <details class="score-paste">
      <summary>Colar conteúdo do arquivo</summary>
      <label for="music-import-source">Conteúdo JSON</label>
      <textarea id="music-import-source" data-source rows="7" spellcheck="false"
        placeholder='{"format":"myguitar-score","version":1,…}'></textarea>
      <button type="button" data-paste>Importar conteúdo</button>
    </details>
    <a class="score-format-help" href="/MyGuitar/format/FORMATO-MYGUITAR.md" target="_blank" rel="noopener">Sobre os formatos</a>`;
  document.body.append(dialog);
  dialog.addEventListener('keydown', (event) => {
    if (event.key !== 'Tab') return;
    const controls = [...dialog.querySelectorAll('button,input,textarea,summary,a[href]')].filter(
      (node) => !node.disabled && node.getClientRects().length,
    );
    const first = controls[0],
      last = controls.at(-1);
    if (
      (!event.shiftKey && document.activeElement === last) ||
      (event.shiftKey && document.activeElement === first)
    ) {
      event.preventDefault();
      (event.shiftKey ? last : first)?.focus();
    }
  });
  const q = (selector) => dialog.querySelector(selector);
  function status(text = '', error = false) {
    q('[data-import-status]').textContent = error ? '' : text;
    q('[data-error]').textContent = error ? text : '';
  }
  function busy(value) {
    dialog.dataset.loading = String(value);
    q('[data-cancel-import]').hidden = !value;
    q('[data-paste]').disabled = value;
    q('[data-source]').readOnly = value;
  }
  function filename(name = '') {
    q('[data-file-name]').textContent = name || 'Nenhum arquivo selecionado';
  }
  function reset() {
    status();
    busy(false);
    filename();
    q('[data-file]').value = '';
    q('details').open = false;
  }
  return { dialog, status, busy, filename, reset };
}
