export async function importPianoFile(file, { signal } = {}) {
  const limit = /\.json$/i.test(file.name) ? 64_000_000 : 8_000_000;
  if (file.size > limit) throw Error(`Arquivo de piano: limite de ${limit / 1_000_000} MB.`);
  const buffer = await file.arrayBuffer();
  if (signal?.aborted) throw new DOMException('Importação cancelada.', 'AbortError');
  return new Promise((resolve, reject) => {
    const worker = new Worker(new URL('./import-worker.js', import.meta.url), { type: 'module' });
    const finish = () => {
      clearTimeout(timer);
      signal?.removeEventListener('abort', cancel);
      worker.terminate();
    };
    const cancel = () => {
      finish();
      reject(new DOMException('Importação cancelada.', 'AbortError'));
    };
    const timer = setTimeout(() => {
      finish();
      reject(Error('A leitura excedeu 30 segundos. Reduza o arquivo e tente novamente.'));
    }, 30000);
    signal?.addEventListener('abort', cancel, { once: true });
    worker.onmessage = ({ data }) => {
      finish();
      data.ok ? resolve(data.score) : reject(Error(data.error));
    };
    worker.onerror = (event) => {
      finish();
      reject(Error(event.message || 'O leitor local de piano falhou.'));
    };
    worker.postMessage({ name: file.name, buffer }, [buffer]);
  });
}
