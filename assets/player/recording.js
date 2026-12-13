import { showNotice } from '../notice.js';
export function mountScoreRecording(
  container,
  { ensureAudioReady, engine, transport, onState = () => {} },
) {
  const root = document.createElement('fieldset');
  root.className = 'score-recording';
  root.innerHTML =
    '<legend>Gravar execução</legend><label>O que gravar<select data-record-source><option value="mix">Mix completo</option><option value="backing">Só acompanhamento</option></select></label><button type="button" data-record-start>Iniciar gravação</button><button type="button" data-record-stop disabled>Parar e baixar</button><p data-record-status role="status"></p>';
  container.append(root);
  const q = (s) => root.querySelector(s);
  let recorder = null,
    stream = null,
    chunks = [],
    generation = 0,
    loading = false;
  const status = q('[data-record-status]');
  function tell(text, tone) {
    status.textContent = '';
    showNotice('recording', text, tone);
  }
  q('[data-record-start]').onclick = async () => {
    showNotice('recording', '');
    const token = ++generation;
    loading = true;
    q('[data-record-start]').disabled = true;
    q('[data-record-start]').textContent = 'Preparando…';
    q('[data-record-stop]').disabled = false;
    q('[data-record-stop]').textContent = 'Cancelar';
    onState('loading');
    try {
      if (!globalThis.MediaRecorder)
        throw Error('Este navegador não oferece gravação MediaRecorder.');
      await ensureAudioReady();
      if (token !== generation) return;
      const source = q('[data-record-source]').value,
        raw = source === 'backing' ? transport.captureStream() : engine.captureStream();
      if (!raw)
        throw Error('Para isolar acompanhamento v1, ative Instrumento livre antes de gravar.');
      stream = raw.clone();
      const mime = ['audio/webm;codecs=opus', 'audio/ogg;codecs=opus', 'audio/mp4'].find((type) =>
        MediaRecorder.isTypeSupported(type),
      );
      recorder = new MediaRecorder(stream, mime ? { mimeType: mime } : {});
      chunks = [];
      recorder.ondataavailable = (e) => {
        if (e.data.size) chunks.push(e.data);
      };
      let failed = false;
      recorder.onerror = (e) => {
        failed = true;
        tell(e.error?.message || 'Falha na gravação.', 'warning');
        stop();
      };
      const activeRecorder = recorder,
        activeStream = stream;
      recorder.onstop = () => {
        const blob = new Blob(chunks, { type: activeRecorder.mimeType }),
          url = URL.createObjectURL(blob),
          a = document.createElement('a');
        a.href = url;
        a.download = `myguitar-${source === 'backing' ? 'acompanhamento' : 'mix'}.${blob.type.includes('mp4') ? 'm4a' : blob.type.includes('ogg') ? 'ogg' : 'webm'}`;
        a.click();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
        activeStream.getTracks().forEach((t) => t.stop());
        chunks = [];
        q('[data-record-start]').disabled = false;
        q('[data-record-start]').textContent = 'Iniciar gravação';
        q('[data-record-source]').disabled = false;
        if (!failed) tell('Gravação concluída e enviada para download.');
        onState('idle');
      };
      recorder.start(250);
      loading = false;
      q('[data-record-start]').textContent = 'Gravando';
      q('[data-record-stop]').textContent = 'Parar e baixar';
      onState('recording');
      q('[data-record-start]').disabled = true;
      q('[data-record-stop]').disabled = false;
      q('[data-record-source]').disabled = true;
      status.textContent = `Gravando ${source === 'backing' ? 'o acompanhamento automático' : 'o mix completo'}. Inicie ou continue a execução musical.`;
    } catch (error) {
      if (token !== generation) return;
      loading = false;
      tell(error.message, 'warning');
      stream?.getTracks().forEach((t) => t.stop());
      q('[data-record-start]').disabled = false;
      q('[data-record-start]').textContent = 'Iniciar gravação';
      q('[data-record-stop]').disabled = true;
      onState('idle');
    }
  };
  function stop() {
    generation++;
    if (loading) {
      loading = false;
      q('[data-record-start]').disabled = false;
      q('[data-record-start]').textContent = 'Iniciar gravação';
      q('[data-record-stop]').textContent = 'Parar e baixar';
      tell('Preparação cancelada.');
      onState('idle');
    }
    if (recorder?.state === 'recording') {
      q('[data-record-start]').disabled = true;
      recorder.stop();
    }
    q('[data-record-stop]').disabled = true;
  }
  q('[data-record-stop]').onclick = stop;
  return {
    stop,
    destroy() {
      generation++;
      if (recorder?.state === 'recording') {
        recorder.onstop = () => stream?.getTracks().forEach((t) => t.stop());
        recorder.stop();
      }
      root.remove();
    },
  };
}
