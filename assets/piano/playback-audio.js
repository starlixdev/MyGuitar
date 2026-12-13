import { getPianoAudio, PIANO_MIN, PIANO_MAX } from './audio.js';
import { getPianoPreferences } from './preferences.js';

// The transport and the manual keyboard share samples/context, but own different
// voices. All score notes pass through these track buses before the piano mix.
export function createPianoPlaybackAudio(
  engine,
  { getInstrument = () => getPianoAudio(engine) } = {},
) {
  let instrument = null,
    context = null,
    master = null,
    score = null,
    levels = {},
    preparation = null,
    generation = 0,
    destroyed = false;
  const buses = new Map(),
    voices = new Map(),
    counts = { attacks: 0, releases: 0, stops: 0, prepared: 0 };
  const aborted = () => new DOMException('Preparação do piano cancelada.', 'AbortError');

  function setup() {
    if (destroyed) throw Error('A reprodução do piano foi encerrada.');
    if (master) return;
    instrument = getInstrument();
    context = engine.context();
    if (!context) throw Error('Web Audio não está disponível neste navegador.');
    master = context.createGain();
    master.gain.value = 1;
    master.connect(instrument.outputFor('automatic'));
  }

  function bus(id) {
    if (buses.has(id)) return buses.get(id);
    const gain = context.createGain(),
      pan = context.createStereoPanner();
    gain.gain.value = 0;
    gain.connect(pan).connect(master);
    const value = { gain, pan, initialized: false };
    buses.set(id, value);
    return value;
  }

  function mix(values = levels) {
    levels = structuredClone(values || {});
    if (!master || !score) return;
    const anySolo = score.tracks.some((track) => (levels[track.id]?.solo ?? track.solo) === true);
    for (const track of score.tracks) {
      const setting = {
          volume: 1,
          pan: 0,
          muted: false,
          solo: false,
          ...track,
          ...levels[track.id],
        },
        out = bus(track.id),
        volume = setting.muted || (anySolo && !setting.solo) ? 0 : setting.volume;
      if (!out.initialized) {
        out.gain.gain.setValueAtTime(volume, context.currentTime);
        out.pan.pan.setValueAtTime(setting.pan, context.currentTime);
        out.initialized = true;
      } else {
        out.gain.gain.setTargetAtTime(volume, context.currentTime, 0.01);
        out.pan.pan.setTargetAtTime(setting.pan, context.currentTime, 0.01);
      }
    }
  }

  async function prepare(next) {
    setup();
    preparation?.abort();
    const controller = new AbortController(),
      token = ++generation;
    preparation = controller;
    score = next;
    const pitches = [...new Set(next.notes.map((note) => note.pitch))];
    if (
      pitches.some((pitch) => !Number.isInteger(pitch) || pitch < PIANO_MIN || pitch > PIANO_MAX)
    ) {
      preparation = null;
      throw Error(
        'Esta música contém notas fora de Lá 0–Dó 8 (MIDI 21–108). Nenhuma altura será omitida ou deslocada; escolha uma parte compatível.',
      );
    }
    try {
      // ensureAudioReady authorizes/resumes the shared engine, but its state may
      // settle on the next task. FM has no decoding await to hide that race.
      if (context.state === 'suspended' && !context.startRendering) await context.resume();
      if (controller.signal.aborted || token !== generation || destroyed) throw aborted();
      await instrument.prepare(pitches, { signal: controller.signal });
      if (controller.signal.aborted || token !== generation || destroyed) throw aborted();
      counts.prepared = pitches.length;
      mix();
    } finally {
      if (preparation === controller) preparation = null;
    }
  }

  function start(note, at, { position = note.tick, map } = {}) {
    setup();
    if (!score || !map) throw Error('Abra a música e prepare o piano antes de reproduzir.');
    if (!getPianoPreferences(engine).accepts(note, score)) return;
    const origin = Math.max(note.tick, position),
      keyEnd = Math.max(origin, Math.min(note.end, note.keyEnd ?? note.end)),
      soundDuration = Math.max(0, map.seconds(note.end) - map.seconds(origin)),
      keyDuration = Math.max(0, Math.min(soundDuration, map.seconds(keyEnd) - map.seconds(origin))),
      out = bus(note.trackId),
      voice = instrument.schedule(note.pitch, note.velocity ?? 0.8, {
        when: at,
        keyDuration,
        soundDuration,
        group: 'automatic',
        destination: out.gain,
      });
    if (!voice)
      throw Error('O navegador suspendeu o áudio do piano. Toque em Reproduzir para retomar.');
    voices.set(note.id, { voice, noteId: note.id, pitch: note.pitch, trackId: note.trackId });
    voice.source.addEventListener?.(
      'ended',
      () => {
        if (voices.get(note.id)?.voice === voice) voices.delete(note.id);
      },
      { once: true },
    );
    counts.attacks++;
  }

  function release(id, at) {
    const item = voices.get(id);
    if (!item) return;
    // schedule() already owns the exact envelope, including pedal duration and
    // its short release tail. The scheduler sends this event ahead of time;
    // releasing "now" here would cut every note before its musical end.
    item.offAt = at;
    counts.releases++;
  }

  function stop() {
    generation++;
    preparation?.abort();
    preparation = null;
    instrument?.stop('automatic');
    voices.clear();
    counts.stops++;
  }

  return {
    prepare,
    start,
    release,
    mix,
    stop,
    percuss() {
      throw Error('Uma pista de percussão não pode ser executada como notas de piano.');
    },
    captureStream() {
      setup();
      return instrument.captureStream('automatic');
    },
    diagnostics() {
      return {
        ...counts,
        loading: preparation !== null,
        voices: [...voices.values()].map(({ voice, ...item }) => ({
          ...item,
          when: voice.when,
          keyEnd: voice.keyEnd,
          end: voice.end,
        })),
      };
    },
    destroy() {
      stop();
      destroyed = true;
      for (const out of buses.values()) {
        out.gain.disconnect();
        out.pan.disconnect();
      }
      buses.clear();
      master?.disconnect();
    },
  };
}
