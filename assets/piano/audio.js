// Salamander samples are attributed separately in /piano/ATTRIBUTION.txt.
// The shared AudioContext/mix bus is retained; manual and score voices have owners.
import { getPianoPreferences } from './preferences.js';
export const PIANO_MIN = 21;
export const PIANO_MAX = 108;
export const SAMPLE_PITCHES = Array.from({ length: 21 }, (_, i) => 36 + i * 3);
export const sampleName = (midi) =>
  ['C', 'Cs', 'D', 'Ds', 'E', 'F', 'Fs', 'G', 'Gs', 'A', 'As', 'B'][midi % 12] +
  (Math.floor(midi / 12) - 1);
export const sampleFor = (midi) =>
  SAMPLE_PITCHES.reduce((a, b) => (Math.abs(b - midi) < Math.abs(a - midi) ? b : a));

const checkPitch = (midi) => {
  if (!Number.isInteger(midi) || midi < PIANO_MIN || midi > PIANO_MAX)
    throw Error('O piano suporta Lá 0 a Dó 8 (MIDI 21–108). A altura não será deslocada.');
};
const abortError = () => new DOMException('Preparação do piano cancelada.', 'AbortError');
const instruments = new WeakMap();
export function getPianoAudio(engine) {
  if (!instruments.has(engine)) instruments.set(engine, createPianoAudio(engine));
  return instruments.get(engine);
}

export function createPianoAudio(engine) {
  let context,
    output,
    volume = 0.65,
    sustain = false,
    destroyed = false;
  const buffers = new Map(),
    encoded = new Map(),
    fetching = new Map(),
    loading = new Map(),
    voices = new Set(),
    buses = new Map(),
    captures = new Map();
  function setup() {
    if (destroyed) throw Error('O piano foi encerrado.');
    if (context) return;
    context = engine.context();
    if (!context) throw Error('Web Audio não está disponível neste navegador.');
    output = context.createGain();
    output.gain.value = volume;
    output.connect(engine.auxBus?.() || context.destination);
  }
  async function prefetch(midi) {
    checkPitch(midi);
    if (getPianoPreferences(engine).type() === 'electric') return;
    if (destroyed) throw Error('O piano foi encerrado.');
    const pitch = sampleFor(midi);
    if (encoded.has(pitch)) return encoded.get(pitch);
    if (fetching.has(pitch)) return fetching.get(pitch);
    const task = (async () => {
      const response = await fetch(`/MyGuitar/piano/${sampleName(pitch)}.mp3`, {
        signal: AbortSignal.timeout(20000),
      });
      if (!response.ok) throw Error('Não foi possível carregar o som do piano.');
      const data = await response.arrayBuffer();
      if (!destroyed) encoded.set(pitch, data);
      return data;
    })().finally(() => fetching.delete(pitch));
    fetching.set(pitch, task);
    return task;
  }
  async function load(midi) {
    checkPitch(midi);
    setup();
    if (getPianoPreferences(engine).type() === 'electric') return;
    const pitch = sampleFor(midi);
    if (buffers.has(pitch)) return buffers.get(pitch);
    if (loading.has(pitch)) return loading.get(pitch);
    const task = (async () => {
      const decoded = await context.decodeAudioData((await prefetch(midi)).slice(0));
      if (!destroyed) buffers.set(pitch, decoded);
      return decoded;
    })().finally(() => loading.delete(pitch));
    loading.set(pitch, task);
    return task;
  }
  async function prepare(pitches, { signal, onProgress = () => {} } = {}) {
    if (signal?.aborted) throw abortError();
    const queue = [
      ...new Set(
        Array.from(pitches, (value) => {
          checkPitch(value);
          return sampleFor(value);
        }),
      ),
    ];
    const total = queue.length;
    let completed = 0;
    onProgress({ completed, total });
    const task = Promise.all(
      Array.from({ length: Math.min(3, total) }, async () => {
        while (queue.length) {
          if (signal?.aborted) throw abortError();
          await load(queue.shift());
          if (signal?.aborted) throw abortError();
          onProgress({ completed: ++completed, total });
        }
      }),
    );
    if (!signal) return task;
    return new Promise((resolve, reject) => {
      const cancel = () => reject(abortError());
      signal.addEventListener('abort', cancel, { once: true });
      task.then(resolve, reject).finally(() => signal.removeEventListener('abort', cancel));
      if (signal.aborted) cancel();
    });
  }
  function outputFor(group = 'automatic') {
    setup();
    if (!buses.has(group)) {
      const bus = context.createGain();
      bus.connect(output);
      buses.set(group, bus);
    }
    return buses.get(group);
  }
  function release(voice, immediate = false) {
    if (!voices.has(voice) || voice.releasing) return;
    voice.held = false;
    // A held manual pedal must never extend notes read from a score.
    if (voice.group === 'manual' && sustain && !immediate) return;
    voice.releasing = true;
    const now = context.currentTime;
    if (voice.when > now) {
      voice.gain.gain.cancelScheduledValues(now);
      voice.gain.gain.setValueAtTime(0, now);
      voice.source.stop(now);
      return;
    }
    voice.gain.gain.cancelAndHoldAtTime(now);
    voice.gain.gain.linearRampToValueAtTime(0, now + (immediate ? 0.015 : 0.18));
    voice.source.stop(now + (immediate ? 0.02 : 0.19));
  }
  function createVoice(midi, velocity, when, group, destination) {
    checkPitch(midi);
    setup();
    const buffer = buffers.get(sampleFor(midi));
    const type = getPianoPreferences(engine).type();
    // OfflineAudioContext is allowed for deterministic rendering/PCM verification.
    if (
      (!buffer && type !== 'electric') ||
      (context.state !== 'running' && !context.startRendering)
    )
      return null;
    if (!Number.isFinite(when) || when < 0 || !Number.isFinite(velocity))
      throw Error('Instante ou intensidade inválida para o piano.');
    if (voices.size >= 128) {
      const all = [...voices];
      const oldest =
        all.find((v) => !v.held) ||
        all.find((v) => v.group === group) ||
        all.find((v) => v.group !== 'manual') ||
        all[0];
      oldest.source.stop();
      voices.delete(oldest);
    }
    const source = type === 'electric' ? context.createOscillator() : context.createBufferSource(),
      gain = context.createGain(),
      start = Math.max(context.currentTime, when),
      level =
        Math.max(0, Math.min(1, velocity)) *
        (type === 'electric' ? 0.23 : type === 'soft' ? 0.52 : 0.65);
    let modulator, modulation, filter;
    if (type === 'electric') {
      const frequency = 440 * 2 ** ((midi - 69) / 12);
      source.frequency.value = frequency;
      modulator = context.createOscillator();
      modulation = context.createGain();
      modulator.frequency.value = frequency * 2;
      modulation.gain.setValueAtTime(frequency * (0.5 + velocity * 1.8), start);
      modulation.gain.exponentialRampToValueAtTime(frequency * 0.02, start + 1.4);
      modulator.connect(modulation).connect(source.frequency);
      modulator.start(start);
    } else {
      source.buffer = buffer;
      source.playbackRate.value = 2 ** ((midi - sampleFor(midi)) / 12);
    }
    gain.gain.setValueAtTime(0, start);
    gain.gain.linearRampToValueAtTime(level, start + (type === 'soft' ? 0.016 : 0.004));
    if (type === 'soft') {
      filter = context.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 2100;
      source.connect(filter).connect(gain);
    } else source.connect(gain);
    gain.connect(destination || outputFor(group));
    const voice = {
      source,
      gain,
      midi,
      group,
      type,
      when: start,
      level,
      held: true,
      releasing: false,
    };
    voices.add(voice);
    source.onended = () => {
      voices.delete(voice);
      source.disconnect();
      gain.disconnect();
      if (modulator) {
        modulator.stop();
        modulator.disconnect();
        modulation.disconnect();
      }
      filter?.disconnect();
    };
    source.start(start);
    return voice;
  }
  function stop(group) {
    if (group === undefined || group === 'manual') sustain = false;
    for (const voice of voices)
      if (group === undefined || voice.group === group) release(voice, true);
  }
  return {
    load,
    prefetch,
    prepare,
    attack(midi, velocity = 0.8) {
      setup();
      return createVoice(midi, velocity, context.currentTime, 'manual');
    },
    schedule(
      midi,
      velocity = 0.8,
      {
        when = context?.currentTime ?? 0,
        keyDuration,
        soundDuration = keyDuration,
        group = 'automatic',
        destination,
      } = {},
    ) {
      if (
        !Number.isFinite(keyDuration) ||
        keyDuration < 0 ||
        !Number.isFinite(soundDuration) ||
        soundDuration < keyDuration
      )
        throw Error('A duração sonora deve incluir a duração da tecla.');
      const voice = createVoice(midi, velocity, when, group, destination);
      if (!voice) return null;
      const end = voice.when + Math.max(0.004, soundDuration);
      voice.keyEnd = voice.when + keyDuration;
      voice.end = end;
      voice.gain.gain.setValueAtTime(voice.level, end);
      voice.gain.gain.linearRampToValueAtTime(0, end + 0.18);
      voice.source.stop(end + 0.19);
      return voice;
    },
    release,
    setSustain(value) {
      sustain = Boolean(value);
      if (!sustain)
        for (const voice of voices) if (voice.group === 'manual' && !voice.held) release(voice);
    },
    setVolume(value) {
      volume = Math.max(0, Math.min(1, value));
      if (output) output.gain.setTargetAtTime(volume, context.currentTime, 0.01);
      for (const [group, { gain }] of captures)
        if (group !== undefined) gain.gain.setTargetAtTime(volume, context.currentTime, 0.01);
    },
    outputFor,
    stop,
    cancelAhead(at = context?.currentTime ?? 0, group = 'automatic') {
      for (const voice of voices)
        if (voice.group === group && voice.when >= at) release(voice, true);
    },
    captureStream(group) {
      setup();
      if (!captures.has(group)) {
        const destination = context.createMediaStreamDestination(),
          gain = context.createGain();
        gain.gain.value = group === undefined ? 1 : volume;
        (group === undefined ? output : outputFor(group)).connect(gain).connect(destination);
        captures.set(group, { destination, gain });
      }
      return captures.get(group).destination.stream;
    },
    diagnostics() {
      return [...voices].map(({ midi, group, type, when, keyEnd, end, held, releasing }) => ({
        midi,
        group,
        type,
        when,
        keyEnd,
        end,
        held,
        releasing,
      }));
    },
    destroy() {
      stop();
      destroyed = true;
      output?.disconnect();
      for (const bus of buses.values()) bus.disconnect();
      for (const { gain, destination } of captures.values()) {
        gain.disconnect();
        destination.disconnect();
      }
      buffers.clear();
      encoded.clear();
    },
  };
}
