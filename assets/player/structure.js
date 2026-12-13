export function expandMeasures(measures, { maxVisits = 8192 } = {}) {
  const ids = new Map(measures.map((m, i) => [m.id, i]));
  const starts = [],
    groups = new Map();
  measures.forEach((m, i) => {
    if (m.repeatStart) starts.push(i);
    if (m.repeatEnd) groups.set(i, { start: starts.pop() ?? 0, count: m.repeatEnd });
  });
  const passes = new Map(),
    jumps = new Map(),
    result = [];
  let index = 0,
    tick = 0,
    lastPass = 1,
    navigated = false,
    mode = null;
  while (index < measures.length) {
    if (result.length >= maxVisits)
      throw Error('Repetições excedem o limite de execução. Revise as voltas e saltos.');
    const m = measures[index];
    const containing = [...groups.entries()]
      .filter(([end, g]) => g.start <= index && index <= end)
      .sort((a, b) => b[1].start - a[1].start)[0];
    const pass = containing ? (passes.get(containing[1].start) ?? 1) : lastPass;
    if (m.ending?.length && !m.ending.includes(pass)) {
      index++;
      continue;
    }
    result.push({
      ...m,
      sourceIndex: index,
      sourceStart: m.start,
      start: tick,
      pass,
      visit: result.length,
    });
    tick += m.duration;
    const jump = m.jump;
    if (
      jump &&
      (jump.condition !== 'afterJump' || navigated) &&
      (!jump.requires || mode === jump.requires) &&
      (jumps.get(m.id) || 0) < (jump.times ?? 1)
    ) {
      const target = ids.get(jump.target);
      if (target === undefined) throw Error(`Salto de ${m.id} aponta para compasso inexistente.`);
      jumps.set(m.id, (jumps.get(m.id) || 0) + 1);
      navigated = true;
      if (jump.al !== undefined) mode = jump.al;
      index = target;
      continue;
    }
    if (m.fine && (m.fine === 'always' || (navigated && (mode === null || mode === 'fine')))) break;
    const group = groups.get(index);
    if (group) {
      const current = passes.get(group.start) ?? 1;
      lastPass = current;
      if (current < group.count) {
        passes.set(group.start, current + 1);
        lastPass = current + 1;
        for (const [, nested] of groups)
          if (nested.start > group.start && nested.start <= index) passes.delete(nested.start);
        index = group.start;
        continue;
      }
    }
    index++;
  }
  return { measures: result, duration: tick };
}
