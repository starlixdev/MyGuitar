export function indexIntervals(notes) {
  const sorted = [...notes].sort((a, b) => a.tick - b.tick),
    max = new Float64Array(sorted.length * 4 + 4);
  function build(node, lo, hi) {
    if (lo >= hi) return;
    if (hi - lo === 1) {
      max[node] = sorted[lo].end;
      return;
    }
    const mid = (lo + hi) >> 1;
    build(node * 2, lo, mid);
    build(node * 2 + 1, mid, hi);
    max[node] = Math.max(max[node * 2], max[node * 2 + 1]);
  }
  build(1, 0, sorted.length);
  function range(start, end) {
    const result = [];
    function visit(node, lo, hi) {
      if (lo >= hi || max[node] <= start || sorted[lo].tick >= end) return;
      if (hi - lo === 1) {
        result.push(sorted[lo]);
        return;
      }
      const mid = (lo + hi) >> 1;
      visit(node * 2, lo, mid);
      visit(node * 2 + 1, mid, hi);
    }
    visit(1, 0, sorted.length);
    return result;
  }
  return { range, at: (tick) => range(tick, tick + 1e-8) };
}
