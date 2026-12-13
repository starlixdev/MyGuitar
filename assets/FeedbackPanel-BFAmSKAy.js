import { i as e, l as t, n, s as r } from './preact-DQLwzdTU.js';
import { u as i } from './i18n-S-B_ADX3.js';
import { n as a, t as o } from './turnstile-DRqdR9Zn.js';
import { a as s } from './nudge-DyMlV1YB.js';
import { t as c } from './Sheet-VzOIvnNN.js';
var l = 5e3,
  u = String.raw`[^\s@]+@[^\s@]+\.[^\s@]+`;
RegExp(`^${u}$`);
function d() {
  if (typeof crypto.randomUUID == `function`) return crypto.randomUUID();
  let e = crypto.getRandomValues(new Uint8Array(16));
  ((e[6] = (e[6] & 15) | 64), (e[8] = (e[8] & 63) | 128));
  let t = [...e].map((e) => e.toString(16).padStart(2, `0`)).join(``);
  return `${t.slice(0, 8)}-${t.slice(8, 12)}-${t.slice(12, 16)}-${t.slice(16, 20)}-${t.slice(20)}`;
}
function f({ onClose: f }) {
  let [p, m] = r(() => {
      let e = s.peek();
      return ((s.value = !1), e ? `general` : `bug`);
    }),
    [h, g] = r(``),
    [_, v] = r(``),
    [y, b] = r(!1),
    [x, S] = r(!1),
    [C, w] = r(``),
    T = e(null),
    E = e(!1),
    D = e(null),
    O = e(null),
    k = e(null),
    A = e(``),
    j = e([]);
  t(() => {
    let e = k.current;
    if (x || !e) return;
    let t = !1,
      n = (e) => {
        if (((A.current = e), e)) for (let t of j.current.splice(0)) t(e);
      };
    return (
      a()
        .then((r) => {
          if (t) return;
          let i = r.render(e, {
            sitekey: o,
            action: `feedback`,
            appearance: `interaction-only`,
            theme: `dark`,
            size: `flexible`,
            callback: n,
            'expired-callback': () => n(``),
            'error-callback': () => n(``),
          });
          i && (O.current = { api: r, id: i });
        })
        .catch(() => {}),
      () => {
        ((t = !0),
          O.current && O.current.api.remove(O.current.id),
          (O.current = null),
          (A.current = ``));
      }
    );
  }, [x]);
  let M = () =>
    A.current
      ? Promise.resolve(A.current)
      : new Promise((e) => {
          let t = (t) => {
              (window.clearTimeout(n), e(t));
            },
            n = window.setTimeout(() => {
              ((j.current = j.current.filter((e) => e !== t)), e(``));
            }, 15e3);
          j.current.push(t);
        });
  return n(c, {
    id: `panel-feedback`,
    title: i(`Feedback`),
    kind: `side`,
    onClose: f,
    children: x
      ? n(`div`, {
          class: `feedback-success`,
          role: `status`,
          children: [
            n(`h3`, { children: i(`Thanks for helping Guitoro improve!`) }),
            n(`p`, { children: i(`Your feedback has been received.`) }),
            n(`button`, {
              type: `button`,
              class: `btn btn--primary`,
              onClick: (e) => f(e.detail === 0),
              children: i(`Back to playing`),
            }),
          ],
        })
      : n(`form`, {
          class: `feedback-form`,
          onSubmit: async (e) => {
            if ((e.preventDefault(), E.current)) return;
            let t = e.currentTarget,
              n = JSON.stringify({ kind: p, message: h.trim(), email: _.trim() });
            ((!T.current || T.current.content !== n) && (T.current = { content: n, id: d() }),
              (E.current = !0),
              b(!0),
              w(``));
            let r = !1,
              a = !1;
            try {
              let e = await M();
              if (!e) throw Error(`No Turnstile token`);
              a = !!e;
              let n = await fetch(`/MyGuitar/api/feedback`, {
                method: `POST`,
                headers: { 'Content-Type': `application/json` },
                signal:
                  typeof AbortSignal.timeout == `function` ? AbortSignal.timeout(15e3) : void 0,
                body: JSON.stringify({
                  id: T.current.id,
                  kind: p,
                  message: h.trim(),
                  email: _.trim(),
                  page: location.pathname.slice(0, 512),
                  browser: navigator.userAgent.slice(0, 512),
                  website: new FormData(t).get(`website`) ?? ``,
                  ...(e ? { turnstile: e } : {}),
                }),
              });
              if (n.status === 429) {
                w(i(`Please wait a minute before sending more feedback.`));
                return;
              }
              if (n.status === 400 || n.status === 413) {
                w(i(`Check your message and email address, then try again.`));
                return;
              }
              let o = await n.json();
              if (!n.ok || !o || typeof o != `object` || !(`ok` in o) || o.ok !== !0)
                throw Error(`Feedback unavailable`);
              ((r = !0), S(!0));
            } catch {
              w(i(`Could not send your feedback. Your message is still here. Please try again.`));
            } finally {
              ((E.current = !1),
                b(!1),
                a && !r && O.current && ((A.current = ``), O.current.api.reset(O.current.id)),
                r || requestAnimationFrame(() => D.current?.focus({ preventScroll: !0 })));
            }
          },
          children: [
            n(`p`, {
              class: `feedback-intro`,
              children: i(`Found a problem, have an idea, or just want to tell us what you think?`),
            }),
            n(`fieldset`, {
              disabled: y,
              children: [
                n(`legend`, { children: i(`What would you like to share?`) }),
                n(`div`, {
                  class: `feedback-kinds`,
                  children: [
                    n(`label`, {
                      children: [
                        n(`input`, {
                          type: `radio`,
                          name: `kind`,
                          value: `bug`,
                          checked: p === `bug`,
                          onChange: () => m(`bug`),
                        }),
                        i(`Report a bug`),
                      ],
                    }),
                    n(`label`, {
                      children: [
                        n(`input`, {
                          type: `radio`,
                          name: `kind`,
                          value: `feature`,
                          checked: p === `feature`,
                          onChange: () => m(`feature`),
                        }),
                        i(`Suggest a feature`),
                      ],
                    }),
                    n(`label`, {
                      children: [
                        n(`input`, {
                          type: `radio`,
                          name: `kind`,
                          value: `general`,
                          checked: p === `general`,
                          onChange: () => m(`general`),
                        }),
                        i(`General feedback`),
                      ],
                    }),
                  ],
                }),
                n(`label`, {
                  class: `feedback-field`,
                  for: `feedback-message`,
                  children: [
                    i(`Your message`),
                    n(`textarea`, {
                      ref: D,
                      id: `feedback-message`,
                      name: `message`,
                      required: !0,
                      maxLength: l,
                      rows: 7,
                      value: h,
                      onInput: (e) => g(e.currentTarget.value),
                      'aria-describedby': `feedback-hint`,
                    }),
                  ],
                }),
                n(`p`, {
                  id: `feedback-hint`,
                  class: `feedback-note`,
                  children: i(
                    p === `bug`
                      ? `What were you trying to do, and what happened? Include steps so we can reproduce it.`
                      : p === `feature`
                        ? `What would you like to do, and how would this feature help?`
                        : `Tell us what you enjoy, what could be better, or anything else on your mind.`,
                  ),
                }),
                n(`label`, {
                  class: `feedback-field`,
                  for: `feedback-email`,
                  children: [
                    i(`Email (optional)`),
                    n(`input`, {
                      id: `feedback-email`,
                      type: `email`,
                      name: `email`,
                      autoComplete: `email`,
                      maxLength: 254,
                      pattern: u,
                      value: _,
                      onInput: (e) => v(e.currentTarget.value),
                      'aria-describedby': `feedback-email-hint`,
                    }),
                  ],
                }),
                n(`p`, {
                  id: `feedback-email-hint`,
                  class: `feedback-note`,
                  children: i(`Only if you would like us to reply.`),
                }),
                n(`div`, {
                  class: `feedback-trap`,
                  'aria-hidden': `true`,
                  children: [
                    n(`label`, { for: `feedback-website`, children: `Website` }),
                    n(`input`, {
                      id: `feedback-website`,
                      name: `website`,
                      tabIndex: -1,
                      autoComplete: `off`,
                    }),
                  ],
                }),
              ],
            }),
            n(`p`, {
              class: `feedback-note`,
              children: i(
                `Your message is private. We include this page and browser details to help investigate. Please leave out passwords and other sensitive information.`,
              ),
            }),
            n(`div`, { ref: k, class: `feedback-human` }),
            C && n(`p`, { class: `feedback-error`, role: `alert`, children: C }),
            n(`button`, {
              type: `submit`,
              class: `btn btn--primary`,
              disabled: y || !h.trim(),
              children: i(y ? `Sending...` : `Send feedback`),
            }),
          ],
        }),
  });
}
export { f as default };
