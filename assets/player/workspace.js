const button = (label, action) => `<button type="button" data-${action}>${label}</button>`;
const actionButton = (label, action, path) =>
  button(
    `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" aria-hidden="true"><path d="${path}"/></svg>${label}`,
    action,
  );
const repeatButton = (action) =>
  actionButton(
    'Repetir trecho',
    action,
    'M17 2l4 4-4 4M21 6H8a5 5 0 0 0-5 5M7 22l-4-4 4-4M3 18h13a5 5 0 0 0 5-5',
  );
const playOnceButton = (action) => actionButton('Tocar uma vez', action, 'M6 4v16l13-8z');
const playbackButton = (label, action, path) =>
  `<button type="button" data-${action} title="${label}" aria-label="${label}">
    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${path}"/></svg>
  </button>`;

export function musicPlayerMarkup() {
  return `<div data-score hidden>
  <header class="score-heading"><div><h2 data-title></h2><p data-meta></p></div></header>
  <div class="score-playback">
  <div class="score-transport">
    <div class="score-navigation" role="group" aria-label="Navegar e reproduzir">${playbackButton('Voltar compasso', 'back', 'M5 5v14M19 5 9 12l10 7z')}${button('Reproduzir', 'play')}${playbackButton('Avançar compasso', 'forward', 'M19 5v14M5 5l10 7-10 7z')}</div>
    <div class="score-clock"><output data-time aria-label="Tempo decorrido e duração" aria-live="off">0:00 / 0:00</output>${playbackButton('Reiniciar', 'restart', 'M3 5v6h6M3 11a9 9 0 1 1 2 7')}</div>
    <div class="score-song-settings"><output id="music-current-title" aria-live="off" hidden></output><div class="score-play-options" role="group" aria-label="Velocidade e pulso"><label class="score-speed">Velocidade <span><input data-speed aria-label="Velocidade geral em porcentagem" type="number" min="20" max="200" step="5" value="100"> %</span></label><label><input data-loop type="checkbox"> Repetir</label><label><input data-click type="checkbox"> Metrônomo</label></div></div>
  </div>
  <label class="score-seek"><span>Posição na música</span><input data-seek type="range" min="0" max="1" step="1" value="0" aria-label="Posição na música"></label>
  <div class="score-location">
    <output data-position aria-live="off"></output><output data-effective aria-live="off"></output>
    <details class="score-note-monitor">
      <summary>
        <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round">
          <path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>
        </svg>
        Notas
      </summary>
      <div><h4>Notas em execução</h4><output data-sounding aria-live="off"></output><span>Posição precisa</span><output data-position-exact aria-live="off"></output></div>
    </details>
  </div>
  </div>
  <div data-extended></div>
  <div class="score-reading-layout"><section class="score-sheet" aria-labelledby="score-tab-title">
  <header class="score-sheet-heading"><h3 id="score-tab-title">Tablatura</h3><span class="score-note-legend" aria-label="Azul: nota atual. Âmbar: nota ainda soando."><span class="legend-attack">Atual</span><span class="legend-sustain">Ainda soando</span></span></header>
  <div class="score-tab-context"><label>Parte <select data-tab-track></select></label><label class="score-follow"><input data-follow type="checkbox" checked> Acompanhar</label><details class="score-tab-size"><summary>Opções de leitura</summary><div class="score-reading-options"><label>Espaçamento<input data-zoom type="range" min="36" max="80" step="4" value="48"></label><label><input data-note-names type="checkbox"> Nomes das notas</label><label><input data-tab-durations type="checkbox"> Durações em tempos</label><label><input data-tab-indications type="checkbox" checked> Digitação e indicações</label><label><input data-tab-precise type="checkbox"> Tempos exatos desde o início</label>${button('Editar partitura', 'edit-score')}</div></details></div>
  <div class="score-tab-head"><output data-tab-page-label></output><div class="score-tab-pages" role="group" aria-label="Páginas da tablatura"><button type="button" data-tab-back aria-label="Página anterior">Anterior</button><button type="button" data-tab-current aria-label="Página atual">Página atual</button><button type="button" data-tab-next aria-label="Próxima página">Próxima</button></div></div>
  <div class="score-tab" tabindex="0" role="region" aria-label="Tablatura sincronizada. Clique para posicionar; Shift mais clique seleciona um trecho."><table><caption class="sr-only">Cordas da primeira à sexta. Cada coluna é um ataque ou pausa; duração em tempos de semínima.</caption><thead></thead><tbody></tbody><tfoot></tfoot></table></div>
  <div class="score-selection-bar">
    ${button('Selecionar trecho', 'select-range')}
    <output data-selection-label>Música inteira</output>
    <div data-selection-actions role="group" aria-label="Reprodução do trecho" hidden>
      ${repeatButton('tab-repeat')}
      ${actionButton('Parar repetição', 'tab-stop', 'M5 5h14v14H5z')}
      ${playOnceButton('tab-once')}
      ${actionButton('Pausar', 'tab-pause', 'M8 5v14M16 5v14')}
    </div>
    ${button('Limpar seleção', 'clear-selection')}
    <span data-selection-hint hidden></span>
  </div>
  <div data-tab-details hidden></div></section>
  <section class="score-workspace" aria-label="Ferramentas da música"><div class="score-workspace-nav"><span class="score-tools-label">Ferramentas</span><div role="tablist" aria-label="Prática e acompanhamento">${[
    ['practice', 'Trecho'],
    ['tracks', 'Mix de pistas', 'Mix'],
    ['reference', 'Áudio e vídeo', 'Mídia'],
    ['recording', 'Gravar'],
    ['playback', 'Reprodução geral', 'Reprodução'],
  ]
    .map(
      ([id, label, compact], i) =>
        `<button type="button" role="tab" id="music-tab-${id}" aria-controls="music-pane-${id}" aria-selected="false" aria-expanded="false" tabindex="${i ? -1 : 0}" data-work-tab="${id}">${compact ? `<span class="tool-full">${label}</span><span class="tool-short">${compact}</span>` : label}</button>`,
    )
    .join(
      '',
    )}</div><button type="button" data-tool-close aria-label="Fechar ferramenta" hidden><span class="tool-full">Fechar</span><span class="tool-short" aria-hidden="true">×</span></button></div>
  <div class="score-tool-surface" hidden>
    <h3 data-tool-title class="sr-only"></h3><p data-tool-song class="sr-only"></p>
    <section id="music-pane-practice" role="tabpanel" aria-labelledby="music-tab-practice" data-work-pane="practice" class="score-practice" tabindex="0" hidden>
      <div class="practice-setup">
        <label class="practice-passage">Passagem<select data-section><option value="">Música inteira</option></select></label>
        <fieldset class="measure-picker"><legend>Compassos</legend>
          <label>De<input data-measure-from type="number" min="1" step="1" value="1"></label>
          <label>Até<input data-measure-to type="number" min="1" step="1" value="1"></label>
        </fieldset>
        <label class="practice-rate">Velocidade do trecho<span><input data-practice-speed type="number" min="20" max="200" step="5" value="100"> %<output data-practice-tempo></output></span></label>
        <label class="practice-count">Contagem de entrada<select data-count aria-label="Contagem antes de tocar"><option value="0">Sem contagem</option><option value="1">1 compasso</option><option value="2">2 compassos</option></select></label>
      </div>
      <div class="practice-settings">
        <button type="button" data-practice-pick><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" aria-hidden="true"><path d="M8 5H4v14h4M16 5h4v14h-4M8 12h8"/></svg>Selecionar na tablatura</button>
        <button type="button" data-open-tool="timing" aria-controls="timing" aria-haspopup="dialog"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" aria-hidden="true"><path d="M3 7h4m4 0h10M3 17h11m4 0h3M7 4h4v6H7zM14 14h4v6h-4z"/></svg>Tempos e velocidades</button>
        <div class="practice-trainer"><label><input data-trainer type="checkbox"> Acelerar ao repetir</label><div class="trainer-fields" data-trainer-fields hidden><label>Início (%)<input data-trainer-start type="number" min="20" max="200" value="100"></label><label>Aumento em pontos<input data-increment type="number" min="1" max="50" value="5"></label><label>A cada (voltas)<input data-every type="number" min="1" max="20" value="2"></label><label>Limite (%)<input data-maximum type="number" min="20" max="200" value="100"></label></div><p data-trainer-summary hidden></p><output data-iteration></output></div>
      </div>
      <div class="practice-actions">
        ${repeatButton('repeat-selection')}
        ${playOnceButton('play-selection')}
        <button type="button" data-practice-pause hidden>Pausar</button>${button('Encerrar repetição', 'stop-selection')}
        <output data-tool-selection>Música inteira</output>
      </div>
      <p data-practice-error role="alert" hidden></p><p data-playback-scope role="status"></p>
      <dialog id="timing" class="tool-window practice-advanced" aria-labelledby="timing-title">
        <header><h3 id="timing-title">Tempos e velocidades</h3><button type="button" data-dismiss aria-label="Fechar ajustes de tempo"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" aria-hidden="true"><path d="M6 6l12 12M6 18 18 6"/></svg></button></header>
        <div class="practice-extras">
        <fieldset><legend>Posições exatas</legend>
          <div class="practice-boundaries">
            <label>Início em tempos<input data-a type="number" min="1" step="any" value="1"></label>
            <label>Fim em tempos<input data-b type="number" min="1" step="any" value="2"></label>
            ${button('Marcar início aqui', 'mark-a')}
            ${button('Marcar fim aqui', 'mark-b')}
          </div>
          <p>Conte em semínimas a partir de 1. A reprodução para antes do tempo final.</p>
        </fieldset>
        <fieldset><legend>Velocidade por passagem</legend>
          <div class="practice-passage-rate">
            <label>Passagem<select data-speed-section><option value="">Escolha uma passagem</option><option value="selection">Seleção atual</option></select></label>
            <label>Velocidade (%)<input data-section-speed type="number" min="20" max="200" step="5" value="100"></label>
          </div>
          <p data-speed-summary></p>
        </fieldset>
      </div>
    
        <p data-timing-error role="alert" hidden></p>
        <button type="button" data-dismiss class="tool-done">Concluir</button>
      </dialog>
    </section>
  <section id="music-pane-tracks" role="tabpanel" aria-labelledby="music-tab-tracks" data-work-pane="tracks" class="score-tracks" tabindex="0" hidden><div class="play-along-setting"><label><input data-play-along type="checkbox" aria-label="Instrumento livre"> Deixar o instrumento livre para tocar</label><p data-play-along-explanation></p></div><div class="score-mixer" data-mixer></div></section>
  <section id="music-pane-reference" role="tabpanel" aria-labelledby="music-tab-reference" data-work-pane="reference" tabindex="0" hidden><div data-reference></div></section>
  <section id="music-pane-recording" role="tabpanel" aria-labelledby="music-tab-recording" data-work-pane="recording" tabindex="0" hidden><div data-score-recording></div></section>
  
  <section id="music-pane-playback" role="tabpanel" aria-labelledby="music-tab-playback" data-work-pane="playback" class="workspace-playback" tabindex="0" hidden>
    <div class="workspace-transport" role="group" aria-label="Reprodução geral"><label>Velocidade geral <input data-work-speed type="number" min="20" max="200" step="5" value="100"> %</label>${button('Reproduzir', 'work-play')}<button type="button" data-work-loop aria-pressed="false">Repetir</button></div>
    <p data-work-error role="alert" hidden>Use uma velocidade entre 20% e 200%.</p>
  </section>
  <footer class="tools-return">
    ${button('Voltar à tablatura', 'back-to-score')}
  </footer></div></section></div></div>`;
}

export { mountMusicWorkspace } from './tool-surface.js';
