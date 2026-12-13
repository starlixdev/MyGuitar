// Validação de preferências e atalhos do instrumento. Não executa código recebido.
const number = (min, max, integer = false) => ({ type: 'number', min, max, integer });
const choice = (...values) => ({ type: 'enum', values });
const boolean = { type: 'boolean' };
export const settings = {
  instrument: choice('acoustic', 'nylon', 'electric', 'bass'),
  guitarModel: choice('single', 'humbucker'),
  playMode: choice('chord', 'solo'),
  chordMode: choice('simple', 'pro'),
  chordLayout: choice('letters', 'key'),
  musicalKey: { type: 'key' },
  chordLevel: choice('easy', 'full', 'up'),
  capo: number(0, 10, true),
  tuning: {
    type: 'tuning',
    description:
      'Seis notas MIDI, da corda mais grave para a mais aguda: padrão [40,45,50,55,59,64].',
  },
  volume: number(0, 1),
  bpm: number(30, 300, true),
  stageView: choice('front', 'tab'),
  bassTakes: choice('auto', 'p', 'mp', 'mf', 'f'),
  autoVibrato: choice(0, 10, 25, 40),
  autoVibratoElectric: choice(0, 10, 25, 40),
  songMode: choice('keyboard', 'practice'),
  gameDifficulty: choice('changes', 'pulse'),
  gameLength: choice(60, 120),
  soloPosition: number(0, 17, true),
  wah: number(0, 1),
  octaveMix: number(0, 1),
  drumVolume: number(0, 1),
  bassVolume: number(0, 1),
  keysVolume: number(0, 1),
  drumStyle: { type: 'catalog', catalog: 'drums', nullable: true },
  bassPattern: { type: 'catalog', catalog: 'basses', nullable: true },
  autoPattern: { type: 'pattern', nullable: true },
  sampleSets: { type: 'samples' },
  preset: { type: 'catalog', catalog: 'presets' },
  keysPatch: { type: 'enum', values: ['warm-strings'], nullable: true },
  fx: { type: 'fx' },
};
for (const field of [
  'leftHanded',
  'letRing',
  'palmMute',
  'releaseUpstrum',
  'powerChords',
  'heldTops',
  'soloLowStrings',
  'soloStringsFlip',
  'strumLoop',
  'patternByHand',
  'bandOn',
  'bandGuitar',
  'bandPartner',
  'bandBassMuted',
  'fills',
  'countIn',
  'metronome',
  'metronomeEighths',
  'songClick',
  'songAutoPlay',
  'chordLead',
  'keyboardGame',
  'octavePedal',
])
  settings[field] = boolean;

export const effects = {
  master: number(0, 1),
  drive: {
    type: choice('off', 'overdrive', 'distortion', 'fuzz'),
    gain: number(0, 1),
    tone: number(0, 1),
    level: number(0, 1),
  },
  eq: { low: number(-12, 12), mid: number(-12, 12), high: number(-12, 12) },
  reverb: { type: choice('room', 'hall'), mix: number(0, 1) },
  delay: { timeMs: number(0, 2000), mix: number(0, 1), feedback: number(0, 0.95) },
};

export function object(value, label = 'Objeto') {
  if (
    !value ||
    typeof value !== 'object' ||
    Array.isArray(value) ||
    Object.keys(value).some((key) => ['__proto__', 'constructor', 'prototype'].includes(key))
  )
    throw Error(`${label} inválido.`);
  return value;
}
export function validateValue(rule, value, name) {
  if (value === null && rule.nullable) return;
  if (rule.type === 'boolean' && typeof value === 'boolean') return;
  if (
    rule.type === 'number' &&
    Number.isFinite(value) &&
    value >= rule.min &&
    value <= rule.max &&
    (!rule.integer || Number.isInteger(value))
  )
    return;
  if (rule.type === 'enum' && rule.values.includes(value)) return;
  if (rule.type === 'key' && typeof value === 'string' && /^[A-G](?:#|b)?m?$/.test(value)) return;
  if (
    rule.type === 'tuning' &&
    Array.isArray(value) &&
    value.length === 6 &&
    value.every((n) => Number.isInteger(n) && n >= 24 && n <= 96)
  )
    return;
  if (rule.type === 'catalog' && typeof value === 'string' && value.length <= 120) return;
  if (
    rule.type === 'pattern' &&
    object(value) &&
    ['strum', 'pick'].includes(value.kind) &&
    typeof value.id === 'string' &&
    value.id.length <= 120 &&
    Object.keys(value).every((k) => ['kind', 'id'].includes(k))
  )
    return;
  if (rule.type === 'samples') {
    object(value);
    if (
      Object.entries(value).every(
        ([k, v]) =>
          ['acoustic', 'nylon', 'electric', 'bass'].includes(k) &&
          typeof v === 'string' &&
          /^[\w-]{1,80}$/.test(v),
      )
    )
      return;
  }
  if (rule.type === 'fx') {
    object(value);
    for (const [key, entry] of Object.entries(value)) {
      if (!Object.hasOwn(effects, key)) throw Error(`Efeito desconhecido: ${key}`);
      if (key === 'master') validateValue(effects.master, entry, 'fx.master');
      else {
        object(entry);
        for (const [field, v] of Object.entries(entry)) {
          if (!Object.hasOwn(effects[key], field))
            throw Error(`Parâmetro desconhecido: fx.${key}.${field}`);
          validateValue(effects[key][field], v, `fx.${key}.${field}`);
        }
      }
    }
    return;
  }
  throw Error(`Valor inválido para ${name}. Confira as opções do instrumento.`);
}
export function validateSettings(values) {
  object(values);
  if (!Object.keys(values).length) throw Error('Informe pelo menos um ajuste.');
  for (const [key, value] of Object.entries(values)) {
    if (!Object.hasOwn(settings, key)) throw Error(`Ajuste não disponível: ${key}`);
    validateValue(settings[key], value, key);
  }
  return values;
}
export function keyCode(value) {
  if (typeof value !== 'string') throw Error('Tecla inválida.');
  if (/^[a-z]$/i.test(value)) return 'Key' + value.toUpperCase();
  if (/^\d$/.test(value)) return 'Digit' + value;
  const code =
    { '.': 'Period', '/': 'Slash', ';': 'Semicolon', ',': 'Comma', ' ': 'Space', '~': 'Backquote' }[
      value
    ] || value;
  if (
    !/^(Key[A-Z]|Digit[0-9]|Period|Slash|Semicolon|Comma|Space|Backquote|Tab|Escape|Enter|Backspace|CapsLock|ShiftLeft|ShiftRight|ArrowUp|ArrowDown|ArrowLeft|ArrowRight|Minus|Equal|BracketLeft|BracketRight|Backslash|F[1-9]|F1[0-2])$/.test(
      code,
    )
  )
    throw Error(`Código de tecla inválido: ${value}`);
  return code;
}
