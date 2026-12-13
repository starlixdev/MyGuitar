const instrumentNames = {
  acoustic: 'Violão aço',
  nylon: 'Violão clássico',
  electric: 'Guitarra',
  bass: 'Baixo',
  percussion: 'Percussão',
};
export function mountTrackMixer(container, { getState, configure, getReadingTrack = () => null }) {
  let score = null,
    rows = [];
  function tracks() {
    return score?.version === 2 || score?.kind === 'piano'
      ? score.tracks
      : [{ id: 'guitar', name: 'Violão', volume: 0.8, pan: 0 }];
  }
  function update(state = getState()) {
    if (!score) return;
    const solo = tracks().some((t) => (state.options.trackLevels?.[t.id]?.solo ?? t.solo) === true);
    for (const row of rows) {
      if (row.reading) row.reading.hidden = getReadingTrack() !== row.track.id;
      const level = { ...row.track, ...state.options.trackLevels?.[row.track.id] },
        disabled = score.version === 1 && score.kind !== 'piano' && !state.options.playAlong;
      row.field.dataset.muted = String(!!level.muted || (solo && !level.solo));
      row.mute.setAttribute('aria-pressed', String(!!level.muted));
      row.solo.setAttribute('aria-pressed', String(!!level.solo));
      row.field.hidden = disabled;
      row.status.textContent = level.muted ? 'Silenciada' : solo && !level.solo ? 'Fora do solo' : '';
      for (const control of [row.volume, row.pan, row.mute, row.solo]) control.disabled = disabled;
      if (document.activeElement !== row.volume) row.volume.value = Math.round(level.volume * 100);
      row.value.textContent = `${Math.round(level.volume * 100)}%`;
      if (document.activeElement !== row.pan) row.pan.value = level.pan ?? 0;
      row.panValue.textContent =
        level.pan === 0
          ? 'Centro'
          : `${Math.round(Math.abs(level.pan) * 100)}% ${level.pan < 0 ? 'esquerda' : 'direita'}`;
    }
  }
  function load(next) {
    score = next;
    rows = [];
    container.replaceChildren();
    const parts = tracks();
    for (const track of parts) {
      const instrument = score.instruments?.find((i) => i.id === track.instrumentId),
        field = document.createElement('fieldset');
      field.className = 'track-row';
      field.dataset.trackId = track.id;
      const legend = document.createElement('legend');
      legend.className = 'sr-only';
      legend.textContent = track.name;
      field.append(legend);
      const identity = document.createElement('div');
      identity.className = 'track-identity';
      const name = document.createElement('strong');
      name.textContent = track.name;
      const reading = parts.length > 1 ? document.createElement('small') : null;
      if (reading) {
        reading.className = 'track-reading';
        reading.textContent = 'Na tablatura';
        reading.hidden = true;
        name.append(reading);
      }
      const description = document.createElement('span');
      description.textContent =
        score.kind === 'piano' ? 'Piano' : instrumentNames[instrument?.type] || 'Violão';
      const status = document.createElement('span');
      status.className = 'track-status';
      identity.append(name);
      if (description.textContent.localeCompare(track.name.trim(), 'pt-BR', { sensitivity: 'base' }) !== 0)
        identity.append(description);
      identity.append(status);
      field.append(identity);
      const label = document.createElement('label');
      label.className = 'track-volume';
      const volumeLabel = document.createElement('span');
      volumeLabel.className = 'track-volume-label';
      volumeLabel.textContent = 'Volume';
      label.append(volumeLabel);
      const volume = document.createElement('input');
      volume.type = 'range';
      volume.min = 0;
      volume.max = 100;
      volume.step = 1;
      volume.setAttribute('aria-label', `Volume · ${track.name}`);
      const value = document.createElement('output');
      label.append(volume, value);
      field.append(label);
      const switches = document.createElement('div');
      switches.className = 'track-switches';
      const mute = document.createElement('button'),
        solo = document.createElement('button');
      for (const [control, text, key] of [
        [mute, 'Silenciar', 'muted'],
        [solo, 'Ouvir só', 'solo'],
      ]) {
        control.type = 'button';
        control.textContent = text;
        control.setAttribute('aria-label', `${text} · ${track.name}`);
        control.onclick = () => change(key, control.getAttribute('aria-pressed') !== 'true');
        switches.append(control);
      }
      const panLabel = document.createElement('label');
      panLabel.className = 'track-pan';
      const panTitle = document.createElement('span');
      panTitle.textContent = 'Panorama';
      panLabel.append(panTitle);
      const pan = document.createElement('input');
      pan.type = 'range';
      pan.min = -1;
      pan.max = 1;
      pan.step = 0.05;
      pan.setAttribute('aria-label', `Panorama · ${track.name}`);
      const panValue = document.createElement('output');
      panLabel.append(pan, panValue);
      field.append(panLabel, switches);
      function change(key, v) {
        const levels = getState().options.trackLevels || {};
        configure({ trackLevels: { ...levels, [track.id]: { ...levels[track.id], [key]: v } } });
        update();
      }
      volume.oninput = () => change('volume', Number(volume.value) / 100);
      pan.oninput = () => change('pan', Number(pan.value));
      container.append(field);
      rows.push({ track, field, volume, value, pan, panValue, mute, solo, status, reading });
    }
    update();
  }
  return { load, update };
}
