var e = (e) => (Math.round(e * 100) / 10).toFixed(1),
  t = (e) => {
    let t = Math.round(e * 10) / 10;
    return t === 0 ? `0 dB` : `${t > 0 ? `+` : ``}${t} dB`;
  },
  n = (e) => `${Math.round(e)} ms`,
  r = (e) => `${Math.round(e * 100)}%`;
export { r as i, e as n, n as r, t };
