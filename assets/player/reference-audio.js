import { showNotice } from '../notice.js';
import { referenceMarkup } from './reference-markup.js';
import { musicalPosition, mediaClock } from './musical-position.js';
export function referenceTime(tick, map, anchors, offset = 0) {
  if (!anchors.length) return map.seconds(tick) + offset;
  const points = [...anchors].sort((a, b) => a.tick - b.tick);
  if (points.length === 1)
    return points[0].seconds + map.seconds(tick) - map.seconds(points[0].tick);
  let i = 0;
  while (i + 1 < points.length && points[i + 1].tick <= tick) i++;
  if (i === points.length - 1) i--;
  const a = points[i],
    b = points[i + 1],
    from = map.seconds(a.tick),
    to = map.seconds(b.tick);
  return a.seconds + ((map.seconds(tick) - from) * (b.seconds - a.seconds)) / (to - from);
}
export function mountReferenceAudio(
  container,
  { getScore, getTransport, seek, onTranscribe = () => {} },
) {
  const root = document.createElement('section');
  root.className = 'music-reference';
  root.innerHTML = referenceMarkup();
  container.append(root);
  const q = (s) => root.querySelector(s),
    media = q('[data-ref-media]');
  let file = null,
    url = null,
    anchors = [],
    map = null,
    worker = null,
    token = 0,
    lastStatus = '',
    lastFrame = null,
    alignmentName = null,
    playPending = false,
    storageKey = null,
    restoredPosition = null;
  media.volume = 0.6;
  media.preservesPitch = true;
  media.hidden = false;
  function status(text) {
    lastStatus = '';
    showNotice('reference', '');
    q('[data-ref-status]').textContent = text;
  }
  function tell(text, tone = 'info') {
    q('[data-ref-status]').textContent = '';
    showNotice('reference', text, tone);
  }
  // A blocked reference may report the same issue on every playback frame.
  function playbackWarning(text) {
    if (text === lastStatus) return;
    lastStatus = text;
    tell(text, 'warning');
  }
  function saveAlignment() {
    if (!storageKey) return;
    try {
      localStorage.setItem(
        storageKey,
        JSON.stringify({
          anchors,
          offset: Number(q('[data-ref-offset]').value) || 0,
          name: file?.name,
        }),
      );
    } catch {
      tell('Alinhamento ativo; não foi possível salvar neste navegador.');
    }
  }
  q('[data-ref-offset]').onchange = saveAlignment;
  function positionLabels() {
    if (!getScore()) return;
    const a = musicalPosition(getScore(), getTransport().position),
      b = mediaClock(media.currentTime);
    if (q('[data-ref-score-position]').textContent !== a)
      q('[data-ref-score-position]').textContent = a;
    if (q('[data-ref-media-position]').textContent !== b)
      q('[data-ref-media-position]').textContent = b;
  }
  media.ontimeupdate = positionLabels;
  media.onseeking = positionLabels;
  function renderAnchors() {
    q('[data-ref-count]').textContent = anchors.length ? `(${anchors.length})` : '';
    q('[data-ref-clear]').disabled = !anchors.length;
    q('[data-ref-offset]').disabled = anchors.length > 0;
    q('[data-ref-offset-note]').textContent = anchors.length
      ? 'As marcas definem o alinhamento. O início informado volta a valer se limpar todas as marcas.'
      : 'Sem marcas, este é o instante da gravação correspondente ao início da música.';
    q('[data-ref-anchors]').replaceChildren(
      ...anchors.map((anchor, index) => {
        const li = document.createElement('li');
        const position = document.createElement('span');
        position.textContent = musicalPosition(getScore(), anchor.tick);
        li.append(position);
        const label = document.createElement('label');
        label.textContent = 'Na gravação · segundos';
        const input = document.createElement('input');
        input.type = 'number';
        input.min = 0;
        input.step = 0.01;
        input.value = anchor.seconds;
        input.setAttribute('aria-label', `Tempo da gravação · marca ${index + 1}`);
        label.append(input);
        li.append(label);
        input.onchange = () => {
          const seconds = Number(input.value),
            before = anchors[index - 1]?.seconds ?? -1,
            after = anchors[index + 1]?.seconds ?? Infinity;
          if (!Number.isFinite(seconds) || seconds < 0 || seconds <= before || seconds >= after) {
            tell(
              'As marcas precisam avançar no tempo da gravação. Corrija o valor entre as marcas vizinhas.',
            );
            input.setAttribute('aria-invalid', 'true');
            return;
          }
          input.removeAttribute('aria-invalid');
          anchor.seconds = seconds;
          saveAlignment();
          tell(
            `Marca ajustada: ${musicalPosition(getScore(), anchor.tick)} ↔ ${mediaClock(seconds)}.`,
          );
        };
        const remove = document.createElement('button');
        remove.type = 'button';
        remove.textContent = 'Remover';
        remove.setAttribute('aria-label', `Remover marca ${index + 1}`);
        remove.onclick = () => {
          anchors.splice(index, 1);
          renderAnchors();
          saveAlignment();
        };
        li.append(remove);
        return li;
      }),
    );
  }
  q('[data-ref-file]').onchange = () => {
    const next = q('[data-ref-file]').files[0];
    if (!next) return;
    if (next.size > 250 * 1024 * 1024) {
      tell('Referência: limite de 250 MB. Recorte um trecho para estudar.');
      return;
    }
    cancel();
    media.pause();
    if (url) URL.revokeObjectURL(url);
    const sameName = file?.name === next.name;
    file = next;
    url = URL.createObjectURL(file);
    media.src = url;
    q('[data-ref-loaded]').hidden = true;
    q('[data-ref-name]').textContent = file.name;
    root.dataset.mediaKind = file.type.startsWith('audio/') ? 'audio' : 'video';
    if (!sameName) {
      let stored = null;
      try {
        stored = JSON.parse(localStorage.getItem(storageKey) || 'null');
      } catch {}
      if ((stored?.name ?? alignmentName) !== file.name) {
        anchors = [];
        q('[data-ref-offset]').value = 0;
      }
    }
    alignmentName = file.name;
    renderAnchors();
    saveAlignment();
    q('[data-ref-file-action]').textContent = 'Abrindo gravação…';
    status('Abrindo gravação local…');
  };
  q('[data-ref-volume]').oninput = () => {
    media.volume = Number(q('[data-ref-volume]').value);
    media.muted = false;
    q('[data-ref-volume-value]').textContent = `${Math.round(media.volume * 100)}%`;
  };
  media.onvolumechange = () => {
    q('[data-ref-volume]').value = media.volume;
    q('[data-ref-volume-value]').textContent = media.muted
      ? 'Mudo'
      : `${Math.round(media.volume * 100)}%`;
  };
  q('[data-ref-follow]').onchange = () => {
    if (!q('[data-ref-follow]').checked) media.pause();
    else if (lastFrame) frame(lastFrame);
  };
  q('[data-ref-mark]').onclick = () => {
    const score = getScore();
    if (!score || !file) {
      tell('Abra uma música e um arquivo de referência antes de marcar.');
      return;
    }
    const tick = Math.round(getTransport().position),
      seconds = media.currentTime;
    const proposed = [...anchors.filter((a) => a.tick !== tick), { tick, seconds }].sort(
      (a, b) => a.tick - b.tick,
    );
    if (proposed.length > 512) {
      tell('Limite de 512 marcas de alinhamento. Remova uma marca antes de adicionar outra.');
      return;
    }
    if (proposed.some((p, i) => i && p.seconds <= proposed[i - 1].seconds)) {
      tell(
        'As marcas precisam avançar no tempo do áudio. Para repetições, use um trecho correspondente à mesma volta.',
      );
      return;
    }
    anchors = proposed;
    renderAnchors();
    saveAlignment();
    tell(
      `${musicalPosition(score, tick)} ↔ ${mediaClock(seconds)} da gravação. Alinhamento marcado.`,
    );
  };
  q('[data-ref-clear]').onclick = () => {
    anchors = [];
    renderAnchors();
    saveAlignment();
    tell('Marcas removidas; vale o início correspondente.');
  };
  media.onloadedmetadata = () => {
    const restoringFile = restoredPosition !== null;
    if (restoringFile) {
      media.currentTime = Math.min(
        restoredPosition,
        Number.isFinite(media.duration) ? media.duration : restoredPosition,
      );
      restoredPosition = null;
    }
    q('[data-transcribe-end]').value = Math.min(media.duration, 30);
    q('[data-ref-loaded]').hidden = false;
    q('[data-ref-file-action]').textContent = 'Trocar gravação';
    if (restoringFile) status('');
    else tell('Gravação pronta para ouvir ou alinhar.');
    positionLabels();
  };
  media.onerror = () => {
    q('[data-ref-loaded]').hidden = true;
    q('[data-ref-file-action]').textContent = 'Escolher outro arquivo';
    tell(
      'O navegador não conseguiu abrir esta mídia. Escolha um áudio ou vídeo em formato compatível.',
    );
  };
  function pause() {
    media.pause();
  }
  function frame(value) {
    lastFrame = value;
    positionLabels();
    if (!file || !map || !q('[data-ref-follow]').checked) return;
    const state = getTransport();
    if (state.status !== 'playing' || value.counting) {
      lastStatus = '';
      media.pause();
      return;
    }
    const target = referenceTime(
      value.position,
      map,
      anchors,
      Number(q('[data-ref-offset]').value) || 0,
    );
    if (target < 0 || target >= media.duration) {
      media.pause();
      return;
    }
    const ppq = getScore().ticksPerQuarter,
      delta = Math.min(ppq / 8, getScore().duration - value.position);
    const originalStep = map.seconds(value.position + delta) - map.seconds(value.position);
    const referenceStep =
      referenceTime(value.position + delta, map, anchors, 0) -
      referenceTime(value.position, map, anchors, 0);
    const local =
      state.options.selectionSpeed !== null &&
      value.position >= state.options.start &&
      value.position < state.options.end
        ? state.options.selectionSpeed
        : (state.options.sectionSpeeds[
            getScore().sections.findIndex(
              (s) => s.start <= value.position && s.end > value.position,
            )
          ] ?? 1);
    const rate =
      (originalStep > 0 ? referenceStep / originalStep : 1) *
      (value.speed || state.options.speed) *
      local;
    if (!Number.isFinite(rate) || rate < 0.25 || rate > 4) {
      media.pause();
      playbackWarning(
        'A referência não acompanha esta velocidade. Use 25%–400% no áudio ou desligue Acompanhar.',
      );
      return;
    }
    media.playbackRate = rate;
    media.preservesPitch = true;
    if (Math.abs(media.currentTime - target) > 0.15) media.currentTime = target;
    if (media.paused && !playPending) {
      playPending = true;
      void media
        .play()
        .catch(() => playbackWarning('Toque no controle da referência uma vez para liberar o áudio.'))
        .finally(() => (playPending = false));
    }
  }
  function cancel() {
    token++;
    worker?.terminate();
    worker = null;
    q('[data-transcribe]').disabled = false;
    q('[data-transcribe-cancel]').hidden = true;
    q('[data-transcribe-progress]').hidden = true;
  }
  q('[data-transcribe-cancel]').onclick = () => {
    cancel();
    tell('Análise cancelada; a música atual foi preservada.');
  };
  q('[data-transcribe]').onclick = async () => {
    if (!file) {
      tell('Escolha um arquivo local de referência.');
      return;
    }
    const start = Number(q('[data-transcribe-start]').value),
      end = Number(q('[data-transcribe-end]').value),
      bpm = Number(q('[data-transcribe-bpm]').value);
    if (
      !Number.isFinite(start) ||
      !Number.isFinite(end) ||
      start < 0 ||
      end <= start ||
      end - start > 120 ||
      !Number.isFinite(bpm) ||
      bpm < 20 ||
      bpm > 300
    ) {
      tell('Selecione até 120 segundos e BPM entre 20 e 300.');
      return;
    }
    cancel();
    const current = token;
    q('[data-transcribe]').disabled = true;
    q('[data-transcribe-cancel]').hidden = false;
    q('[data-transcribe-progress]').hidden = false;
    status('Preparando o trecho local; nenhum áudio será enviado pela rede.');
    media.pause();
    try {
      const context = new AudioContext();
      let decoded;
      try {
        decoded = await context.decodeAudioData(await file.arrayBuffer());
      } finally {
        await context.close();
      }
      if (current !== token) return;
      if (end > decoded.duration + 0.02) throw Error('O fim selecionado ultrapassa a gravação.');
      const offline = new OfflineAudioContext(1, Math.ceil((end - start) * 22050), 22050),
        source = offline.createBufferSource();
      source.buffer = decoded;
      source.connect(offline.destination);
      source.start(0, start, end - start);
      const rendered = await offline.startRendering();
      if (current !== token) return;
      const samples = rendered.getChannelData(0).slice();
      worker = new Worker('/MyGuitar/vendor/basic-pitch-worker.js', { type: 'module' });
      worker.onmessage = async ({ data }) => {
        if (current !== token) return;
        if (data.type === 'progress') {
          q('[data-transcribe-progress]').value = data.progress;
          status(data.message);
        } else if (data.type === 'error') {
          cancel();
          tell(data.message);
        } else if (data.type === 'result') {
          cancel();
          try {
            await onTranscribe({ ...data, bpm, start, end, name: file.name });
            status(
              'Rascunho gerado. Ele precisa de conferência; não comprova fidelidade à gravação.',
            );
          } catch (error) {
            tell(error.message);
          }
        }
      };
      worker.onerror = (event) => {
        cancel();
        tell(`A análise local falhou: ${event.message}`);
      };
      worker.postMessage({ samples, threshold: Number(q('[data-transcribe-threshold]').value) }, [
        samples.buffer,
      ]);
    } catch (error) {
      if (current === token) {
        cancel();
        tell(error.message);
      }
    }
  };
  return {
    element: root,
    frame,
    pause,
    captureSession() {
      return {
        file,
        anchors: structuredClone(anchors),
        offset: Number(q('[data-ref-offset]').value) || 0,
        following: q('[data-ref-follow]').checked,
        volume: media.volume,
        position: media.currentTime,
      };
    },
    restoreSession(saved) {
      cancel();
      media.pause();
      if (url) URL.revokeObjectURL(url);
      url = null;
      file = saved?.file || null;
      restoredPosition = null;
      q('[data-ref-file]').value = '';
      q('[data-ref-loaded]').hidden = true;
      q('[data-ref-follow]').checked = !!saved?.following;
      q('[data-ref-name]').textContent = file?.name || '';
      q('[data-ref-file-action]').textContent = file
        ? 'Abrindo gravação…'
        : 'Adicionar áudio ou vídeo';
      media.volume = saved?.volume ?? 0.6;
      if (saved) {
        anchors = structuredClone(saved.anchors);
        q('[data-ref-offset]').value = saved.offset;
        renderAnchors();
      }
      if (file) {
        url = URL.createObjectURL(file);
        restoredPosition = saved.position || 0;
        root.dataset.mediaKind = file.type.startsWith('audio/') ? 'audio' : 'video';
        alignmentName = file.name;
        media.src = url;
      } else {
        delete root.dataset.mediaKind;
        media.removeAttribute('src');
        media.load();
      }
      status('');
    },
    load(score, timeMap) {
      cancel();
      media.pause();
      map = timeMap;
      storageKey = `myguitar-reference-v2:${score.title}:${score.duration}`;
      let stored = null;
      try {
        stored = JSON.parse(localStorage.getItem(storageKey) || 'null');
      } catch {}
      stored ??= score.document?.reference;
      alignmentName = stored?.name ?? null;
      anchors = Array.isArray(stored?.anchors)
        ? stored.anchors.filter(
            (a) =>
              Number.isInteger(a.tick) &&
              a.tick >= 0 &&
              a.tick <= score.duration &&
              Number.isFinite(a.seconds) &&
              a.seconds >= 0,
          )
        : [];
      q('[data-ref-offset]').value = stored?.offset || 0;
      renderAnchors();
      positionLabels();
    },
    open() {
      root.open = true;
      root.scrollIntoView({ block: 'nearest' });
    },
    state: () => ({
      name: file?.name,
      anchors: structuredClone(anchors),
      position: media.currentTime,
      rate: media.playbackRate,
      preservesPitch: media.preservesPitch,
      following: q('[data-ref-follow]').checked,
      offset: Number(q('[data-ref-offset]').value) || 0,
    }),
    destroy() {
      cancel();
      media.pause();
      if (url) URL.revokeObjectURL(url);
      root.remove();
    },
  };
}
