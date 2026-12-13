var e = `0x4AAAAAAFYW261LrzQZrlq2`,
  t = null;
function n() {
  let e = window.turnstile;
  return e
    ? Promise.resolve(e)
    : ((t ??= new Promise((e, t) => {
        let n = document.createElement(`script`);
        ((n.src = `https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit`),
          (n.async = !0),
          (n.onload = () => {
            let n = window.turnstile;
            n ? e(n) : t(Error(`Turnstile missing`));
          }),
          (n.onerror = () => {
            (n.remove(), t(Error(`Turnstile unavailable`)));
          }),
          document.head.append(n));
      }).catch((e) => {
        throw ((t = null), e);
      })),
      t);
}
export { n, e as t };
