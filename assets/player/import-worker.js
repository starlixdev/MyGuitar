import { readMIDI } from './import-midi.js';
import { notationToDocument } from './import-notation.js';
self.onmessage = async ({ data }) => {
  try {
    const bytes = new Uint8Array(data.buffer);
    let result;
    if (data.kind === 'midi') result = readMIDI(bytes, { name: data.name });
    else {
      const { readNotation, notationEnums } = await import('../gp-score-reader.js');
      result = notationToDocument(readNotation(bytes), { name: data.name, enums: notationEnums });
    }
    self.postMessage({ ok: true, ...result });
  } catch (error) {
    self.postMessage({
      ok: false,
      error: error.message || 'O leitor não conseguiu interpretar o arquivo.',
    });
  }
};
