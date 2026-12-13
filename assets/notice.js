// One temporary message at a time. A reset from another feature must not erase it.
let current;
export function showNotice(source, text, tone = 'info') {
  if (!text) {
    if (current?.source === source) current.dismiss();
    return;
  }
  current?.dismiss();
  const host = document.querySelector('dialog:modal') || document.body;
  const box = document.createElement('div');
  box.id = 'myguitar-notice';
  box.dataset.tone = tone;
  box.dataset.source = source;
  box.innerHTML = `
    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
      <circle cx="12" cy="12" r="9"/><path d="${tone === 'warning' ? 'M12 7v6m0 4v0' : 'M12 11v5m0-9v0'}"/>
    </svg>
    <span role="status" aria-atomic="true"></span>
    <button type="button" aria-label="Fechar aviso">
      <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M4 4l8 8m0-8-8 8"/></svg>
    </button>`;
  const close = box.querySelector('button');
  const previous = document.activeElement;
  const events = new AbortController();
  const options = { signal: events.signal };
  let timer;
  function dismiss() {
    clearTimeout(timer);
    events.abort();
    const restore = document.activeElement === close;
    box.remove();
    current = null;
    if (restore && previous?.isConnected) previous.focus({ preventScroll: true });
  }
  function schedule() {
    clearTimeout(timer);
    box.removeAttribute('data-leaving');
    if (document.hidden || box.matches(':focus-within, :hover')) return;
    timer = setTimeout(() => {
      box.setAttribute('data-leaving', '');
      timer = setTimeout(dismiss, 160);
    }, 6000);
  }
  current = { source, dismiss };
  close.addEventListener('click', dismiss);
  close.addEventListener('pointerdown', (event) => event.preventDefault());
  close.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      event.stopPropagation();
      dismiss();
    }
  });
  for (const event of ['focus', 'blur', 'pointerenter', 'pointerleave'])
    close.addEventListener(event, schedule, options);
  document.addEventListener('visibilitychange', schedule, options);
  if (host !== document.body) host.addEventListener('close', dismiss, options);
  // Stay above open dialogs without making the player inert or moving focus.
  if (box.showPopover) box.popover = 'manual';
  host.append(box);
  box.showPopover?.();
  box.querySelector('[role="status"]').textContent = text;
  schedule();
}

