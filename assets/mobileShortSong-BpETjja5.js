import { C as e, ft as t, gt as n, l as r } from './catalog-CrWjazFb.js';
import { a as i, d as a, i as o, n as s, o as c, s as l } from './preact-DQLwzdTU.js';
import { u } from './i18n-S-B_ADX3.js';
import { g as d } from './icons-YXUXUp2S.js';
import { m as f } from './instrumentTiles-CL1DGNNo.js';
import { g as p, x as m } from './presets-DyRXxPv2.js';
import { t as h } from './mobileShort-CGD3EAjx.js';
import { i as g } from './song-session-CYsYccO8.js';
import { l as _, s as v } from './status-BTZgs2Pd.js';
import { r as y } from './progression-pvLVE0Eh.js';
import { i as b, n as x, t as S } from './songPattern-Cmf_14U1.js';
import { t as C } from './SongProgress-vIH4PTRu.js';
import { n as w, t as T } from './PatternStrip-s3aQ2_Nz.js';
function E(e, t, n, r = 44) {
  let i = n >= r * 2 + 6 - 0.25 ? 6 : 2,
    a = Math.min(2, Math.max(1, Math.floor((n + i + 0.25) / (r + i)))),
    o = Math.ceil(e / a),
    s = Math.max(0, Math.floor((t + i + 0.25) / (r + i)));
  return {
    columns: a,
    rows: o,
    width: a * r + (a - 1) * i,
    height: o ? o * r + (o - 1) * i : 0,
    gap: i,
    overflow: o > s,
    capacity: s * a,
  };
}
function D(e, t, n, r, i, a, o, s = !0, c = 44) {
  let l = typeof i == `number` ? [i, i] : [i[0], i[1] ?? i[0]],
    u = n + r,
    d = Math.min(l[1], a),
    f = s ? Math.max(0, d - u) : 0,
    p = (n) => {
      let r = E(e, Math.min(l[0], a) - t, o[0], n),
        i = E(e, l[0] - t, o[0], n),
        s = E(e, l[1] - u - f - 16, o[1], n),
        c = Math.min(s.capacity, s.columns * 2),
        d = e <= i.capacity ? e : Math.min(e, Math.max(r.capacity, e - c)),
        p = [d, e - d],
        m = [t, Math.ceil(u + f + 16)];
      return {
        counts: p,
        tops: m,
        stripHeight: f,
        size: n,
        ends: l,
        rails: p.map((e, t) => E(e, l[t] - m[t], o[t], n)),
      };
    },
    m = p(c);
  if (!m.rails.some((e) => e.overflow)) return m;
  let h = p(c - 2);
  return h.rails.some((e) => e.overflow) ? m : h;
}
function ee(e, t, n, r, i, a = !1, o, s = 44) {
  if (!n)
    return {
      panelWidth: Math.min(i ?? 280, e),
      columns: 1,
      rows: 0,
      padWidth: 0,
      padHeight: 0,
      padRoom: 0,
    };
  let c = a ? 1 : Math.max(1, Math.min(3, Math.floor((t - 11) / (s + 5)))),
    l = Math.max(1, Math.ceil(n / c)),
    u = r === `identity` ? 104 : 92,
    d = o === void 0 ? u : Math.max(u, Math.min(o, e - 12 - l * s - (l - 1) * 6)),
    f = Math.min(i ?? 280, Math.max(d, e - 12 - l * s - (l - 1) * 6)),
    p = Math.max(1, e - f - 12),
    m = Math.max(1, Math.min(n, Math.max(l, Math.floor((p + 6) / (s + 6)))));
  return {
    panelWidth: f,
    columns: m,
    rows: Math.max(1, Math.ceil(n / m)),
    padWidth: s,
    padHeight: s,
    padRoom: p,
  };
}
function te(e, t, n, r = 44) {
  let i = r,
    a = Math.max(1, Math.floor((e - 150 - 12 + 6) / (i + 6))),
    o = Math.max(1, Math.min(3, Math.floor((t - 8 + 6) / (i + 6)))),
    s = Math.min(n, a * o),
    c = Math.max(1, Math.ceil(s / a)),
    l = Math.max(1, Math.ceil(s / c)),
    u = l * i + (l - 1) * 6,
    d = Math.max(104, Math.min(200, e - u - 12));
  return {
    primary: s,
    secondary: n - s,
    panelWidth: d,
    columns: l,
    rows: c,
    padWidth: i,
    padHeight: i,
    padRoom: u,
  };
}
function O(e) {
  return e.some(
    (e) => e.padWidth > 0 && e.columns * e.padWidth + (e.columns - 1) * 6 > e.padRoom + 0.5,
  );
}
function k({ store: e, portrait: t, toolsEdge: n, startEdge: y, neckEnd: E }) {
  let k = e.sessionSong.value,
    A = o(null),
    j = o(null),
    M = o(null),
    N = o(null),
    [P, F] = l(!1),
    [I, L] = l(!1),
    [R, z] = l(!1),
    [B, V] = l(!1),
    [H, U] = l(!1),
    [W, G] = l(null);
  f(M, N, P);
  let K = e.progression.value !== null && k?.id === e.progression.value && !!k.song,
    q = e.transport.value === `playing` ? e.position.value : null,
    J = Math.max(0, Math.floor(q?.bar ?? e.resumeBar.value)),
    ne = i(() => (K && k ? x(k, null, J) : null), [K, k, J]),
    re = i(() => !!(k && x(k, null, 0)?.strum), [k]),
    ie = ne?.strum ?? re,
    Y = i(() => !!k && w(k).tablature, [k]);
  if (
    (c(() => {
      if (!K || !A.current || !j.current) return;
      let e = document.documentElement,
        r = 0,
        i = () => {
          if (!A.current || !j.current) return;
          let r = getComputedStyle(e),
            i = [...document.querySelectorAll(`#pads .short-pad-list`)],
            a = i.reduce(
              (e, t) => e + t.querySelectorAll(`.gs-pad:not(.short-pad-unused)`).length,
              0,
            ),
            o = document.getElementById(`pads`),
            s = (e) => {
              o &&
                o.dataset.newSongPrimaryCount !== String(e) &&
                (o.dataset.newSongPrimaryCount = String(e));
            },
            c = j.current.querySelector(`.new-pattern-strip`),
            l = j.current.getBoundingClientRect(),
            u = c ? l.height - c.getBoundingClientRect().height : l.height;
          if (t) {
            (L(!1), z(!1), V(!1), U(!1));
            for (let t of [`--new-identity-start`, `--new-rhythm-start`]) e.style.removeProperty(t);
            (A.current.style.removeProperty(`width`),
              A.current.style.removeProperty(`height`),
              A.current.removeAttribute(`data-shallow`));
            let t = [
              `--new-identity-room-nut`,
              `--new-identity-room-end`,
              `--new-identity-nut-along`,
              `--new-identity-end-along`,
            ].map((t) => Number.parseFloat(e.style.getPropertyValue(t)));
            if (t.every(Number.isFinite) && t[3] > t[2]) {
              let [e, n, r, i] = t,
                a = Math.max(r, Math.min(i, A.current.getBoundingClientRect().bottom)),
                o = e + ((n - e) * (a - r)) / (i - r);
              A.current.style.width = `${Math.min(144, Math.floor(o - 8))}px`;
            }
            j.current.style.removeProperty(`width`);
            let o = n === `left`,
              d = [...document.querySelectorAll(`.short-fret-labels span`)]
                .map((e) => e.getBoundingClientRect())
                .filter(
                  (e) =>
                    e.bottom > l.top && e.top < (E ?? innerHeight) && e.left > innerWidth / 2 === o,
                ),
              f = Math.min(
                j.current.getBoundingClientRect().width,
                ...d.map((e) => (o ? innerWidth - e.right - 12 : e.left - 12)),
              );
            j.current.style.width = `${Math.max(40, f)}px`;
            let p = [...document.querySelectorAll(`.short-header, .new-guitar-zoom`)].map((e) =>
                e.getBoundingClientRect(),
              ),
              m =
                innerHeight - (Number.parseFloat(r.getPropertyValue(`--new-safe-bottom`)) || 0) - 8,
              g = p.filter((e) => e.top > l.top),
              _ = Math.min(m, ...g.map((e) => e.top - 8)),
              v = i.map((e) => {
                let t = e.getBoundingClientRect();
                return Math.min(
                  m,
                  ...g.filter((e) => e.left < t.right && e.right > t.left).map((e) => e.top - 8),
                );
              }),
              y = Math.ceil(A.current.getBoundingClientRect().bottom + 16),
              b = i.map((e) => e.getBoundingClientRect().width),
              {
                counts: x,
                tops: S,
                rails: C,
                stripHeight: w,
                size: T,
              } = ((e) =>
                D(a, e, l.top, u, v.length === 2 ? v : _, E ?? _, b, !!c, h(innerWidth, !0)))(y);
            (s(x[0]),
              e.style.setProperty(`--new-song-pads-top`, `${y}px`),
              e.style.setProperty(`--new-tools-list-start`, `${S[0]}px`),
              e.style.setProperty(`--new-hand-list-start`, `${S[1]}px`),
              i.forEach((e, t) => {
                let n = C[t];
                (e.style.setProperty(`--new-song-list-columns`, String(n.columns)),
                  e.style.setProperty(`--new-song-pad-rows`, String(n.rows)),
                  e.style.setProperty(`--new-song-pad-gap`, `${n.gap}px`),
                  e.style.setProperty(`--new-song-pad-height`, `${T}px`),
                  e.style.setProperty(`--new-song-pad-width`, `${T}px`),
                  e.style.setProperty(
                    `--new-song-pad-view-height`,
                    `${Math.max(0, (v.length === 2 ? v[t] : _) - S[t])}px`,
                  ),
                  e.toggleAttribute(`data-song-tap-overflow`, n.overflow));
              }),
              j.current.style.setProperty(`--new-pattern-height`, `${w}px`));
          } else {
            let t = (e) => (y === `right` ? innerWidth - e.left : e.right),
              o = (e) =>
                Math.max(
                  0,
                  ...[...document.querySelectorAll(e)].map((e) => {
                    let n = e.getBoundingClientRect();
                    return t(n);
                  }),
                ),
              c = document
                .querySelector(`.new-toolbar--left .new-key-row`)
                ?.getBoundingClientRect(),
              l = o(`.new-toolbar--left .new-key-row`) + 12,
              d =
                o(
                  `.new-toolbar--right .new-key-row, .new-toolbar-meta, .new-play-control > .rb-speed`,
                ) + 12,
              f = document.querySelector(`.short-guitar`)?.getBoundingClientRect(),
              p = f ? Math.max(0, y === `right` ? innerWidth - f.right : f.left) : 0,
              m = Math.min(
                innerWidth - 8,
                (Number.parseFloat(r.getPropertyValue(`--short-neck-room`)) || innerWidth - 20) +
                  10 +
                  p,
              ),
              g = Math.max(190, m - l),
              _ =
                Number.parseFloat(
                  r.getPropertyValue(
                    n === `top` ? `--new-landscape-upper-room` : `--new-landscape-lower-room`,
                  ),
                ) || innerHeight * 0.3,
              v =
                Number.parseFloat(
                  r.getPropertyValue(
                    n === `top` ? `--new-landscape-lower-room` : `--new-landscape-upper-room`,
                  ),
                ) || innerHeight * 0.3,
              b = document.querySelector(`.short-header`)?.getBoundingClientRect(),
              x = n !== `top`,
              S = Math.min(innerWidth - 8, E === void 0 ? m : E + p);
            b &&
              b.top + b.height / 2 < innerHeight / 2 === x &&
              (S = Math.min(S, (y === `right` ? innerWidth - b.right : b.left) - 12));
            let C = Math.max(1, S - d),
              w = (e) => {
                let t = te(g, _, a, e);
                return [t, ee(C, v, t.secondary, `rhythm`, C, !1, Y ? 144 : void 0, e)];
              },
              T = w(h(innerHeight, !1)),
              D = O(T) ? w(T[0].padWidth - 2) : null,
              [k, M] = D && !O(D) ? D : T;
            s(k.primary);
            let N = [k, M],
              P = y === `right` ? innerWidth - d - M.panelWidth : d,
              F = P + M.panelWidth,
              I = [...document.querySelectorAll(`.short-fret-labels span`)]
                .map((e) => e.getBoundingClientRect())
                .filter((e) => e.right > P && e.left < F),
              R = Number.parseFloat(r.getPropertyValue(`--new-pattern-room`)),
              B = Math.min(v + 4, Number.isFinite(R) ? R : 1 / 0) - 8,
              H = Math.min(B, x && I.length ? Math.min(...I.map((e) => e.top)) - 12 : B);
            j.current.style.setProperty(
              `--new-pattern-height`,
              `${Math.min(92, Math.max(32, H - u))}px`,
            );
            let W = N[0].panelWidth,
              G = N[1].panelWidth;
            (L(G < 200 || Math.min(_, v) < 114),
              z(W < 170),
              V(_ < 122),
              U(v < 88),
              (A.current.style.width = `${W}px`),
              c &&
                ((A.current.style.height = `${c.height}px`),
                A.current.toggleAttribute(`data-shallow`, c.height < 80)),
              (j.current.style.width = `${G}px`),
              e.style.setProperty(`--new-identity-start`, `${l}px`),
              e.style.setProperty(`--new-rhythm-start`, `${d}px`),
              i.forEach((t, n) => {
                let r = N[n];
                (e.style.setProperty(
                  n === 0 ? `--new-tools-list-start` : `--new-hand-list-start`,
                  `${(n === 0 ? l : d) + r.panelWidth + 12}px`,
                ),
                  t.style.setProperty(`--new-song-list-columns`, String(r.columns)),
                  t.style.setProperty(`--new-song-pad-width`, `${r.padWidth}px`),
                  t.style.setProperty(`--new-song-pad-height`, `${r.padHeight}px`),
                  t.style.setProperty(`--new-song-pad-room`, `${r.padRoom}px`));
              }));
          }
        },
        a = () => {
          (cancelAnimationFrame(r), (r = requestAnimationFrame(i)));
        },
        o = new ResizeObserver(a);
      (o.observe(A.current),
        o.observe(j.current),
        document
          .querySelectorAll(
            `.new-toolbar, .short-guitar, .short-header, .new-guitar-zoom, #pads .short-pad-list`,
          )
          .forEach((e) => o.observe(e)));
      let s = new MutationObserver(() => {
          (document.querySelectorAll(`#pads .short-pad-list`).forEach((e) => o.observe(e)), a());
        }),
        c = document.getElementById(`pads`);
      c && s.observe(c, { subtree: !0, childList: !0 });
      let l = () =>
          [
            `--new-landscape-upper-room`,
            `--new-landscape-lower-room`,
            `--new-pattern-room`,
            `--new-identity-room-nut`,
            `--new-identity-room-end`,
          ]
            .map((t) => e.style.getPropertyValue(t))
            .join(),
        u = l(),
        d = new MutationObserver(() => {
          let e = l();
          e !== u && ((u = e), a());
        });
      return (
        d.observe(e, { attributes: !0, attributeFilter: [`style`] }),
        window.addEventListener(`resize`, a),
        i(),
        () => {
          (o.disconnect(),
            s.disconnect(),
            d.disconnect(),
            cancelAnimationFrame(r),
            window.removeEventListener(`resize`, a),
            e.style.removeProperty(`--new-song-pads-top`),
            delete document.getElementById(`pads`)?.dataset.newSongPrimaryCount,
            document
              .querySelectorAll(`#pads .short-pad-list`)
              .forEach((e) => e.removeAttribute(`data-song-tap-overflow`)));
          for (let t of [
            `--new-identity-start`,
            `--new-rhythm-start`,
            `--new-tools-list-start`,
            `--new-hand-list-start`,
          ])
            e.style.removeProperty(t);
        }
      );
    }, [K, t, n, y, k?.id, Y, E]),
    !K || !k?.song)
  )
    return null;
  let ae = m(e),
    X = v(ae, k.id.startsWith(`user:`)),
    Z = X.title,
    Q = X.artist ?? ``,
    $ = _(Q, Z),
    oe = Math.max(0, Math.floor(q?.bar ?? e.resumeBar.value)) % Math.max(1, k.bars.length),
    se = b(k, r),
    ce = e.leadPlayer.value
      ? r.find((t) => t.id === k.song.partner && t.song?.instrument === e.instrument.value)
      : void 0,
    le = ce ?? k,
    ue = ce && !k.song.partnerOnClock ? (k.song.bandFrom ?? 1) - 1 : 0,
    de = S(u(le.song.variant ?? (ie ? `Strum` : `Picking`))),
    fe = s(`button`, {
      type: `button`,
      ref: M,
      class: `new-song-style`,
      popovertarget: `new-song-arrangement`,
      'aria-expanded': P,
      'aria-label': `${u(`Playing style`)}: ${de}`,
      children: [s(`span`, { children: de }), s(d, { children: s(`path`, { d: `m6 9 6 6 6-6` }) })],
    });
  return s(a, {
    children: [
      s(`section`, {
        ref: A,
        class: `new-song-identity`,
        'data-narrow': R || void 0,
        'data-tight': B || void 0,
        'aria-label': u(`Current session`),
        children: [
          s(`div`, {
            class: `new-song-art-row`,
            children: [
              $ && $ !== W
                ? s(`img`, {
                    src: `/MyGuitar/artists/${$}-100.png`,
                    width: `64`,
                    height: `64`,
                    alt: ``,
                    onError: () => G($),
                  })
                : s(`span`, {
                    class: `new-song-art-fallback`,
                    children: s(d, {
                      children: [
                        s(`path`, { d: `M9 18V5l12-2v13M9 8l12-2` }),
                        s(`circle`, { cx: `6`, cy: `18`, r: `3` }),
                        s(`circle`, { cx: `18`, cy: `16`, r: `3` }),
                      ],
                    }),
                  }),
              s(`button`, {
                type: `button`,
                class: `new-song-exit`,
                'aria-label': u(`Exit song · Back to free play`),
                title: u(`Exit song · Back to free play`),
                onClick: () => p(e),
                children: s(d, { children: s(`path`, { d: `m6 6 12 12M6 18 18 6` }) }),
              }),
            ],
          }),
          s(`div`, {
            class: `new-song-copy`,
            children: [
              s(`h2`, { title: Z, children: Z }),
              s(`div`, {
                class: `new-song-meta`,
                children: [
                  Q && s(`p`, { class: `new-song-artist`, title: Q, children: Q }),
                  s(`p`, {
                    class: `new-song-key`,
                    children: u(`Key {key}`, { key: e.musicalKey.value }),
                  }),
                ],
              }),
            ],
          }),
          s(`div`, {
            class: `new-song-progress`,
            children: [
              s(`span`, {
                children: u(`Bar {bar} of {total}`, { bar: oe + 1, total: k.bars.length }),
              }),
              s(C, { store: e, p: k }),
            ],
          }),
        ],
      }),
      s(`section`, {
        ref: j,
        class: `new-song-rhythm`,
        'data-timeline': !0,
        'data-axis': t ? `vertical` : `horizontal`,
        'data-compact': I || void 0,
        'data-tight': H || void 0,
        'aria-label': u(`Playing pattern`),
        children: [
          s(`div`, { class: `new-pattern-header`, children: fe }),
          s(T, { store: e, song: le, barShift: ue, horizontal: !t }),
        ],
      }),
      s(`div`, {
        id: `new-song-arrangement`,
        class: `new-song-arrangement metro-menu`,
        ref: N,
        popover: `auto`,
        role: `group`,
        'aria-label': u(`Playing style`),
        onToggle: (e) => F(e.newState === `open`),
        children: [
          s(`header`, {
            children: [
              s(`strong`, { children: u(`Playing style`) }),
              s(`button`, {
                type: `button`,
                'aria-label': u(`Close`),
                onClick: () => N.current?.hidePopover(),
                children: `×`,
              }),
            ],
          }),
          s(`div`, {
            class: `new-song-versions`,
            children: se.map((t) =>
              s(
                `button`,
                {
                  type: `button`,
                  'aria-pressed': t.id === k.id,
                  onClick: () => {
                    (g(e, t), N.current?.hidePopover());
                  },
                  children: [
                    s(`span`, {
                      children: S(
                        u(
                          t.song?.variant ??
                            (t.song?.pattern.kind === `strum` ? `Strum` : `Picking`),
                        ),
                      ),
                    }),
                    t.id === k.id && s(d, { children: s(`path`, { d: `m5 12 4 4 10-10` }) }),
                  ],
                },
                t.id,
              ),
            ),
          }),
        ],
      }),
    ],
  });
}
function A(r, i) {
  let a = r.song;
  if (!a) return null;
  let o = [],
    s = (e) => {
      e !== null && e >= 0 && o.push(Math.max(1, e + i));
    };
  for (let e of y(r.bars, a.key, a.heldTops, a.voicings)) e.frets.forEach(s);
  let c = new Set();
  for (let r of [a.pattern, ...(a.barPatterns ?? [])]) {
    if (!r || r.kind !== `pick` || c.has(r.id)) continue;
    c.add(r.id);
    let i = e(r);
    if (!i || !Array.isArray(i.steps)) continue;
    let a = `byChord` in i ? Object.values(i.byChord ?? {}) : [];
    for (let e of [...i.steps, ...a.flat()])
      for (let r of t(e)) {
        if (r < 0) continue;
        let { fret: e } = n(r);
        e >= 0 && s(e);
      }
  }
  return o.length ? [Math.min(...o), Math.max(...o)] : null;
}
function j(r, i, a, o) {
  let s = r.song;
  if (!s) return null;
  let c = [];
  for (let l = a; l <= o; l++) {
    let a = l % Math.max(1, r.bars.length),
      o = s.barPatterns?.length
        ? s.barPatterns[a] === void 0
          ? s.pattern
          : s.barPatterns[a]
        : s.pattern;
    if (!o || o.kind !== `pick`) continue;
    let u = e(o);
    if (!u || !Array.isArray(u.steps) || !u.steps.length || !(`stepsPerBeat` in u)) continue;
    let d = u.beatsPerBar * u.stepsPerBeat,
      f = l - a + (s.barPatternStart?.[a] ?? a);
    for (let e = 0; e < d; e++) {
      let r = ((l - f) * d + e) % u.steps.length,
        a = [u.steps, ...(`byChord` in u ? Object.values(u.byChord ?? {}) : [])];
      for (let e of a)
        for (let a of t(e[r] ?? ``)) {
          if (a < 0) continue;
          let { fret: e } = n(a);
          e > 0 && c.push(e + i);
        }
    }
  }
  return c.length ? [Math.min(...c), Math.max(...c)] : null;
}
export { k as NewSongRails, A as newSongFretRange, j as newSongFretRangeOfBars };
