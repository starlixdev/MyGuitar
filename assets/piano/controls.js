const paths = {
  close: 'M6 6l12 12M18 6 6 18',
  file: 'M3 7V5h7l2 2h9v12H3V7Zm0 3h18',
  playback: 'M5 4v16l11-8zM20 4v16',
  practice: 'M7 5H4v14h3M17 5h3v14h-3M9 9l6 3-6 3Z',
  tracks: 'M4 7v14M4 3v1M2 4h4v4H2zM12 3v10m0 4v4m-2-8h4v4h-4zM20 3v4m0 4v10m-2-14h4v4h-4z',
  reference:
    'M5 5h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2ZM10 9l5 3-5 3Z',
  recording: 'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0Zm-6 0a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z',
  keyboard: 'M2 5h20v14H2zM7 13v6m5-6v6m5-6v6M6 5h2v8H6zm10 0h2v8h-2z',
  hands: 'M3 7h4m4 0h10M3 17h10m4 0h4M7 4v6h4V4zM13 14v6h4v-6z',
  find: 'M12 2v4m0 12v4M2 12h4m12 0h4M20 12a8 8 0 1 1-16 0 8 8 0 1 1 16 0ZM12 12h.01',
  view: 'M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Zm13 0a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z',
  sound: 'M3 9h4l5-4v14l-5-4H3zM16 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14',
};

export function pianoIcon(name) {
  return `<svg aria-hidden="true" class="piano-icon" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[name]}"/></svg>`;
}

// Only the piano workspace tabs need extra icons. Playback is shared.
export function decoratePianoTabs() {
  const restore = [];
  for (const button of document.querySelectorAll('#music-player [data-work-tab]')) {
    button.insertAdjacentHTML('afterbegin', pianoIcon(button.dataset.workTab));
    const icon = button.firstElementChild;
    restore.push(() => icon.remove());
  }
  return () => restore.forEach((reset) => reset());
}
