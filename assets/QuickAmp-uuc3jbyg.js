import { t as e } from './msg-Dfvzj6n2.js';
import { h as t } from './register-BTPuKY8-.js';
import { a as n, i as r, l as i, n as a } from './preact-DQLwzdTU.js';
import { $t as o, Xt as s, Zt as c } from './main-BBPtJzU8.js';
import { u as l } from './i18n-S-B_ADX3.js';
import { f as u, s as d, t as f, u as p } from './presets-DyRXxPv2.js';
import { n as m, t as h } from './song-session-CYsYccO8.js';
import { n as g } from './format-Bi_fdRK5.js';
import { t as _ } from './songPanelPosition-Dc5cOioR.js';
import { a as v, i as y, n as b, r as x, t as S } from './Knob-iO8abSuG.js';
var C = `vg-quick-amp-position-v1`,
  w = 8,
  T = 4,
  E = `button:not(.qamp-grip), input, label, [role="slider"]`;
function D() {
  try {
    let e = JSON.parse(localStorage.getItem(C) ?? `null`);
    return e && Number.isFinite(e.x) && Number.isFinite(e.y) ? { x: e.x, y: e.y } : null;
  } catch {
    return null;
  }
}
function O(e, t) {
  let n = e.closest(`.stage-card`);
  if (!n) return () => {};
  let r = D(),
    i = () => {
      try {
        r ? localStorage.setItem(C, JSON.stringify(r)) : localStorage.removeItem(C);
      } catch {}
    },
    a = { x: 0, y: 0 },
    o = () => {
      if (
        (e.style.removeProperty(`translate`),
        (a = { x: 0, y: 0 }),
        !r || getComputedStyle(e).display === `none`)
      )
        return;
      let t = e.currentCSSZoom || 1,
        i = e.getBoundingClientRect(),
        o = n.getBoundingClientRect(),
        s = n.querySelector(`.guitar-toolbar`)?.getBoundingClientRect(),
        c = Math.max(o.top, s?.height ? s.bottom : o.top) + w,
        l = Math.min(Math.max(r.x, o.left + w - i.left), o.right - w - i.right),
        u = Math.min(Math.max(r.y, c - i.top), o.bottom - w - i.bottom);
      ((a = { x: l, y: u }), (l || u) && (e.style.translate = `${l / t}px ${u / t}px`));
    },
    s = (e) => {
      ((r = e), o());
    },
    c = () => {
      ((r = null), o(), i());
    },
    l = null,
    u = !1,
    d = (n) => {
      if (n.button !== 0 || l) return;
      let r = n.target;
      ((u = r.closest(`.qamp-grip`) === t),
        (u || !r.closest(E)) &&
          ((l = { id: n.pointerId, x: n.clientX, y: n.clientY, from: a, moved: !1 }),
          e.setPointerCapture(n.pointerId),
          u && n.preventDefault()));
    },
    f = (t) => {
      if (!l || l.id !== t.pointerId) return;
      let n = t.clientX - l.x,
        r = t.clientY - l.y;
      if (!l.moved) {
        if (Math.hypot(n, r) < T) return;
        ((l.moved = !0), e.setAttribute(`data-dragging`, ``));
      }
      (t.preventDefault(), s({ x: l.from.x + n, y: l.from.y + r }));
    },
    p = (t) => {
      if (!l || l.id !== t.pointerId) return;
      let n = l.moved;
      ((l = null),
        e.removeAttribute(`data-dragging`),
        e.hasPointerCapture(t.pointerId) && e.releasePointerCapture(t.pointerId),
        n && ((r = a), i()));
    },
    m = (e) => {
      if (e.key === `Home`) {
        (e.preventDefault(), e.stopPropagation(), c());
        return;
      }
      let t = e.shiftKey ? 1 : 10,
        n = {
          ArrowLeft: { x: -t, y: 0 },
          ArrowRight: { x: t, y: 0 },
          ArrowUp: { x: 0, y: -t },
          ArrowDown: { x: 0, y: t },
        }[e.key];
      n &&
        (e.preventDefault(), e.stopPropagation(), s({ x: a.x + n.x, y: a.y + n.y }), (r = a), i());
    },
    h = (e) => {
      (e.key.startsWith(`Arrow`) || e.key === `Home`) && e.stopPropagation();
    },
    g = () => {
      u && c();
    };
  (e.addEventListener(`pointerdown`, d, !0),
    e.addEventListener(`pointermove`, f, !0),
    e.addEventListener(`pointerup`, p),
    e.addEventListener(`pointercancel`, p),
    e.addEventListener(`lostpointercapture`, p),
    e.addEventListener(`dblclick`, g),
    t.addEventListener(`keydown`, m),
    t.addEventListener(`keyup`, h),
    window.addEventListener(_, c),
    window.addEventListener(`resize`, o));
  let v = new MutationObserver(() => {
    l || o();
  });
  v.observe(n, { attributes: !0, attributeFilter: [`style`] });
  let y = !!n.querySelector(`.neck-pattern`),
    b = new MutationObserver(() => {
      let e = !!n.querySelector(`.neck-pattern`);
      e !== y && ((y = e), l || o());
    });
  b.observe(n, { childList: !0, subtree: !0 });
  let x = new ResizeObserver(() => {
    l || o();
  });
  return (
    x.observe(n),
    requestAnimationFrame(o),
    () => {
      (e.removeEventListener(`pointerdown`, d, !0),
        e.removeEventListener(`pointermove`, f, !0),
        e.removeEventListener(`pointerup`, p),
        e.removeEventListener(`pointercancel`, p),
        e.removeEventListener(`lostpointercapture`, p),
        e.removeEventListener(`dblclick`, g),
        t.removeEventListener(`keydown`, m),
        t.removeEventListener(`keyup`, h),
        window.removeEventListener(_, c),
        window.removeEventListener(`resize`, o),
        v.disconnect(),
        b.disconnect(),
        x.disconnect(),
        e.style.removeProperty(`translate`));
    }
  );
}
var k = { min: 0, max: 100, step: 1, pageStep: 10 };
function A({ value: e }) {
  let t = e / 100,
    n = 34 + t * 21;
  return a(`span`, {
    class: `wah-art`,
    'aria-hidden': `true`,
    children: [
      a(`img`, {
        class: `wah-base`,
        src: `/MyGuitar/pedals/crybaby-base.webp`,
        alt: ``,
        draggable: !1,
        style: { clipPath: `inset(${t * 40}% 0 0)` },
      }),
      a(`img`, {
        class: `wah-treadle`,
        src: `/MyGuitar/pedals/crybaby-treadle-raised.webp`,
        alt: ``,
        draggable: !1,
        style: { transform: `translateY(${t * 32}%)` },
      }),
      a(`img`, {
        class: `wah-switch`,
        src: `/MyGuitar/pedals/crybaby-base.webp`,
        alt: ``,
        draggable: !1,
        style: { clipPath: `inset(${n}% 40% 44% 42%)` },
      }),
      a(`img`, { class: `wah-front`, src: `/MyGuitar/pedals/crybaby-base.webp`, alt: ``, draggable: !1 }),
    ],
  });
}
function j({ store: e }) {
  let t = Math.round(e.wah.value * 100),
    o = (t) => {
      e.wah.value = v(t, k) / 100;
    },
    s = n(
      () =>
        b((t) => {
          e.wah.value = v(t, k) / 100;
        }),
      [e],
    );
  i(() => () => s.cancel(), [s]);
  let c = r(null),
    u = (e) => {
      if (c.current?.id !== e.pointerId) return;
      ((c.current = null), s.flush());
      let t = e.currentTarget;
      t.hasPointerCapture(e.pointerId) && t.releasePointerCapture(e.pointerId);
    };
  return a(`div`, {
    class: `wah-pedal`,
    role: `group`,
    'aria-label': l(`Wah pedal`),
    children: [
      a(`div`, {
        class: `wah-rocker`,
        role: `slider`,
        tabIndex: 0,
        'aria-label': l(`Wah position`),
        'aria-orientation': `vertical`,
        'aria-valuemin': 0,
        'aria-valuemax': 100,
        'aria-valuenow': t,
        'aria-valuetext': `${t}%`,
        title: l(`Drag down to press · Double-click to raise`),
        onPointerDown: (e) => {
          e.button === 0 &&
            (e.preventDefault(),
            e.currentTarget.setPointerCapture(e.pointerId),
            (c.current = { id: e.pointerId, y: e.clientY, value: t }));
        },
        onPointerMove: (e) => {
          let t = c.current;
          t?.id === e.pointerId && s.push(x(t.value, e.clientY - t.y, k, e.shiftKey));
        },
        onPointerUp: u,
        onPointerCancel: u,
        onLostPointerCapture: u,
        onDblClick: () => {
          (s.cancel(), o(0));
        },
        onKeyDown: (e) => {
          let n = y(e.key, t, k);
          n !== null && (e.preventDefault(), e.stopPropagation(), o(n));
        },
        onKeyUp: (e) => {
          y(e.key, t, k) !== null && e.stopPropagation();
        },
        children: [
          a(A, { value: t }),
          a(`span`, {
            class: `wah-sweep`,
            'aria-hidden': `true`,
            children: a(`span`, { style: { top: `${t}%` } }),
          }),
        ],
      }),
      a(`label`, {
        class: `wah-readout`,
        children: [
          a(`span`, { children: l(`Wah`) }),
          a(`span`, {
            class: `wah-number`,
            children: [
              a(`input`, {
                type: `number`,
                min: `0`,
                max: `100`,
                step: `1`,
                value: t,
                'aria-label': l(`Wah position percent`),
                onInput: (e) => {
                  let t = e.currentTarget.valueAsNumber;
                  Number.isFinite(t) && o(t);
                },
                onBlur: (e) => {
                  e.currentTarget.value = String(t);
                },
              }),
              a(`span`, { 'aria-hidden': `true`, children: `%` }),
            ],
          }),
        ],
      }),
    ],
  });
}
var M = { min: 0, max: 100, step: 1, pageStep: 10 },
  N = 153;
function P({ value: e, lit: t }) {
  let n = e / 100;
  return a(`span`, {
    class: `wah-art oct-art`,
    'aria-hidden': `true`,
    children: [
      a(`img`, { src: `/MyGuitar/pedals/octave-base-controls.webp`, alt: ``, draggable: !1 }),
      a(`img`, {
        class: `oct-treadle`,
        src: `/MyGuitar/pedals/octave-treadle-raised.webp`,
        alt: ``,
        draggable: !1,
        style: { transform: `translateY(${n * 2.4}%) scaleY(${1 - n * 0.1})` },
      }),
      a(`img`, { src: `/MyGuitar/pedals/octave-knob.webp`, alt: ``, draggable: !1 }),
      a(`svg`, {
        viewBox: `0 0 250 250`,
        children: a(`g`, {
          transform: `translate(194.75 101.25) scale(1 .78)`,
          children: a(`g`, {
            transform: `rotate(${N})`,
            children: a(`path`, {
              d: `M0 -10.75V-2.5`,
              fill: `none`,
              stroke: `#f7f5e9`,
              'stroke-width': `1.65`,
              'stroke-linecap': `round`,
            }),
          }),
        }),
      }),
      a(`img`, {
        class: `oct-led`,
        src: `/MyGuitar/pedals/octave-led-on.webp`,
        alt: ``,
        draggable: !1,
        style: { opacity: +!!t },
      }),
    ],
  });
}
function F({ store: e }) {
  let t = Math.round(e.octaveMix.value * 100),
    o = e.songOctave.value,
    s = o && t > 0,
    c = (t) => {
      o && (e.octaveMix.value = v(t, M) / 100);
    },
    u = n(
      () =>
        b((t) => {
          e.octaveMix.value = v(t, M) / 100;
        }),
      [e],
    );
  i(() => () => u.cancel(), [u]);
  let d = r(null),
    f = (e) => {
      if (d.current?.id !== e.pointerId) return;
      ((d.current = null), u.flush());
      let t = e.currentTarget;
      t.hasPointerCapture(e.pointerId) && t.releasePointerCapture(e.pointerId);
    };
  return a(`div`, {
    class: `wah-pedal oct-pedal`,
    role: `group`,
    'aria-label': l(`Octave pedal`),
    'data-off': !o || void 0,
    children: [
      a(`div`, {
        class: `wah-rocker oct-rocker`,
        role: `slider`,
        tabIndex: 0,
        'aria-label': l(`Octave mix`),
        'aria-disabled': !o || void 0,
        'aria-orientation': `vertical`,
        'aria-valuemin': 0,
        'aria-valuemax': 100,
        'aria-valuenow': t,
        'aria-valuetext': `${t}%`,
        title: l(
          o
            ? `Drag up for the guitar's own pitch, down for the octave · Double-click for the song's setting`
            : `The song doesn't use the octave pedal here`,
        ),
        onPointerDown: (e) => {
          e.button === 0 &&
            o &&
            (e.preventDefault(),
            e.currentTarget.setPointerCapture(e.pointerId),
            (d.current = { id: e.pointerId, y: e.clientY, value: t }));
        },
        onPointerMove: (e) => {
          let t = d.current;
          t?.id === e.pointerId && u.push(x(t.value, e.clientY - t.y, M, e.shiftKey));
        },
        onPointerUp: f,
        onPointerCancel: f,
        onLostPointerCapture: f,
        onDblClick: () => {
          (u.cancel(), c(100));
        },
        onKeyDown: (e) => {
          let n = o ? y(e.key, t, M) : null;
          n !== null && (e.preventDefault(), e.stopPropagation(), c(n));
        },
        onKeyUp: (e) => {
          o && y(e.key, t, M) !== null && e.stopPropagation();
        },
        children: a(P, { value: t, lit: s }),
      }),
      a(`label`, {
        class: `wah-readout`,
        children: [
          a(`span`, { children: l(`Octave`) }),
          a(`span`, {
            class: `wah-number`,
            children: [
              a(`input`, {
                type: `number`,
                min: `0`,
                max: `100`,
                step: `1`,
                value: t,
                disabled: !o,
                'aria-label': l(`Octave mix percent`),
                onInput: (e) => {
                  let t = e.currentTarget.valueAsNumber;
                  Number.isFinite(t) && c(t);
                },
                onBlur: (e) => {
                  e.currentTarget.value = String(t);
                },
              }),
              a(`span`, { 'aria-hidden': `true`, children: `%` }),
            ],
          }),
        ],
      }),
    ],
  });
}
var I = { min: 0, max: 1, step: 0.01, pageStep: 0.1 },
  L = [
    {
      key: `gain`,
      label: e(`Drive`),
      title: e(`Drive · How hard the guitar hits the amp: more distortion`),
    },
    { key: `tone`, label: e(`Tone`), title: e(`Tone · Darker or brighter`) },
    {
      key: `level`,
      label: e(`Level`),
      title: e(`Level · Louder or softer, the distortion stays the same`),
    },
  ],
  R = `clean-electric`;
function z({ store: e }) {
  let n = e.fx.value,
    _ = n.drive,
    v = e.soundPreset.value,
    y = v ? f.find((e) => e.id === v && e.instrument === `electric`) : void 0,
    b = e.sessionSong.value,
    x =
      b && b.id === e.progression.value && b.song?.instrument === `electric` && b.song.preset
        ? b.song
        : null;
  y && e.progression.value === null && (R = y.id);
  let C = (x ? p(x)?.drive : void 0) ?? f.find((e) => e.id === R)?.fx.drive ?? _,
    w = _.type !== `off`,
    T = e.songDrive.value,
    E = o(n.rig, e.songRecord.value),
    D = c(_.gain, T, E),
    k = r(null),
    A = r(null);
  i(() => (k.current && A.current ? O(k.current, A.current) : void 0), []);
  let M = u(e) ? `` : l(y ? y.name : v === null ? `Custom` : `Clean`),
    N = (t) => {
      let n = { ...e.fx.peek(), drive: t };
      ((e.fx.value = n), (e.soundPreset.value = d(e.instrument.peek(), n)));
    },
    P = (t, n) => {
      let r = e.fx.peek().drive;
      if (t !== `gain`) return N({ ...r, [t]: n });
      if (n <= 0) return N({ ...r, type: `off` });
      let i = s(n, T, E, 0.01);
      N({
        ...r,
        type: r.type === `off` ? (C.type === `off` ? `overdrive` : C.type) : r.type,
        gain: i,
      });
    },
    z = (e) => (e === `gain` ? (w ? D : 0) : _[e]),
    B = () => {
      if (((e.wah.value = 0), (e.octaveMix.value = 1), x && m(e))) return;
      let t = f.find((e) => e.id === R && e.instrument === `electric`);
      t && h(e, t);
    },
    V = (e) => (e === `gain` ? (C.type === `off` ? 0 : c(C.gain, T, E)) : C[e]);
  return a(`section`, {
    ref: k,
    class: `qamp`,
    role: `group`,
    'aria-label': l(`Amp`),
    'data-on': w || void 0,
    'data-song': e.progression.value !== null || void 0,
    'data-wait': (e.progression.value !== null && e.transport.value === `countIn`) || void 0,
    children: [
      a(`button`, {
        ref: A,
        type: `button`,
        class: `qamp-grip`,
        'aria-label': l(`Move box`),
        title: l(`Drag to move · Double-click to put it back`),
        children: a(`svg`, {
          viewBox: `0 0 8 20`,
          'aria-hidden': `true`,
          children: [
            a(`circle`, { cx: `2`, cy: `4`, r: `1.2` }),
            a(`circle`, { cx: `6`, cy: `4`, r: `1.2` }),
            a(`circle`, { cx: `2`, cy: `10`, r: `1.2` }),
            a(`circle`, { cx: `6`, cy: `10`, r: `1.2` }),
            a(`circle`, { cx: `2`, cy: `16`, r: `1.2` }),
            a(`circle`, { cx: `6`, cy: `16`, r: `1.2` }),
          ],
        }),
      }),
      a(`div`, {
        class: `qamp-cabinet`,
        children: [
          a(`div`, {
            class: `qamp-top`,
            children: [
              a(`button`, {
                type: `button`,
                class: `qamp-head`,
                title: l(`Amp and effects · Every knob, in the Sound menu`),
                onClick: (n) =>
                  t(e, `fx`, { opener: n.currentTarget, viaKeyboard: n.detail === 0 }),
                children: [
                  a(`span`, {
                    class: `qamp-logo`,
                    'aria-hidden': `true`,
                    children: l(`Amplifier`),
                  }),
                  M && a(`span`, { class: `qamp-name`, children: M }),
                  a(`i`, { class: `qamp-lamp`, 'aria-hidden': `true` }),
                ],
              }),
              a(`button`, {
                type: `button`,
                class: `qamp-reset`,
                'aria-label': l(`Reset`),
                title: l(`Reset`),
                onClick: B,
                children: a(`svg`, {
                  viewBox: `0 0 24 24`,
                  'aria-hidden': `true`,
                  children: a(`path`, { d: `M3 10a9 9 0 1 1 2.6 8.4M3 4v6h6` }),
                }),
              }),
            ],
          }),
          a(`div`, {
            class: `qamp-plate`,
            children: L.map((e) =>
              a(
                `div`,
                {
                  class: `qamp-knob`,
                  title: l(e.title),
                  'data-dim': (!w && e.key !== `gain`) || void 0,
                  children: a(S, {
                    label: l(e.label),
                    value: z(e.key),
                    range: I,
                    defaultValue: V(e.key),
                    format: g,
                    dim: !w && e.key !== `gain`,
                    onChange: (t) => P(e.key, t),
                  }),
                },
                e.key,
              ),
            ),
          }),
        ],
      }),
      e.octavePedal.value ? a(F, { store: e }) : a(j, { store: e }),
    ],
  });
}
export { z as default };
