import { createTimeMap } from './score.js';
import { createAdvancedTransport } from './transport-v2.js';
import { parseScoreV2, upgradeV1 } from './score-v2.js';
import { createPianoPlaybackAudio } from '../piano/playback-audio.js';
import { pianoTransportScore } from '../piano/session-score.js';
import { createSelectedInstrumentTransport } from './instrument-selection.js';

// AudioContext owns time. JS only fills a short scheduling horizon and presents it.
function createLegacyTransport({
  engine,
  ensureAudioReady,
  onFrame = () => {},
  onState = () => {},
  onError = () => {},
}) {
  let score = null,
    status = 'empty',
    position = 0,
    generation = 0,
    timer = null,
    frame = null,
    cycles = [],
    nextCycle = null,
    voices = new Set(),
    iteration = 1,
    continuation = null,
    speedMultiplier = 1;
  let options = {
    speed: 1,
    sectionSpeeds: {},
    selectionSpeed: null,
    loop: false,
    selectionOnly: false,
    start: 0,
    end: 0,
    metronome: false,
    countIn: 0,
    trainer: false,
    increment: 0.05,
    every: 2,
    maximum: 1,
  };
  const now = () => engine.currentTime();
  const mapAt = (speed, config = options) =>
    createTimeMap(
      score,
      speed * speedMultiplier,
      config.sectionSpeeds,
      config.selectionSpeed === null
        ? null
        : { start: config.start, end: config.end, speed: config.selectionSpeed },
    );
  function heardTime() {
    const time = now(),
      ctx = engine.context?.(),
      stamp = ctx?.getOutputTimestamp?.();
    if (stamp?.performanceTime > 0)
      return Math.min(
        time,
        Math.max(
          time - 0.5,
          stamp.contextTime + (performance.now() - stamp.performanceTime) / 1000,
        ),
      );
    return time;
  }
  const state = () => ({
    status,
    position,
    iteration: Math.max(1, iteration),
    options: { ...options },
    title: score?.title,
    speedMultiplier,
  });
  const publish = () => onState(state());
  function cancel() {
    generation++;
    clearTimeout(timer);
    cancelAnimationFrame(frame);
    timer = frame = null;
    for (const node of voices) {
      try {
        node.stop();
      } catch {}
    }
    voices.clear();
    engine.cancelAhead?.();
    engine.silenceAll?.(now());
  }
  function locate() {
    if (status !== 'playing') return;
    const time = heardTime();
    const cycle = cycles.find((c) => time < c.endTime) || cycles.at(-1);
    if (!cycle) return;
    position =
      time < cycle.base
        ? cycle.start
        : Math.min(cycle.end, cycle.map.tick(cycle.map.seconds(cycle.start) + time - cycle.base));
    iteration = cycle.iteration;
    return cycle;
  }
  function present() {
    if (status !== 'playing') return;
    const cycle = locate();
    const active =
      cycle && heardTime() >= cycle.base
        ? score.notes.filter((n) => n.tick <= position && n.end > position)
        : [];
    onFrame({
      position,
      active,
      iteration: Math.max(1, iteration),
      speed: (cycle?.speed ?? options.speed) * speedMultiplier,
      counting: !!cycle && heardTime() < cycle.base,
    });
    frame = requestAnimationFrame(present);
  }
  function click(at, accent) {
    const ctx = engine.context(),
      oscillator = ctx.createOscillator(),
      gain = ctx.createGain();
    oscillator.frequency.value = accent ? 1200 : 800;
    gain.gain.setValueAtTime(0.0001, at);
    gain.gain.exponentialRampToValueAtTime(0.06, at + 0.002);
    gain.gain.exponentialRampToValueAtTime(0.0001, at + 0.035);
    oscillator.connect(gain).connect(ctx.destination);
    oscillator.start(at);
    oscillator.stop(at + 0.04);
    voices.add(oscillator);
    oscillator.onended = () => {
      voices.delete(oscillator);
      oscillator.disconnect();
      gain.disconnect();
    };
  }
  function makeCycle(start, base, index, speed) {
    const end = options.loop || options.selectionOnly ? options.end : score.duration,
      map = mapAt(speed),
      offset = map.seconds(start),
      events = [];
    for (const note of score.notes) {
      if (note.tick >= end || note.end <= start) continue;
      const tick = Math.max(start, note.tick),
        finish = Math.min(end, note.end);
      events.push({ type: 'on', at: base + map.seconds(tick) - offset, note });
      events.push({ type: 'off', at: base + map.seconds(finish) - offset, note });
    }
    if (options.metronome) {
      const unit = (score.ticksPerQuarter * 4) / score.meter[1];
      for (let tick = Math.ceil(start / unit) * unit; tick < end; tick += unit)
        events.push({
          type: 'click',
          at: base + map.seconds(tick) - offset,
          accent: Math.round(tick / unit) % score.meter[0] === 0,
        });
    }
    events.sort(
      (a, b) =>
        a.at - b.at ||
        (a.type === 'off' ? 0 : a.type === 'on' ? 1 : 2) -
          (b.type === 'off' ? 0 : b.type === 'on' ? 1 : 2),
    );
    return {
      start,
      end,
      base,
      map,
      speed,
      iteration: index,
      events,
      next: 0,
      endTime: base + map.seconds(end) - offset,
    };
  }
  function tick() {
    if (status !== 'playing') return;
    const time = now(),
      horizon = time + 0.1;
    try {
      while (nextCycle && nextCycle.base <= horizon) {
        cycles.push(nextCycle);
        const current = nextCycle;
        if (options.loop) {
          const nextIndex = current.iteration + 1;
          const speed = options.trainer
            ? Math.min(
                Math.max(options.maximum, options.speed),
                options.speed + Math.floor((nextIndex - 1) / options.every) * options.increment,
              )
            : options.speed;
          nextCycle = makeCycle(options.start, current.endTime, nextIndex, speed);
        } else nextCycle = null;
      }
      for (const cycle of cycles) {
        while (cycle.next < cycle.events.length && cycle.events[cycle.next].at <= horizon) {
          const event = cycle.events[cycle.next++];
          if (time - event.at > 0.15)
            throw Error(
              'Reprodução pausada: o navegador atrasou o áudio. Continue para retomar com precisão.',
            );
          const at = Math.max(time, event.at);
          if (event.type === 'click') click(at, event.accent);
          else if (event.type === 'off')
            engine.damp('score', [event.note.string], 0.004, at, false);
          else
            engine.pluck(event.note.string, event.note.fret, {
              velocity: event.note.velocity,
              when: at,
              fingers: !!event.note.finger,
              finger: event.note.finger,
            });
        }
      }
      // Keep the cycle currently heard, even if the next one is already scheduled.
      while (cycles.length > 1 && cycles[0].endTime < time - 0.5) cycles.shift();
      const last = cycles.at(-1);
      if (!options.loop && last && heardTime() >= last.endTime) {
        position = last.end;
        cancel();
        status = 'ended';
        onFrame({ position, active: [], iteration, speed: options.speed });
        publish();
        return;
      }
      timer = setTimeout(tick, 20);
    } catch (error) {
      pause();
      onError(error);
    }
  }
  async function play({ countIn = true } = {}) {
    if (!score || status === 'playing' || status === 'loading') return;
    if (
      position >= score.duration ||
      ((options.loop || options.selectionOnly) &&
        (position < options.start || position >= options.end))
    ) {
      position = options.loop || options.selectionOnly ? options.start : 0;
      continuation = null;
    }
    const continued = continuation;
    continuation = null;
    cancel();
    const token = generation;
    status = 'loading';
    publish();
    try {
      await ensureAudioReady();
      if (token !== generation) return;
      const start = position,
        speed = continued?.speed ?? options.speed,
        tempo = score.tempos.filter((t) => t.tick <= start).at(-1).bpm;
      const count = countIn ? options.countIn : 0,
        period = (60 / (tempo * speed * speedMultiplier)) * (4 / score.meter[1]);
      const origin = now() + 0.08;
      for (let i = 0; i < count; i++) click(origin + i * period, i % score.meter[0] === 0);
      cycles = [];
      const index = continued?.iteration ?? (options.loop && start > options.start ? 0 : 1);
      nextCycle = makeCycle(start, origin + count * period, index, speed);
      iteration = index;
      status = 'playing';
      publish();
      tick();
      present();
    } catch (error) {
      if (token !== generation) return;
      cancel();
      status = 'paused';
      publish();
      onError(error);
    }
  }
  function pause() {
    const cycle = locate();
    if (cycle) continuation = { iteration: cycle.iteration, speed: cycle.speed };
    cancel();
    if (score) status = 'paused';
    onFrame({ position, active: [], iteration, speed: options.speed });
    publish();
  }
  function seek(tick) {
    const resume = status === 'playing' || status === 'loading';
    pause();
    continuation = null;
    position = Math.max(0, Math.min(score?.duration ?? 0, tick));
    onFrame({ position, active: [], iteration, speed: options.speed });
    publish();
    if (
      resume &&
      position < (score?.duration ?? 0) &&
      (!options.selectionOnly || position < options.end)
    )
      void play({ countIn: false });
  }
  return {
    state,
    checkpoint() {
      const cycle = locate();
      return { ...state(), effectiveSpeed: cycle?.speed ?? continuation?.speed ?? options.speed };
    },
    restoreCursor(cursor) {
      pause();
      position = Math.max(0, Math.min(score?.duration ?? 0, cursor.position));
      iteration =
        Number.isInteger(cursor.iteration) && cursor.iteration >= 0 ? cursor.iteration : 1;
      continuation = { iteration, speed: cursor.effectiveSpeed ?? options.speed };
      onFrame({ position, active: [], iteration, speed: continuation.speed * speedMultiplier });
      publish();
    },
    play,
    pause,
    seek,
    setSpeedMultiplier(value) {
      if (![1, 2].includes(value) || value === speedMultiplier) return;
      const resume = status === 'playing' || status === 'loading';
      const cycle = locate();
      if (cycle) continuation = { iteration: cycle.iteration, speed: cycle.speed };
      cancel();
      speedMultiplier = value;
      if (resume) status = 'paused';
      if (
        resume &&
        position < (score?.duration ?? 0) &&
        (!options.selectionOnly || position < options.end)
      ) {
        // Keep the instrument claimed through a rate change instead of restoring
        // and rebuilding its manual state for a transient pause.
        void play({ countIn: false });
      } else publish();
    },
    load(next) {
      pause();
      continuation = null;
      speedMultiplier = 1;
      score = next;
      position = 0;
      options = {
        ...options,
        start: 0,
        end: next.duration,
        sectionSpeeds: {},
        selectionSpeed: null,
        loop: false,
        selectionOnly: false,
      };
      status = 'ready';
      publish();
    },
    configure(values) {
      const proposed = { ...options, ...values };
      const speeds = [
        proposed.speed,
        proposed.maximum,
        ...Object.values(proposed.sectionSpeeds),
        ...(proposed.selectionSpeed === null ? [] : [proposed.selectionSpeed]),
      ];
      if (
        speeds.some((s) => !Number.isFinite(s) || s < 0.2 || s > 2) ||
        !Number.isFinite(proposed.increment) ||
        proposed.increment < 0.01 ||
        proposed.increment > 0.5 ||
        !Number.isInteger(proposed.every) ||
        proposed.every < 1 ||
        proposed.every > 20 ||
        (score &&
          (!Number.isInteger(proposed.start) ||
            !Number.isInteger(proposed.end) ||
            proposed.start < 0 ||
            proposed.end > score.duration ||
            proposed.end <= proposed.start))
      ) {
        onError(Error('Opções de reprodução inválidas. Confira velocidades e limites do trecho.'));
        return false;
      }
      if (score && proposed.loop) {
        const map = mapAt(
          Math.max(proposed.speed, proposed.trainer ? proposed.maximum : 0),
          proposed,
        );
        if (map.seconds(proposed.end) - map.seconds(proposed.start) < 0.1) {
          onError(
            Error('O loop precisa durar ao menos 0,1 segundo na maior velocidade escolhida.'),
          );
          return false;
        }
      }
      const resume = status === 'playing' || status === 'loading';
      continuation = null;
      locate();
      cancel();
      options = proposed;
      if (score) {
        options.start = Math.max(0, Math.min(score.duration - 1, options.start));
        options.end = Math.max(options.start + 1, Math.min(score.duration, options.end));
        status = 'paused';
      }
      publish();
      if (resume) void play({ countIn: false });
      return true;
    },
    destroy: cancel,
  };
}

export function createTransport(args) {
  if (args.getInstrumentSelection) return createSelectedInstrumentTransport(args, createTransport);
  const legacy = createLegacyTransport(args);
  let advanced = null,
    piano = null,
    current = legacy,
    loaded = null;
  const getAdvanced = () => (advanced ??= createAdvancedTransport(args));
  return {
    state: () => current.state(),
    checkpoint: () => current.checkpoint(),
    restoreCursor: (cursor) => current.restoreCursor(cursor),
    play: (options) => current.play(options),
    pause: () => current.pause(),
    seek: (tick) => current.seek(tick),
    setSpeedMultiplier: (value) => current.setSpeedMultiplier(value),
    load(score) {
      current.pause();
      loaded = score;
      if (score.kind === 'piano') {
        piano ??= createAdvancedTransport({
          ...args,
          audio: createPianoPlaybackAudio(args.engine),
        });
        current = piano;
        current.load(pianoTransportScore(score));
      } else {
        current = score.version === 2 ? getAdvanced() : legacy;
        current.load(score);
      }
    },
    configure(values) {
      if (values.playAlong && loaded?.version === 1 && current === legacy) {
        const before = current.state(),
          resume = ['playing', 'loading'].includes(before.status);
        current.pause();
        const document = upgradeV1(loaded);
        document.instruments[0].type =
          args.getInstrument?.() === 'bass' ? 'acoustic' : args.getInstrument?.() || 'acoustic';
        current = getAdvanced();
        current.load(parseScoreV2(document));
        current.configure({ ...before.options, ...values });
        current.seek(before.position);
        if (resume) void current.play({ countIn: false });
        return true;
      }
      return current.configure(values);
    },
    captureStream: () => current.captureStream?.() || null,
    diagnostics: () => current.diagnostics?.() || null,
    destroy() {
      legacy.destroy();
      advanced?.destroy();
      piano?.destroy();
    },
  };
}
