const titles = {
  practice: 'Trecho e repetição',
  tracks: 'Pistas',
  reference: 'Referência',
  recording: 'Gravação',
  playback: 'Reprodução geral',
};

// Tools share one surface and keep their original DOM/audio instances alive.
export function mountMusicWorkspace(panel) {
  const q = (s) => panel.querySelector(s),
    tabs = [...panel.querySelectorAll('[data-work-tab]')],
    panes = [...panel.querySelectorAll('[data-work-pane]')],
    surface = q('.score-tool-surface'),
    layout = q('.score-reading-layout');
  let current = null,
    gridVisible = false;
  const windows = [...surface.querySelectorAll('dialog.tool-window')];
  for (const dialog of windows) {
    const trigger = q(`[data-open-tool="${dialog.id}"]`);
    trigger.onclick = () => {
      dialog.showModal();
      dialog.scrollTop = 0;
    };
    for (const button of dialog.querySelectorAll('[data-dismiss]'))
      button.onclick = () => dialog.close();
    dialog.addEventListener('click', (event) => {
      if (event.target !== dialog) return;
      const box = dialog.getBoundingClientRect();
      if (
        event.clientX < box.left ||
        event.clientX > box.right ||
        event.clientY < box.top ||
        event.clientY > box.bottom
      )
        dialog.close();
    });
  }
  function dismissWindows() {
    for (const dialog of windows) if (dialog.open) dialog.close();
  }
  function context({ title, selection } = {}) {
    if (title !== undefined) q('[data-tool-song]').textContent = title;
    if (selection !== undefined) q('[data-tool-selection]').textContent = selection;
  }
  function open(name, { focus = false, scroll = false } = {}) {
    if (!titles[name]) return;
    // Read before changing pane visibility; most desktop switches need no scroll.
    const nav = scroll ? q('.score-workspace-nav').getBoundingClientRect() : null;
    const shouldScroll =
      scroll && (nav.top < 0 || nav.bottom > innerHeight - Math.min(240, innerHeight / 2));
    if (current !== name) q('[data-work-error]').hidden = true;
    current = name;
    q('[data-tool-close]').hidden = false;
    surface.hidden = false;
    layout.dataset.toolOpen = name;
    q('[data-tool-title]').textContent = titles[name];
    dismissWindows();
    for (const tab of tabs) {
      const selected = tab.dataset.workTab === name;
      tab.setAttribute('aria-selected', String(selected));
      tab.setAttribute('aria-expanded', String(selected));
      tab.tabIndex = selected ? 0 : -1;
    }
    for (const pane of panes) pane.hidden = pane.dataset.workPane !== name;
    q('[data-back-to-score]').hidden = gridVisible;
    if (focus) q(`[data-work-pane=${name}]`).focus({ preventScroll: true });
    if (shouldScroll) {
      const target =
        panel.dataset.scoreKind === 'piano' ? '.score-workspace-nav' : '.score-workspace';
      q(target).scrollIntoView({ block: 'start' });
    }
  }
  function close({ focus = true } = {}) {
    const previous = current;
    current = null;
    q('[data-tool-close]').hidden = true;
    dismissWindows();
    surface.hidden = true;
    delete layout.dataset.toolOpen;
    for (const pane of panes) pane.hidden = true;
    for (const tab of tabs) {
      tab.setAttribute('aria-selected', 'false');
      tab.setAttribute('aria-expanded', 'false');
    }
    if (focus && previous) q(`[data-work-tab=${previous}]`).focus({ preventScroll: true });
  }
  for (const tab of tabs) {
    tab.onclick = () => open(tab.dataset.workTab, { scroll: true });
    tab.onkeydown = (e) => {
      const i = tabs.indexOf(tab),
        next =
          e.key === 'Home'
            ? 0
            : e.key === 'End'
              ? tabs.length - 1
              : e.key === 'ArrowRight'
                ? (i + 1) % tabs.length
                : e.key === 'ArrowLeft'
                  ? (i + tabs.length - 1) % tabs.length
                  : null;
      if (next === null) return;
      e.preventDefault();
      e.stopPropagation();
      for (const item of tabs) item.tabIndex = item === tabs[next] ? 0 : -1;
      tabs[next].focus({ preventScroll: true });
    };
  }
  q('[data-tool-close]').onclick = () => close();
  q('[data-back-to-score]').onclick = () => {
    q('.score-tab').scrollIntoView({ block: 'center' });
    q('.score-tab').focus({ preventScroll: true });
  };
  const key = (e) => {
    if (e.key !== 'Escape' || e.target.closest('dialog.tool-window')) return;
    if (e.target.closest('[role=menu],[role=listbox],[aria-expanded=true]')) return;
    const expanded = e.target.closest('details[open]');
    if (expanded && surface.contains(expanded)) {
      e.preventDefault();
      e.stopPropagation();
      expanded.open = false;
      expanded.querySelector('summary').focus();
      return;
    }
    if (current && (surface.contains(e.target) || e.target.closest('[data-tool-close]'))) {
      e.preventDefault();
      e.stopPropagation();
      close();
    }
  };
  panel.addEventListener('keydown', key);
  const visibility = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        gridVisible =
          entry.isIntersecting &&
          entry.intersectionRect.height >= entry.boundingClientRect.height * 0.75;
        q('[data-back-to-score]').hidden = !current || gridVisible;
      }
    },
    { threshold: [0, 0.25, 0.5, 0.75, 1] },
  );
  visibility.observe(q('.score-tab'));
  close({ focus: false });
  return {
    open,
    close,
    context,
    current: () => current,
    destroy() {
      visibility.disconnect();
      panel.removeEventListener('keydown', key);
    },
  };
}
