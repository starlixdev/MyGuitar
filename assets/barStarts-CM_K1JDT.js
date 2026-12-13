function e(e, t) {
  let n = e.trim().split(/\s+/);
  return n.map((e, r) => {
    if (r === 0) return 0;
    let i = /@(\d+)$/.exec(e);
    return i
      ? Number(i[1])
      : n.length === 2
        ? Math.max(1, Math.floor(t / 2)) * 4
        : Math.round((r * t) / n.length) * 4;
  });
}
export { e as t };
