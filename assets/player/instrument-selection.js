import { parsePianoScore, PIANO_MIN, PIANO_MAX } from '../piano/score.js';

const names = {
  acoustic: 'Violão aço',
  nylon: 'Clássico',
  electric: 'Guitarra',
  bass: 'Baixo',
  piano: 'Piano',
};
export function instrumentSelection(value = {}) {
  const type = value.type || 'acoustic';
  return {
    ...value,
    type,
    label: names[type] || type,
    key: [type, value.variant || '', value.bankKey || ''].join(':'),
  };
}

function pianoProjection(source) {
  const tracks =
    source.version === 2
      ? source.tracks.filter((track) => source.notes.some((note) => note.trackId === track.id))
      : [{ id: 'guitar', name: 'Música', volume: 1, pan: 0 }];
  const notes = [],
    linked = new Map();
  for (const [index, note] of source.notes.entries()) {
    const previous = note.techniques?.tieFrom && linked.get(note.linkFrom);
    if (previous && previous.pitch === note.pitch && previous.end === note.tick) {
      previous.end = previous.keyEnd = note.end;
      linked.set(note.id, previous);
      continue;
    }
    const mapped = {
      id: note.id || `selected-piano-${index}`,
      pitch: note.pitch ?? source.tuning[note.string] + source.capo + note.fret,
      tick: note.tick,
      keyEnd: note.end,
      end: note.end,
      velocity: note.velocity ?? 0.8,
      trackId: note.trackId || 'guitar',
      channel: 0,
    };
    notes.push(mapped);
    if (note.id) linked.set(note.id, mapped);
  }
  const result = parsePianoScore({
    format: 'myguitar-piano',
    version: 1,
    title: source.title,
    ticksPerQuarter: source.ticksPerQuarter,
    duration: source.duration,
    tempos: source.tempos,
    meter: source.meter,
    meters:
      source.version === 2
        ? source.measures
            .filter((m, i, all) => !i || m.meter.join('/') !== all[i - 1].meter.join('/'))
            .map((m) => ({ tick: m.start, meter: m.meter }))
        : [{ tick: 0, meter: source.meter }],
    tracks: tracks.map((track) => ({ ...track, channels: [0] })),
    notes,
    sections: source.sections,
    controls: [],
    ...(source.version === 2 ? { swing: source.swing, fermatas: source.fermatas } : {}),
  });
  // Retain the exact expanded map, including pickups/repeats/free measures.
  if (source.version === 2) result.measures = structuredClone(source.measures);
  result.artist = source.artist;
  return result;
}

// No transposition, omitted notes, guessed frets, or silent fallback timbre.
export function resolveInstrumentScore(source, value) {
  const instrument = instrumentSelection(value);
  const reject = (reason) => ({
    available: false,
    hasTablature: false,
    instrument,
    score: null,
    reason,
  });
  if (!source) return reject('');
  if (!source.notes.length && (instrument.type === 'piano' || !source.percussion?.length))
    return reject('Esta música não contém notas executáveis para o instrumento selecionado.');
  if (instrument.type === 'piano') {
    if (
      source.notes.some((note) => {
        const pitch = note.pitch ?? source.tuning[note.string] + source.capo + note.fret;
        return !Number.isInteger(pitch) || pitch < PIANO_MIN || pitch > PIANO_MAX;
      })
    )
      return reject(
        'A música contém notas fora da extensão do piano (Lá 0–Dó 8). Escolha outra música.',
      );
    if (source.kind !== 'piano' && source.percussion?.length)
      return reject(
        'Esta música contém percussão que não pode ser executada pelo piano. Escolha outra música.',
      );
    if (
      source.kind !== 'piano' &&
      source.notes.some(
        (note) =>
          note.techniques?.bend?.some((point) => point.semitones !== 0) ||
          note.techniques?.slide ||
          note.techniques?.vibrato,
      )
    )
      return reject(
        'Esta música usa variações contínuas de altura que o piano não executa. Escolha outra música.',
      );
    return {
      available: true,
      hasTablature: false,
      instrument,
      score: source.kind === 'piano' ? source : pianoProjection(source),
      reason: '',
    };
  }
  if (!['acoustic', 'nylon', 'electric', 'bass'].includes(instrument.type))
    return reject('Não há reprodução disponível para este instrumento.');
  if (source.kind === 'piano')
    return reject(
      `Esta música de piano não tem tablatura de cordas e casas para ${instrument.label}. Escolha outra música.`,
    );
  const instruments =
    source.version === 2
      ? source.instruments.filter((item) =>
          source.tracks.some(
            (track) =>
              track.instrumentId === item.id &&
              source.notes.some((note) => note.trackId === track.id),
          ),
        )
      : [{ tuning: source.tuning }];
  const compatible =
    (!instruments.length && !!source.percussion?.length) ||
    instruments.some((item) =>
      instrument.type === 'bass'
        ? item.type === 'bass'
        : item.type !== 'bass' && item.tuning.length,
    );
  if (!compatible)
    return reject(
      `A tablatura desta música não tem parte para ${instrument.label}. Escolha outra música.`,
    );
  const score =
    source.version === 2
      ? {
          ...source,
          instruments: source.instruments.map((item) =>
            item.type === 'percussion' ? item : { ...item, type: instrument.type },
          ),
        }
      : source;
  return { available: true, hasTablature: !!source.notes.length, instrument, score, reason: '' };
}

// An opt-in layer over the existing transports. Source notation is immutable;
// switching a compatible output retains the timeline/options, not two players.
export function createSelectedInstrumentTransport(args, create) {
  let source = null,
    selection = instrumentSelection(args.getInstrumentSelection()),
    held = null;
  let resolved = resolveInstrumentScore(source, selection);
  const base = create({
    ...args,
    getInstrumentSelection: undefined,
    onState: () => args.onState?.(state()),
    onFrame: (frame) => {
      if (resolved.available) args.onFrame?.(frame);
    },
  });
  const state = () => ({
    ...base.state(),
    ...(!source ? { status: 'empty', position: 0, title: undefined } : {}),
    ...(source && !resolved.available ? { status: 'unavailable', title: undefined } : {}),
    availability: {
      available: resolved.available,
      hasTablature: resolved.hasTablature,
      instrument: resolved.instrument,
      reason: resolved.reason,
    },
  });
  function select(value = args.getInstrumentSelection()) {
    const next = instrumentSelection(value);
    if (next.key === selection.key) return false;
    if (!source) {
      selection = next;
      resolved = resolveInstrumentScore(null, next);
      return true;
    }
    const wasAvailable = resolved.available;
    const before = wasAvailable ? base.state() : held;
    // locate()/pause() saves the audible tick before discarding scheduled voices.
    base.pause();
    if (wasAvailable) held = { ...(base.checkpoint?.() || base.state()), status: before.status };
    selection = next;
    resolved = resolveInstrumentScore(source, next);
    if (resolved.available) {
      const saved = held;
      base.load(resolved.score);
      if (saved) {
        base.configure(saved.options);
        base.setSpeedMultiplier(saved.speedMultiplier || 1);
        if (base.restoreCursor) base.restoreCursor(saved);
        else base.seek(saved.position);
      }
      // A previously incompatible selection resumes only on a new Play gesture.
      if (wasAvailable && ['playing', 'loading'].includes(before.status))
        void base.play({ countIn: false });
    } else {
      args.onFrame?.({ position: held?.position || 0, active: [], counting: false });
      args.onState?.(state());
    }
    return true;
  }
  return {
    state,
    checkpoint: () => base.checkpoint?.() || base.state(),
    restoreCursor: (cursor) => {
      if (resolved.available) base.restoreCursor?.(cursor);
    },
    availability: () => resolved,
    getScore: () => resolved.score,
    unload() {
      source = null;
      held = null;
      resolved = resolveInstrumentScore(null, selection);
      base.pause();
      args.onFrame?.({ position: 0, active: [], counting: false });
      args.onState?.(state());
    },
    selectInstrument: select,
    load(next) {
      base.pause();
      source = next;
      held = null;
      selection = instrumentSelection(args.getInstrumentSelection());
      resolved = resolveInstrumentScore(source, selection);
      if (resolved.available) base.load(resolved.score);
      else args.onState?.(state());
    },
    play(options) {
      select();
      if (!resolved.available) {
        args.onError?.(Error(resolved.reason || 'Escolha uma música para este instrumento.'));
        return Promise.resolve();
      }
      return base.play(options);
    },
    pause: () => base.pause(),
    seek: (tick) => {
      if (resolved.available) base.seek(tick);
    },
    configure: (values) => (resolved.available ? base.configure(values) : false),
    setSpeedMultiplier: (value) => {
      if (resolved.available) base.setSpeedMultiplier(value);
    },
    captureStream: () => (resolved.available ? base.captureStream() : null),
    diagnostics: () => base.diagnostics(),
    destroy: () => base.destroy(),
  };
}
