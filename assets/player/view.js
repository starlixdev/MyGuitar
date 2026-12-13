import { showNotice } from '../notice.js';
import { parseScore, createTimeMap, noteName } from './score.js';
import { createTransport } from './transport.js';
import { mountPlaybackDock } from './dock.js';
import { mountTabTimeline } from './tab-timeline.js';
import { mountTabPlayhead } from './tab-playhead.js';
import { mountTabRange } from './tab-range.js';
import { indexTablature } from './tab-score.js';
import {
  readableDuration,
  compactIndication,
  eventIndication,
  mountTabDetail,
} from './tab-detail.js';
import { musicPlayerMarkup, mountMusicWorkspace } from './workspace.js';
import { mountReadingUI } from './reading-ui.js';
import { createInstrumentLibrary } from './instrument-library.js';
import { mountPracticePanel } from './practice-panel.js';
import { mountTrackMixer } from './track-mixer.js';
import { musicalPosition, tempoBounds, measuresOf, measureIndex } from './musical-position.js';
import { mountPlaybackKeyboard } from './keyboard.js';
import { importMusicFile } from './imports.js';
import { createImportDialog } from './import-dialog.js';
import { mountScoreRecording } from './recording.js';
import { mountScoreEditor } from './editor.js';
import { mountReferenceAudio } from './reference-audio.js';
import { transcriptionScore } from './transcription-score.js';
import { createPerformanceAudio } from './performance-audio.js';
import { tempoAt } from './score-v2.js';
import { meterAt } from './time-v2.js';
import { mountExtendedFretboard } from './extended-fretboard.js';
import { a as batch, r as effect } from '../signals-CSqnLZAQ.js';
import { readSessionScore, sessionTimeMap, instrumentToPiano } from '../piano/session-score.js';
import { importPianoFile } from '../piano/import.js';

const clock = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
const readDB = () =>
  new Promise((resolve) => {
    const request = indexedDB.open('myguitar-score', 1);
    request.onupgradeneeded = () => request.result.createObjectStore('current');
    request.onerror = () => resolve(null);
    request.onsuccess = () => resolve(request.result);
  });
async function remember(library) {
  const db = await readDB();
  if (!db) return;
  const tx = db.transaction('current', 'readwrite');
  const records = tx.objectStore('current');
  records.put(library, 'instrument-library');
  const latest = Object.values(library.entries).at(-1);
  if (latest) records.put(latest.text, 'score');
  else records.delete('score');
  return new Promise((resolve, reject) => {
    tx.oncomplete = () => {
      db.close();
      resolve();
    };
    tx.onerror = tx.onabort = () => {
      db.close();
      reject(tx.error || Error('Não foi possível salvar as músicas.'));
    };
  });
}
async function recalled() {
  const db = await readDB();
  if (!db) return null;
  return new Promise((resolve) => {
    const records = db.transaction('current').objectStore('current');
    const request = records.get('instrument-library'),
      legacy = records.get('score');
    let value = null;
    request.onsuccess = () => {
      value = request.result;
    };
    legacy.onsuccess = () => {
      resolve(value || legacy.result);
      db.close();
    };
    legacy.onerror = () => {
      resolve(value);
      db.close();
    };
  });
}
export function mountMusicPlayer({ store, engine, ensureAudioReady }) {
  const subscribers = new Set();
  const library = createInstrumentLibrary({ parse: readSessionScore });
  let activeEntry = null,
    activeTarget = null,
    saveQueue = Promise.resolve(),
    restoring = true,
    initialRestore = Promise.resolve(),
    sessionSaveTimer;
  let originalSession = null,
    importGeneration = 0;
  function notify(frame = lastTabFrame) {
    const event = {
      score: score ? transport.getScore() : null,
      sourceScore: score,
      availability: transport.availability(),
      frame,
      state: transport.state(),
      originalAvailable: !!originalSession,
    };
    for (const subscriber of subscribers) subscriber(event);
  }
  const noticeCss = document.createElement('link');
  noticeCss.rel = 'stylesheet';
  noticeCss.href = '/MyGuitar/assets/notice.css';
  document.head.append(noticeCss);
  const css = document.createElement('link');
  css.rel = 'stylesheet';
  css.href = '/MyGuitar/assets/music-player.css';
  document.head.append(css);
  const studioCss = document.createElement('link');
  studioCss.rel = 'stylesheet';
  studioCss.href = '/MyGuitar/assets/music-studio.css';
  document.head.append(studioCss);
  const workspaceCss = document.createElement('link');
  workspaceCss.rel = 'stylesheet';
  workspaceCss.href = '/MyGuitar/assets/music-workspace.css';
  document.head.append(workspaceCss);
  const layoutCss = document.createElement('link');
  layoutCss.rel = 'stylesheet';
  layoutCss.href = '/MyGuitar/assets/music-layout.css';
  document.head.append(layoutCss);
  const transportCss = document.createElement('link');
  transportCss.rel = 'stylesheet';
  transportCss.href = '/MyGuitar/assets/music-transport.css';
  document.head.append(transportCss);
  const panel = document.createElement('section');
  panel.id = 'music-player';
  panel.setAttribute('aria-label', 'Música importada');
  panel.hidden = true;
  panel.innerHTML = musicPlayerMarkup();
  document.querySelector('.pads-col').before(panel);
  const workspace = mountMusicWorkspace(panel);
  const readingUI = mountReadingUI(panel);
  const unavailable = document.createElement('section');
  unavailable.id = 'music-instrument-unavailable';
  unavailable.hidden = true;
  unavailable.innerHTML =
    '<p role="status"></p><button type="button">Escolher outra música</button>';
  panel.before(unavailable);
  let instrumentHost = null;
  const placeUnavailable = () =>
    instrumentHost ? instrumentHost.before(unavailable) : panel.before(unavailable);
  unavailable.querySelector('button').onclick = () => open();
  const importUI = createImportDialog();
  const { dialog } = importUI;
  let importController = null;
  const playbackDock = mountPlaybackDock(panel);
  const q = (s) => playbackDock.query(s),
    d = (s) => dialog.querySelector(s);
  const outputs = new Map();
  function showValue(selector, value) {
    if (!outputs.has(selector)) outputs.set(selector, q(selector));
    const node = outputs.get(selector);
    if (node.textContent !== value) node.textContent = value;
  }
  const mobileMedia = matchMedia('(max-width:767px),(max-height:550px)');
  const mobileSurface = document.createElement('dialog');
  mobileSurface.id = 'music-mobile-controls';
  mobileSurface.setAttribute('aria-label', 'Controles da música');
  document.body.append(mobileSurface);
  function placeMusic() {
    if (mobileMedia.matches && instrumentHost) {
      // The mobile piano lives outside the hidden guitar stage. Its tools stay
      // in the page with it, without a second copy of the player or a modal.
      mobileSurface.close();
      panel.classList.remove('is-open');
      document.querySelector('main.play').after(panel);
    } else if (mobileMedia.matches) mobileSurface.append(panel);
    else {
      mobileSurface.close();
      panel.classList.remove('is-open');
      document.querySelector('.pads-col').before(panel);
    }
    placeUnavailable();
  }
  mobileMedia.addEventListener('change', placeMusic);
  placeMusic();
  function showMusic() {
    if (!score || !transport.availability().available) {
      open();
      return;
    }
    if (instrumentHost) {
      panel.scrollIntoView({ block: 'nearest' });
      q('[data-work-tab][tabindex="0"]')?.focus({ preventScroll: true });
      return;
    }
    panel.classList.add('is-open');
    if (!mobileSurface.open) mobileSurface.showModal();
    q('[data-play]').focus();
  }
  function hideMusic() {
    panel.classList.remove('is-open');
    mobileSurface.close();
    mobileEntry.textContent = score
      ? transport.availability().available
        ? 'Música · controles'
        : 'Escolher música'
      : 'Importar música';
    mobileEntry.focus();
  }
  mobileSurface.addEventListener('cancel', (e) => {
    e.preventDefault();
    hideMusic();
  });
  let score = null,
    source = '',
    selectedTrack = '',
    before = null,
    owned = false,
    originalMap = null,
    tabPage = 0,
    pageSize = 100,
    columns = [],
    noteColumns = [],
    lastTabFrame = { position: 0, active: [], counting: false },
    lastVisual = '',
    lastStatus = '',
    selectionAnchor = null,
    opener = null,
    restoreGeneration = 0,
    noteIndex = new Map(),
    eventIndex = new Map();
  let playbackKeyboard = null,
    practice = null,
    mixer = null,
    selectionActive = false;
  const tabDetail = mountTabDetail(q('[data-tab-details]'), {
    getScore: () => tabScore(),
    getEvents: (tick) => eventIndex.get(tick) || [],
    getNotes: (tick) => noteIndex.get(tick) || [],
  });
  const tabTimeline = mountTabTimeline(q('.score-tab'), {
    columns: () => columns,
    attackColumns: () => noteColumns,
    duration: () => score?.duration ?? 0,
    follow: () => !tabRange.active && q('[data-follow]').checked,
    onResize: () => {
      if (!score) return;
      if (tabTimeline.capacity(pageSize) !== pageSize) renderTab();
      else {
        tabTimeline.measure();
        updateTabSelection();
        tabTimeline.present(lastTabFrame);
      }
    },
  });
  const tabRange = mountTabRange(panel, tabTimeline, {
    getScore: () => score,
    commit(start, end) {
      const selected = practice.select(start, end);
      workspace.open('practice');
      return selected;
    },
  });
  function tell(message, tone) {
    showNotice('player', message, tone);
  }
  const get = (k) => store[k]?.peek?.() ?? store[k]?.value;
  const selectedInstrument = () => {
    const type =
      document.documentElement.dataset.instrumentSurface === 'piano' ? 'piano' : get('instrument');
    return {
      type,
      variant: type === 'electric' ? get('sampleSets')?.electric : '',
      bankKey: type === 'piano' ? '' : engine.bankKey(type),
    };
  };
  const pianoPlayback = () => transport.availability().instrument.type === 'piano';
  function instrumentPresentation() {
    const available = transport.availability(),
      active = !!score && available.available;
    panel.hidden = !active;
    q('[data-score]').hidden = !active;
    if (active) document.documentElement.dataset.scoreLoaded = 'true';
    else delete document.documentElement.dataset.scoreLoaded;
    playbackDock.setSong(active ? score.title : null);
    mobilePlay.hidden = !active;
    unavailable.hidden = true;
    unavailable.querySelector('p').textContent = '';
    mobileEntry.textContent = active ? 'Música · controles' : 'Importar música';
    if (!active) {
      mobileSurface.close();
      return;
    }
    panel.dataset.scoreKind = pianoPlayback() ? 'piano' : 'strings';
    q('.score-sheet').hidden = !available.hasTablature;
    q('[data-edit-score]').hidden = pianoPlayback();
    q('.play-along-setting').hidden = !available.hasTablature;
    q('[data-practice-pick]').hidden = !available.hasTablature;
    q('[data-back-to-score]').textContent = pianoPlayback()
      ? 'Voltar ao piano'
      : 'Voltar à tablatura';
    const [minimumTempo, maximumTempo] = tempoBounds(score);
    const displayBpm = pianoPlayback()
      ? score.tempos[0].bpm.toLocaleString('pt-BR', { maximumFractionDigits: 2 })
      : score.tempos[0].bpm;
    q('[data-meta]').textContent =
      `${score.artist ? score.artist + ' · ' : ''}${score.meter.join('/')} · ${Math.abs(maximumTempo - minimumTempo) > 0.001 ? 'andamento variável' : `${displayBpm} BPM`}${pianoPlayback() ? '' : ` · capotraste ${tabScore().capo}`}`;
  }
  function setInstrumentValue(key, value) {
    if (!store[key]) return;
    const current = get(key);
    // An equal tuning array otherwise rebuilds the captured instrument.
    if (
      key === 'tuning' &&
      Array.isArray(current) &&
      current.length === value.length &&
      current.every((pitch, index) => pitch === value[index])
    )
      return;
    store[key].value = value;
  }
  const playingAlong = () => !!transport.state().options.playAlong;
  function claim() {
    if (
      owned ||
      playingAlong() ||
      get('instrument') === 'bass' ||
      !transport.availability().hasTablature ||
      tabScore()?.tuning.length !== 6
    )
      return;
    owned = true;
    document.documentElement.dataset.scoreActive = 'true';
    const keys = [
      'tuning',
      'capo',
      'activeChord',
      'strokePreview',
      'playMode',
      'autoPattern',
      'progression',
      'bandOn',
      'strumLoop',
      'metronome',
      'holdLoop',
    ];
    before = Object.fromEntries(keys.map((k) => [k, structuredClone(get(k))]));
    batch(() => {
      for (const [k, v] of Object.entries({
        playRequested: false,
        recordRequested: false,
        replayRequested: null,
        originalReplayRequested: null,
        tuning: tabScore().tuning,
        capo: tabScore().capo,
        playMode: 'chord',
        autoPattern: null,
        progression: null,
        bandOn: false,
        strumLoop: false,
        metronome: false,
        holdLoop: false,
      }))
        setInstrumentValue(k, v);
    });
  }
  function release() {
    if (!owned) return;
    owned = false;
    engine.releaseChord();
    batch(() => {
      for (const [k, v] of Object.entries(before)) setInstrumentValue(k, v);
    });
    engine.selectChord(before.activeChord?.frets || [0, 0, 0, 0, 0, 0]);
    delete document.documentElement.dataset.scoreActive;
    lastVisual = '';
  }
  function location(tick) {
    const m = meterAt(score, tick),
      unit = (score.ticksPerQuarter * 4) / m.meter[1];
    return `Compasso ${m.sourceIndex === undefined ? Math.floor(tick / m.duration) + 1 : m.sourceIndex + 1}${m.pass > 1 ? ` · volta ${m.pass}` : ''} / tempo ${((tick - m.start) / unit + 1).toFixed(2).replace(/\.00$/, '')}`;
  }

  function showPosition(position, counting = false) {
    q('[data-seek]').value = position;
    const map = originalMap;
    showValue('[data-time]', `${clock(map.seconds(position))} / ${clock(map.duration)}`);
    showValue(
      '[data-position]',
      counting
        ? 'Contagem de entrada…'
        : position >= score.duration
          ? 'Fim da música'
          : location(position).replace(/(tempo \d+)\.\d+$/, '$1'),
    );
    if (q('.score-note-monitor').open)
      q('[data-position-exact]').textContent =
        `${location(position).replace(/(\d)\.(\d)/g, '$1,$2')} · tick ${Math.round(position)}`;
  }
  function visualize({ position, active = [], iteration = 1, speed = 1, counting = false }) {
    if (!score) return;
    reference.frame({ position, speed, counting });
    active = active.filter((n) => !selectedTrack || n.trackId === selectedTrack);
    if (transport.availability().hasTablature) extended.frame(active);
    lastTabFrame = { position, active, counting, speed, iteration };
    showPosition(position, counting);
    showValue(
      '[data-iteration]',
      `Volta ${iteration} · velocidade geral ${Math.round(speed * 100)}%`,
    );
    const config = transport.state().options,
      localIndex = score.sections.findIndex((s) => s.start <= position && s.end > position);
    const local =
      config.selectionSpeed !== null && position >= config.start && position < config.end
        ? config.selectionSpeed
        : (config.sectionSpeeds[localIndex] ?? 1);
    const bpm = tempoAt(score.tempos, position) * speed * local;
    showValue(
      '[data-effective]',
      transport.state().status === 'playing'
        ? `${Math.round(bpm * 10) / 10} BPM${config.loop ? ` · volta ${iteration}` : ''}${transport.state().speedMultiplier === 2 ? ' · 2×' : ''}`
        : '',
    );
    const key = active
      .map((n) =>
        pianoPlayback() ? `${n.id}:${position >= n.keyEnd}` : `${n.tick}:${n.string}:${n.fret}`,
      )
      .join(',');
    if (key !== lastVisual) {
      lastVisual = key;
      q('[data-sounding]').textContent =
        active
          .map((n) =>
            pianoPlayback()
              ? `${noteName(n.pitch)}${position >= n.keyEnd ? ' · pedal' : ''}`
              : `${tabScore().tuning.length - n.string}ª corda · casa ${n.fret} · ${noteName(n.pitch ?? score.tuning[n.string] + score.capo + n.fret)}`,
          )
          .join('\n') || (transport.state().status === 'playing' ? 'Pausa' : '');
      if (owned && !playingAlong() && tabScore().tuning.length === 6) {
        const frets = Array(6).fill(null);
        for (const n of active) frets[n.string] = n.fret;
        batch(() => {
          store.activeChord.value = {
            id: 'imported-score',
            built: true,
            root: 'C',
            quality: 'maj',
            rootString: active[0]?.string ?? 0,
            name: score.events.find((e) => active.some((n) => n.event === e.id))?.label || '',
            frets,
            fingers: Array.from(
              { length: 6 },
              (_, i) => active.find((n) => n.string === i)?.leftFinger ?? null,
            ),
          };
          store.strokePreview.value = active.map((n) => n.string);
        });
        engine.selectChord(frets);
      }
    }
    if (!transport.availability().hasTablature) {
      practice?.frame(transport.state(), speed);
      notify({ position, active, iteration, speed, counting });
      return;
    }
    const index = upperColumn(position);
    if (!tabRange.active && q('[data-follow]').checked && Math.floor(index / pageSize) !== tabPage) {
      tabPage = Math.floor(index / pageSize);
      renderTab();
    }
    tabTimeline.present(lastTabFrame);
    practice?.frame(transport.state(), speed);
    notify({ position, active, iteration, speed, counting });
  }
  const transport = createTransport({
    engine,
    ensureAudioReady,
    getInstrument: () => get('instrument'),
    getInstrumentSelection: selectedInstrument,
    onFrame: visualize,
    onError: (error) => tell(error.message, 'warning'),
    onState: (state) => {
      const playing = state.status === 'playing',
        loading = state.status === 'loading';
      q('[data-play]').textContent = loading
        ? 'Carregando · cancelar'
        : playing
          ? 'Pausar'
          : state.status === 'paused'
            ? 'Continuar'
            : 'Reproduzir';
      q('[data-play]').disabled = !transport.availability().available;
      q('[data-work-play]').textContent = q('[data-play]').textContent;
      q('[data-work-play]').disabled = q('[data-play]').disabled;
      q('[data-work-loop]').setAttribute('aria-pressed', String(state.options.loop));
      if (document.activeElement !== q('[data-work-speed]'))
        q('[data-work-speed]').value = Math.round(state.options.speed * 100);
      const mobilePlay = document.getElementById('music-mobile-play');
      if (mobilePlay)
        mobilePlay.textContent = loading
          ? 'Cancelar áudio'
          : playing
            ? 'Pausar música'
            : 'Reproduzir música';
      panel.dataset.status = state.status;
      q('[data-play]').dataset.status = state.status;
      q('[data-iteration]').hidden = !playing || !state.options.loop;
      mixer?.update(state);
      practice?.sync(state);
      if (lastStatus !== state.status) {
        lastStatus = state.status;
        if (playing) tell('');
        if (state.status === 'ended') tell(state.options.selectionOnly ? 'Trecho concluído.' : '');
      }
      if (loading && score) claim();
      if (!playing && !loading) {
        release();
        reference.pause();
        scheduleSessionSave();
      }
      notify();
    },
  });
  const recording = mountScoreRecording(q('[data-score-recording]'), {
    engine,
    ensureAudioReady,
    transport,
    onState(status) {
      const tab = panel.querySelector('[data-work-tab="recording"]');
      tab.textContent = status === 'recording' ? 'Gravando' : 'Gravar';
      tab.setAttribute('aria-busy', String(status === 'loading'));
      tab.toggleAttribute('data-recording', status === 'recording');
    },
  });
  const extended = mountExtendedFretboard(q('[data-extended]'));
  const reference = mountReferenceAudio(q('[data-reference]'), {
    getScore: () => score,
    getTransport: () => transport.state(),
    seek: (tick) => transport.seek(tick),
    onTranscribe(result) {
      editor.open(parseScore(transcriptionScore(result)));
    },
  });
  mixer = mountTrackMixer(q('[data-mixer]'), {
    getState: () => transport.state(),
    configure,
    getReadingTrack: () => (score?.kind === 'piano' ? null : selectedTrack || 'guitar'),
  });
  practice = mountPracticePanel({
    query: q,
    getScore: () => score,
    getState: () => transport.state(),
    configure,
    seek: (tick) => transport.seek(tick),
    pause: () => transport.pause(),
    start: () => play(),
    onSelection(range, active) {
      selectionActive = active;
      if (!active) tabRange.cancel();
      updateTabSelection();
    },
  });
  const previewAudio = createPerformanceAudio(engine);
  let previewTimer = null,
    previewGeneration = 0;
  const editor = mountScoreEditor(panel, {
    onApply: load,
    onClose() {
      previewGeneration++;
      previewAudio.stop();
      clearTimeout(previewTimer);
    },
    onPreview: async (parsed, eventId) => {
      const token = ++previewGeneration;
      transport.pause();
      previewAudio.stop();
      clearTimeout(previewTimer);
      await ensureAudioReady();
      if (token !== previewGeneration) return;
      await previewAudio.prepare(parsed);
      if (token !== previewGeneration) return;
      const target =
        parsed.notes.find((n) => n.eventId === eventId) ||
        parsed.percussion.find((n) => n.eventId === eventId);
      if (target) previewAudio.mix({ [target.trackId]: { muted: false, solo: true, volume: 1 } });
      const map = createTimeMap(parsed),
        at = engine.currentTime() + 0.04;
      for (const note of parsed.notes.filter((n) => n.eventId === eventId).slice(0, 1)) {
        previewAudio.start(note, at, { position: note.tick, map });
        previewAudio.release(note.id, at + map.seconds(note.end) - map.seconds(note.tick));
      }
      for (const event of parsed.percussion.filter((n) => n.eventId === eventId).slice(0, 1))
        previewAudio.percuss(event, at);
      previewTimer = setTimeout(() => previewAudio.stop(), 10000);
    },
  });
  q('[data-edit-score]').onclick = () => {
    transport.pause();
    editor.open(score);
  };
  function tabScore() {
    if (score?.version !== 2) return score;
    const track = score.tracks.find((t) => t.id === selectedTrack),
      instrument = score.instruments.find((i) => i.id === track?.instrumentId);
    return {
      ...score,
      tuning: instrument?.tuning.length ? instrument.tuning : [],
      capo: instrument?.capo ?? 0,
      notes: score.notes.filter((n) => n.trackId === selectedTrack),
      events: score.events.filter((e) => e.trackId === selectedTrack),
    };
  }
  function indexTrack() {
    tabPlayhead.cancel();
    tabRange.cancel();
    tabDetail.reset();
    if (score.kind === 'piano') {
      columns = [];
      noteColumns = [];
      extended.load(null);
      return;
    }
    const view = tabScore(),
      tabIndex = indexTablature(view);
    noteIndex = tabIndex.notes;
    eventIndex = tabIndex.events;
    columns = tabIndex.columns;
    noteColumns = columns.filter((tick) => noteIndex.has(tick));
    tabPage = 0;
    extended.load(
      score.version === 2
        ? score.instruments.find(
            (i) => i.id === score.tracks.find((t) => t.id === selectedTrack)?.instrumentId,
          )
        : null,
    );
    renderTab();
  }
  function renderMixer() {
    const select = q('[data-tab-track]');
    select.replaceChildren();
    if (score.version === 1 && score.kind !== 'piano') {
      select.add(new Option('Violão · seis cordas', ''));
      select.disabled = true;
    } else {
      select.disabled = false;
      for (const track of score.tracks) select.add(new Option(track.name, track.id));
    }
    select.value = selectedTrack;
    mixer.load(transport.getScore() || score);
    describePlayAlong();
  }
  q('[data-tab-track]').onchange = () => {
    release();
    selectedTrack = q('[data-tab-track]').value;
    indexTrack();
    mixer.update();
    lastVisual = '';
    visualize({ ...lastTabFrame, active: [] });
    if (!playingAlong() && ['playing', 'loading'].includes(transport.state().status)) claim();
  };
  function describePlayAlong() {
    q('[data-play-along-explanation]').textContent = playingAlong()
      ? 'O instrumento fica livre e a música toca como acompanhamento.'
      : 'O instrumento toca a parte escolhida na tablatura.';
  }
  q('[data-play-along]').onchange = () => {
    release();
    configure({ playAlong: q('[data-play-along]').checked });
    describePlayAlong();
    if (!playingAlong() && ['playing', 'loading'].includes(transport.state().status)) claim();
  };
  function upperColumn(tick) {
    let lo = 0,
      hi = columns.length;
    while (lo < hi) {
      const m = (lo + hi) >> 1;
      if (columns[m] <= tick) lo = m + 1;
      else hi = m;
    }
    return Math.max(0, lo - 1);
  }
  function renderTab() {
    if (!score) return;
    const view = tabScore(),
      count = view.tuning.length;
    const previousStart = tabPage * pageSize;
    const size = tabTimeline.capacity(pageSize);
    if (size !== pageSize) {
      pageSize = size;
      tabPage = Math.floor(
        (!tabRange.active && q('[data-follow]').checked ? upperColumn(lastTabFrame.position) : previousStart) /
          pageSize,
      );
    }
    tabPage = Math.max(0, Math.min(tabPage, Math.ceil(columns.length / pageSize) - 1));
    const start = tabPage * pageSize,
      ticks = columns.slice(start, start + pageSize),
      thead = q('thead'),
      tbody = q('tbody'),
      tfoot = q('tfoot');
    const table = q('.score-tab table');
    table.style.width = `calc(var(--tab-label-width) + ${ticks.length} * var(--tab-width))`;
    let colgroup = table.querySelector('colgroup');
    if (!colgroup) {
      colgroup = document.createElement('colgroup');
      table.insertBefore(colgroup, thead);
    }
    colgroup.replaceChildren();
    for (let i = 0; i <= ticks.length; i++) {
      const col = document.createElement('col');
      col.className = i === 0 ? 'score-tab-string-column' : 'score-tab-time-column';
      colgroup.append(col);
    }
    thead.replaceChildren();
    tbody.replaceChildren();
    tfoot.replaceChildren();
    const heading = document.createElement('tr');
    const lead = document.createElement('th');
    lead.innerHTML = '<span class="tab-ruler-label">Compasso</span><small>tempo</small>';
    heading.append(lead);
    const measures = measuresOf(score);
    const measureIndices = ticks.map((tick) => measureIndex(score, tick));
    const barStarts = new Set(
      ticks.filter((tick, i) => !i || measureIndices[i] !== measureIndices[i - 1]),
    );
    for (const [i, tick] of ticks.entries()) {
      const cell = document.createElement('th'),
        control = document.createElement('button');
      control.type = 'button';
      control.dataset.column = start + i;
      control.dataset.tick = tick;
      const beats = tick / score.ticksPerQuarter;
      const index = measureIndices[i],
        measure = measures[index];
      const beat = 1 + (tick - measure.start) / ((score.ticksPerQuarter * 4) / measure.meter[1]);
      const boundary = barStarts.has(tick);
      cell.dataset.measure = String(index + 1);
      cell.toggleAttribute('data-measure-start', boundary);
      const bar = document.createElement('span');
      bar.className = 'tab-bar-number';
      bar.textContent = boundary ? String(index + 1) : '';
      const time = document.createElement('span');
      time.className = 'tab-beat';
      const whole = Math.abs(beat - Math.round(beat)) < 1e-7;
      time.textContent = whole ? String(Math.round(beat)) : '';
      time.toggleAttribute('data-subdivision', !whole);
      const precise = document.createElement('span');
      precise.className = 'tab-precise';
      precise.textContent = String(Number((beats + 1).toFixed(3)));
      control.append(bar, time, precise);
      control.title = musicalPosition(score, tick);
      control.setAttribute('aria-label', `Ir para ${location(tick)}`);
      cell.append(control);
      heading.append(cell);
    }
    thead.append(heading);
    for (let string = 1; string <= count; string++) {
      const row = document.createElement('tr'),
        label = document.createElement('th');
      row.dataset.tabString = string;
      label.scope = 'row';
      label.textContent = `${string}ª ${noteName(view.tuning[count - string] + view.capo).replace(/-?\d+$/, '')}`;
      row.append(label);
      for (const tick of ticks) {
        const cell = document.createElement('td'),
          notes = noteIndex.get(tick) || [];
        cell.dataset.displayTick = tick;
        cell.toggleAttribute('data-measure-start', barStarts.has(tick));
        const n = notes.find((n) => n.string === count - string);
        if (n) {
          const b = document.createElement('button');
          b.type = 'button';
          b.textContent = String(n.fret);
          b.dataset.tick = n.tick;
          if (n.techniques && Object.keys(n.techniques).length)
            b.dataset.technique = Object.keys(n.techniques)
              .map(
                (k) =>
                  ({
                    legato: n.techniques.legato?.kind,
                    tieFrom: '⌒',
                    slide: '/',
                    bend: 'b',
                    vibrato: '~',
                    harmonic: 'H',
                    palmMute: 'PM',
                    dead: '×',
                    letRing: 'LR',
                    tap: 'T',
                  })[k] || k,
              )
              .join(' ');
          if (b.dataset.technique)
            b.dataset.techniqueLabel = b.dataset.technique
              .replaceAll('hammer-on', 'h')
              .replaceAll('pull-off', 'p');
          b.dataset.eventId =
            n.eventId ??
            `n${score.notes.findIndex((raw) => raw.event === n.event && raw.tick === n.tick && raw.string === n.string) + 1}`;
          b.dataset.voiceId = n.voiceId || 'voice1';
          b.dataset.displayTick = tick;
          b.dataset.string = n.string;
          b.setAttribute(
            'aria-label',
            `${string}ª corda, casa ${n.fret}, ${noteName(n.pitch ?? view.tuning[n.string] + view.capo + n.fret)}, duração ${(n.end - n.tick) / score.ticksPerQuarter} tempos${b.dataset.technique ? `, técnica ${b.dataset.technique}` : ''}`,
          );
          if (q('[data-note-names]').checked) {
            const small = document.createElement('small');
            small.textContent = noteName(n.pitch ?? view.tuning[n.string] + view.capo + n.fret);
            b.append(small);
          }
          if (score.version === 2) {
            const details = `${score.tracks.find((t) => t.id === n.trackId)?.voices.find((v) => v.id === n.voiceId)?.name || n.voiceId} · ${Number(((n.end - n.tick) / score.ticksPerQuarter).toFixed(3))} t${n.leftFinger !== undefined ? ' · dedo ' + n.leftFinger : ''}${n.finger ? ' · ' + n.finger : ''}`;
            b.title = details;
            b.setAttribute('aria-description', details);
          }
          cell.append(b);
        } else cell.textContent = '';
        row.append(cell);
      }
      tbody.append(row);
    }
    for (const kind of ['Duração', 'Indicação']) {
      const row = document.createElement('tr'),
        label = document.createElement('th');
      label.textContent = kind;
      row.dataset.tabAnnotation = kind === 'Duração' ? 'duration' : 'indication';
      if (kind === 'Duração') {
        const unit = document.createElement('small');
        unit.textContent = 'em tempos';
        label.append(unit);
      }
      row.append(label);
      for (const tick of ticks) {
        const cell = document.createElement('td');
        const es = eventIndex.get(tick) || [],
          ns = noteIndex.get(tick) || [];
        const durations = [
          ...new Set([...es.map((e) => e.duration), ...ns.map((n) => n.end - n.tick)]),
        ].filter(Number.isFinite);
        const full =
          kind === 'Duração'
            ? durations
                .map(
                  (d) =>
                    `${readableDuration(d, score.ticksPerQuarter)} tempos (${d} ticks; ${d}/${score.ticksPerQuarter} de semínima)`,
                )
                .join(' / ')
            : eventIndication(es);
        if (full) {
          const detail = document.createElement('button');
          detail.type = 'button';
          detail.className = 'tab-event-detail';
          detail.dataset.tabDetail = tick;
          detail.textContent =
            kind === 'Duração'
              ? durations.length > 1
                ? 'Várias'
                : readableDuration(durations[0], score.ticksPerQuarter)
              : compactIndication(es) || 'Info';
          detail.setAttribute(
            'aria-label',
            `${kind} · ${full}. Abrir detalhes de ${musicalPosition(score, tick)}`,
          );
          cell.append(detail);
        }
        row.append(cell);
      }
      tfoot.append(row);
    }
    q('[data-tab-back]').disabled = tabPage === 0;
    q('[data-tab-next]').disabled = (tabPage + 1) * pageSize >= columns.length;
    q('[data-tab-page-label]').textContent =
      `Página ${tabPage + 1} de ${Math.max(1, Math.ceil(columns.length / pageSize))}`;
    q('.score-tab').dataset.page = tabPage;
    q('.score-tab').dataset.pageSize = pageSize;
    q('.score-tab').scrollLeft = 0;
    tabTimeline.measure();
    updateTabSelection();
    tabTimeline.present(lastTabFrame);
  }
  const referenceSessions = new WeakMap();
  function scheduleSessionSave() {
    if (restoring) return;
    clearTimeout(sessionSaveTimer);
    sessionSaveTimer = setTimeout(() => {
      captureSession();
      void saveSessions().catch(() => {});
    }, 200);
  }
  panel.addEventListener('input', scheduleSessionSave);
  panel.addEventListener('change', scheduleSessionSave);
  function saveSessions() {
    if (restoring) return Promise.resolve();
    const value = library.export();
    saveQueue = saveQueue.catch(() => {}).then(() => remember(value));
    return saveQueue;
  }
  function captureSession() {
    if (!activeEntry || !score || !activeTarget) return;
    const fields = {};
    for (const name of [
      'section',
      'speed-section',
      'count',
      'trainer-start',
      'increment',
      'every',
      'maximum',
    ]) {
      const field = q(`[data-${name}]`);
      if (field) fields[name] = field.value;
    }
    library.capture(activeTarget, activeEntry, {
      cursor: transport.checkpoint(),
      ui: {
        selectedTrack,
        tabPage,
        follow: q('[data-follow]').checked,
        selectionActive,
        tool: workspace.current(),
        fields,
      },
    });
    if (reference.captureSession) referenceSessions.set(activeEntry, reference.captureSession());
  }
  function clearActive() {
    tabPlayhead.cancel();
    tabRange.cancel();
    recording.stop();
    playbackKeyboard?.cancel();
    transport.pause();
    release();
    score = null;
    source = '';
    activeEntry = null;
    transport.unload();
    workspace.close({ focus: false });
    tabDetail.reset();
    extended.load(null);
    lastTabFrame = { position: 0, active: [], counting: false };
    lastVisual = '';
    panel.classList.remove('is-open');
    mobileSurface.close();
    instrumentPresentation();
    tell('');
    notify();
  }
  async function load(
    text,
    { persist = true, target = selectedInstrument(), restoringLegacy = false } = {},
  ) {
    if (!restoringLegacy) await initialRestore;
    const parsed = readSessionScore(text); // Validate before touching any instrument's import.
    captureSession();
    const assigned = library.import(text, parsed, target);
    if (!assigned) {
      if (dialog.open) dialog.close('imported');
      return false;
    }
    const current = selectedInstrument();
    const chosen = library.choose(current, activeEntry);
    if (chosen && chosen !== activeEntry) await installEntry(chosen);
    else if (dialog.open) dialog.close('imported');
    if (persist)
      await saveSessions().catch(() =>
        tell('Música aberta; não foi possível salvar neste navegador.'),
      );
    return true;
  }
  async function installEntry(entry, { saved = null } = {}) {
    tabPlayhead.cancel();
    const parsed = entry.score;
    importGeneration++;
    originalSession = null;
    recording.stop();
    playbackKeyboard?.cancel();
    restoreGeneration++;
    transport.pause();
    release();
    score = parsed;
    activeEntry = entry;
    activeTarget = selectedInstrument();
    workspace.close({ focus: false });
    workspace.context({ title: score.title, selection: 'Música inteira' });
    tabDetail.reset();
    selectedTrack =
      score.version === 2
        ? score.tracks.some((t) => t.id === saved?.ui?.selectedTrack)
          ? saved.ui.selectedTrack
          : score.tracks[0].id
        : '';
    originalMap = sessionTimeMap(score);
    source = entry.text;
    panel.dataset.scoreKind = score.kind || 'strings';
    q('.score-sheet').hidden = score.kind === 'piano';
    q('[data-edit-score]').hidden = score.kind === 'piano';
    q('.play-along-setting').hidden = score.kind === 'piano';
    q('[data-back-to-score]').textContent =
      score.kind === 'piano' ? 'Voltar ao piano' : 'Voltar à tablatura';
    tabPage = 0;
    selectionActive = false;
    tabRange.cancel();
    lastTabFrame = { position: 0, active: [], counting: false };
    q('[data-follow]').checked = true;
    selectionAnchor = null;
    transport.load(score);
    if (saved?.cursor && Number.isFinite(saved.cursor.position)) {
      transport.configure(saved.cursor.options || {});
      transport.restoreCursor(saved.cursor);
    }
    q('[data-play-along]').checked = !!transport.state().options.playAlong;
    reference.load(score, originalMap);
    reference.restoreSession?.(referenceSessions.get(entry) || null);
    renderMixer();
    document.documentElement.dataset.scoreLoaded = 'true';
    q('[data-score]').hidden = false;
    panel.hidden = false;
    playbackDock.setSong(score.title);
    mobilePlay.hidden = false;
    q('[data-title]').textContent = score.title;
    q('[data-seek]').max = score.duration;
    q('[data-a]').value = 1;
    q('[data-b]').value = score.duration / score.ticksPerQuarter + 1;
    q('[data-a]').max = score.duration / score.ticksPerQuarter + 1;
    q('[data-b]').max = score.duration / score.ticksPerQuarter + 1;
    q('[data-loop]').checked = false;
    for (const select of [q('[data-section]'), q('[data-speed-section]')]) {
      const keep = select.matches('[data-speed-section]') ? 2 : 1;
      while (select.options.length > keep) select.remove(keep);
      score.sections.forEach((s, i) => select.add(new Option(s.name, String(i))));
      select.value = '';
    }
    practice.reset();
    if (saved?.ui) {
      for (const [name, value] of Object.entries(saved.ui.fields || {})) {
        const field = q(`[data-${name}]`);
        if (field) field.value = value;
      }
      q('[data-follow]').checked = saved.ui.follow !== false;
      selectionActive = !!saved.ui.selectionActive;
      practice.restoreSelection(selectionActive);
      tabPage = saved.ui.tabPage || 0;
    }
    indexTrack();
    visualize({ position: transport.state().position, active: [], counting: false });
    if (saved?.ui?.tool) workspace.open(saved.ui.tool);
    instrumentPresentation();
    tell('');
    if (dialog.open) {
      dialog.close('imported');
      (transport.availability().available
        ? q('[data-play]')
        : document.querySelector('[data-import-song]')
      )?.focus({ preventScroll: true });
    }
  }
  async function play({ countIn = true } = {}) {
    if (!score || !transport.availability().available) {
      open();
      return;
    }
    if (transport.state().status === 'playing' || transport.state().status === 'loading') {
      transport.pause();
      return;
    }
    try {
      claim();
      await transport.play({ countIn });
    } catch (error) {
      release();
      tell(error.message, 'warning');
    }
  }
  const open = () => {
    if (dialog.open) return;
    if (['playing', 'loading'].includes(transport.state().status)) transport.pause();
    cancelImport();
    importUI.reset();
    opener = document.activeElement;
    dialog.returnValue = '';
    dialog.showModal();
    d('[data-file]').focus();
  };
  window.addEventListener('myguitar:import', open);
  const mobileEntry = document.createElement('button');
  mobileEntry.id = 'music-mobile-entry';
  mobileEntry.type = 'button';
  mobileEntry.textContent = 'Importar música';
  mobileEntry.onclick = () => {
    if (score && transport.availability().available) {
      mobileEntry.textContent = 'Música aberta';
      showMusic();
    } else open();
  };
  document.body.append(mobileEntry);
  const mobilePlay = document.createElement('button');
  mobilePlay.id = 'music-mobile-play';
  mobilePlay.type = 'button';
  mobilePlay.textContent = 'Reproduzir música';
  mobilePlay.hidden = true;
  mobilePlay.onclick = () => void play();
  document.body.append(mobilePlay);
  for (const control of [mobileEntry, mobilePlay])
    for (const type of ['keydown', 'keyup'])
      control.addEventListener(type, (e) => e.stopPropagation());
  const returnButton = document.createElement('button');
  returnButton.type = 'button';
  returnButton.className = 'score-mobile-return';
  returnButton.textContent = 'Ver violão';
  returnButton.onclick = () => {
    hideMusic();
  };
  panel.prepend(returnButton);
  function cancelImport() {
    importGeneration++;
    importController?.abort();
    importController = null;
    importUI.busy(false);
  }
  dialog.addEventListener('cancel', cancelImport);
  dialog.addEventListener('close', () => {
    cancelImport();
    if (dialog.returnValue !== 'imported') {
      opener?.focus?.({ preventScroll: true });
      return;
    }
    if (pianoPlayback() && document.documentElement.dataset.instrumentSurface === 'piano') {
      hideMusic();
      return;
    }
    if (score && transport.availability().available && mobileMedia.matches) showMusic();
  });
  d('[data-cancel-import]').onclick = () => {
    cancelImport();
    importUI.status('Importação cancelada. Escolha um arquivo para tentar novamente.');
    d('[data-file]').focus();
  };
  async function importText(text) {
    cancelImport();
    importUI.status();
    try {
      await load(text);
    } catch (error) {
      importUI.status(error.message, true);
      d('[data-source]').focus();
    }
  }
  async function file(file) {
    if (!file) return; // Dismissing the native picker changes neither session nor feedback.
    cancelImport();
    const generation = ++importGeneration;
    const controller = (importController = new AbortController());
    importUI.filename(file.name);
    importUI.busy(true);
    importUI.status('Lendo e validando o arquivo…');
    const current = () => generation === importGeneration && !controller.signal.aborted;
    try {
      if (
        document.documentElement.dataset.instrumentSurface === 'piano' &&
        /\.mid(i)?$/i.test(file.name)
      ) {
        const parsed = await importPianoFile(file, { signal: controller.signal });
        if (!current()) return;
        await load(parsed);
      } else {
        const result = await importMusicFile(file, {
          signal: controller.signal,
          onProgress: (text) => {
            if (current()) importUI.status(text);
          },
        });
        if (!current()) return;
        await load(result.source);
      }
    } catch (error) {
      if (!current()) return;
      importUI.status(`Não foi possível importar: ${error.message}`, true);
    } finally {
      if (importController === controller) {
        importController = null;
        importUI.busy(false);
      }
    }
  }
  d('[data-file]').onchange = () => {
    const selected = d('[data-file]').files[0];
    d('[data-file]').value = ''; // Allow retrying the same file after an error.
    void file(selected);
  };
  d('[data-paste]').onclick = () => void importText(d('[data-source]').value);
  for (const target of [dialog, panel]) {
    target.addEventListener('dragover', (e) => {
      e.preventDefault();
      target.classList.add('is-dragging');
    });
    target.addEventListener('dragleave', () => target.classList.remove('is-dragging'));
    target.addEventListener('drop', (e) => {
      e.preventDefault();
      target.classList.remove('is-dragging');
      if (!dialog.open) open();
      void file(e.dataTransfer.files[0]);
    });
  }
  q('[data-play]').onclick = () => void play();
  q('.score-note-monitor').addEventListener('toggle', () => {
    if (!score || !q('.score-note-monitor').open) return;
    q('[data-position-exact]').textContent =
      `${location(lastTabFrame.position).replace(/(\d)\.(\d)/g, '$1,$2')} · tick ${Math.round(lastTabFrame.position)}`;
  });
  q('.score-note-monitor').addEventListener('keydown', (event) => {
    if (event.key !== 'Escape' || !q('.score-note-monitor').open) return;
    event.preventDefault();
    event.stopPropagation();
    q('.score-note-monitor').open = false;
    q('.score-note-monitor summary').focus({ preventScroll: true });
  });
  q('[data-work-play]').onclick = () => void play();
  q('[data-work-speed]').onchange = () => {
    const value = q('[data-work-speed]').valueAsNumber;
    q('[data-work-error]').hidden = value >= 20 && value <= 200;
    q('[data-speed]').value = q('[data-work-speed]').value;
    q('[data-speed]').dispatchEvent(new Event('change', { bubbles: true }));
    q('[data-work-speed]').value = q('[data-speed]').value;
  };
  q('[data-work-loop]').onclick = () => {
    q('[data-loop]').checked = !transport.state().options.loop;
    q('[data-loop]').dispatchEvent(new Event('change', { bubbles: true }));
  };
  q('[data-restart]').onclick = () => {
    tell('');
    notify();
    transport.seek(
      transport.state().options.loop || transport.state().options.selectionOnly
        ? transport.state().options.start
        : 0,
    );
  };
  const bar = () => meterAt(score, transport.state().position).duration;
  q('[data-back]').onclick = () => transport.seek(transport.state().position - bar());
  q('[data-forward]').onclick = () => transport.seek(transport.state().position + bar());
  let scrubbing = false,
    scrubResume = false;
  q('[data-seek]').onpointerdown = () => {
    scrubbing = true;
    scrubResume = ['playing', 'loading'].includes(transport.state().status);
    transport.pause();
  };
  q('[data-seek]').oninput = () => transport.seek(Number(q('[data-seek]').value));
  const finishScrub = () => {
    if (!scrubbing) return;
    scrubbing = false;
    if (scrubResume) void transport.play({ countIn: false });
    scrubResume = false;
  };
  q('[data-seek]').onpointerup = finishScrub;
  q('[data-seek]').onpointercancel = () => {
    scrubbing = false;
    scrubResume = false;
  };
  q('[data-seek]').onblur = () => {
    if (scrubbing) {
      scrubbing = false;
      scrubResume = false;
    }
  };
  function configure(values) {
    const valid = transport.configure(values);
    q('[data-loop]').checked = transport.state().options.loop;
    if (transport.state().status === 'loading') claim();
    return valid;
  }
  q('[data-speed]').onchange = () => {
    const v = q('[data-speed]').valueAsNumber;
    if (v >= 20 && v <= 200) configure({ speed: v / 100 });
    else {
      q('[data-speed]').value = transport.state().options.speed * 100;
      tell('Use uma velocidade entre 20% e 200%.', 'warning');
    }
  };
  function selection() {
    return practice.readSelection();
  }
  q('[data-click]').onchange = () => configure({ metronome: q('[data-click]').checked });
  q('[data-count]').onchange = () =>
    configure(
      score.version === 2
        ? { countInMeasures: Number(q('[data-count]').value) }
        : { countIn: Number(q('[data-count]').value) * score.meter[0] },
    );
  function updateTabSelection() {
    if (!score) return;
    const range = transport.state().options;
    tabRange.update(selectionActive ? range : null);
    const ticks = [...q('.score-tab').querySelectorAll('thead [data-column]')].map((b) =>
      Number(b.dataset.tick),
    );
    for (const row of q('.score-tab table').rows)
      for (let i = 1; i < row.cells.length; i++)
        row.cells[i].toggleAttribute(
          'data-in-selection',
          selectionActive && ticks[i - 1] >= range.start && ticks[i - 1] < range.end,
        );
  }
  q('[data-note-names]').onchange = renderTab;
  function currentPage() {
    if (!score) return;
    q('[data-follow]').checked = true;
    tabPage = Math.floor(upperColumn(transport.state().position) / pageSize);
    renderTab();
  }
  q('[data-tab-current]').onclick = currentPage;
  q('[data-tab-current]').setAttribute(
    'aria-description',
    'Voltar ao ponto de reprodução e retomar o acompanhamento.',
  );
  q('[data-follow]').onchange = () => {
    if (q('[data-follow]').checked) currentPage();
  };
  q('[data-zoom]').oninput = () => {
    panel.style.setProperty('--tab-width', q('[data-zoom]').value + 'px');
    renderTab();
  };
  q('[data-tab-back]').onclick = () => {
    q('[data-follow]').checked = false;
    tabPage = Math.max(0, tabPage - 1);
    renderTab();
  };
  q('[data-tab-next]').onclick = () => {
    q('[data-follow]').checked = false;
    tabPage++;
    renderTab();
  };
  const tabPlayhead = mountTabPlayhead(q('.score-tab'), tabTimeline, {
    transport,
    selecting: () => tabRange.active,
    preview(tick) {
      showPosition(tick);
      tabTimeline.present({ position: tick, preview: true });
    },
    finish(tick, resume) {
      if (tick === null) {
        showPosition(lastTabFrame.position);
        tabTimeline.present(lastTabFrame);
        return;
      }
      selectionAnchor = tick;
      transport.seek(tick);
      const { options } = transport.state();
      if (resume && tick < score.duration &&
          (!(options.selectionOnly || options.loop) || (tick >= options.start && tick < options.end)))
        void play({ countIn: false });
    },
  });
  let tabGesture = null;
  q('.score-tab').addEventListener('pointerdown', (e) => {
    tabGesture = { x: e.clientX, y: e.clientY, moved: false };
  });
  q('.score-tab').addEventListener('pointermove', (e) => {
    if (tabGesture && Math.hypot(e.clientX - tabGesture.x, e.clientY - tabGesture.y) > 8)
      tabGesture.moved = true;
  });
  q('.score-tab').addEventListener('pointercancel', () => {
    tabGesture = null;
  });
  q('.score-tab').onclick = (e) => {
    if (tabPlayhead.consumed(e) || tabRange.handleClick(e)) {
      tabGesture = null;
      return;
    }
    const detail = e.target.closest('[data-tab-detail]');
    if (detail) {
      tabDetail.open(Number(detail.dataset.tabDetail), detail);
      return;
    }
    if (tabGesture?.moved) {
      tabGesture = null;
      return;
    }
    tabGesture = null;
    const b = e.target.closest('[data-tick]');
    const tick = b ? Number(b.dataset.tick) : tabTimeline.tickAt(e.clientX, e.clientY);
    if (tick === null) return;
    if (!b) q('.score-tab').focus({ preventScroll: true });
    if (e.shiftKey && selectionAnchor !== null) {
      q('[data-a]').value = Math.min(selectionAnchor, tick) / score.ticksPerQuarter + 1;
      q('[data-b]').value = Math.max(selectionAnchor, tick) / score.ticksPerQuarter + 1;
      selection();
      workspace.open('practice');
    } else {
      selectionAnchor = tick;
      transport.seek(tick);
    }
  };
  q('.score-tab').ondblclick = (e) => {
    if (tabRange.active || tabPlayhead.consumed(e)) return;
    const cell = e.target.closest('tbody td');
    if (!cell) return;
    const note = cell.querySelector('button[data-event-id]'),
      tick = note ? Number(note.dataset.tick) : Number(cell.dataset.displayTick),
      m = meterAt(score, tick);
    transport.pause();
    editor.open(score, {
      trackId: selectedTrack || 'guitar',
      voiceId:
        note?.dataset.voiceId ||
        score.tracks?.find((t) => t.id === selectedTrack)?.voices[0].id ||
        'voice1',
      eventId: note?.dataset.eventId,
      tick: score.version === 2 ? m.sourceStart + tick - m.start : tick,
      string: Number(cell.parentElement.dataset.tabString),
    });
  };
  q('.score-tab').setAttribute(
    'aria-description',
    'Clique para posicionar ou arraste a linha azul. Duplo clique em uma nota ou espaço de corda abre a edição. Shift mais clique seleciona um trecho.',
  );
  playbackKeyboard = mountPlaybackKeyboard({
    getScore: () => (score && transport.availability().available ? transport.getScore() : null),
    transport,
    toggle: () => play(),
    start: () => play({ countIn: false }),
    seekByBar: (direction) => transport.seek(transport.state().position + direction * bar()),
  });
  q('[data-play]').setAttribute('aria-keyshortcuts', 'Space');
  q('[data-work-play]').setAttribute('aria-keyshortcuts', 'Space');
  q('[data-play]').title =
    'Espaço: pausar/continuar. Segure para dobrar a velocidade enquanto mantém a tecla pressionada.';
  for (const [selector, key] of [
    ['[data-back]', 'ArrowLeft'],
    ['[data-forward]', 'ArrowRight'],
  ])
    q(selector).setAttribute('aria-keyshortcuts', key);
  // Editing fields and native controls keep their own keyboard scope.
  for (const root of [panel, dialog, playbackDock.element])
    for (const type of ['keydown', 'keyup'])
      root.addEventListener(type, (e) => {
        e.stopPropagation();
      });
  document.addEventListener(
    'pointerdown',
    (e) => {
      if (
        document.documentElement.dataset.instrumentSurface === 'piano' ||
        e.target.closest('.myguitar-instruments,[data-piano-mobile]')
      )
        return;
      if (
        !e.target.closest('#music-playback-dock') &&
        e.target.closest(
          '#stage,.short-guitar,#pads,.guitar-toolbar,.new-toolbar,.new-key-row,.new-chords-trigger,.new-site-trigger,#practice-mobile-entry,#practice-tools',
        ) &&
        !playingAlong() &&
        ['playing', 'loading'].includes(transport.state().status)
      )
        transport.pause();
    },
    true,
  );
  window.addEventListener(
    'keydown',
    (e) => {
      if (
        document.documentElement.dataset.instrumentSurface === 'piano' ||
        e.target.closest?.('.myguitar-instruments')
      )
        return;
      if (
        e.target.closest?.('#music-mobile-entry,#music-mobile-play') &&
        ['Enter', 'Space'].includes(e.code)
      )
        return;
      if (
        !e.target.closest?.('#music-player,#music-import,#music-playback-dock') &&
        !e.ctrlKey &&
        !e.metaKey &&
        !playingAlong() &&
        ['playing', 'loading'].includes(transport.state().status)
      )
        transport.pause();
    },
    true,
  );
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && ['playing', 'loading'].includes(transport.state().status)) {
      transport.pause();
      tell('Reprodução pausada ao sair da aba. Continue quando voltar.');
    }
  });
  window.addEventListener('pagehide', (event) => {
    clearTimeout(sessionSaveTimer);
    captureSession();
    void saveSessions().catch(() => {});
    selectionDisposed = true;
    disposeSelection();
    window.removeEventListener('myguitar:surface-updated', scheduleSelection);
    playbackKeyboard.destroy();
    tabPlayhead.destroy();
    tabRange.destroy();
    workspace.destroy();
    readingUI.destroy();
    transport.destroy();
    recording.destroy();
    reference.destroy();
    editor.destroy();
    previewAudio.destroy();
    clearTimeout(previewTimer);
    if (!event.persisted) playbackDock.destroy();
    if (!event.persisted) tabTimeline.destroy();
    release();
  });
  const restoreToken = restoreGeneration;
  let selectionKey = '',
    selectionQueued = false,
    selectionDisposed = false;
  function scheduleSelection() {
    if (selectionQueued || selectionDisposed) return;
    selectionQueued = true;
    queueMicrotask(() => {
      selectionQueued = false;
      if (selectionDisposed) return;
      const target = selectedInstrument(),
        key = JSON.stringify(target);
      if (key === selectionKey) return;
      selectionKey = key;
      cancelImport();
      captureSession();
      const chosen = library.choose(target, activeEntry);
      const wasRecording = panel
        .querySelector('[data-work-tab="recording"]')
        .hasAttribute('data-recording');
      recording.stop();
      if (!chosen) {
        clearActive();
        transport.selectInstrument(target);
        activeTarget = target;
        instrumentPresentation();
        notify();
        void saveSessions().catch(() => {});
        return;
      }
      if (chosen !== activeEntry) {
        void installEntry(chosen, { saved: library.snapshot(target, chosen) })
          .then(() => saveSessions())
          .catch((error) => tell(error.message, 'warning'));
        if (wasRecording) tell('Gravação finalizada ao trocar de instrumento.');
        return;
      }
      const changed = transport.selectInstrument(target);
      activeTarget = target;
      if (!changed || !score) return;
      lastVisual = '';
      instrumentPresentation();
      if (transport.availability().hasTablature) {
        const page = tabPage;
        indexTrack();
        tabPage = page;
        renderTab();
      } else extended.load(null);
      renderMixer();
      visualize({ ...lastTabFrame, position: transport.state().position, active: [] });
      if (wasRecording) tell('Gravação finalizada ao trocar de instrumento.');
      notify();
      void saveSessions().catch(() => {});
    });
  }
  const disposeSelection = effect(() => {
    store.instrument.value;
    store.sampleSets.value;
    store.fx.value;
    scheduleSelection();
  });
  window.addEventListener('myguitar:surface-updated', scheduleSelection);
  initialRestore = recalled()
    .then(async (value) => {
      if (!value || restoreToken !== restoreGeneration || score) return;
      if (typeof value === 'string') {
        await load(value, { persist: false, restoringLegacy: true });
      } else if (library.restore(value)) {
        const target = selectedInstrument(),
          entry = library.choose(target);
        if (entry) await installEntry(entry, { saved: library.snapshot(target, entry) });
      }
    })
    .catch(() => {})
    .finally(() => {
      restoring = false;
      void saveSessions().catch(() => {});
    });
  const backToNotation = q('[data-back-to-score]').onclick;
  q('[data-back-to-score]').onclick = (event) => {
    if (!pianoPlayback()) {
      backToNotation?.(event);
      return;
    }
    workspace.close({ focus: false });
    mobileSurface.close();
    document.querySelector('#myguitar-piano')?.scrollIntoView({ block: 'start' });
    document
      .querySelector(
        '#myguitar-piano [data-piano-transport]:not([hidden]) [data-play], #myguitar-piano [data-piano-note][tabindex="0"]',
      )
      ?.focus({ preventScroll: true });
  };
  return {
    getScore: () => (score && transport.availability().available ? transport.getScore() : null),
    getState: () => transport.state(),
    subscribe(callback) {
      subscribers.add(callback);
      callback({
        score: score ? transport.getScore() : null,
        sourceScore: score,
        availability: transport.availability(),
        state: transport.state(),
        frame: lastTabFrame,
        originalAvailable: !!originalSession,
      });
      return () => subscribers.delete(callback);
    },
    loadPiano: (value) => load(value, { target: { type: 'piano' } }),
    async auditionPiano() {
      if (score && score.kind !== 'piano') await load(instrumentToPiano(score));
    },
    async restoreOriginal() {
      if (!originalSession) return;
      const saved = originalSession;
      originalSession = null;
      await load(saved.source);
      transport.configure(saved.options);
      transport.seek(saved.position);
      notify();
    },
    play,
    pause: () => transport.pause(),
    seek: (tick) => transport.seek(tick),
    configure,
    openImport: open,
    showTools: showMusic,
    setSurfaceHost(host) {
      instrumentHost = host;
      playbackDock.setSurfaceHost(host);
      if (mobileMedia.matches) placeMusic();
      else placeUnavailable();
    },
  };
}
