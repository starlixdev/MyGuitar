// Reuses the same controls: desktop above the guitar, mobile inside its dialog.
export function mountPlaybackDock(panel) {
  const css = document.createElement('link');
  css.rel = 'stylesheet';
  css.href = '/MyGuitar/assets/playback-dock.css';
  document.head.append(css);
  const toolbar = document.querySelector('.guitar-toolbar');
  const media = matchMedia('(min-width:768px) and (min-height:551px)');
  const controls = panel.querySelector('.score-playback');
  const anchor = document.createComment('playback controls');
  controls.after(anchor);
  const dock = document.createElement('section');
  dock.id = 'music-playback-dock';
  dock.setAttribute('aria-label', 'Reprodução da música');
  dock.hidden = true;
  const tools = toolbar.querySelector('.guitar-tools');
  if (tools?.parentElement === toolbar) tools.before(dock);
  else toolbar.append(dock);
  const title = controls.querySelector('#music-current-title');
  let loaded = false,
    surfaceHost = null;
  function place() {
    if (surfaceHost) surfaceHost.append(controls);
    else if (media.matches) dock.append(controls);
    else anchor.before(controls);
    dock.hidden = !!surfaceHost || !loaded || !media.matches;
    title.hidden = !loaded;
  }
  const resize = new ResizeObserver(([entry]) => {
    const height = entry.borderBoxSize?.[0]?.blockSize ?? entry.contentRect.height;
    const value = `${Math.ceil(height)}px`;
    if (document.documentElement.style.getPropertyValue('--music-toolbar-height') !== value)
      document.documentElement.style.setProperty('--music-toolbar-height', value);
  });
  resize.observe(toolbar);
  media.addEventListener('change', place);
  place();
  return {
    element: dock,
    query: (selector) =>
      panel.querySelector(selector) ||
      dock.querySelector(selector) ||
      surfaceHost?.querySelector(selector),
    setSurfaceHost(host) {
      surfaceHost = host;
      place();
    },
    setSong(name) {
      loaded = !!name;
      title.textContent = name || '';
      title.title = name || '';
      place();
    },
    destroy() {
      resize.disconnect();
      media.removeEventListener('change', place);
    },
  };
}
