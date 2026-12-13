var e = `user:draft`,
  t = (e) => e === `user:draft` || !!e?.startsWith(`user:draft:`);
function n() {
  return (
    `user:` +
    (typeof crypto < `u` && `randomUUID` in crypto
      ? crypto.randomUUID()
      : Math.random().toString(36).slice(2) + Date.now().toString(36))
  );
}
export { t as n, n as r, e as t };
