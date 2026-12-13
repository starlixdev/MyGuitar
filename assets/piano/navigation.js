// Direct manipulation of time; transport updates are limited to one per paint.
export function mountPianoNavigation(canvas, { timeline, seek, begin = () => {} }) {
  const rack = canvas.parentElement.parentElement;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let pointer = null,
    session = null,
    animation = 0,
    wheelAt = 0;
  function start() {
    if (session) return;
    const end = begin();
    const view = timeline();
    session = {
      ...view,
      end,
      current: view.map.seconds(view.position),
      target: view.map.seconds(view.position),
      last: performance.now(),
    };
  }
  function apply(seconds) {
    session.current = Math.max(0, Math.min(session.map.seconds(session.duration), seconds));
    seek(session.map.tick(session.current));
  }
  function finish(cancelled = false) {
    if (!cancelled && session && session.current !== session.target) apply(session.target);
    cancelAnimationFrame(animation);
    animation = 0;
    const end = session?.end;
    session = null;
    const id = pointer?.id;
    pointer = null;
    delete canvas.dataset.dragging;
    if (id !== undefined && canvas.hasPointerCapture(id)) canvas.releasePointerCapture(id);
    end?.({ cancelled });
  }
  function paint(now) {
    animation = 0;
    if (!session) return;
    const distance = session.target - session.current;
    const amount = reduced.matches || pointer ? 1 : 1 - Math.exp(-(now - session.last) / 45);
    session.last = now;
    apply(Math.abs(distance) < 0.001 ? session.target : session.current + distance * amount);
    if (!pointer) {
      if (Math.abs(session.target - session.current) < 0.001 && now - wheelAt > 120) finish();
      else schedule();
    }
  }
  function schedule() {
    if (!animation) animation = requestAnimationFrame(paint);
  }
  function down(event) {
    if (!event.isPrimary) {
      if (pointer) finish(true);
      return;
    }
    if (event.button !== 0 || pointer || !timeline()) return;
    // Continue an unfinished wheel gesture without briefly restarting playback.
    if (session) {
      cancelAnimationFrame(animation);
      animation = 0;
      apply(session.target);
    }
    pointer = {
      id: event.pointerId,
      x: event.clientX,
      y: event.clientY,
      scroll: rack.scrollLeft,
      axis: null,
    };
    canvas.setPointerCapture(event.pointerId);
    canvas.dataset.dragging = 'pending';
    event.preventDefault();
  }
  function move(event) {
    if (!pointer || pointer.id !== event.pointerId) return;
    const dx = event.clientX - pointer.x,
      dy = event.clientY - pointer.y;
    if (!pointer.axis) {
      if (Math.hypot(dx, dy) < 5) return;
      pointer.axis = Math.abs(dx) > Math.abs(dy) ? 'x' : 'y';
      canvas.dataset.dragging = pointer.axis;
      if (pointer.axis === 'y') {
        start();
        pointer.seconds = session.current;
      }
    }
    if (pointer.axis === 'x') rack.scrollLeft = pointer.scroll - dx;
    else {
      session.target = Math.max(
        0,
        Math.min(
          session.map.seconds(session.duration),
          pointer.seconds + (dy / session.height) * session.secondsVisible,
        ),
      );
      schedule();
    }
    event.preventDefault();
  }
  function up(event) {
    if (!pointer || pointer.id !== event.pointerId) return;
    move(event);
    if (session) apply(session.target);
    finish();
  }
  function wheel(event) {
    // Preserve browser zoom and native horizontal trackpad/Shift+wheel scrolling.
    if (
      event.ctrlKey ||
      event.metaKey ||
      event.shiftKey ||
      Math.abs(event.deltaX) > Math.abs(event.deltaY)
    )
      return;
    const view = timeline();
    if (!view || !event.deltaY) return;
    if (pointer) {
      event.preventDefault();
      return;
    }
    const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? view.height : 1;
    const delta = Math.max(-view.height, Math.min(view.height, event.deltaY * unit));
    const current = session?.target ?? view.map.seconds(view.position);
    const target = Math.max(
      0,
      Math.min(
        view.map.seconds(view.duration),
        current + (delta / view.height) * view.secondsVisible,
      ),
    );
    // At either end, let the page keep scrolling instead of trapping the wheel.
    if (target === current) return;
    event.preventDefault();
    start();
    session.target = target;
    wheelAt = performance.now();
    schedule();
  }
  function cancel() {
    finish(true);
  }
  function lostCapture() {
    if (pointer) cancel();
  }
  const visibility = () => {
    if (document.hidden) cancel();
  };
  canvas.addEventListener('pointerdown', down);
  canvas.addEventListener('pointermove', move);
  canvas.addEventListener('pointerup', up);
  canvas.addEventListener('pointercancel', cancel);
  canvas.addEventListener('lostpointercapture', lostCapture);
  canvas.addEventListener('wheel', wheel, { passive: false });
  window.addEventListener('blur', cancel);
  document.addEventListener('visibilitychange', visibility);
  return {
    active: () => !!session,
    cancel,
    destroy() {
      cancel();
      canvas.removeEventListener('pointerdown', down);
      canvas.removeEventListener('pointermove', move);
      canvas.removeEventListener('pointerup', up);
      canvas.removeEventListener('pointercancel', cancel);
      canvas.removeEventListener('lostpointercapture', lostCapture);
      canvas.removeEventListener('wheel', wheel);
      window.removeEventListener('blur', cancel);
      document.removeEventListener('visibilitychange', visibility);
    },
  };
}
