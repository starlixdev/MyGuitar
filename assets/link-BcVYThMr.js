import { o as e } from './signals-CSqnLZAQ.js';
import { t } from './msg-Dfvzj6n2.js';
import { o as n } from './i18n-S-B_ADX3.js';
var r = t(`Email code limit reached. Please try again later.`),
  i = t(`Use Google to sign in to this account.`);
async function a(e, n, a, o) {
  let s = await fetch(`/MyGuitar/api/auth/` + e, {
    cache: `no-store`,
    credentials: `same-origin`,
    ...(n && {
      method: `POST`,
      headers: {
        'Content-Type': `application/json`,
        ...(a && { 'Accept-Language': a }),
        ...(o && { 'X-Turnstile-Token': o }),
      },
      body: JSON.stringify(n),
    }),
  });
  if (!s.ok)
    throw e === `profile`
      ? s.status === 409
        ? Error(t(`That username is taken. Try another.`))
        : s.status === 400
          ? Error(t(`Choose another username.`))
          : Error(t(`Could not save your change. Please try again.`))
      : s.status === 429
        ? (await s.json().catch(() => null))?.code === `EMAIL_DAILY_LIMIT`
          ? Error(r)
          : Error(t(`Too many attempts. Wait a minute and try again.`))
        : e === `email-otp/send-verification-otp` && s.status === 403
          ? Error(t(`Verification could not finish. Please try again.`))
          : e === `sign-in/email-otp` &&
              s.status === 403 &&
              (await s.json().catch(() => null))?.code === `GOOGLE_SIGN_IN_REQUIRED`
            ? Error(i)
            : e === `sign-in/email-otp` && s.status < 500
              ? Error(t(`That code did not work. Check it or request a new code.`))
              : Error(t(`Could not reach Guitoro. Please try again.`));
  return s.json();
}
var o = e(0);
async function s() {
  (await a(`sign-out`, {}), o.value++);
}
function c(e, t) {
  let r = new URLSearchParams({ back: e });
  return (
    t && r.set(`next`, t),
    (n.value !== `en` || new URLSearchParams(location.search).has(`lang`)) &&
      r.set(`lang`, n.value),
    `/account/?` + r
  );
}
export { s as a, i, a as n, o, r, c as t };
