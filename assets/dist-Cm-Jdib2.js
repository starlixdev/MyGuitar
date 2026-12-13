function e(e) {
  return new Promise((t, n) => {
    ((e.oncomplete = e.onsuccess = () => t(e.result)), (e.onabort = e.onerror = () => n(e.error)));
  });
}
function t(t, n) {
  let r,
    i = () => {
      if (r) return r;
      let i = indexedDB.open(t);
      return (
        (i.onupgradeneeded = () => i.result.createObjectStore(n)),
        (r = e(i)),
        r.then(
          (e) => {
            e.onclose = () => (r = void 0);
          },
          () => {
            r = void 0;
          },
        ),
        r
      );
    };
  return (e, t) => i().then((r) => t(r.transaction(n, e).objectStore(n)));
}
var n;
function r() {
  return ((n ||= t(`keyval-store`, `keyval`)), n);
}
function i(t, n = r()) {
  return n(`readonly`, (n) => e(n.get(t)));
}
function a(t, n, i = r()) {
  return i(`readwrite`, (r) => (r.put(n, t), e(r.transaction)));
}
function o(t, n = r()) {
  return n(`readwrite`, (n) => (t.forEach((e) => n.put(e[1], e[0])), e(n.transaction)));
}
function s(t, n = r()) {
  return n(`readonly`, (n) => Promise.all(t.map((t) => e(n.get(t)))));
}
function c(t, n = r()) {
  return n(`readwrite`, (n) => (t.forEach((e) => n.delete(e)), e(n.transaction)));
}
function l(t, n) {
  return (
    (t.openCursor().onsuccess = function () {
      this.result && (n(this.result), this.result.continue());
    }),
    e(t.transaction)
  );
}
function u(t = r()) {
  return t(`readonly`, (t) => {
    if (t.getAllKeys) return e(t.getAllKeys());
    let n = [];
    return l(t, (e) => n.push(e.key)).then(() => n);
  });
}
export { u as a, s as i, c as n, a as o, i as r, o as s, t };
