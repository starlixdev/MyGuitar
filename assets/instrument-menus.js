// Adapt the captured menus in place without remounting their components.
export function mountInstrumentMenus(store) {
  if (window.__guitoroOriginalComponents || document.documentElement.dataset.instrumentMenus)
    return;
  document.documentElement.dataset.instrumentMenus = 'ready';
  const css = document.createElement('link');
  css.rel = 'stylesheet';
  css.href = '/MyGuitar/assets/instrument-menus.css';
  document.head.append(css);
  const portuguese = document.documentElement.lang.startsWith('pt');
  let syncFields, loadingFields;
  function cancelEdit(event) {
    if (event.key !== 'Escape' || !event.target.matches?.('#panel-sound input[data-effect]'))
      return;
    event.preventDefault();
    event.stopPropagation();
    event.target.dispatchEvent(new Event('cancel'));
  }
  window.addEventListener('keydown', cancelEdit, true);

  const panels = '#panel-sound,#panel-settings';
  let frame = 0;
  function replace(root, selector, values) {
    for (const element of root.querySelectorAll(selector)) {
      const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
      for (let node; (node = walker.nextNode());) {
        const original = node.data.trim();
        if (Object.hasOwn(values, original)) node.data = values[original];
      }
    }
  }
  function present() {
    frame = 0;
    const sound = document.getElementById('panel-sound');
    if (sound) {
      if (portuguese) {
        const bass = sound.querySelector('[data-fx="eq"] .knob-face');
        if (bass?.ariaLabel === 'Baixo') bass.ariaLabel = 'Graves';
      }
      if (syncFields) syncFields(sound, store);
      else
        loadingFields ??= import('./effect-fields.js')
          .then((module) => {
            syncFields = module.syncEffectFields;
            schedule();
          })
          .catch(() => {
            // The original controls remain usable if the optional adapter fails to load.
            loadingFields = null;
          });
    }
    if (!portuguese) return;
    if (sound) {
      replace(sound, '.sound-views button,.new-sound-advanced-link,.sheet-title', {
        Sons: 'Timbres',
        Avançado: 'Efeitos',
        'Instrumento e som': 'Som',
      });
      const close = sound.querySelector('.sheet-close');
      for (const attribute of ['aria-label', 'title']) {
        const value = close?.getAttribute(attribute);
        if (value) {
          const next = value.replace('Avançado', 'Efeitos').replace('Instrumento e som', 'Som');
          if (next !== value) close.setAttribute(attribute, next);
        }
      }
      replace(sound, '#sound-ring-l', { 'Deixar soar': 'Sustentar notas' });
      replace(sound, '#sound-ring-d', {
        'As notas continuam soando depois que você solta.': 'Continuar soando ao soltar.',
      });
      replace(sound, '.sound-vibrato small', {
        'As notas sustentadas ganham aos poucos um vibrato de dedo (violões e guitarras, não o baixo).':
          'Surge aos poucos em notas longas.',
      });
      replace(sound, '.sound-playing .sound-group', { Toque: 'Execução' });
      replace(sound, '.pedal-name', { EQ: 'Equalizador' });
      replace(sound, '[data-fx="eq"] .knob-label', { Baixo: 'Graves' });
      replace(sound, '.pedal-hint', {
        'O ambiente onde você toca: uma sala pequena ou um grande salão.':
          'Simula a acústica de uma sala ou salão.',
        'Eco: cada nota se repete após um breve intervalo.':
          'Repete a nota após o intervalo escolhido.',
      });
      const library = sound.querySelector('.sound-library > .sound-library-title');
      if (library) {
        const label = [...library.childNodes].find(
          (node) => node.nodeType === Node.TEXT_NODE && node.data.trim(),
        );
        if (label && label.data !== 'Variação do timbre') label.data = 'Variação do timbre';
      }
    }
    const settings = document.getElementById('panel-settings');
    if (settings) {
      replace(settings, '.set-group > h3', {
        Violão: 'Instrumento',
        Toque: 'Execução',
        Aparência: 'Visualização',
      });
      replace(settings, '#set-left-d', {
        'Muda para um violão de canhoto.': 'Inverte a orientação do instrumento.',
      });
      replace(settings, '#set-up-d', {
        'Com Batida na tecla de acorde ligada: soltar um acorde toca uma batida leve para cima.':
          'Requer “Batida na tecla de acorde” ativada.',
      });
      replace(settings, '.set-row > span', { 'Posição da caixa': 'Painel de música' });
      replace(settings, '.set-row > button', { Redefinir: 'Restaurar posição' });
      for (const button of settings.querySelectorAll('.set-row > button')) {
        if (button.textContent.trim() === 'Restaurar posição') {
          const label = 'Restaurar posição do painel de música';
          if (button.getAttribute('aria-label') !== label) button.setAttribute('aria-label', label);
        }
      }
      replace(settings, '.set-row .seg button', { Frente: 'De frente', Tab: 'Tablatura' });
    }
  }
  const schedule = () => {
    if (!frame) frame = requestAnimationFrame(present);
  };
  const observer = new MutationObserver((records) => {
    if (
      records.some((record) => {
        const target =
          record.target.nodeType === Node.ELEMENT_NODE
            ? record.target
            : record.target.parentElement;
        return (
          target?.closest(panels) ||
          [...record.addedNodes].some(
            (node) =>
              node.nodeType === Node.ELEMENT_NODE &&
              (node.matches(panels) || node.querySelector(panels)),
          )
        );
      })
    )
      schedule();
  });
  observer.observe(document.getElementById('ui-layer') || document.body, {
    childList: true,
    subtree: true,
    characterData: true,
    attributeFilter: ['aria-valuenow'],
  });
  present();
  window.addEventListener('pagehide', (event) => {
    if (event.persisted) return;
    window.removeEventListener('keydown', cancelEdit, true);
    observer.disconnect();
    cancelAnimationFrame(frame);
  });
}
