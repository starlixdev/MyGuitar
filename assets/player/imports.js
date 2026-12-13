import { parseScore } from './score.js';
import { readSessionScore } from '../piano/session-score.js';
export function preflightArchive(bytes) {
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  let entries = 0,
    size = 0;
  // ZIP central-directory sizes are checked before alphaTab decompresses MXL/GP.
  for (let at = Math.max(0, bytes.length - 65557); at + 22 <= bytes.length; at++)
    if (view.getUint32(at, true) === 0x06054b50) {
      const count = view.getUint16(at + 10, true),
        offset = view.getUint32(at + 16, true);
      if (count === 65535 || offset === 0xffffffff || count > 10000)
        throw Error('ZIP64/arquivo com entradas demais não suportado.');
      let cursor = offset;
      while (entries < count) {
        if (cursor + 46 > bytes.length || view.getUint32(cursor, true) !== 0x02014b50)
          throw Error('Diretório do arquivo comprimido inválido.');
        if (view.getUint16(cursor + 8, true) & 1)
          throw Error('Arquivo protegido por senha não pode ser importado.');
        size += view.getUint32(cursor + 24, true);
        if (size > 64 * 1024 * 1024) throw Error('Arquivo descomprimido excede 64 MB.');
        cursor +=
          46 +
          view.getUint16(cursor + 28, true) +
          view.getUint16(cursor + 30, true) +
          view.getUint16(cursor + 32, true);
        entries++;
      }
      return { entries, size };
    }
  throw Error('Arquivo ZIP/MXL truncado ou sem diretório.');
}
export async function importMusicFile(file, { signal, onProgress = () => {} } = {}) {
  if (file.size > 8_000_000)
    throw Error(
      'Arquivo de partitura: limite de 8 MB. Áudio de referência usa o controle próprio.',
    );
  onProgress('Lendo o arquivo…');
  const buffer = await file.arrayBuffer();
  if (signal?.aborted) throw new DOMException('Importação cancelada', 'AbortError');
  const bytes = new Uint8Array(buffer),
    head = new TextDecoder()
      .decode(bytes.subarray(0, 150))
      .replace(/^\uFEFF/, '')
      .trimStart();
  if (head.startsWith('{') || /\.json$/i.test(file.name)) {
    const source = new TextDecoder().decode(bytes),
      score = readSessionScore(source);
    return { source, score, document: score.document || null, issues: score.issues || [] };
  }
  const midi = bytes[0] === 77 && bytes[1] === 84 && bytes[2] === 104 && bytes[3] === 100;
  if (bytes[0] === 80 && bytes[1] === 75) preflightArchive(bytes);
  if (!midi && !/\.(gp[34567x]?|musicxml|xml|mxl)$/i.test(file.name) && !head.startsWith('<'))
    throw Error(
      'Use MyGuitar JSON, MIDI, MusicXML/MXL ou Guitar Pro. PDF/imagem/texto precisam de reconhecimento e revisão; não são tratados como notas prontas.',
    );
  onProgress(midi ? 'Lendo pistas, tempos e notas MIDI…' : 'Lendo a partitura com alphaTab…');
  const result = await new Promise((resolve, reject) => {
    const worker = new Worker(new URL('./import-worker.js', import.meta.url), { type: 'module' });
    const done = () => {
      clearTimeout(timer);
      signal?.removeEventListener('abort', cancel);
      worker.terminate();
    };
    const cancel = () => {
      done();
      reject(new DOMException('Importação cancelada', 'AbortError'));
    };
    const timer = setTimeout(() => {
      done();
      reject(
        Error(
          'O leitor excedeu 30 segundos. Reduza o arquivo ou selecione um trecho no editor de origem.',
        ),
      );
    }, 30000);
    signal?.addEventListener('abort', cancel, { once: true });
    worker.onmessage = ({ data }) => {
      done();
      data.ok ? resolve(data) : reject(Error(data.error));
    };
    worker.onerror = (event) => {
      done();
      reject(Error(event.message || 'Não foi possível executar o leitor local.'));
    };
    worker.postMessage({ buffer, name: file.name, kind: midi ? 'midi' : 'notation' }, [buffer]);
  });
  const score = parseScore(result.document),
    source = JSON.stringify(score.document, null, 2);
  return { source, document: score.document, score, issues: score.issues };
}
