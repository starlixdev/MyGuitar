import { musicalPosition } from './musical-position.js';
import { noteName } from './score.js';

export function readableDuration(ticks, quarter) {
  const value = ticks / quarter;
  if (Number.isInteger(value)) return String(value);
  for (const d of [2, 3, 4, 6, 8, 12, 16, 24, 32]) {
    const n = value * d;
    if (Math.abs(n - Math.round(n)) < 1e-7) {
      const whole = Math.floor(value),
        numerator = Math.round((value - whole) * d);
      return whole ? `${whole} ${numerator}/${d}` : `${numerator}/${d}`;
    }
  }
  return `≈${value.toLocaleString('pt-BR', { maximumFractionDigits: 2 })}`;
}
export function eventIndication(events) {
  return events
    .map((e) =>
      e.type === 'rest'
        ? 'Pausa'
        : e.type === 'strum'
          ? [e.label, e.direction === 'down' ? 'Batida para baixo' : 'Batida para cima']
              .filter(Boolean)
              .join(' · ')
          : e.type === 'percussion'
            ? `${e.stroke}${e.muteStrings?.length ? ' · abafa ' + e.muteStrings.join(',') : ''}`
            : e.label || e.finger || '',
    )
    .filter(Boolean)
    .join(' / ');
}
export function compactIndication(events) {
  if (!events.length) return '';
  const words = [
    ...new Set(
      events
        .map((e) =>
          e.type === 'rest'
            ? 'Pausa'
            : e.type === 'strum'
              ? e.direction === 'down'
                ? 'Baixo'
                : 'Cima'
              : e.type === 'percussion'
                ? e.stroke
                : e.finger || e.label?.split(/[\s(·]/)[0] || '',
        )
        .filter(Boolean),
    ),
  ];
  const text = words.join(' / ');
  return text.length <= 10 ? text : 'Info';
}
export function mountTabDetail(container, { getScore, getEvents, getNotes }) {
  let opener = null;
  function close() {
    container.hidden = true;
    if (opener?.isConnected) opener.focus({ preventScroll: true });
  }
  container.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !container.hidden) {
      event.preventDefault();
      event.stopPropagation();
      close();
    }
  });
  return {
    open(tick, button) {
      const score = getScore();
      if (!score) return;
      opener = button;
      container.replaceChildren();
      const heading = document.createElement('div'),
        title = document.createElement('h4'),
        closeButton = document.createElement('button');
      title.textContent = musicalPosition(score, tick);
      closeButton.type = 'button';
      closeButton.textContent = 'Fechar detalhes';
      closeButton.onclick = close;
      heading.append(title, closeButton);
      container.append(heading);
      const indication = eventIndication(getEvents(tick)),
        p = document.createElement('p');
      p.textContent = indication || 'Notas nesta posição';
      container.append(p);
      const list = document.createElement('ul');
      for (const e of getEvents(tick)) {
        const li = document.createElement('li');
        li.textContent = `${e.type === 'rest' ? 'Pausa' : 'Evento'} · ${readableDuration(e.duration, score.ticksPerQuarter)} tempos · ${e.duration} ticks · início ${e.tick}`;
        list.append(li);
      }
      for (const n of getNotes(tick)) {
        const li = document.createElement('li'),
          duration = n.end - n.tick;
        li.textContent = `${score.tuning.length - n.string}ª corda · casa ${n.fret} · ${noteName(n.pitch ?? score.tuning[n.string] + score.capo + n.fret)} · ${readableDuration(duration, score.ticksPerQuarter)} tempos (${duration} ticks; ${duration}/${score.ticksPerQuarter} de semínima)${n.voiceId ? ' · voz ' + n.voiceId : ''}`;
        list.append(li);
      }
      container.append(list);
      container.hidden = false;
      title.tabIndex = -1;
      title.focus({ preventScroll: true });
      container.scrollIntoView({ block: 'nearest' });
    },
    reset() {
      container.hidden = true;
      container.replaceChildren();
      opener = null;
    },
  };
}
