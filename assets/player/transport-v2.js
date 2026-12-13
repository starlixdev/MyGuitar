import { createV2TimeMap, meterAt, clickGrid } from './time-v2.js';
import { tempoAt } from './score-v2.js';
import { createPerformanceAudio } from './performance-audio.js';
import { indexIntervals } from './interval-index.js';

export function createAdvancedTransport({
  engine,
  ensureAudioReady,
  onFrame = () => {},
  onState = () => {},
  onError = () => {},
  audio = createPerformanceAudio(engine),
}) {
  let score = null,
    index = null,
    status = 'empty',
    position = 0,
    generation = 0,
    timer = null,
    frame = null,
    cycles = [],
    next = null,
    iteration = 1,
    continued = null,
    speedMultiplier = 1;
  const clicks = new Set();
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
    countInMeasures: null,
    trainer: false,
    increment: 0.05,
    every: 2,
    maximum: 1,
    playAlong: false,
    trackLevels: {},
  };
  const now = () => engine.currentTime(),
    state = () => ({
      status,
      position,
      iteration: Math.max(1, iteration),
      options: structuredClone(options),
      title: score?.title,
      version: 2,
      speedMultiplier,
    });
  const publish = () => onState(state());
  const mapAt = (speed) =>
    createV2TimeMap(
      score,
      speed * speedMultiplier,
      options.sectionSpeeds,
      options.selectionSpeed === null
        ? null
        : { start: options.start, end: options.end, speed: options.selectionSpeed },
    );
  function heard() {
    const current = now(),
      stamp = engine.context().getOutputTimestamp?.();
    return stamp?.performanceTime > 0
      ? Math.max(
          current - 0.5,
          Math.min(current, stamp.contextTime + (performance.now() - stamp.performanceTime) / 1000),
        )
      : current;
  }
  function locate() {
    if (status !== 'playing') return null;
    const time = heard(),
      cycle = cycles.find((c) => time < c.finish) || cycles.at(-1);
    if (!cycle) return null;
    position =
      time < cycle.base
        ? cycle.start
        : Math.min(cycle.end, cycle.map.tick(cycle.map.seconds(cycle.start) + time - cycle.base));
    iteration = cycle.iteration;
    return cycle;
  }
  function cancel() {
    generation++;
    clearTimeout(timer);
    cancelAnimationFrame(frame);
    timer = frame = null;
    audio.stop();
    for (const click of clicks) {
      try {
        click.stop();
      } catch {}
    }
    clicks.clear();
  }
  function click(at, accent) {
    const ctx = engine.context(),
      osc = ctx.createOscillator(),
      gain = ctx.createGain();
    osc.frequency.value = accent ? 1200 : 800;
    gain.gain.setValueAtTime(0.00001, at);
    gain.gain.exponentialRampToValueAtTime(0.05, at + 0.002);
    gain.gain.exponentialRampToValueAtTime(0.00001, at + 0.035);
    osc.connect(gain).connect(engine.auxBus?.() || ctx.destination);
    osc.start(at);
    osc.stop(at + 0.04);
    clicks.add(osc);
    osc.onended = () => {
      clicks.delete(osc);
      osc.disconnect();
      gain.disconnect();
    };
  }
  function cycle(start, base, number, speed) {
    const end = options.loop || options.selectionOnly ? options.end : score.duration,
      map = mapAt(speed),
      origin = map.seconds(start),
      events = [];
    const clock = (tick) => base + map.seconds(tick) - origin;
    for (const raw of index.range(start, end)) {
      const note = {
          ...raw,
          id: `${raw.id}#${number}`,
          linkFrom: raw.linkFrom ? `${raw.linkFrom}#${number}` : undefined,
          end: Math.min(end, raw.end),
        },
        atTick = Math.max(start, note.tick);
      events.push({
        type: 'on',
        at: clock(atTick),
        note,
        position: atTick,
        priority: note.linkFrom && atTick === note.tick ? 0 : 2,
      });
      events.push({ type: 'off', at: clock(note.end), note, priority: 1 });
    }
    for (const raw of score.percussion)
      if (raw.tick >= start && raw.tick < end)
        events.push({ type: 'percussion', at: clock(raw.tick), note: raw, priority: 3 });
    if (options.metronome)
      for (const item of clickGrid(score, start, end))
        events.push({ type: 'click', at: clock(item.tick), accent: item.accent, priority: 4 });
    events.sort((a, b) => a.at - b.at || a.priority - b.priority);
    return { start, end, base, map, events, next: 0, iteration: number, speed, finish: clock(end) };
  }
  function present() {
    if (status !== 'playing') return;
    const current = locate(),
      counting = !!current && heard() < current.base;
    const solo = score.tracks.some((t) => (options.trackLevels[t.id]?.solo ?? t.solo) === true);
    const active = counting
      ? []
      : index.at(position).filter((n) => {
          const track = score.tracks.find((t) => t.id === n.trackId),
            setting = { ...track, ...options.trackLevels[n.trackId] };
          return !setting.muted && (!solo || setting.solo) && setting.volume > 0;
        });
    onFrame({
      position,
      active,
      iteration: Math.max(1, iteration),
      speed: (current?.speed ?? options.speed) * speedMultiplier,
      counting,
    });
    frame = requestAnimationFrame(present);
  }
  function tick() {
    if (status !== 'playing') return;
    const time = now(),
      horizon = time + 0.1;
    try {
      while (next && next.base <= horizon) {
        cycles.push(next);
        const previous = next;
        if (options.loop) {
          const number = previous.iteration + 1,
            speed = options.trainer
              ? Math.min(
                  Math.max(options.maximum, options.speed),
                  options.speed + Math.floor((number - 1) / options.every) * options.increment,
                )
              : options.speed;
          next = cycle(options.start, previous.finish, number, speed);
        } else next = null;
      }
      for (const current of cycles)
        while (current.next < current.events.length && current.events[current.next].at <= horizon) {
          const event = current.events[current.next++];
          if (time - event.at > 0.15)
            throw Error(
              'O navegador atrasou o áudio. A reprodução foi pausada; continue para reconstruir o trecho.',
            );
          const at = Math.max(time, event.at);
          if (event.type === 'on')
            audio.start(event.note, at, { position: event.position, map: current.map });
          else if (event.type === 'off') audio.release(event.note.id, at);
          else if (event.type === 'percussion') audio.percuss(event.note, at);
          else click(at, event.accent);
        }
      while (cycles.length > 1 && cycles[0].finish < time - 0.5) cycles.shift();
      if (!options.loop && cycles.at(-1) && heard() >= cycles.at(-1).finish) {
        position = cycles.at(-1).end;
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
    if (!score || ['playing', 'loading'].includes(status)) return;
    if (!score.notes.length && !score.percussion.length) {
      onError(Error('Nenhum evento executável. Revise as posições pendentes no editor.'));
      return;
    }
    if (
      position >= score.duration ||
      ((options.loop || options.selectionOnly) &&
        (position < options.start || position >= options.end))
    ) {
      position = options.loop || options.selectionOnly ? options.start : 0;
      continued = null;
    }
    const resume = continued;
    continued = null;
    cancel();
    const token = generation;
    status = 'loading';
    publish();
    try {
      await ensureAudioReady();
      if (token !== generation) return;
      await audio.prepare(score);
      if (token !== generation) return;
      audio.mix(options.trackLevels);
      const start = position,
        speed = resume?.speed ?? options.speed,
        meter = meterAt(score, start),
        unit = (score.ticksPerQuarter * 4) / meter.meter[1];
      const section = score.sections.findIndex((s) => s.start <= start && s.end > start),
        local =
          options.selectionSpeed !== null && start >= options.start && start < options.end
            ? options.selectionSpeed
            : (options.sectionSpeeds[section] ?? 1);
      const period =
        ((60 / (tempoAt(score.tempos, start) * speed * speedMultiplier * local)) * 4) /
        meter.meter[1];
      const count = countIn
          ? options.countInMeasures === null
            ? options.countIn
            : options.countInMeasures * meter.meter[0]
          : 0,
        origin = now() + 0.08;
      const accents = new Set([0]);
      let sum = 0;
      for (const group of meter.groups) {
        accents.add(sum);
        sum += group;
      }
      for (let i = 0; i < count; i++) click(origin + i * period, accents.has(i % meter.meter[0]));
      cycles = [];
      const number = resume?.iteration ?? (options.loop && start > options.start ? 0 : 1);
      next = cycle(start, origin + count * period, number, speed);
      iteration = number;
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
    const current = locate();
    if (current) continued = { iteration: current.iteration, speed: current.speed };
    cancel();
    if (score) status = 'paused';
    onFrame({ position, active: [], iteration, speed: options.speed });
    publish();
  }
  function seek(value) {
    const resume = ['playing', 'loading'].includes(status);
    pause();
    continued = null;
    position = Math.max(0, Math.min(score?.duration ?? 0, value));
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
      return { ...state(), effectiveSpeed: cycle?.speed ?? continued?.speed ?? options.speed };
    },
    restoreCursor(cursor) {
      pause();
      position = Math.max(0, Math.min(score?.duration ?? 0, cursor.position));
      iteration =
        Number.isInteger(cursor.iteration) && cursor.iteration >= 0 ? cursor.iteration : 1;
      continued = { iteration, speed: cursor.effectiveSpeed ?? options.speed };
      onFrame({ position, active: [], iteration, speed: continued.speed * speedMultiplier });
      publish();
    },
    play,
    pause,
    seek,
    setSpeedMultiplier(value) {
      if (![1, 2].includes(value) || value === speedMultiplier) return;
      const resume = ['playing', 'loading'].includes(status);
      const current = locate();
      if (current) continued = { iteration: current.iteration, speed: current.speed };
      cancel();
      speedMultiplier = value;
      if (resume) status = 'paused';
      if (
        resume &&
        position < (score?.duration ?? 0) &&
        (!options.selectionOnly || position < options.end)
      ) {
        void play({ countIn: false });
      } else publish();
    },
    load(value) {
      pause();
      continued = null;
      speedMultiplier = 1;
      score = value;
      index = indexIntervals(value.notes);
      position = 0;
      options = {
        ...options,
        start: 0,
        end: score.duration,
        sectionSpeeds: {},
        selectionSpeed: null,
        loop: false,
        selectionOnly: false,
        trackLevels: {},
      };
      status = 'ready';
      publish();
    },
    configure(values) {
      const nextOptions = { ...options, ...values },
        speeds = [
          nextOptions.speed,
          nextOptions.maximum,
          ...Object.values(nextOptions.sectionSpeeds),
          ...(nextOptions.selectionSpeed === null ? [] : [nextOptions.selectionSpeed]),
        ];
      if (
        speeds.some((s) => !Number.isFinite(s) || s < 0.2 || s > 2) ||
        !Number.isFinite(nextOptions.increment) ||
        nextOptions.increment < 0.01 ||
        nextOptions.increment > 0.5 ||
        !Number.isInteger(nextOptions.every) ||
        nextOptions.every < 1 ||
        nextOptions.every > 20 ||
        (score &&
          (!Number.isInteger(nextOptions.start) ||
            !Number.isInteger(nextOptions.end) ||
            nextOptions.start < 0 ||
            nextOptions.end > score.duration ||
            nextOptions.end <= nextOptions.start))
      ) {
        onError(Error('Opções de reprodução inválidas.'));
        return false;
      }
      for (const [id, level] of Object.entries(nextOptions.trackLevels)) {
        if (
          !score.tracks.some((t) => t.id === id) ||
          Object.keys(level).some((k) => !['volume', 'pan', 'solo', 'muted'].includes(k)) ||
          (level.volume !== undefined &&
            (!Number.isFinite(level.volume) || level.volume < 0 || level.volume > 1)) ||
          (level.pan !== undefined && (!Number.isFinite(level.pan) || Math.abs(level.pan) > 1)) ||
          ['muted', 'solo'].some((k) => level[k] !== undefined && typeof level[k] !== 'boolean')
        ) {
          onError(Error('Ajuste de pista inválido.'));
          return false;
        }
      }
      const onlyMix = Object.keys(values).every((k) => ['trackLevels', 'playAlong'].includes(k));
      if (onlyMix) {
        options = nextOptions;
        audio.mix(options.trackLevels);
        publish();
        return true;
      }
      if (score && nextOptions.loop) {
        const map = createV2TimeMap(
          score,
          Math.max(nextOptions.speed, nextOptions.trainer ? nextOptions.maximum : 0),
          nextOptions.sectionSpeeds,
          nextOptions.selectionSpeed === null
            ? null
            : { start: nextOptions.start, end: nextOptions.end, speed: nextOptions.selectionSpeed },
        );
        if (map.seconds(nextOptions.end) - map.seconds(nextOptions.start) < 0.1) {
          onError(Error('Loop menor que 0,1 segundo na maior velocidade.'));
          return false;
        }
      }
      const resume = ['playing', 'loading'].includes(status);
      locate();
      cancel();
      options = nextOptions;
      continued = null;
      if (score) status = 'paused';
      publish();
      if (resume) void play({ countIn: false });
      return true;
    },
    captureStream: () => audio.captureStream(),
    diagnostics: () => audio.diagnostics(),
    destroy() {
      cancel();
      audio.destroy();
    },
  };
}
