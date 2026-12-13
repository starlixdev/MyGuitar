// Hit-test the line without putting an invisible control over note buttons.
export function mountTabPlayhead(tab, timeline, { transport, selecting, preview, finish }) {
  const cursor = tab.querySelector('.score-playhead');
  let drag = null,
    frame = 0,
    consumed = false;
  function near(e) {
    if (selecting() || e.shiftKey || cursor.hidden || !e.target.closest('tbody td')) return false;
    const rect = cursor.getBoundingClientRect();
    return Math.abs(e.clientX - rect.left - rect.width / 2) <= (e.pointerType === 'touch' ? 14 : 7);
  }
  function down(e) {
    if (!e.isPrimary || e.button !== 0 || drag) return;
    consumed = false;
    if (!near(e)) return;
    drag = { id: e.pointerId, x: e.clientX, moving: false };
    // Keep the original click target until horizontal movement confirms a drag.
    e.target.setPointerCapture(e.pointerId);
  }
  function move(e) {
    if (!drag) {
      if (e.pointerType === 'mouse') tab.toggleAttribute('data-grabbable', near(e));
      return;
    }
    if (e.pointerId !== drag.id) return;
    if (!drag.moving) {
      if (Math.abs(e.clientX - drag.x) < 3) return;
      drag.moving = consumed = true;
      drag.resume = ['playing', 'loading'].includes(transport.state().status);
      tab.setPointerCapture(drag.id);
      tab.setAttribute('data-scrubbing', '');
      tab.focus({ preventScroll: true });
      transport.pause();
    }
    drag.clientX = e.clientX;
    if (!frame)
      frame = requestAnimationFrame(() => {
        frame = 0;
        const tick = timeline.tickAt(drag.clientX, 0, { clamp: true });
        if (tick !== null) preview(tick);
      });
  }
  function end(event, cancelled = false) {
    if (!drag || (event && event.pointerId !== drag.id)) return;
    const { moving, resume, id } = drag;
    drag = null;
    if (!moving) return;
    cancelAnimationFrame(frame);
    frame = 0;
    tab.removeAttribute('data-scrubbing');
    tab.removeAttribute('data-grabbable');
    if (tab.hasPointerCapture(id)) tab.releasePointerCapture(id);
    const tick = cancelled ? null : timeline.tickAt(event.clientX, event.clientY, { clamp: true });
    finish(tick, resume && tick !== null);
  }
  const cancel = () => end(null, true);
  function escape(e) {
    if (e.key !== 'Escape' || !drag?.moving) return;
    e.preventDefault();
    e.stopPropagation();
    cancel();
  }
  tab.addEventListener('pointerdown', down);
  tab.addEventListener('pointermove', move);
  tab.addEventListener('pointerup', (e) => end(e));
  tab.addEventListener('pointerleave', () => tab.removeAttribute('data-grabbable'));
  tab.addEventListener('pointercancel', (e) => end(e, true));
  tab.addEventListener('lostpointercapture', (e) => {
    // Capture transfers from the initial cell to the tab during the drag.
    if (e.target === tab || !drag?.moving) end(e, true);
  });
  tab.addEventListener('keydown', escape);
  window.addEventListener('blur', cancel);
  return {
    cancel,
    consumed: (e) => consumed && e.detail > 0,
    destroy() {
      cancel();
      window.removeEventListener('blur', cancel);
    },
  };
}
