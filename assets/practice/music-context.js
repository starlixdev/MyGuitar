import { l as pitch } from '../notes-B0u1JHH8.js';
import { t as bassTuning } from '../music-B3Lp4KF_.js';
import { b as keyInfo } from '../keys-BmcoUeIG.js';

const syllables = { C: 'Dó', D: 'Ré', E: 'Mi', F: 'Fá', G: 'Sol', A: 'Lá', B: 'Si' };
export function tuningFor(state) {
  return state.instrument === 'bass' ? bassTuning : state.tuning;
}
export function noteAt(state, string, fret) {
  const tuning = tuningFor(state);
  if (
    !Number.isInteger(string) ||
    string < 0 ||
    string >= tuning.length ||
    !Number.isInteger(fret) ||
    fret < 0 ||
    fret > 24
  )
    throw Error('Escolha uma corda e uma casa de 0 a 24.');
  const midi = tuning[string] + fret + (state.instrument === 'bass' ? 0 : state.capo);
  const name = pitch(midi, state.musicalKey ? keyInfo(state.musicalKey).preferFlats : false);
  return {
    midi,
    name,
    octave: Math.floor(midi / 12) - 1,
    label: `${name}${Math.floor(midi / 12) - 1} · ${syllables[name[0]]}${name.slice(1)}`,
    stringNumber: tuning.length - string,
  };
}
export function chordRows(state, chord) {
  return tuningFor(state).map((_, string) => {
    const fret = chord?.frets?.[string] ?? null;
    return {
      string,
      number: tuningFor(state).length - string,
      fret,
      finger: fret === null ? '—' : fret === 0 ? 'Solta' : chord?.fingers?.[string] || '—',
      note: fret === null ? null : noteAt(state, string, fret),
    };
  });
}
export function keyLegend(code) {
  return code
    .replace(/^Key|^Digit/, '')
    .replace('Backquote', '~')
    .replace('Semicolon', ';')
    .replace('Period', '.')
    .replace('Slash', '/')
    .replace('Space', 'Espaço');
}
export function physicalKeys(code, bindings = {}) {
  const codes = Object.entries(bindings)
    .filter(([, target]) => target === code)
    .map(([from]) => from);
  if (!bindings[code] || bindings[code] === code) codes.unshift(code);
  return [...new Set(codes)].map(keyLegend).join(' / ');
}
