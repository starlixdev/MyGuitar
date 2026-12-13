const legacy = /guitoro\.com|buymeacoffee|ko-fi\.com|patreon\.com/i;

// Identity only. Internal bridge names, saved settings, musical handlers and geometry stay stable.
export function mountMyGuitarBrand() {
  let frame = 0;
  const options = document.createElement('nav');
  options.id = 'myguitar-options-popup';
  options.setAttribute('popover', 'auto');
  options.setAttribute('aria-label', 'Opções do MyGuitar');
  for (const [label, panel] of [
    ['Ajustes do violão', 'settings'],
    ['Como tocar', 'help'],
    ['Minhas gravações', 'library'],
  ]) {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = label;
    button.onclick = () => {
      options.hidePopover();
      window.dispatchEvent(new CustomEvent('vg:open-panel', { detail: { panel } }));
    };
    options.append(button);
  }
  document.body.append(options);
  const optionsEntry = document.createElement('button');
  optionsEntry.type = 'button';
  optionsEntry.className = 'myguitar-options-entry';
  optionsEntry.setAttribute('popovertarget', options.id);
  optionsEntry.setAttribute('aria-label', 'Menu principal');
  optionsEntry.textContent = 'Opções';
  optionsEntry.onkeydown = (event) => {
    if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    options.showPopover();
    const buttons = options.querySelectorAll('button');
    (event.key === 'ArrowUp' || event.key === 'End'
      ? buttons[buttons.length - 1]
      : buttons[0]
    ).focus();
  };
  document.querySelector('.topbar')?.append(optionsEntry);
  options.addEventListener('keydown', (event) => {
    if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    const buttons = [...options.querySelectorAll('button')],
      at = buttons.indexOf(document.activeElement);
    buttons[
      event.key === 'Home'
        ? 0
        : event.key === 'End'
          ? buttons.length - 1
          : event.key === 'ArrowDown'
            ? (at + 1) % buttons.length
            : (at - 1 + buttons.length) % buttons.length
    ].focus();
  });
  options.addEventListener('toggle', () => {
    const open = options.matches(':popover-open');
    for (const entry of document.querySelectorAll('[popovertarget="myguitar-options-popup"]'))
      entry.setAttribute('aria-expanded', String(open));
  });
  const set = (node, value) => {
    if (node && node.textContent !== value) node.textContent = value;
  };
  const clean = () => {
    frame = 0;
    // A hidden modal would still make the document inert. Close the retired
    // installation campaign through its native lifecycle before hiding it.
    for (const modal of document.querySelectorAll('dialog.install-modal[open]')) modal.close();
    for (const menu of document.querySelectorAll('.main-menu-list, #new-site-menu')) {
      for (const group of menu.querySelectorAll('.mm-group--account,.mm-group--pages'))
        group.hidden = true;
      for (const button of menu.querySelectorAll('button')) {
        if (
          /^(?:Feedback|Enviar feedback|Entrar|Sign in|Get the Guitoro app)$/i.test(
            button.textContent.trim(),
          )
        )
          button.hidden = true;
      }
      for (const link of menu.querySelectorAll('a[href]')) {
        const url = new URL(link.href, location.href);
        if (
          legacy.test(url.href) ||
          /^\/(?:requests|songs|guitar-chords|guitar-tuner|ukulele-tuner)(?:\/|$)/.test(
            url.pathname,
          )
        )
          link.hidden = true;
      }
    }
    for (const node of document.querySelectorAll(
      '.new-feedback,.support-nudge,.donate-nudge,.install-prompt',
    ))
      node.hidden = true;
    for (const button of document.querySelectorAll('.new-site-trigger')) {
      button.setAttribute('aria-label', 'MyGuitar · Menu');
      button.setAttribute('popovertarget', options.id);
      const mark = button.querySelector('.short-logo-mark');
      if (mark && !mark.src.endsWith('/MyGuitar/brand/myguitar-icon-192.png'))
        mark.src = '/MyGuitar/brand/myguitar-icon-192.png';
      const wordmark = button.querySelector('.short-logo-wordmark');
      if (wordmark) {
        wordmark.hidden = true;
        if (!button.querySelector('.myguitar-mobile-wordmark')) {
          const name = document.createElement('span');
          name.className = 'myguitar-mobile-wordmark';
          name.textContent = 'MyGuitar';
          wordmark.after(name);
        }
      }
    }
    set(document.getElementById('codex-control-title'), 'Codex no MyGuitar');
    const assistant = document.getElementById('codex-control-entry');
    if (assistant)
      set(assistant, assistant.dataset.connected === 'true' ? 'IA conectada' : 'Assistente IA');
    for (const node of document.querySelectorAll(
      '#panel-help :is(h2,h3,p), #codex-chat :is(h2,p), #phone-start-title',
    )) {
      if (node.children.length === 0 && /Guitoro/.test(node.textContent))
        set(node, node.textContent.replaceAll('Guitoro', 'MyGuitar'));
      if (node.children.length === 0 && /Escolha .* no topo\./.test(node.textContent))
        set(
          node,
          node.textContent.replace(
            /Escolha .* no topo\./,
            'Escolha seu instrumento no seletor ao lado de Tocar.',
          ),
        );
    }
    for (const link of document.querySelectorAll('a[href]')) {
      if (legacy.test(link.href)) link.hidden = true;
    }
  };
  const schedule = () => {
    if (!frame) frame = requestAnimationFrame(clean);
  };
  const watched =
    '.main-menu-list,#new-site-menu,.new-site-trigger,#panel-help,#codex-control-dialog,#codex-control-entry,#codex-chat,#practice-mobile-entry,.install-modal,.feedback-hint';
  const observer = new MutationObserver((records) => {
    for (const record of records) {
      if (record.target.nodeType === 1 && record.target.matches('dialog.install-modal[open]'))
        record.target.close();
    }
    if (
      records.some(
        (r) =>
          (r.target.nodeType === 1 && r.target.closest(watched)) ||
          [...r.addedNodes].some(
            (n) => n.nodeType === 1 && (n.matches(watched) || n.querySelector(watched)),
          ),
      )
    )
      schedule();
  });
  observer.observe(document.body, {
    childList: true,
    subtree: true,
    attributes: true,
    attributeFilter: ['open'],
  });
  const fixTitle = () => {
    const title = document.title;
    const next = /virtual guitar|violão virtual|guitarra virtual/i.test(title)
      ? document.documentElement.lang.startsWith('pt')
        ? 'MyGuitar — violão e música'
        : 'MyGuitar — guitar and music'
      : title.replaceAll('Guitoro', 'MyGuitar');
    if (title !== next) document.title = next;
  };
  const titleObserver = new MutationObserver(fixTitle);
  titleObserver.observe(document.querySelector('title'), {
    childList: true,
    subtree: true,
    characterData: true,
  });
  fixTitle();
  clean();
  document.addEventListener(
    'click',
    (event) => {
      const link = event.target.closest?.('a[href]');
      if (link && legacy.test(link.href)) {
        event.preventDefault();
        event.stopImmediatePropagation();
      }
    },
    true,
  );
  window.addEventListener('pagehide', (event) => {
    if (!event.persisted) {
      observer.disconnect();
      titleObserver.disconnect();
      cancelAnimationFrame(frame);
    }
  });
}
