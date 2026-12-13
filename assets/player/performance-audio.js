// Independent per-note nodes using the captured engine's decoded sample banks.
// Manual strings are never stopped by this mixer. Percussion is explicitly modeled.
export function pitchAt(note, tick) {
  const technique = note.techniques || {},
    offset = Math.max(0, tick - note.tick);
  let pitch = note.pitch - (technique.bend?.[0]?.semitones || 0);
  if (technique.slide) {
    const slide = technique.slide;
    pitch +=
      (slide.toFret - note.fret) *
      Math.max(0, Math.min(1, (offset - (slide.offset || 0)) / slide.duration));
  }
  const points = technique.bend;
  if (points?.length) {
    let index = 0;
    while (index + 1 < points.length && points[index + 1].offset <= offset) index++;
    const a = points[index],
      b = points[index + 1];
    pitch += b
      ? a.semitones +
        (b.semitones - a.semitones) *
          Math.max(0, Math.min(1, (offset - a.offset) / (b.offset - a.offset)))
      : a.semitones;
  }
  return pitch;
}
export function createPerformanceAudio(engine) {
  let context = null,
    master = null,
    score = null,
    capture = null;
  const bankKeys = new Map(),
    buses = new Map(),
    voices = new Map(),
    strings = new Map(),
    banks = new Map(),
    owned = new Set();
  let levels = {};
  const diagnostics = { attacks: 0, legatos: 0, percussion: 0, stops: 0 };
  function setup() {
    if (context) return;
    context = engine.context();
    master = context.createGain();
    master.gain.value = 0.7;
    master.connect(engine.auxBus?.() || context.destination);
  }
  function bus(id) {
    if (buses.has(id)) return buses.get(id);
    const gain = context.createGain(),
      pan = context.createStereoPanner();
    gain.connect(pan).connect(master);
    gain.gain.value = 0;
    const value = { gain, pan, initialized: false };
    buses.set(id, value);
    return value;
  }
  function mix(values = levels) {
    levels = values;
    const anySolo = score?.tracks.some((t) => (values[t.id]?.solo ?? t.solo) === true);
    for (const track of score?.tracks || []) {
      const setting = {
          volume: track.volume,
          pan: track.pan,
          muted: track.muted,
          solo: track.solo,
          ...values[track.id],
        },
        out = bus(track.id);
      const volume = setting.muted || (anySolo && !setting.solo) ? 0 : setting.volume;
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
    score = next;
    for (const instrument of score.instruments) {
      if (instrument.type === 'percussion') continue;
      const bankKey = engine.bankKey(instrument.type);
      if (banks.has(instrument.type) && bankKeys.get(instrument.type) === bankKey) continue;
      engine.load?.(instrument.type, bankKey);
      const deadline = performance.now() + 15000;
      let bank;
      while (performance.now() < deadline) {
        bank = engine.bankOf?.({ instrument: instrument.type });
        if (bank?.available) break;
        await new Promise((r) => setTimeout(r, 40));
      }
      if (!bank?.available)
        throw Error(
          `O banco ${instrument.name} não ficou disponível. Não será substituído silenciosamente por outro timbre.`,
        );
      banks.set(instrument.type, bank);
      bankKeys.set(instrument.type, bankKey);
    }
    mix();
  }
  function remove(voice) {
    for (const [id, item] of voices) if (item === voice) voices.delete(id);
    if (strings.get(voice.key) === voice) strings.delete(voice.key);
    voice.source.disconnect();
    voice.gain.disconnect();
    voice.filter.disconnect();
    for (const node of voice.modulators || []) {
      try {
        node.stop?.();
      } catch {}
      node.disconnect();
    }
    owned.delete(voice.source);
  }
  function release(id, at, force = false) {
    const voice = voices.get(id);
    if (!voice || (!force && voice.current !== id)) return;
    voice.gain.gain.cancelScheduledValues(at);
    voice.gain.gain.setTargetAtTime(0.00001, at, 0.002);
    try {
      voice.source.stop(at + 0.016);
    } catch {}
    diagnostics.stops++;
  }
  function automate(voice, note, at, position, map) {
    const end = note.end;
    const atTick = (tick) => at + map.seconds(tick) - map.seconds(position);
    const detune = voice.source.detune;
    detune.cancelScheduledValues(at);
    detune.setValueAtTime((pitchAt(note, position) - voice.rootPitch) * 100, at);
    const knots = new Set([position, end]);
    for (const point of note.techniques?.bend || [])
      if (note.tick + point.offset > position && note.tick + point.offset < end)
        knots.add(note.tick + point.offset);
    const slide = note.techniques?.slide;
    if (slide)
      for (const tick of [
        note.tick + (slide.offset || 0),
        note.tick + (slide.offset || 0) + slide.duration,
      ])
        if (tick > position && tick < end) knots.add(tick);
    // Sample curves in musical time, so tempo ramps, fermatas and swing also affect bends.
    const duration = map.seconds(end) - map.seconds(position),
      steps = Math.max(1, Math.min(1024, Math.ceil(duration / 0.015)));
    for (let i = 1; i < steps; i++)
      knots.add(map.tick(map.seconds(position) + (duration * i) / steps));
    for (const tick of [...knots].sort((a, b) => a - b))
      if (tick > position)
        detune.linearRampToValueAtTime((pitchAt(note, tick) - voice.rootPitch) * 100, atTick(tick));
    const vibrato = note.techniques?.vibrato;
    if (vibrato) {
      const oscillator = context.createOscillator(),
        depth = context.createGain(),
        start = Math.max(at, atTick(note.tick + (vibrato.delay || 0)));
      oscillator.frequency.value = vibrato.rate;
      depth.gain.value = vibrato.depth;
      oscillator.connect(depth).connect(detune);
      oscillator.start(start);
      oscillator.stop(Math.max(start + 0.001, atTick(end) + 0.01));
      voice.modulators.push(oscillator, depth);
    }
  }
  function start(note, at, { position = note.tick, map } = {}) {
    const track = score.tracks.find((t) => t.id === note.trackId),
      instrument = score.instruments.find((i) => i.id === track.instrumentId),
      key = `${note.trackId}:${note.string}`;
    const previous = note.linkFrom ? voices.get(note.linkFrom) : null;
    if (previous && position === note.tick && previous.key === key) {
      previous.current = note.id;
      voices.set(note.id, previous);
      for (const node of previous.modulators) {
        try {
          node.stop?.(at);
        } catch {}
      }
      previous.modulators = [];
      automate(previous, note, at, position, map);
      if (!note.techniques.tieFrom)
        previous.gain.gain.setTargetAtTime(previous.level * 0.88, at, 0.004);
      diagnostics.legatos++;
      return;
    }
    const old = strings.get(key);
    if (old) release(old.current, at, true);
    const bank = banks.get(instrument.type),
      pitch = pitchAt(note, position),
      sample = bank?.pick(Math.round(pitch), Math.min(5, note.string), note.velocity, 0);
    if (!sample?.take?.buffer)
      throw Error(
        `Sem amostra para ${instrument.name}, nota ${pitch.toFixed(2)}. Reprodução interrompida.`,
      );
    const source = context.createBufferSource(),
      gain = context.createGain(),
      filter = context.createBiquadFilter();
    source.buffer = sample.take.buffer;
    const rootPitch = sample.zoneMidi;
    source.playbackRate.value = 1;
    source.detune.setValueAtTime((pitch - rootPitch) * 100, at);
    if (sample.take.loop) {
      source.loop = true;
      source.loopStart = sample.take.loop.start;
      source.loopEnd = sample.take.loop.end;
    }
    const technique = note.techniques || {},
      resume = position > note.tick;
    const level =
      Math.min(1.2, sample.norm ?? 1) *
      note.velocity *
      0.55 *
      (technique.tap ? 0.7 : 1) *
      (technique.harmonic ? 0.65 : 1);
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(
      technique.palmMute
        ? Math.min(2600, 440 * 2 ** ((pitch - 69) / 12) * 4)
        : technique.harmonic
          ? 440 * 2 ** ((pitch - 69) / 12) * 2.4
          : 16000,
      at,
    );
    gain.gain.setValueAtTime(0.00001, at);
    gain.gain.exponentialRampToValueAtTime(
      Math.max(0.00002, level),
      at + (resume || technique.legato || technique.tap ? 0.009 : 0.002),
    );
    if (technique.palmMute || technique.dead) {
      gain.gain.setTargetAtTime(0.00001, at + 0.015, technique.dead ? 0.008 : 0.055);
    }
    source.connect(filter).connect(gain).connect(bus(note.trackId).gain);
    const voice = { source, gain, filter, rootPitch, key, current: note.id, level, modulators: [] };
    voices.set(note.id, voice);
    strings.set(key, voice);
    owned.add(source);
    source.onended = () => remove(voice);
    automate(voice, note, at, position, map);
    // A seek rebuilds the current pitch and a soft attack; phase of an old sample is not claimed.
    source.start(
      at,
      Math.min(Math.max(0, sample.take.offset || 0), source.buffer.duration - 0.001),
    );
    diagnostics.attacks++;
    if (technique.dead)
      percuss(
        { ...note, stroke: 'muted-strum', muteStrings: [], velocity: note.velocity * 0.45 },
        at,
      );
  }
  function percuss(event, at) {
    const track = score.tracks.find((t) => t.id === event.trackId),
      instrument = score.instruments.find((i) => i.id === track.instrumentId);
    for (const string of event.muteStrings || []) {
      const voice = strings.get(`${event.trackId}:${instrument.tuning.length - string}`);
      if (voice) release(voice.current, at, true);
    }
    const config = {
      body: [100, 0.18, 900],
      thumb: [190, 0.09, 1700],
      slap: [340, 0.07, 2600],
      'muted-strum': [160, 0.055, 1100],
      kick: [60, 0.3, 180],
      snare: [180, 0.16, 3500],
      hat: [6000, 0.065, 8000],
    }[event.stroke];
    const duration = config[1],
      buffer = context.createBuffer(
        1,
        Math.ceil(context.sampleRate * duration),
        context.sampleRate,
      ),
      samples = buffer.getChannelData(0);
    let seed = 12345;
    for (let i = 0; i < samples.length; i++) {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      const t = i / context.sampleRate,
        noise = seed / 2 ** 31 - 1,
        tone = Math.sin(
          2 * Math.PI * config[0] * t * (event.stroke === 'kick' ? Math.exp(-t * 4) : 1),
        );
      samples[i] =
        (noise * (event.stroke === 'body' || event.stroke === 'kick' ? 0.18 : 0.7) + tone * 0.4) *
        Math.exp((-t / duration) * 7);
    }
    const source = context.createBufferSource(),
      gain = context.createGain(),
      filter = context.createBiquadFilter();
    source.buffer = buffer;
    filter.type = event.stroke === 'hat' ? 'highpass' : 'lowpass';
    filter.frequency.value = config[2];
    gain.gain.value = event.velocity * 0.7;
    source.connect(filter).connect(gain).connect(bus(event.trackId).gain);
    source.start(at);
    owned.add(source);
    source.onended = () => {
      owned.delete(source);
      source.disconnect();
      gain.disconnect();
      filter.disconnect();
    };
    diagnostics.percussion++;
  }
  function stop() {
    for (const source of owned) {
      try {
        source.stop();
      } catch {}
    }
    voices.clear();
    strings.clear();
    owned.clear();
  }
  return {
    prepare,
    start,
    release,
    percuss,
    mix,
    stop,
    diagnostics: () => ({ ...diagnostics }),
    captureStream() {
      setup();
      if (!context.createMediaStreamDestination) return null;
      if (!capture) {
        capture = context.createMediaStreamDestination();
        master.connect(capture);
      }
      return capture.stream;
    },
    destroy() {
      stop();
      for (const out of buses.values()) {
        out.gain.disconnect();
        out.pan.disconnect();
      }
      buses.clear();
      master?.disconnect();
    },
  };
}
