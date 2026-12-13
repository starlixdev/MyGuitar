import { musicalPosition } from './musical-position.js';

// Keep the draft local. Only a second click or a completed drag changes playback settings.
export function mountTabRange(panel, timeline, { getScore, commit }) {
  const tab = panel.querySelector('.score-tab');
  const toggle = panel.querySelector('[data-select-range]');
  const hint = panel.querySelector('[data-selection-hint]');
  const layer = document.createElement('div');
  layer.className = 'tab-range-layer';
  layer.setAttribute('aria-hidden', 'true');
  layer.innerHTML = '<div class="tab-range-fill"></div>';
  const fill = layer.firstElementChild;
  const edges = ['start', 'end'].map((side) => {
    const edge = document.createElement('div');
    edge.className = 'tab-range-edge';
    const grip = document.createElement('span');
    grip.className = 'tab-range-grip';
    grip.dataset.edge = side;
    grip.title = side === 'start' ? 'Arrastar o início' : 'Arrastar o fim';
    edge.append(grip);
    layer.append(edge);
    return edge;
  });
  tab.append(layer);

  let saved = null,
    picking = false,
    anchor = null,
    hover = null,
    drag = null;
  let handledPointer = false;
  function paint() {
    const page = timeline.pageBounds();
    const fixed = anchor ?? drag?.from ?? null;
    const draft = picking || !!drag;
    const a = draft ? fixed : saved?.start;
    const b = draft ? hover : saved?.end;
    layer.hidden = !page || (a == null && b == null);
    if (layer.hidden) return;
    layer.style.width = `${page.right + 2}px`;
    for (const [i, tick] of [a, b].entries()) {
      const edge = edges[i];
      edge.hidden = tick == null || tick < page.start || tick > page.end;
      if (edge.hidden) continue;
      edge.toggleAttribute('data-preview', draft && i === 1);
      edge.firstElementChild.hidden = draft;
      edge.style.transform = `translateX(${timeline.xAt(tick)}px)`;
    }
    const start = Math.min(a, b),
      end = Math.max(a, b);
    fill.hidden = a == null || b == null || start === end || start >= page.end || end <= page.start;
    if (!fill.hidden) {
      const left = start < page.start ? page.left : timeline.xAt(start);
      const right = end > page.end ? page.right : timeline.xAt(end);
      fill.style.transform = `translateX(${left}px)`;
      fill.style.width = `${right - left}px`;
    }
  }
  function updateHint() {
    if (!picking) return;
    hint.textContent =
      anchor === null
        ? 'Arraste ou marque dois pontos. Esc cancela.'
        : `${musicalPosition(getScore(), anchor)} · Marque o outro ponto. Esc cancela.`;
  }
  function release() {
    const id = drag?.id;
    drag = null;
    if (id != null && tab.hasPointerCapture(id)) tab.releasePointerCapture(id);
    tab.removeAttribute('data-resizing');
  }
  function setPicking(value) {
    release();
    picking = value;
    anchor = hover = null;
    tab.toggleAttribute('data-picking', picking);
    toggle.setAttribute('aria-pressed', String(picking));
    hint.hidden = !picking;
    updateHint();
    paint();
  }
  function choose(from, to) {
    if (from === null || from === to) {
      anchor = to;
      hover = null;
      updateHint();
      paint();
      return;
    }
    if (commit(Math.min(from, to), Math.max(from, to))) setPicking(false);
  }
  function point(e, clamp = false) {
    if (!clamp && !e.altKey) {
      const button = e.target.closest('[data-tick],[data-tab-detail]');
      if (button)
        return Number(
          button.dataset.displayTick ?? button.dataset.tick ?? button.dataset.tabDetail,
        );
    }
    return timeline.tickAt(e.clientX, e.clientY, { clamp, snap: !e.altKey });
  }
  function down(e) {
    if (!e.isPrimary || e.button !== 0 || drag) return;
    handledPointer = false;
    const side = e.target.dataset.edge;
    if (!picking && !side) return;
    const tick = side ? saved[side] : point(e);
    if (tick === null) return;
    handledPointer = true;
    e.preventDefault();
    tab.focus({ preventScroll: true });
    tab.setPointerCapture(e.pointerId);
    drag = {
      id: e.pointerId,
      x: e.clientX,
      tick,
      moved: false,
      from: side ? saved[side === 'start' ? 'end' : 'start'] : (anchor ?? tick),
    };
    tab.toggleAttribute('data-resizing', !!side);
    hover = tick;
    paint();
  }
  function move(e) {
    if (!e.isPrimary || (!picking && !drag)) return;
    if (drag) {
      if (drag.id !== e.pointerId) return;
      if (!drag.moved && Math.abs(e.clientX - drag.x) < 4) return;
      drag.moved = true;
    } else if (e.pointerType === 'touch') return;
    const tick = point(e, !!drag);
    if (hover === tick) return;
    hover = tick;
    paint();
  }
  function up(e) {
    if (drag?.id !== e.pointerId) return;
    const { from, tick, moved } = drag;
    const to = moved ? point(e, true) : tick;
    release();
    hover = null;
    if (to === null || (!picking && (!moved || from === to))) paint();
    else choose(moved ? from : anchor, to);
  }
  function cancelDrag() {
    release();
    hover = null;
    paint();
  }
  function escape(e) {
    if (e.key !== 'Escape' || (!picking && !drag) || e.defaultPrevented) return;
    if (
      panel.querySelector(
        '.score-tab-size[open],dialog[open], [role="combobox"][aria-expanded="true"]',
      )
    )
      return;
    e.preventDefault();
    e.stopPropagation();
    setPicking(false);
  }
  toggle.onclick = () => setPicking(!picking);
  tab.addEventListener('pointerdown', down);
  tab.addEventListener('pointermove', move);
  tab.addEventListener('pointerup', up);
  tab.addEventListener('pointerleave', () => {
    if (!drag && hover !== null) cancelDrag();
  });
  for (const type of ['pointercancel', 'lostpointercapture'])
    tab.addEventListener(type, (e) => {
      if (drag?.id === e.pointerId) cancelDrag();
    });
  panel.addEventListener('keydown', escape, true);
  window.addEventListener('blur', cancelDrag);
  setPicking(false);
  return {
    get active() {
      return picking || !!drag;
    },
    // Pointer capture synthesizes a click after release. Only keyboard clicks still need action.
    handleClick(e) {
      if (e.detail && handledPointer) return true;
      if (!picking) return false;
      const tick = point(e);
      if (tick !== null) choose(anchor, tick);
      return true;
    },
    update(range) {
      saved = range;
      hover = null;
      paint();
    },
    cancel: () => setPicking(false),
    destroy() {
      window.removeEventListener('blur', cancelDrag);
      panel.removeEventListener('keydown', escape, true);
    },
  };
}
