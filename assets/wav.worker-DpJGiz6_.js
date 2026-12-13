function e(e, t) {
  return 44 + e * t * 2;
}
function t(e, t, n, r) {
  let i = r * n * 2,
    a = (t, n) => {
      for (let r = 0; r < n.length; r++) e.setUint8(t + r, n.charCodeAt(r));
    };
  (a(0, `RIFF`),
    e.setUint32(4, 36 + i, !0),
    a(8, `WAVE`),
    a(12, `fmt `),
    e.setUint32(16, 16, !0),
    e.setUint16(20, 1, !0),
    e.setUint16(22, n, !0),
    e.setUint32(24, t, !0),
    e.setUint32(28, t * n * 2, !0),
    e.setUint16(32, n * 2, !0),
    e.setUint16(34, 16, !0),
    a(36, `data`),
    e.setUint32(40, i, !0));
}
function n(e, t, n) {
  let r = n.length,
    i = n[0]?.length ?? 0,
    a = new Int16Array(e, 44 + t * r * 2, i * r);
  for (let e = 0; e < r; e++) {
    let t = n[e];
    for (let n = 0, o = e; n < i; n++, o += r) {
      let e = t[n];
      a[o] = e >= 1 ? 32767 : e <= -1 ? -32768 : Math.round(e < 0 ? e * 32768 : e * 32767);
    }
  }
}
let r = null;
self.onmessage = (i) => {
  let a = i.data;
  try {
    if (a.type === `begin`)
      ((r = new ArrayBuffer(e(a.frames, a.channels))),
        t(new DataView(r), a.sampleRate, a.channels, a.frames));
    else if (a.type === `chunk`) r && n(r, a.offset, a.data);
    else if (r) {
      let e = r;
      ((r = null), self.postMessage({ ok: !0, buf: e }, [e]));
    }
  } catch (e) {
    ((r = null), self.postMessage({ ok: !1, error: String(e) }));
  }
};
