import { a as e, i as t, n, o as r, r as i } from './signals-CSqnLZAQ.js';
var a,
  o,
  s,
  c,
  l,
  u,
  d,
  f,
  p,
  m,
  h,
  g,
  _,
  v,
  y,
  b = {},
  x = [],
  S = /acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i,
  C = Array.isArray;
function w(e, t) {
  for (var n in t) e[n] = t[n];
  return e;
}
function T(e) {
  e && e.parentNode && e.parentNode.removeChild(e);
}
function E(e, t, n) {
  var r,
    i,
    o,
    s = {};
  for (o in t) o == `key` ? (r = t[o]) : o == `ref` ? (i = t[o]) : (s[o] = t[o]);
  if (
    (arguments.length > 2 && (s.children = arguments.length > 3 ? a.call(arguments, 2) : n),
    typeof e == `function` && e.defaultProps != null)
  )
    for (o in e.defaultProps) s[o] === void 0 && (s[o] = e.defaultProps[o]);
  return D(e, s, r, i, null);
}
function D(e, t, n, r, i) {
  var a = {
    type: e,
    props: t,
    key: n,
    ref: r,
    __k: null,
    __: null,
    __b: 0,
    __e: null,
    __c: null,
    constructor: void 0,
    __v: i ?? ++s,
    __i: -1,
    __u: 0,
  };
  return (i == null && o.vnode != null && o.vnode(a), a);
}
function O(e) {
  return e.children;
}
function k(e, t) {
  ((this.props = e), (this.context = t));
}
function A(e, t) {
  if (t == null) return e.__ ? A(e.__, e.__i + 1) : null;
  for (var n; t < e.__k.length; t++) if ((n = e.__k[t]) != null && n.__e != null) return n.__e;
  return typeof e.type == `function` ? A(e) : null;
}
function j(e) {
  if (e.__P && e.__d) {
    var t = e.__v,
      n = t.__e,
      r = [],
      i = [],
      a = w({}, t);
    ((a.__v = t.__v + 1),
      o.vnode && o.vnode(a),
      L(
        e.__P,
        a,
        t,
        e.__n,
        e.__P.namespaceURI,
        32 & t.__u ? [n] : null,
        r,
        n ?? A(t),
        !!(32 & t.__u),
        i,
      ),
      (a.__v = t.__v),
      (a.__.__k[a.__i] = a),
      se(r, a, i),
      (t.__e = t.__ = null),
      a.__e != n && M(a));
  }
}
function M(e) {
  if ((e = e.__) != null && e.__c != null)
    return (
      (e.__e = e.__c.base = null),
      e.__k.some(function (t) {
        if (t != null && t.__e != null) return (e.__e = e.__c.base = t.__e);
      }),
      M(e)
    );
}
function N(e) {
  ((!e.__d && (e.__d = !0) && l.push(e) && !P.__r++) || u != o.debounceRendering) &&
    ((u = o.debounceRendering) || d)(P);
}
function P() {
  try {
    for (var e, t = 1; l.length;)
      (l.length > t && l.sort(f), (e = l.shift()), (t = l.length), j(e));
  } finally {
    l.length = P.__r = 0;
  }
}
function ee(e, t, n, r, i, a, o, s, c, l, u) {
  var d,
    f,
    p,
    m,
    h,
    g,
    _ = (r && r.__k) || x,
    v = t.length;
  for (c = te(n, t, _, c, v), d = 0; d < v; d++)
    (p = n.__k[d]) != null &&
      ((f = (p.__i != -1 && _[p.__i]) || b),
      (p.__i = d),
      (g = L(e, p, f, i, a, o, s, c, l, u)),
      (m = p.__e),
      p.ref && f.ref != p.ref && (f.ref && R(f.ref, null, p), u.push(p.ref, p.__c || m, p)),
      h == null && m != null && (h = m),
      4 & p.__u
        ? ((c = ne(p, c, e)), f.__e && (f.__e = null))
        : typeof p.type == `function` && g !== void 0
          ? (c = g)
          : m && (c = m.nextSibling),
      (p.__u &= -7));
  return ((n.__e = h), c);
}
function te(e, t, n, r, i) {
  var a,
    o,
    s,
    c,
    l,
    u = n.length,
    d = u,
    f = 0;
  for (e.__k = Array(i), a = 0; a < i; a++)
    (o = t[a]) != null && typeof o != `boolean` && typeof o != `function`
      ? (typeof o == `string` ||
        typeof o == `number` ||
        typeof o == `bigint` ||
        o.constructor == String
          ? (o = e.__k[a] = D(null, o, null, null, null))
          : C(o)
            ? (o = e.__k[a] = D(O, { children: o }, null, null, null))
            : o.constructor === void 0 && o.__b > 0
              ? (o = e.__k[a] = D(o.type, o.props, o.key, o.ref ? o.ref : null, o.__v))
              : (e.__k[a] = o),
        (c = a + f),
        (o.__ = e),
        (o.__b = e.__b + 1),
        (s = null),
        (l = o.__i = re(o, n, c, d)) != -1 && (d--, (s = n[l]) && (s.__u |= 2)),
        s == null || s.__v == null
          ? (l == -1 && (i > u ? f-- : i < u && f++), typeof o.type != `function` && (o.__u |= 4))
          : l != c && (l == c - 1 ? f-- : l == c + 1 ? f++ : (l > c ? f-- : f++, (o.__u |= 4))))
      : (e.__k[a] = null);
  if (d)
    for (a = 0; a < u; a++)
      (s = n[a]) != null && !(2 & s.__u) && (s.__e == r && (r = A(s)), ue(s, s));
  return r;
}
function ne(e, t, n) {
  var r, i;
  if (typeof e.type == `function`) {
    for (r = e.__k, i = 0; r && i < r.length; i++) r[i] && ((r[i].__ = e), (t = ne(r[i], t, n)));
    return t;
  }
  e.__e != t &&
    (t && e.type && !t.parentNode && (t = A(e)), (t = n.insertBefore(e.__e, t || null)));
  do t &&= t.nextSibling;
  while (t != null && t.nodeType == 8);
  return t;
}
function F(e, t) {
  return (
    (t ||= []),
    e == null ||
      typeof e == `boolean` ||
      (C(e)
        ? e.some(function (e) {
            F(e, t);
          })
        : t.push(e)),
    t
  );
}
function re(e, t, n, r) {
  var i,
    a,
    o,
    s = e.key,
    c = e.type,
    l = t[n],
    u = l != null && !(2 & l.__u);
  if ((l === null && s == null) || (u && s == l.key && c == l.type)) return n;
  if (r > +!!u) {
    for (i = n - 1, a = n + 1; i >= 0 || a < t.length;)
      if ((l = t[(o = i >= 0 ? i-- : a++)]) != null && !(2 & l.__u) && s == l.key && c == l.type)
        return o;
  }
  return -1;
}
function ie(e, t, n) {
  t[0] == `-`
    ? e.setProperty(t, n ?? ``)
    : (e[t] = n == null ? `` : typeof n != `number` || S.test(t) ? n : n + `px`);
}
function I(e, t, n, r, i) {
  var a, o;
  n: if (t == `style`) {
    if (typeof n == `string`) e.style.cssText = n;
    else {
      if ((typeof r == `string` && (e.style.cssText = r = ``), r))
        for (t in r) (n && t in n) || ie(e.style, t, ``);
      if (n) for (t in n) (r && n[t] == r[t]) || ie(e.style, t, n[t]);
    }
  } else if (t[0] == `o` && t[1] == `n`)
    ((a = t != (t = t.replace(g, `$1`))),
      (o = t.toLowerCase()),
      (t = o in e || t == `onFocusOut` || t == `onFocusIn` ? o.slice(2) : t.slice(2)),
      (e.l ||= {}),
      (e.l[t + a] = n),
      n
        ? r
          ? (n[h] = r[h])
          : ((n[h] = _), e.addEventListener(t, a ? y : v, a))
        : e.removeEventListener(t, a ? y : v, a));
  else {
    if (i == `http://www.w3.org/2000/svg`) t = t.replace(/xlink(H|:h)/, `h`).replace(/sName$/, `s`);
    else if (
      t != `width` &&
      t != `height` &&
      t != `href` &&
      t != `list` &&
      t != `form` &&
      t != `tabIndex` &&
      t != `download` &&
      t != `rowSpan` &&
      t != `colSpan` &&
      t != `role` &&
      t != `popover` &&
      t in e
    )
      try {
        e[t] = n ?? ``;
        break n;
      } catch {}
    typeof n == `function` ||
      (n == null || (!1 === n && t[4] != `-`)
        ? e.removeAttribute(t)
        : e.setAttribute(t, t == `popover` && n == 1 ? `` : n));
  }
}
function ae(e) {
  return function (t) {
    if (this.l) {
      var n = this.l[t.type + e];
      if (t[m] == null) t[m] = _++;
      else if (t[m] < n[h]) return;
      return n(o.event ? o.event(t) : t);
    }
  };
}
function L(e, t, n, r, i, a, s, c, l, u) {
  var d,
    f,
    p,
    m,
    h,
    g,
    _,
    v,
    y,
    b,
    S,
    E,
    D,
    j,
    M,
    N,
    P = t.type;
  if (t.constructor !== void 0) return null;
  (128 & n.__u && ((l = !!(32 & n.__u)), (a = [(c = t.__e = n.__e)])), (d = o.__b) && d(t));
  n: if (typeof P == `function`) {
    f = s.length;
    try {
      if (
        ((y = t.props),
        (b = P.prototype && P.prototype.render),
        (S = (d = P.contextType) && r[d.__c]),
        (E = d ? (S ? S.props.value : d.__) : r),
        n.__c
          ? (v = (p = t.__c = n.__c).__ = p.__E)
          : (b
              ? (t.__c = p = new P(y, E))
              : ((t.__c = p = new k(y, E)), (p.constructor = P), (p.render = de)),
            S && S.sub(p),
            p.state || (p.state = {}),
            (p.__n = r),
            (m = p.__d = !0),
            (p.__h = []),
            (p._sb = [])),
        b && p.__s == null && (p.__s = p.state),
        b &&
          P.getDerivedStateFromProps != null &&
          (p.__s == p.state && (p.__s = w({}, p.__s)),
          w(p.__s, P.getDerivedStateFromProps(y, p.__s))),
        (h = p.props),
        (g = p.state),
        (p.__v = t),
        m)
      )
        (b &&
          P.getDerivedStateFromProps == null &&
          p.componentWillMount != null &&
          p.componentWillMount(),
          b && p.componentDidMount != null && p.__h.push(p.componentDidMount));
      else {
        if (
          (b &&
            P.getDerivedStateFromProps == null &&
            y !== h &&
            p.componentWillReceiveProps != null &&
            p.componentWillReceiveProps(y, E),
          t.__v == n.__v ||
            (!p.__e &&
              p.shouldComponentUpdate != null &&
              !1 === p.shouldComponentUpdate(y, p.__s, E)))
        ) {
          (t.__v != n.__v && ((p.props = y), (p.state = p.__s), (p.__d = !1)),
            (t.__e = n.__e),
            (t.__k = n.__k),
            t.__k.some(function (e) {
              e && (e.__ = t);
            }),
            x.push.apply(p.__h, p._sb),
            (p._sb = []),
            p.__h.length && s.push(p),
            (c = A(n)));
          break n;
        }
        (p.componentWillUpdate != null && p.componentWillUpdate(y, p.__s, E),
          b &&
            p.componentDidUpdate != null &&
            p.__h.push(function () {
              p.componentDidUpdate(h, g, _);
            }));
      }
      if (((p.context = E), (p.props = y), (p.__P = e), (p.__e = !1), (D = o.__r), (j = 0), b))
        ((p.state = p.__s),
          (p.__d = !1),
          D && D(t),
          (d = p.render(p.props, p.state, p.context)),
          x.push.apply(p.__h, p._sb),
          (p._sb = []));
      else
        do
          ((p.__d = !1), D && D(t), (d = p.render(p.props, p.state, p.context)), (p.state = p.__s));
        while (p.__d && ++j < 25);
      ((p.state = p.__s),
        p.getChildContext != null && (r = w(w({}, r), p.getChildContext())),
        b && !m && p.getSnapshotBeforeUpdate != null && (_ = p.getSnapshotBeforeUpdate(h, g)),
        (M = d != null && d.type === O && d.key == null ? ce(d.props.children) : d),
        (c = ee(e, C(M) ? M : [M], t, n, r, i, a, s, c, l, u)),
        (p.base = t.__e),
        (t.__u &= -161),
        p.__h.length && s.push(p),
        v && (p.__E = p.__ = null));
    } catch (e) {
      if (((s.length = f), (t.__v = null), l || a != null)) {
        if (e.then) {
          for (t.__u |= l ? 160 : 128; c && c.nodeType == 8 && c.nextSibling;) c = c.nextSibling;
          (a != null && (a[a.indexOf(c)] = null), (t.__e = c));
        } else if (a != null) for (N = a.length; N--;) T(a[N]);
      } else t.__e = n.__e;
      ((t.__k ??= n.__k || []), e.then || oe(t), o.__e(e, t, n));
    }
  } else
    a == null && t.__v == n.__v
      ? ((t.__k = n.__k), (t.__e = n.__e))
      : (c = t.__e = le(n.__e, t, n, r, i, a, s, l, u));
  return ((d = o.diffed) && d(t), 128 & t.__u ? void 0 : c);
}
function oe(e) {
  e && (e.__c && (e.__c.__e = !0), e.__k && e.__k.some(oe));
}
function se(e, t, n) {
  for (var r = 0; r < n.length; r++) R(n[r], n[++r], n[++r]);
  (o.__c && o.__c(t, e),
    e.some(function (t) {
      try {
        ((e = t.__h),
          (t.__h = []),
          e.some(function (e) {
            e.call(t);
          }));
      } catch (e) {
        o.__e(e, t.__v);
      }
    }));
}
function ce(e) {
  return typeof e != `object` || !e || e.__b > 0
    ? e
    : C(e)
      ? e.map(ce)
      : e.constructor === void 0
        ? w({}, e)
        : null;
}
function le(e, t, n, r, i, s, c, l, u) {
  var d,
    f,
    p,
    m,
    h,
    g,
    _,
    v = n.props || b,
    y = t.props,
    x = t.type;
  if (
    (x == `svg`
      ? (i = `http://www.w3.org/2000/svg`)
      : x == `math`
        ? (i = `http://www.w3.org/1998/Math/MathML`)
        : (i ||= `http://www.w3.org/1999/xhtml`),
    s != null)
  ) {
    for (d = 0; d < s.length; d++)
      if ((h = s[d]) && `setAttribute` in h == !!x && (x ? h.localName == x : h.nodeType == 3)) {
        ((e = h), (s[d] = null));
        break;
      }
  }
  if (e == null) {
    if (x == null) return document.createTextNode(y);
    ((e = document.createElementNS(i, x, y.is && y)),
      (l &&= (o.__m && o.__m(t, s), !1)),
      (s = null));
  }
  if (x == null) v === y || (l && e.data == y) || (e.data = y);
  else {
    if (
      ((s = x == `textarea` && y.defaultValue != null ? null : s && a.call(e.childNodes)),
      !l && s != null)
    )
      for (v = {}, d = 0; d < e.attributes.length; d++) v[(h = e.attributes[d]).name] = h.value;
    for (d in v)
      ((h = v[d]),
        d == `dangerouslySetInnerHTML`
          ? (p = h)
          : d == `children` ||
            d in y ||
            (d == `value` && `defaultValue` in y) ||
            (d == `checked` && `defaultChecked` in y) ||
            I(e, d, null, h, i));
    for (d in y)
      ((h = y[d]),
        d == `children`
          ? (m = h)
          : d == `dangerouslySetInnerHTML`
            ? (f = h)
            : d == `value`
              ? (g = h)
              : d == `checked`
                ? (_ = h)
                : (l && typeof h != `function`) || v[d] === h || I(e, d, h, v[d], i));
    if (f)
      (l || (p && (f.__html == p.__html || f.__html == e.innerHTML)) || (e.innerHTML = f.__html),
        (t.__k = []));
    else if (
      (p && (e.innerHTML = ``),
      ee(
        t.type == `template` ? e.content : e,
        C(m) ? m : [m],
        t,
        n,
        r,
        x == `foreignObject` ? `http://www.w3.org/1999/xhtml` : i,
        s,
        c,
        s ? s[0] : n.__k && A(n, 0),
        l,
        u,
      ),
      s != null)
    )
      for (d = s.length; d--;) T(s[d]);
    (l && x != `textarea`) ||
      ((d = `value`),
      x == `progress` && g == null
        ? e.removeAttribute(`value`)
        : g != null &&
          (g !== e[d] || (x == `progress` && !g) || (x == `option` && g != v[d])) &&
          I(e, d, g, v[d], i),
      (d = `checked`),
      _ != null && _ != e[d] && I(e, d, _, v[d], i));
  }
  return e;
}
function R(e, t, n) {
  try {
    if (typeof e == `function`) {
      var r = typeof e.__u == `function`;
      (r && e.__u(), (r && t == null) || (e.__u = e(t)));
    } else e.current = t;
  } catch (e) {
    o.__e(e, n);
  }
}
function ue(e, t, n) {
  var r, i;
  if (
    (o.unmount && o.unmount(e),
    (r = e.ref) && ((r.current && r.current != e.__e) || R(r, null, t)),
    (r = e.__c) != null)
  ) {
    if (r.componentWillUnmount)
      try {
        r.componentWillUnmount();
      } catch (e) {
        o.__e(e, t);
      }
    r.base = r.__P = r.__n = null;
  }
  if ((r = e.__k))
    for (i = 0; i < r.length; i++) r[i] && ue(r[i], t, n || typeof e.type != `function`);
  (n || T(e.__e), (e.__c = e.__ = e.__e = void 0));
}
function de(e, t, n) {
  return this.constructor(e, n);
}
function z(e, t, n) {
  var r, i, s, c;
  (t == document && (t = document.documentElement),
    o.__ && o.__(e, t),
    (i = (r = typeof n == `function`) ? null : (n && n.__k) || t.__k),
    (s = []),
    (c = []),
    L(
      t,
      (e = ((!r && n) || t).__k = E(O, null, [e])),
      i || b,
      b,
      t.namespaceURI,
      !r && n ? [n] : i ? null : t.firstChild ? a.call(t.childNodes) : null,
      s,
      !r && n ? n : i ? i.__e : t.firstChild,
      r,
      c,
    ),
    se(s, e, c),
    (e.props.children = null));
}
((a = x.slice),
  (o = {
    __e: function (e, t, n, r) {
      for (var i, a, o; (t = t.__);)
        if ((i = t.__c) && !i.__)
          try {
            if (
              ((a = i.constructor) &&
                a.getDerivedStateFromError != null &&
                (i.setState(a.getDerivedStateFromError(e)), (o = i.__d)),
              i.componentDidCatch != null && (i.componentDidCatch(e, r || {}), (o = i.__d)),
              o)
            )
              return (i.__E = i);
          } catch (t) {
            e = t;
          }
      throw e;
    },
  }),
  (s = 0),
  (c = function (e) {
    return e != null && e.constructor === void 0;
  }),
  (k.prototype.setState = function (e, t) {
    var n = this.__s != null && this.__s != this.state ? this.__s : (this.__s = w({}, this.state));
    (typeof e == `function` && (e = e(w({}, n), this.props)),
      e && w(n, e),
      e != null && this.__v && (t && this._sb.push(t), N(this)));
  }),
  (k.prototype.forceUpdate = function (e) {
    this.__v && ((this.__e = !0), e && this.__h.push(e), N(this));
  }),
  (k.prototype.render = O),
  (l = []),
  (d = typeof Promise == `function` ? Promise.prototype.then.bind(Promise.resolve()) : setTimeout),
  (f = function (e, t) {
    return e.__v.__b - t.__v.__b;
  }),
  (P.__r = 0),
  (p = Math.random().toString(8)),
  (m = `__d` + p),
  (h = `__a` + p),
  (g = /(PointerCapture)$|Capture$/i),
  (_ = 0),
  (v = ae(!1)),
  (y = ae(!0)));
var B,
  V,
  H,
  fe,
  U = 0,
  pe = [],
  W = o,
  me = W.__b,
  he = W.__r,
  ge = W.diffed,
  _e = W.__c,
  ve = W.unmount,
  ye = W.__;
function G(e, t) {
  (W.__h && W.__h(V, e, U || t), (U = 0));
  var n = V.__H || (V.__H = { __: [], __h: [] });
  return (e >= n.__.length && n.__.push({}), n.__[e]);
}
function be(e) {
  return ((U = 1), xe(ke, e));
}
function xe(e, t, n) {
  var r = G(B++, 2);
  if (
    ((r.t = e),
    !r.__c &&
      ((r.__ = [
        n ? n(t) : ke(void 0, t),
        function (e) {
          var t = r.__N ? r.__N[0] : r.__[0],
            n = r.t(t, e);
          t !== n && ((r.__N = [n, r.__[1]]), r.__c.setState({}));
        },
      ]),
      (r.__c = V),
      !V.__f))
  ) {
    var i = function (e, t, n) {
      if (!r.__c.__H) return !0;
      var i = !1,
        o = r.__c.props !== e;
      if (
        (r.__c.__H.__.some(function (e) {
          if (e.__N) {
            i = !0;
            var t = e.__[0];
            ((e.__ = e.__N), (e.__N = void 0), t !== e.__[0] && (o = !0));
          }
        }),
        a)
      ) {
        var s = a.call(this, e, t, n);
        return i ? s || o : s;
      }
      return !i || o;
    };
    V.__f = !0;
    var a = V.shouldComponentUpdate,
      o = V.componentWillUpdate;
    ((V.componentWillUpdate = function (e, t, n) {
      if (this.__e) {
        var r = a;
        ((a = void 0), i(e, t, n), (a = r));
      }
      o && o.call(this, e, t, n);
    }),
      (V.shouldComponentUpdate = i));
  }
  return r.__N || r.__;
}
function Se(e, t) {
  var n = G(B++, 3);
  !W.__s && Y(n.__H, t) && ((n.__ = e), (n.u = t), V.__H.__h.push(n));
}
function Ce(e, t) {
  var n = G(B++, 4);
  !W.__s && Y(n.__H, t) && ((n.__ = e), (n.u = t), V.__h.push(n));
}
function we(e) {
  return (
    (U = 5),
    K(function () {
      return { current: e };
    }, [])
  );
}
function K(e, t) {
  var n = G(B++, 7);
  return (Y(n.__H, t) && ((n.__ = e()), (n.__H = t), (n.__h = e)), n.__);
}
function Te() {
  var e = G(B++, 11);
  if (!e.__) {
    for (var t = V.__v; t !== null && !t.__m && t.__ !== null;) t = t.__;
    var n = t.__m || (t.__m = [0, 0]);
    e.__ = `P` + n[0] + `-` + n[1]++;
  }
  return e.__;
}
function Ee() {
  for (var e; (e = pe.shift());) {
    var t = e.__H;
    if (e.__P && t)
      try {
        (t.__h.some(q), t.__h.some(J), (t.__h = []));
      } catch (n) {
        ((t.__h = []), W.__e(n, e.__v));
      }
  }
}
((W.__b = function (e) {
  ((V = null), me && me(e));
}),
  (W.__ = function (e, t) {
    (e && t.__k && t.__k.__m && (e.__m = t.__k.__m), ye && ye(e, t));
  }),
  (W.__r = function (e) {
    (he && he(e), (B = 0));
    var t = (V = e.__c).__H;
    (t &&
      (H === V
        ? ((t.__h = []),
          (V.__h = []),
          t.__.some(function (e) {
            (e.__N && (e.__ = e.__N), (e.u = e.__N = void 0));
          }))
        : (t.__h.some(q), t.__h.some(J), (t.__h = []), (B = 0))),
      (H = V));
  }),
  (W.diffed = function (e) {
    ge && ge(e);
    var t = e.__c;
    (t &&
      t.__H &&
      (t.__H.__h.length &&
        ((pe.push(t) !== 1 && fe === W.requestAnimationFrame) ||
          ((fe = W.requestAnimationFrame) || Oe)(Ee)),
      t.__H.__.some(function (e) {
        e.u &&= ((e.__H = e.u), void 0);
      })),
      (H = V = null));
  }),
  (W.__c = function (e, t) {
    (t.some(function (e) {
      try {
        (e.__h.some(q),
          (e.__h = e.__h.filter(function (e) {
            return !e.__ || J(e);
          })));
      } catch (n) {
        (t.some(function (e) {
          e.__h &&= [];
        }),
          (t = []),
          W.__e(n, e.__v));
      }
    }),
      _e && _e(e, t));
  }),
  (W.unmount = function (e) {
    ve && ve(e);
    var t,
      n = e.__c;
    n &&
      n.__H &&
      (n.__H.__.some(function (e) {
        try {
          q(e);
        } catch (e) {
          t = e;
        }
      }),
      (n.__H = void 0),
      t && W.__e(t, n.__v));
  }));
var De = typeof requestAnimationFrame == `function`;
function Oe(e) {
  var t,
    n = function () {
      (clearTimeout(r), De && cancelAnimationFrame(t), setTimeout(e));
    },
    r = setTimeout(n, 35);
  De && (t = requestAnimationFrame(n));
}
function q(e) {
  var t = V,
    n = e.__c;
  (typeof n == `function` && ((e.__c = void 0), n()), (V = t));
}
function J(e) {
  var t = V;
  ((e.__c = e.__()), (V = t));
}
function Y(e, t) {
  return (
    !e ||
    e.length !== t.length ||
    t.some(function (t, n) {
      return t !== e[n];
    })
  );
}
function ke(e, t) {
  return typeof t == `function` ? t(e) : t;
}
var Ae,
  X,
  je = typeof window < `u` && !!window.__PREACT_SIGNALS_DEVTOOLS__,
  Me = [];
i(function () {
  Ae = this.N;
})();
function Z(e, t) {
  o[e] = t.bind(null, o[e] || function () {});
}
function Q(e) {
  if (X) {
    var t = X;
    ((X = void 0), t());
  }
  X = e && e.S();
}
function Ne(e) {
  var t = this,
    r = e.data,
    a = Fe(r);
  ((a.name = `ReactiveDom`), (a.value = r));
  var o = K(function () {
      for (var e = t, r = t.__v; (r = r.__);)
        if (r.__c) {
          r.__c.__$f |= 4;
          break;
        }
      var o = n(function () {
          var e = a.value.value;
          return e === 0 ? 0 : !0 === e ? `` : e || ``;
        }),
        s = n(function () {
          return !Array.isArray(o.value) && !c(o.value);
        }),
        l = i(function () {
          if (((this.N = Re), s.value)) {
            var t = o.value;
            e.__v && e.__v.__e && e.__v.__e.nodeType === 3 && (e.__v.__e.data = t);
          }
        }),
        u = t.__$u.d;
      return (
        (t.__$u.d = function () {
          (l(), u.call(this));
        }),
        [s, o]
      );
    }, []),
    s = o[0],
    l = o[1];
  return s.value ? l.peek() : l.value;
}
((Ne.displayName = `ReactiveTextNode`),
  Object.defineProperties(t.prototype, {
    constructor: { configurable: !0, value: void 0 },
    type: { configurable: !0, value: Ne },
    props: {
      configurable: !0,
      get: function () {
        var e = this;
        return {
          data: {
            get value() {
              return e.value;
            },
          },
        };
      },
    },
    __b: { configurable: !0, value: 1 },
  }),
  Z(`__b`, function (e, n) {
    if ((Q(), typeof n.type == `string`)) {
      var r,
        i = n.props;
      for (var a in i)
        if (a !== `children`) {
          var o = i[a];
          o instanceof t && (r || (n.__np = r = {}), (r[a] = o), (i[a] = o.peek()));
        }
    }
    e(n);
  }),
  Z(`__r`, function (e, t) {
    if ((e(t), t.type !== O)) {
      Q();
      var n,
        r = t.__c;
      (r &&
        ((r.__$f &= -2),
        (n = r.__$u) === void 0 &&
          (r.__$u = n =
            (function (e, t) {
              var n;
              return (
                i(
                  function () {
                    n = this;
                  },
                  { name: t },
                ),
                (n.c = e),
                n
              );
            })(
              (function (e) {
                return function () {
                  var t;
                  (je && ((t = this.y) == null || t.call(this)), (e.__$f |= 1), e.setState({}));
                };
              })(r),
              typeof t.type == `function` ? t.type.displayName || t.type.name : ``,
            ))),
        Q(n));
    }
  }),
  Z(`__e`, function (e, t, n, r) {
    (Q(), e(t, n, r));
  }),
  Z(`diffed`, function (e, t) {
    Q();
    var n;
    if (typeof t.type == `string` && (n = t.__e)) {
      var r = t.__np,
        i = t.props,
        a = n.U;
      if (a)
        for (var o in a) {
          var s = a[o];
          s === void 0 || (r && o in r) || (s.d(), (a[o] = void 0));
        }
      if (r)
        for (var c in (a || ((a = {}), (n.U = a)), r)) {
          var l = a[c],
            u = r[c];
          l === void 0 ? ((l = Pe(n, c, u, i)), (a[c] = l)) : l.o(u, i);
        }
    }
    e(t);
  }));
function Pe(e, t, n, a) {
  var o = t in e && e.ownerSVGElement === void 0,
    s = r(n);
  return {
    o: function (e, t) {
      ((s.value = e), (a = t));
    },
    d: i(function () {
      this.N = Re;
      var n = s.value.value;
      a[t] !== n &&
        ((a[t] = n),
        o
          ? (e[t] = n)
          : n != null && (!1 !== n || t[4] === `-`)
            ? e.setAttribute(t, n)
            : e.removeAttribute(t));
    }),
  };
}
(Z(`unmount`, function (e, t) {
  if (typeof t.type == `string`) {
    var n = t.__e;
    if (n) {
      var r = n.U;
      if (r)
        for (var i in ((n.U = void 0), r)) {
          var a = r[i];
          a && a.d();
        }
    }
    var o = t.__np;
    if (o) {
      var s = t.props;
      for (var c in o) s[c] = o[c];
    }
    t.__np = void 0;
  } else {
    var l = t.__c;
    if (l) {
      var u = l.__$u;
      u && ((l.__$u = void 0), u.d());
    }
  }
  e(t);
}),
  Z(`__h`, function (e, t, n, r) {
    (r < 3 && (t.__$f |= 2), e(t, n, r));
  }),
  (k.prototype.shouldComponentUpdate = function (e, t) {
    if (this.__R) return !0;
    var n = this.__$u,
      r = n && n.s !== void 0;
    for (var i in t) return !0;
    if (this.__f || (typeof this.u == `boolean` && !0 === this.u)) {
      var a = 2 & this.__$f;
      if (!(r || a || 4 & this.__$f) || 1 & this.__$f) return !0;
    } else if (!(r || 4 & this.__$f) || 3 & this.__$f) return !0;
    for (var o in e) if (o !== `__source` && e[o] !== this.props[o]) return !0;
    for (var s in this.props) if (!(s in e)) return !0;
    return !1;
  }));
function Fe(e, t) {
  return K(function () {
    return r(e, t);
  }, []);
}
var Ie = function (e) {
  queueMicrotask(function () {
    queueMicrotask(e);
  });
};
function Le() {
  e(function () {
    for (var e; (e = Me.shift());) Ae.call(e);
  });
}
function Re() {
  Me.push(this) === 1 && (o.requestAnimationFrame || Ie)(Le);
}
var ze = 0;
Array.isArray;
function Be(e, t, n, r, i, a) {
  t ||= {};
  var s,
    c,
    l = t;
  if (`ref` in l) for (c in ((l = {}), t)) c == `ref` ? (s = t[c]) : (l[c] = t[c]);
  var u = {
    type: e,
    props: l,
    key: n,
    ref: s,
    __k: null,
    __: null,
    __b: 0,
    __e: null,
    __c: null,
    constructor: void 0,
    __v: --ze,
    __i: -1,
    __u: 0,
    __source: i,
    __self: a,
  };
  if (typeof e == `function` && (s = e.defaultProps)) for (c in s) l[c] === void 0 && (l[c] = s[c]);
  return (o.vnode && o.vnode(u), u);
}
function Ve(e, t) {
  for (var n in t) e[n] = t[n];
  return e;
}
function He(e, t) {
  for (var n in e) if (n !== `__source` && !(n in t)) return !0;
  for (var r in t) if (r !== `__source` && e[r] !== t[r]) return !0;
  return !1;
}
function Ue(e, t) {
  ((this.props = e), (this.context = t));
}
(((Ue.prototype = new k()).isPureReactComponent = !0),
  (Ue.prototype.shouldComponentUpdate = function (e, t) {
    return He(this.props, e) || He(this.state, t);
  }));
var We = o.__b;
((o.__b = function (e) {
  (e.type && e.type.__f && e.ref && ((e.props.ref = e.ref), (e.ref = null)), We && We(e));
}),
  typeof Symbol < `u` && Symbol.for);
var Ge = o.__e;
o.__e = function (e, t, n, r) {
  if (e.then) {
    for (var i, a = t; (a = a.__);)
      if ((i = a.__c) && i.__c)
        return (t.__e ?? ((t.__e = n.__e), (t.__k = n.__k || [])), i.__c(e, t));
  }
  Ge(e, t, n, r);
};
var Ke = o.unmount;
function qe(e, t, n) {
  return (
    e &&
      (e.__c &&
        e.__c.__H &&
        (e.__c.__H.__.forEach(function (e) {
          typeof e.__c == `function` && e.__c();
        }),
        (e.__c.__H = null)),
      (e = Ve({}, e)).__c != null &&
        (e.__c.__P === n && (e.__c.__P = t), (e.__c.__e = !0), (e.__c = null)),
      (e.__k =
        e.__k &&
        e.__k.map(function (e) {
          return qe(e, t, n);
        }))),
    e
  );
}
function Je(e, t, n) {
  return (
    e &&
      n &&
      ((e.__v = null),
      (e.__k =
        e.__k &&
        e.__k.map(function (e) {
          return Je(e, t, n);
        })),
      e.__c &&
        e.__c.__P === t &&
        (e.__e && n.appendChild(e.__e), (e.__c.__e = !0), (e.__c.__P = n))),
    e
  );
}
function Ye() {
  ((this.__u = 0), (this.o = null), (this.__b = null));
}
function Xe(e) {
  var t = e.__ && e.__.__c;
  return t && t.__a && t.__a(e);
}
function $() {
  ((this.i = null), (this.l = null));
}
((o.unmount = function (e) {
  var t = e.__c;
  (t && (t.__z = !0), t && t.__R && t.__R(), t && 32 & e.__u && (e.type = null), Ke && Ke(e));
}),
  ((Ye.prototype = new k()).__c = function (e, t) {
    var n = t.__c,
      r = this;
    ((r.o ??= []), r.o.push(n));
    var i = Xe(r.__v),
      a = !1,
      o = function () {
        a || r.__z || ((a = !0), (n.__R = null), i ? i(c) : c());
      };
    n.__R = o;
    var s = n.__P;
    n.__P = null;
    var c = function () {
      if (!--r.__u) {
        if (r.state.__a) {
          var e = r.state.__a;
          r.__v.__k[0] = Je(e, e.__c.__P, e.__c.__O);
        }
        var t;
        for (r.setState({ __a: (r.__b = null) }); (t = r.o.pop());) ((t.__P = s), t.forceUpdate());
      }
    };
    (r.__u++ || 32 & t.__u || r.setState({ __a: (r.__b = r.__v.__k[0]) }), e.then(o, o));
  }),
  (Ye.prototype.componentWillUnmount = function () {
    this.o = [];
  }),
  (Ye.prototype.render = function (e, t) {
    if (this.__b) {
      if (this.__v.__k) {
        var n = document.createElement(`div`),
          r = this.__v.__k[0].__c;
        this.__v.__k[0] = qe(this.__b, n, (r.__O = r.__P));
      }
      this.__b = null;
    }
    var i = t.__a && E(O, null, e.fallback);
    return (i && (i.__u &= -33), [E(O, null, t.__a ? null : e.children), i]);
  }));
var Ze = function (e, t, n) {
  if (
    (++n[1] === n[0] && e.l.delete(t),
    e.props.revealOrder && (e.props.revealOrder[0] !== `t` || !e.l.size))
  )
    for (n = e.i; n;) {
      for (; n.length > 3;) n.pop()();
      if (n[1] < n[0]) break;
      e.i = n = n[2];
    }
};
function Qe(e) {
  return (
    (this.getChildContext = function () {
      return e.context;
    }),
    e.children
  );
}
function $e(e) {
  var t = this,
    n = e.h;
  if (
    ((t.componentWillUnmount = function () {
      (z(null, t.v), (t.v = null), (t.h = null));
    }),
    t.h && t.h !== n && t.componentWillUnmount(),
    !t.v)
  ) {
    for (var r = t.__v; r !== null && !r.__m && r.__ !== null;) r = r.__;
    ((t.h = n),
      (t.v = {
        nodeType: 1,
        parentNode: n,
        childNodes: [],
        __k: { __m: r.__m },
        contains: function () {
          return !0;
        },
        namespaceURI: n.namespaceURI,
        insertBefore: function (e, n) {
          (this.childNodes.push(e), t.h.insertBefore(e, n));
        },
        removeChild: function (e) {
          (this.childNodes.splice(this.childNodes.indexOf(e) >>> 1, 1), t.h.removeChild(e));
        },
      }));
  }
  z(E(Qe, { context: t.context }, e.__v), t.v);
}
function et(e, t) {
  var n = E($e, { __v: e, h: t });
  return ((n.containerInfo = t), n);
}
((($.prototype = new k()).__a = function (e) {
  var t = this,
    n = Xe(t.__v),
    r = t.l.get(e);
  return (
    r[0]++,
    function (i) {
      var a = function () {
        t.props.revealOrder ? (r.push(i), Ze(t, e, r)) : i();
      };
      n ? n(a) : a();
    }
  );
}),
  ($.prototype.render = function (e) {
    ((this.i = null), (this.l = new Map()));
    var t = F(e.children);
    e.revealOrder && e.revealOrder[0] === `b` && t.reverse();
    for (var n = t.length; n--;) this.l.set(t[n], (this.i = [1, 0, this.i]));
    return e.children;
  }),
  ($.prototype.componentDidUpdate = $.prototype.componentDidMount =
    function () {
      var e = this;
      this.l.forEach(function (t, n) {
        Ze(e, n, t);
      });
    }));
var tt = (typeof Symbol < `u` && Symbol.for && Symbol.for(`react.element`)) || 60103,
  nt =
    /^(?:accent|alignment|arabic|baseline|cap|clip(?!PathU)|color|dominant|fill|flood|font|glyph(?!R)|horiz|image(!S)|letter|lighting|marker(?!H|W|U)|overline|paint|pointer|shape|stop|strikethrough|stroke|text(?!L)|transform|underline|unicode|units|v|vector|vert|word|writing|x(?!C))[A-Z]/,
  rt = /^on(Ani|Tra|Tou|BeforeInp|Compo)/,
  it = /[A-Z0-9]/g,
  at = typeof document < `u`,
  ot = function (e) {
    return (typeof Symbol < `u` && typeof Symbol() == `symbol` ? /fil|che|rad/ : /fil|che|ra/).test(
      e,
    );
  };
((k.prototype.isReactComponent = !0),
  [`componentWillMount`, `componentWillReceiveProps`, `componentWillUpdate`].forEach(function (e) {
    Object.defineProperty(k.prototype, e, {
      configurable: !0,
      get: function () {
        return this[`UNSAFE_` + e];
      },
      set: function (t) {
        Object.defineProperty(this, e, { configurable: !0, writable: !0, value: t });
      },
    });
  }));
var st = o.event;
o.event = function (e) {
  return (
    st && (e = st(e)),
    (e.persist = function () {}),
    (e.isPropagationStopped = function () {
      return this.cancelBubble;
    }),
    (e.isDefaultPrevented = function () {
      return this.defaultPrevented;
    }),
    (e.nativeEvent = e)
  );
};
var ct = {
    configurable: !0,
    get: function () {
      return this.class;
    },
  },
  lt = o.vnode;
o.vnode = function (e) {
  (typeof e.type == `string` &&
    (function (e) {
      var t = e.props,
        n = e.type,
        r = {},
        i = n.indexOf(`-`) == -1;
      for (var a in t) {
        var o = t[a];
        if (!(
          (a === `value` && `defaultValue` in t && o == null) ||
          (at && a === `children` && n === `noscript`) ||
          a === `class` ||
          a === `className`
        )) {
          var s = a.toLowerCase();
          (a === `defaultValue` && `value` in t && t.value == null
            ? (a = `value`)
            : a === `download` && !0 === o
              ? (o = ``)
              : s === `translate` && o === `no`
                ? (o = !1)
                : s[0] === `o` && s[1] === `n`
                  ? s === `ondoubleclick`
                    ? (a = `ondblclick`)
                    : s !== `onchange` || (n !== `input` && n !== `textarea`) || ot(t.type)
                      ? s === `onfocus`
                        ? (a = `onfocusin`)
                        : s === `onblur`
                          ? (a = `onfocusout`)
                          : rt.test(a) && (a = s)
                      : (s = a = `oninput`)
                  : i && nt.test(a)
                    ? (a = a.replace(it, `-$&`).toLowerCase())
                    : o === null && (o = void 0),
            s === `oninput` && r[(a = s)] && (a = `oninputCapture`),
            (r[a] = o));
        }
      }
      (n == `select` &&
        (r.multiple &&
          Array.isArray(r.value) &&
          (r.value = F(t.children).forEach(function (e) {
            e.props.selected = r.value.indexOf(e.props.value) != -1;
          })),
        r.defaultValue != null &&
          (r.value = F(t.children).forEach(function (e) {
            e.props.selected = r.multiple
              ? r.defaultValue.indexOf(e.props.value) != -1
              : r.defaultValue == e.props.value;
          }))),
        t.class && !t.className
          ? ((r.class = t.class), Object.defineProperty(r, 'className', ct))
          : t.className && (r.class = r.className = t.className),
        (e.props = r));
    })(e),
    (e.$$typeof = tt),
    lt && lt(e));
};
var ut = o.__r;
o.__r = function (e) {
  (ut && ut(e), e.__c);
};
var dt = o.diffed;
o.diffed = function (e) {
  dt && dt(e);
  var t = e.props,
    n = e.__e;
  n != null &&
    e.type === `textarea` &&
    `value` in t &&
    t.value !== n.value &&
    (n.value = t.value == null ? `` : t.value);
};
export {
  K as a,
  Te as c,
  O as d,
  o as f,
  we as i,
  Se as l,
  Be as n,
  Ce as o,
  Fe as r,
  be as s,
  et as t,
  z as u,
};
