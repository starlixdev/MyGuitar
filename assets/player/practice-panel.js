import { measuresOf, measureIndex, passageLabel } from './musical-position.js';
import { tempoAt } from './score-v2.js';

export function mountPracticePanel({
  query: q,
  getScore,
  getState,
  configure,
  seek,
  pause,
  start,
  onSelection,
}) {
  let active = false,
    trainerInvalid = false,
    lastEffectiveGlobal = null,
    lastScope = '',
    lastSummary = '';
  const error = (text) => {
    for (const selector of ['[data-practice-error]', '[data-timing-error]']) {
      const message = q(selector);
      message.textContent = text;
      message.hidden = !text;
    }
  };
  function selectionValues() {
    const score = getScore();
    if (!score) return null;
    const a = Math.round((q('[data-a]').valueAsNumber - 1) * score.ticksPerQuarter),
      b = Math.round((q('[data-b]').valueAsNumber - 1) * score.ticksPerQuarter);
    if (!Number.isInteger(a) || !Number.isInteger(b) || a < 0 || b > score.duration || a >= b) {
      error('O fim precisa vir depois do início e ficar dentro da música.');
      return null;
    }
    return { start: a, end: b };
  }
  function summary(state, effectiveGlobal = state.options.speed * (state.speedMultiplier || 1)) {
    const score = getScore(),
      o = state.options,
      a = o.start,
      b = o.end;
    const key = JSON.stringify([
      a,
      b,
      o.speed,
      o.selectionSpeed,
      o.sectionSpeeds,
      state.speedMultiplier,
      effectiveGlobal,
    ]);
    if (key === lastSummary) return;
    lastSummary = key;
    const points = new Set([a, Math.max(a, b - 1e-7)]);
    for (const t of score.tempos)
      for (const tick of [t.tick, t.endTick])
        if (tick > a && tick < b) {
          points.add(tick);
          points.add(tick - 1e-7);
        }
    for (const s of score.sections)
      for (const tick of [s.start, s.end])
        if (tick > a && tick < b) {
          points.add(tick);
          points.add(tick - 1e-7);
        }
    const globals = effectiveGlobal,
      locals = new Set(),
      bpms = [];
    for (const tick of points) {
      const i = score.sections.findIndex((s) => s.start <= tick && s.end > tick),
        local = o.selectionSpeed ?? o.sectionSpeeds[i] ?? 1;
      locals.add(local);
      bpms.push(tempoAt(score.tempos, tick) * globals * local);
    }
    const low = Math.round(Math.min(...bpms) * 10) / 10,
      high = Math.round(Math.max(...bpms) * 10) / 10;
    const percent = locals.size === 1 ? Math.round([...locals][0] * 100) : null;
    const bpm = (value) => value.toLocaleString('pt-BR', { maximumFractionDigits: 1 });
    q('[data-practice-tempo]').textContent =
      low === high ? `${bpm(low)} BPM` : `${bpm(low)}–${bpm(high)} BPM`;
    q('[data-speed-summary]').textContent =
      `Geral ${Math.round(globals * 100)}%${Math.abs(globals - o.speed) > 0.001 ? ` nesta volta (base ${Math.round(o.speed * 100)}%)` : ''} × ${percent === null ? 'velocidades locais' : `trecho ${percent}%`}${percent === null ? '' : ` = ${Math.round(globals * percent)}% dos andamentos originais`}${state.speedMultiplier === 2 ? ' · espaço segurado: 2×' : ''}. ${low === high ? `${low} BPM neste trecho` : `Andamento variável: ${low}–${high} BPM neste trecho`}.`;
  }
  function sync(state = getState()) {
    const score = getScore();
    if (!score) return;
    const o = state.options,
      ms = measuresOf(score),
      a = measureIndex(score, o.start),
      b = measureIndex(score, Math.max(o.start, o.end - 1e-7));
    for (const selector of ['[data-measure-from]', '[data-measure-to]'])
      q(selector).max = ms.length;
    if (document.activeElement !== q('[data-measure-from]')) q('[data-measure-from]').value = a + 1;
    if (document.activeElement !== q('[data-measure-to]')) q('[data-measure-to]').value = b + 1;
    q('[data-selection-label]').hidden = active;
    q('[data-selection-label]').textContent = passageLabel(score, o.start, o.end);
    q('[data-selection-actions]').hidden = !active;
    q('[data-tool-selection]').textContent = passageLabel(score, o.start, o.end);
    q('[data-tool-selection]').hidden = o.start === 0 && o.end === score.duration;
    q('[data-clear-selection]').hidden = !active && !o.loop && !o.selectionOnly;
    q('[data-stop-selection]').hidden = !o.loop;
    const busy = ['playing', 'loading'].includes(state.status);
    q('[data-tab-repeat]').hidden = busy && o.loop;
    q('[data-tab-stop]').hidden = !busy || !o.loop;
    q('[data-tab-once]').hidden = busy && o.selectionOnly && !o.loop;
    q('[data-tab-pause]').hidden = !busy || !o.selectionOnly || o.loop;
    q('[data-practice-pause]').hidden = !busy || o.loop;
    q('[data-practice-pause]').textContent = state.status === 'loading' ? 'Cancelar' : 'Pausar';
    q('[data-practice-speed]').value = (o.selectionSpeed ?? 1) * 100;
    q('[data-trainer-fields]').hidden = !q('[data-trainer]').checked;
    q('[data-trainer-summary]').hidden = !q('[data-trainer]').checked;
    q('[data-trainer-summary]').textContent =
      `Começar em ${q('[data-trainer-start]').value}%, aumentar ${q('[data-increment]').value} pontos percentuais a cada ${q('[data-every]').value} voltas, até ${q('[data-maximum]').value}%.${o.loop ? '' : ' O aumento vale ao repetir.'}`;
    summary(
      state,
      ['playing', 'loading'].includes(state.status)
        ? (lastEffectiveGlobal ?? undefined)
        : undefined,
    );
    frame(state);
  }
  function frame(state = getState(), speed) {
    const score = getScore();
    if (!score) return;
    if (Number.isFinite(speed) && speed !== lastEffectiveGlobal) {
      lastEffectiveGlobal = speed;
      summary(state, speed);
    }
    const o = state.options,
      running = ['playing', 'loading'].includes(state.status),
      text = running
        ? o.loop
          ? `Repetição ativa · ${passageLabel(score, o.start, o.end)}`
          : o.selectionOnly
            ? `Tocar uma vez · ${passageLabel(score, o.start, o.end)}`
            : 'Reprodução da música inteira'
        : state.status === 'paused' && (o.loop || o.selectionOnly)
          ? `${o.loop ? 'Repetição pausada' : 'Trecho pausado'} · ${passageLabel(score, o.start, o.end)}`
          : '';
    if (text !== lastScope || q('[data-playback-scope]').hidden !== !text) {
      lastScope = text;
      q('[data-playback-scope]').textContent = text;
      q('[data-playback-scope]').hidden = !text;
    }
  }
  function readSelection() {
    const range = selectionValues();
    if (!range) return false;
    if (!configure(range)) return false;
    active = true;
    error('');
    onSelection(range, true);
    sync();
    return true;
  }
  function select(a, b, { named = false } = {}) {
    const score = getScore();
    q('[data-a]').value = a / score.ticksPerQuarter + 1;
    q('[data-b]').value = b / score.ticksPerQuarter + 1;
    if (!named) q('[data-section]').value = 'custom';
    return readSelection();
  }
  function onceOrRepeat(loop) {
    const from = q('[data-measure-from]'),
      to = q('[data-measure-to]'),
      rate = Number(q('[data-practice-speed]').value);
    if (
      !from.checkValidity() ||
      !to.checkValidity() ||
      Number(from.value) > Number(to.value) ||
      !Number.isFinite(rate) ||
      rate < 20 ||
      rate > 200
    ) {
      error('Corrija os compassos e a velocidade do trecho antes de tocar.');
      return;
    }
    if (loop && q('[data-trainer]').checked && trainerInvalid) {
      error('Corrija os parâmetros do aumento gradual antes de repetir.');
      return;
    }
    const range = selectionValues();
    if (!range) return;
    pause();
    if (!configure({ ...range, loop, selectionOnly: !loop })) return;
    active = true;
    onSelection(range, true);
    sync();
    error('');
    seek(range.start);
    void start();
  }
  q('[data-a]').onchange = readSelection;
  q('[data-b]').onchange = readSelection;
  q('[data-section]').onchange = () => {
    const value = q('[data-section]').value;
    if (value === 'custom') return;
    const score = getScore(),
      s = value === '' ? { start: 0, end: score.duration } : score.sections[Number(value)];
    if (select(s.start, s.end, { named: true })) seek(s.start);
  };
  function measureRange() {
    const score = getScore(),
      ms = measuresOf(score),
      a = Number(q('[data-measure-from]').value) - 1,
      b = Number(q('[data-measure-to]').value) - 1;
    if (!Number.isInteger(a) || !Number.isInteger(b) || a < 0 || b < a || b >= ms.length) {
      error(`Escolha compassos entre 1 e ${ms.length}, com o fim depois do início.`);
      return;
    }
    select(ms[a].start, ms[b].start + ms[b].duration);
  }
  q('[data-measure-from]').onchange = measureRange;
  q('[data-measure-to]').onchange = measureRange;
  q('[data-practice-speed]').onchange = () => {
    const value = Number(q('[data-practice-speed]').value);
    if (!Number.isFinite(value) || value < 20 || value > 200) {
      error('Use uma velocidade de trecho entre 20% e 200%.');
      return;
    }
    if (configure({ selectionSpeed: value / 100 })) {
      error('');
      sync();
    }
  };
  q('[data-play-selection]').onclick = q('[data-tab-once]').onclick = () => onceOrRepeat(false);
  q('[data-practice-pause]').onclick = q('[data-tab-pause]').onclick = () => {
    pause();
    sync();
  };
  q('[data-repeat-selection]').onclick = q('[data-tab-repeat]').onclick = () => onceOrRepeat(true);
  q('[data-stop-selection]').onclick = q('[data-tab-stop]').onclick = () => {
    pause();
    configure({ loop: false, selectionOnly: true });
    sync();
  };
  q('[data-loop]').onchange = () => {
    const range = selectionValues();
    if (!range) return;
    const loop = q('[data-loop]').checked;
    if (!configure({ ...range, loop, selectionOnly: !loop && active }))
      q('[data-loop]').checked = getState().options.loop;
    sync();
  };
  q('[data-clear-selection]').onclick = () => {
    const score = getScore();
    active = false;
    q('[data-a]').value = 1;
    q('[data-b]').value = score.duration / score.ticksPerQuarter + 1;
    q('[data-section]').value = '';
    configure({ start: 0, end: score.duration, loop: false, selectionOnly: false });
    onSelection({ start: 0, end: score.duration }, false);
    sync();
    error('');
  };
  for (const [selector, edge] of [
    ['[data-mark-a]', 'start'],
    ['[data-mark-b]', 'end'],
  ])
    q(selector).onclick = () => {
      const s = getState(),
        tick = Math.round(s.position);
      select(edge === 'start' ? tick : s.options.start, edge === 'end' ? tick : s.options.end);
    };
  q('[data-speed-section]').onchange = () => {
    const index = q('[data-speed-section]').value,
      o = getState().options;
    q('[data-section-speed]').value =
      (index === 'selection' ? (o.selectionSpeed ?? 1) : (o.sectionSpeeds[index] ?? 1)) * 100;
  };
  q('[data-section-speed]').onchange = () => {
    const index = q('[data-speed-section]').value,
      value = Number(q('[data-section-speed]').value);
    if (index === '' || !Number.isFinite(value) || value < 20 || value > 200) {
      error('Escolha a passagem e use uma velocidade entre 20% e 200%.');
      return;
    }
    configure(
      index === 'selection'
        ? { selectionSpeed: value / 100 }
        : { sectionSpeeds: { ...getState().options.sectionSpeeds, [index]: value / 100 } },
    );
    sync();
    error('');
  };
  function trainer() {
    const enabled = q('[data-trainer]').checked,
      initial = Number(q('[data-trainer-start]').value),
      increase = Number(q('[data-increment]').value),
      every = Number(q('[data-every]').value),
      maximum = Number(q('[data-maximum]').value);
    q('[data-trainer-fields]').hidden = !enabled;
    q('[data-trainer-summary]').hidden = !enabled;
    if (!enabled) {
      trainerInvalid = false;
      configure({ trainer: false });
      error('');
      sync();
      return;
    }
    if (
      initial < 20 ||
      initial > 200 ||
      increase < 1 ||
      increase > 50 ||
      !Number.isInteger(every) ||
      every < 1 ||
      every > 20 ||
      maximum < initial ||
      maximum > 200
    ) {
      trainerInvalid = true;
      error(
        'Confira o início (20–200%), o aumento (1–50 pontos), as voltas (1–20) e um limite igual ou maior que o início.',
      );
      return;
    }
    if (
      configure({
        trainer: enabled,
        speed: initial / 100,
        increment: increase / 100,
        every,
        maximum: maximum / 100,
      })
    ) {
      trainerInvalid = false;
      q('[data-speed]').value = initial;
      error('');
      sync();
    }
  }
  q('[data-trainer]').onchange = () => {
    if (q('[data-trainer]').checked) {
      q('[data-trainer-start]').value = Math.round(getState().options.speed * 100);
      if (Number(q('[data-maximum]').value) < Number(q('[data-trainer-start]').value))
        q('[data-maximum]').value = q('[data-trainer-start]').value;
    }
    trainer();
  };
  for (const s of ['[data-trainer-start]', '[data-increment]', '[data-every]', '[data-maximum]'])
    q(s).onchange = trainer;
  return {
    sync,
    frame,
    readSelection,
    select,
    hasSelection: () => active,
    restoreSelection(value) {
      active = !!value;
      sync();
    },
    reset() {
      const score = getScore(),
        o = getState().options;
      active = false;
      trainerInvalid = false;
      lastEffectiveGlobal = null;
      lastSummary = '';
      lastScope = '';
      const named = q('[data-section]');
      named.replaceChildren(
        new Option('Música inteira', ''),
        new Option('Trecho personalizado', 'custom'),
      );
      score.sections.forEach((s, i) => named.add(new Option(s.name, String(i))));
      named.value = '';
      q('[data-trainer]').checked = o.trainer;
      q('[data-trainer-start]').value = Math.round(o.speed * 100);
      q('[data-speed]').value = Math.round(o.speed * 100);
      q('[data-increment]').value = Math.round(o.increment * 100);
      q('[data-every]').value = o.every;
      q('[data-maximum]').value = Math.round(o.maximum * 100);
      error('');
      sync();
    },
  };
}
