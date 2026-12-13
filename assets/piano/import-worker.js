import { parsePianoMIDI } from './midi.js';
import { readSessionScore } from './session-score.js';
self.onmessage = ({ data }) => {
  try {
    const bytes = new Uint8Array(data.buffer);
    const midi = bytes[0] === 77 && bytes[1] === 84 && bytes[2] === 104 && bytes[3] === 100;
    const text = midi ? null : new TextDecoder().decode(bytes).replace(/^\uFEFF/, '');
    const parsed = midi ? parsePianoMIDI(bytes, { name: data.name }) : readSessionScore(text);
    // String scores must cross the worker boundary as their source document;
    // their compiled notes are intentionally not valid source-format fields.
    const score = parsed.kind === 'piano' ? parsed : parsed.document || JSON.parse(text);
    self.postMessage({ ok: true, score });
  } catch (error) {
    self.postMessage({ ok: false, error: error.message });
  }
};
