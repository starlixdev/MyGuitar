// Space is resolved on release: a tap toggles playback, a hold temporarily doubles
// the current rate. Native editing and modal/menu keyboard controls keep priority.
export function mountPlaybackKeyboard({
  getScore,
  transport,
  toggle,
  start,
  seekByBar,
  holdDelay = 350,
}) {
  let space = null,
    timer = null;
  const playing = () => ['playing', 'loading'].includes(transport.state().status);
  function available(event) {
    if (
      !getScore() ||
      event.ctrlKey ||
      event.metaKey ||
      event.altKey ||
      event.shiftKey ||
      event.isComposing
    )
      return false;
    if (document.querySelector('dialog[open]:not(#music-mobile-controls)')) return false;
    const button = event.target.closest?.('button,[role="button"],[role="tab"]');
    if (button && !button.matches('[data-play],[data-work-play],#music-mobile-play')) return false;
    return !event.target.closest?.(
      'input,textarea,select,summary,a[href],[contenteditable]:not([contenteditable="false"]),[role="textbox"],[role="slider"],[role="spinbutton"],[role="combobox"],[role="menu"],[role="listbox"],[role="radiogroup"],[role="tablist"],[role="dialog"],[aria-haspopup],.myguitar-instruments[open],.main-menu[open],video,audio',
    );
  }
  function consume(event) {
    event.preventDefault();
    event.stopImmediatePropagation();
  }
  function cancel() {
    clearTimeout(timer);
    timer = null;
    const held = space?.held;
    space = null;
    if (held) {
      transport.pause();
      transport.setSpeedMultiplier(1);
    }
  }
  function keydown(event) {
    if (!['Space', 'ArrowLeft', 'ArrowRight'].includes(event.code)) return;
    if (event.code === 'Space' && space) {
      consume(event);
      return;
    }
    if (!available(event)) return;
    consume(event);
    if (event.code !== 'Space') {
      seekByBar(event.code === 'ArrowLeft' ? -1 : 1);
      return;
    }
    if (event.repeat) return;
    const gesture = { held: false, wasPlaying: playing(), score: getScore() };
    space = gesture;
    timer = setTimeout(() => {
      timer = null;
      if (space !== gesture || gesture.score !== getScore()) return;
      gesture.held = true;
      if (gesture.wasPlaying && !playing()) return;
      transport.setSpeedMultiplier(2);
      if (!playing()) void start();
    }, holdDelay);
  }
  function keyup(event) {
    if (event.code !== 'Space' || !space) return;
    consume(event);
    clearTimeout(timer);
    timer = null;
    const gesture = space;
    space = null;
    if (gesture.held) {
      if (!gesture.wasPlaying) transport.pause();
      transport.setSpeedMultiplier(1);
    } else if (available(event) && gesture.score === getScore()) void toggle();
  }
  const visibility = () => {
    if (document.hidden) cancel();
  };
  const focus = (event) => {
    if (space && !available(event)) cancel();
  };
  window.addEventListener('keydown', keydown, true);
  window.addEventListener('keyup', keyup, true);
  window.addEventListener('blur', cancel);
  document.addEventListener('visibilitychange', visibility);
  document.addEventListener('focusin', focus);
  return {
    cancel,
    destroy() {
      cancel();
      window.removeEventListener('keydown', keydown, true);
      window.removeEventListener('keyup', keyup, true);
      window.removeEventListener('blur', cancel);
      document.removeEventListener('visibilitychange', visibility);
      document.removeEventListener('focusin', focus);
    },
  };
}
