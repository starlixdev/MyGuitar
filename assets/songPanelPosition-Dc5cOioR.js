var e = `guitoro:reset-song-panel`;
function t() {
  try {
    localStorage.removeItem(`vg-song-panel-position-v1`);
  } catch {}
  window.dispatchEvent(new Event(e));
}
export { t as n, e as t };
