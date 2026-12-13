import { indexIntervals } from '../player/interval-index.js';
import { sessionTimeMap } from './session-score.js';
import { musicalPosition, measuresOf } from '../player/musical-position.js';
import { mountPianoNavigation } from './navigation.js';

export const TRACK_COLORS = ['#8bc7ef', '#b6df7a', '#d5b3ec', '#efc583', '#85d3c3', '#eaa4b0'];
const sharp = (pitch) => [1, 3, 6, 8, 10].includes(pitch % 12);
const pitchNames = ['Dó', 'Dó♯', 'Ré', 'Ré♯', 'Mi', 'Fá', 'Fá♯', 'Sol', 'Sol♯', 'Lá', 'Lá♯', 'Si'];

function noteLabel(ctx, pitch, x, top, width, bottom, foreground = '#18251c') {
  const label = `${pitchNames[pitch % 12]}${Math.floor(pitch / 12) - 1}`;
  const height = bottom - top;
  if (width < 7 || height < 8) return { label, drawn: false };
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, Math.max(0, top), width, height);
  ctx.clip();
  ctx.fillStyle = foreground;
  ctx.font = '600 11px "Source Sans 3", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const textWidth = ctx.measureText(label).width;
  // Long narrow bars use the same reading direction as the black key names.
  const vertical = textWidth + 4 > width && height >= textWidth + 6;
  if (vertical) {
    ctx.translate(
      x + width / 2,
      Math.min(bottom - textWidth / 2 - 3, Math.max(0, top) + textWidth / 2 + 3),
    );
    ctx.rotate(Math.PI / 2);
    ctx.fillText(label, 0, 0, height - 4);
  } else {
    const size = Math.max(8, Math.min(11, height - 2));
    ctx.font = `600 ${size}px "Source Sans 3", sans-serif`;
    ctx.fillText(label, x + width / 2, Math.max(0, top) + Math.min(height / 2, 9), width - 2);
  }
  ctx.restore();
  return { label, drawn: true, vertical };
}

// The transport supplies every position. No free-running visual clock exists.
export function mountPianoWaterfall(container, { keybed, seek, onOutside, onNavigateStart }) {
  const canvas = document.createElement('canvas');
  canvas.className = 'piano-waterfall';
  canvas.setAttribute('role', 'img');
  canvas.setAttribute(
    'aria-label',
    'Notas da música descem até a linha acima das teclas. Use os controles de posição para navegar.',
  );
  container.append(canvas);
  const ctx = canvas.getContext('2d');
  let score = null,
    index = null,
    frame = { position: 0, active: [] },
    state = null,
    secondsVisible = 4,
    track = '',
    accepts = () => true,
    geometry = [],
    width = 0,
    height = 0,
    manual = [],
    map = null,
    mapKey = '',
    lastOutside = '',
    lastCount = -1,
    lastDescription = '';
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const navigation = mountPianoNavigation(canvas, {
    timeline: () =>
      score && map && height
        ? { map, position: frame.position, duration: score.duration, height, secondsVisible }
        : null,
    seek,
    begin: onNavigateStart,
  });
  function bar(x, y, w, h, radius = 3) {
    if (h <= 0) return;
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, Math.min(radius, w / 3, h / 3));
    ctx.fill();
  }
  function measure() {
    const rect = canvas.getBoundingClientRect(),
      bed = keybed.getBoundingClientRect();
    if (width && height && (rect.width !== width || rect.height !== height)) navigation.cancel();
    width = rect.width;
    height = rect.height;
    if (!width || !height || !bed.width) return;
    const dpr = Math.min(2, devicePixelRatio || 1);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    geometry = [...keybed.children].map((key) => {
      const box = key.getBoundingClientRect();
      return { pitch: Number(key.dataset.pianoNote), x: box.left - rect.left, width: box.width };
    });
    draw();
  }
  function draw() {
    if (!width || !height || !ctx) return;
    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = '#2c2e2d';
    ctx.fillRect(0, 0, width, height);
    for (const key of geometry) {
      if (sharp(key.pitch)) {
        ctx.fillStyle = '#252726';
        ctx.fillRect(key.x, 0, key.width, height);
      } else {
        ctx.strokeStyle = key.pitch % 12 === 0 ? '#565c57' : '#373c38';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(key.x + 0.5, 0);
        ctx.lineTo(key.x + 0.5, height);
        ctx.stroke();
      }
    }
    const rows = [];
    if (score && state && index) {
      const config = state.options;
      const key = JSON.stringify([
        frame.speed || config.speed,
        config.sectionSpeeds,
        config.start,
        config.end,
        config.selectionSpeed,
      ]);
      if (mapKey !== key) {
        mapKey = key;
        map = sessionTimeMap(
          score,
          frame.speed || config.speed,
          config.sectionSpeeds,
          config.selectionSpeed === null
            ? null
            : { start: config.start, end: config.end, speed: config.selectionSpeed },
        );
      }
      // Essential timing remains visible in reduced-motion mode. It advances in
      // 1/8-note steps instead of continuously sliding; no decorative motion.
      const position =
        reduced.matches && !navigation.active()
          ? (Math.floor(frame.position / (score.ppq / 2)) * score.ppq) / 2
          : frame.position;
      const now = map.seconds(position),
        scale = height / secondsVisible,
        end = map.tick(now + secondsVisible),
        limit =
          config.loop || config.selectionOnly
            ? Math.min(score.duration, config.end)
            : score.duration,
        activeIds = new Set((frame.active || []).map((n) => n.eventId || n.id)),
        notes = index.range(Math.max(0, position - 1e-8), Math.min(limit, end + 1e-7));
      ctx.font = '12px "Source Sans 3", sans-serif';
      ctx.textBaseline = 'bottom';
      const measures = measuresOf(score);
      let lo = 0,
        hi = measures.length;
      while (lo < hi) {
        const mid = (lo + hi) >> 1;
        if (measures[mid].start < position) lo = mid + 1;
        else hi = mid;
      }
      for (let i = lo; i < measures.length && measures[i].start <= end; i++) {
        const measure = measures[i];
        const y = height - (map.seconds(measure.start) - now) * scale;
        ctx.strokeStyle = '#4c534d';
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
        ctx.fillStyle = '#bfc6be';
        ctx.fillText(String(measure.sourceIndex + 1), 6, y - 4);
      }
      const visible = new Map(geometry.map((k) => [k.pitch, k]));
      let left = 0,
        right = 0,
        leftPitch = null,
        rightPitch = null;
      const rack = container.parentElement,
        scrolled = rack.scrollLeft,
        shown = geometry.filter(
          (g) => g.x + g.width > scrolled && g.x < scrolled + rack.clientWidth,
        ),
        minimum = shown[0]?.pitch ?? 0,
        maximum = shown.at(-1)?.pitch ?? 127;
      for (const note of notes) {
        if (track && note.trackId !== track) continue;
        if (!accepts(note)) continue;
        const g = visible.get(note.pitch);
        if (note.pitch < minimum) {
          left++;
          leftPitch = Math.max(leftPitch ?? 0, note.pitch);
        }
        if (note.pitch > maximum) {
          right++;
          rightPitch = Math.min(rightPitch ?? 127, note.pitch);
        }
        if (!g) continue;
        const color =
          TRACK_COLORS[
            Math.max(
              0,
              score.tracks.findIndex((t) => t.id === note.trackId),
            ) % TRACK_COLORS.length
          ];
        const active =
            state.status === 'playing' &&
            !frame.counting &&
            activeIds.has(note.id) &&
            note.tick <= frame.position &&
            note.end > frame.position,
          referenceNow = active ? map.seconds(frame.position) : now,
          top = Math.max(
            -4,
            height - (map.seconds(Math.min(note.end, limit)) - referenceNow) * scale,
          ),
          bottom = Math.min(height, height - (map.seconds(note.tick) - referenceNow) * scale),
          keyY = Math.max(
            top,
            Math.min(height, height - (map.seconds(note.keyEnd) - referenceNow) * scale),
          );
        const inset = Math.max(2, g.width * 0.13),
          x = g.x + inset,
          w = Math.max(2, g.width - 2 * inset);
        // A solid bar is the physical key duration; the outlined continuation is pedal.
        if (note.end > note.keyEnd && keyY > top) {
          ctx.fillStyle = color + '26';
          bar(x, top, w, keyY - top);
          ctx.strokeStyle = color;
          ctx.lineWidth = 1;
          ctx.strokeRect(x + 0.5, top + 0.5, w - 1, keyY - top - 1);
        }
        ctx.fillStyle = color;
        ctx.globalAlpha = active ? 1 : 0.92;
        if (bottom > keyY) {
          bar(x, keyY, w, Math.max(2, bottom - keyY));
          // A small bevel gives a duration block a legible edge, without blur.
          ctx.fillStyle = '#ffffff30';
          bar(x + 1, keyY + 1, Math.max(1, w - 2), Math.min(2, bottom - keyY));
        }
        ctx.globalAlpha = 1;
        const label = noteLabel(
          ctx,
          note.pitch,
          x,
          bottom > keyY ? keyY : top,
          w,
          bottom,
          bottom > keyY ? '#18251c' : color,
        );
        if (active) {
          const light = ctx.createLinearGradient(0, height - 28, 0, height);
          light.addColorStop(0, color + '00');
          light.addColorStop(1, color + '99');
          ctx.fillStyle = light;
          ctx.fillRect(x - 2, height - 28, w + 4, 28);
          ctx.fillStyle = '#f3f7e9';
          bar(x, height - 3, w, 3, 1);
        }
        rows.push({
          id: note.id,
          pitch: note.pitch,
          x,
          width: w,
          top,
          bottom,
          keyY,
          active,
          trackId: note.trackId,
          label: label.label,
          labelDrawn: label.drawn,
          labelVertical: !!label.vertical,
        });
      }
      const outside = JSON.stringify([left, right, leftPitch, rightPitch]);
      if (outside !== lastOutside) {
        lastOutside = outside;
        onOutside({ left, right, leftPitch, rightPitch });
      }
      const description = `Notas descendentes. ${musicalPosition(score, Math.floor(frame.position / score.ppq) * score.ppq)}. ${rows.length} notas na janela de ${secondsVisible} segundos. ${left + right} fora da extensão visível.`;
      if (description !== lastDescription) {
        lastDescription = description;
        canvas.setAttribute('aria-label', description);
      }
      if (limit < score.duration && limit >= position && limit <= end) {
        const y = height - (map.seconds(limit) - now) * scale;
        ctx.strokeStyle = '#f5bc64';
        ctx.setLineDash([5, 4]);
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = '#f5d4a0';
        ctx.fillText(config.loop ? 'Retorno ao início do trecho' : 'Fim do trecho', 8, y - 5);
      }
    }
    ctx.fillStyle = '#a96353';
    ctx.fillRect(0, height - 2, width, 2);
    for (const pitch of manual) {
      const g = geometry.find((k) => k.pitch === pitch);
      if (g) {
        ctx.fillStyle = '#ffdc91';
        ctx.fillRect(g.x + 2, height - 8, Math.max(2, g.width - 4), 6);
      }
    }
    if (lastCount !== rows.length) {
      lastCount = rows.length;
      canvas.dataset.renderedNotes = String(rows.length);
    }
    // Geometry diagnostics are also used for visual/audio synchronization checks.
    canvas.pianoFrame = { position: frame.position, rows, keys: geometry, width, height };
  }
  const observer = new ResizeObserver(measure);
  observer.observe(canvas);
  observer.observe(keybed);
  container.parentElement.addEventListener('scroll', draw, { passive: true });
  reduced.addEventListener('change', draw);
  return {
    canvas,
    measure,
    cancelNavigation: navigation.cancel,
    load(value) {
      navigation.cancel();
      score = value;
      index = value ? indexIntervals(value.notes) : null;
      mapKey = '';
      map = null;
      draw();
    },
    present(value, transportState) {
      frame = value;
      state = transportState;
      draw();
    },
    manual(pitches) {
      manual = pitches;
      draw();
    },
    configure(values) {
      navigation.cancel();
      if (values.seconds) secondsVisible = values.seconds;
      if ('track' in values) track = values.track;
      if ('accepts' in values) accepts = values.accepts;
      draw();
    },
    destroy() {
      navigation.destroy();
      observer.disconnect();
      container.parentElement.removeEventListener('scroll', draw);
      reduced.removeEventListener('change', draw);
      canvas.remove();
    },
  };
}
