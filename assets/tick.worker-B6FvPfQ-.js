let e = null;
self.onmessage = (t) => {
  if ((e !== null && (clearInterval(e), (e = null)), t.data?.cmd === `start`)) {
    let n = Math.max(5, Math.min(100, t.data.ms ?? 25));
    e = setInterval(() => postMessage(0), n);
  }
};
