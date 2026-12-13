// Presents the transport's audio-clock position. No independent playback timer.
export function mountTabTimeline(
  scroller,
  { columns, attackColumns = columns, duration, follow, onResize },
) {
  const table = scroller.querySelector('table');
  const cursor = document.createElement('div');
  cursor.className = 'score-playhead';
  cursor.setAttribute('aria-hidden', 'true');
  cursor.hidden = true;
  scroller.append(cursor);
  let geometry = null,
    buttons = [],
    activeKey = null;
  const observer = new ResizeObserver(() => onResize());
  observer.observe(scroller);
  function capacity(fallback = 100) {
    if (!scroller.clientWidth) return fallback;
    const style = getComputedStyle(scroller);
    const label = parseFloat(style.getPropertyValue('--tab-label-width')) || 80;
    const width = parseFloat(style.getPropertyValue('--tab-width')) || 48;
    return Math.max(1, Math.min(100, Math.floor((scroller.clientWidth - label) / width)));
  }
  function measure() {
    geometry = null;
    activeKey = null;
    buttons = [...table.querySelectorAll('tbody button')];
    if (!scroller.clientWidth || !table.tBodies[0]?.rows.length) {
      cursor.hidden = true;
      return;
    }
    const outer = scroller.getBoundingClientRect();
    const origin = outer.left + scroller.clientLeft - scroller.scrollLeft;
    const anchors = [...table.querySelectorAll('thead [data-column]')].map((button) => {
      const rect = button.parentElement.getBoundingClientRect();
      return {
        tick: Number(button.dataset.tick),
        index: Number(button.dataset.column),
        x: rect.left - origin + rect.width / 2,
        left: rect.left - origin,
        right: rect.right - origin,
      };
    });
    if (!anchors.length) {
      cursor.hidden = true;
      return;
    }
    const body = table.tBodies[0].getBoundingClientRect();
    const start = anchors[0].index;
    const tableRect = table.getBoundingClientRect();
    geometry = {
      anchors,
      start,
      end: columns()[start + anchors.length] ?? duration(),
      width: scroller.clientWidth,
      label: anchors[0].left,
      tableWidth: tableRect.width,
      tableTop: tableRect.top - outer.top - scroller.clientTop + scroller.scrollTop,
      tableHeight: tableRect.height,
    };
    scroller.style.setProperty(
      '--strings-top',
      `${body.top - outer.top - scroller.clientTop + scroller.scrollTop}px`,
    );
    scroller.style.setProperty('--strings-height', `${body.height}px`);
  }
  function present({ position, active = [], counting = false, preview = false }) {
    const attacks = attackColumns();
    let attackIndex = 0,
      attackEnd = attacks.length;
    while (attackIndex < attackEnd) {
      const mid = (attackIndex + attackEnd) >> 1;
      if (attacks[mid] <= position) attackIndex = mid + 1;
      else attackEnd = mid;
    }
    const latestAttack = attacks[attackIndex - 1] ?? null;
    const key = `${latestAttack}|${active.map((n) => `${n.tick}:${n.string}`).join(',')}`;
    if (key !== activeKey) {
      activeKey = key;
      const sounding = new Set(active.map((n) => `${n.tick}:${n.string}`));
      for (const button of buttons) {
        const isSounding = sounding.has(`${button.dataset.tick}:${button.dataset.string}`);
        button.toggleAttribute('data-sounding-note', isSounding);
        if (isSounding) {
          const current =
            Number(button.dataset.displayTick ?? button.dataset.tick) === latestAttack;
          button.dataset.noteState = current ? 'attack' : 'sustain';
          button.setAttribute(
            'aria-description',
            current ? 'Nota atual.' : 'Nota anterior ainda soando.',
          );
        } else {
          button.removeAttribute('data-note-state');
          button.removeAttribute('aria-description');
        }
      }
    }
    if (!geometry || counting) {
      cursor.hidden = true;
      return;
    }
    const { anchors, end, start } = geometry;
    if (
      (start && position < anchors[0].tick) ||
      position > end ||
      (!preview && position === end && end < duration())
    ) {
      cursor.hidden = true;
      return;
    }
    const x = xAt(position);
    cursor.hidden = false;
    cursor.style.transform = `translate3d(${x}px,0,0)`;
    if (follow() && geometry.tableWidth > geometry.width + 1) {
      if (
        x > scroller.scrollLeft + geometry.width - 12 ||
        x < scroller.scrollLeft + geometry.label + 8
      )
        scroller.scrollLeft = Math.max(0, x - geometry.label - geometry.width * 0.25);
    }
  }
  // Selection boundaries and playback must agree even between unevenly spaced attacks.
  function xAt(position) {
    const { anchors, end } = geometry;
    let lo = 0,
      hi = anchors.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (anchors[mid].tick <= position) lo = mid + 1;
      else hi = mid;
    }
    const index = Math.max(0, lo - 1),
      current = anchors[index],
      next = anchors[index + 1];
    const from = position < current.tick ? 0 : current.tick;
    const to = position < current.tick ? current.tick : (next?.tick ?? end);
    const left = position < current.tick ? current.left : current.x;
    const right = position < current.tick ? current.x : (next?.x ?? current.right);
    const fraction = to > from ? Math.max(0, Math.min(1, (position - from) / (to - from))) : 0;
    return Math.min(geometry.tableWidth - 2, left + (right - left) * fraction);
  }
  function pageBounds() {
    if (!geometry) return null;
    const { anchors, start, end, label, tableWidth } = geometry;
    return { start: start ? anchors[0].tick : 0, end, left: label, right: tableWidth - 2 };
  }
  function tickAt(clientX, clientY, { clamp = false, snap = false } = {}) {
    if (!geometry) return null;
    const rect = scroller.getBoundingClientRect();
    const viewportX = clientX - rect.left - scroller.clientLeft,
      viewportY = clientY - rect.top - scroller.clientTop;
    if (
      !clamp &&
      (viewportX < geometry.label ||
        viewportX >= scroller.clientWidth ||
        viewportY < 0 ||
        viewportY >= scroller.clientHeight)
    )
      return null;
    const x =
        Math.max(geometry.label, Math.min(scroller.clientWidth, viewportX)) + scroller.scrollLeft,
      y = viewportY + scroller.scrollTop;
    if (!clamp && (y < geometry.tableTop || y > geometry.tableTop + geometry.tableHeight))
      return null;
    // A short final page leaves trailing space in the scroller. Keep it seekable
    // to the page boundary without stretching its columns or string labels.
    if (x >= geometry.tableWidth) return Math.min(duration(), geometry.end);
    const { anchors, start, end } = geometry,
      first = anchors[0];
    if (x <= first.x) {
      if (start || !first.tick || (snap && first.x - x <= 8)) return first.tick;
      return Math.round(first.tick * Math.max(0, (x - first.left) / (first.x - first.left)));
    }
    let lo = 0,
      hi = anchors.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (anchors[mid].x <= x) lo = mid + 1;
      else hi = mid;
    }
    const left = anchors[Math.max(0, lo - 1)],
      right = anchors[lo];
    const endX = right?.x ?? Math.min(left.right, geometry.tableWidth - 2);
    const endTick = right?.tick ?? end;
    if (snap && x - left.x <= 8) return left.tick;
    if (snap && endX - x <= 8) return endTick;
    const fraction = endX > left.x ? Math.min(1, Math.max(0, (x - left.x) / (endX - left.x))) : 0;
    return Math.min(duration(), Math.round(left.tick + (endTick - left.tick) * fraction));
  }
  return {
    capacity,
    measure,
    present,
    tickAt,
    xAt,
    pageBounds,
    destroy: () => observer.disconnect(),
  };
}
