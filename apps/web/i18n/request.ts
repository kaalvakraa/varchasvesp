import { cookies } from "next/headers";
import { getRequestConfig } from "next-intl/server";
import { DEFAULT_LOCALE, READY_LOCALES, baseLocale, withLatinDigits } from "@varchasv/i18n/locales";

export const LOCALE_COOKIE = "vlocale";

// The app keeps URLs language-free; the chosen language lives in a cookie (and on the user profile).
// A caller can still ask for a given language: bilingual invoice prints call
// getTranslations({ locale: second }) whatever the reader's own language is.
export default getRequestConfig(async ({ locale }) => {
  const requested = locale && baseLocale(locale);
  const fromCookie = (await cookies()).get(LOCALE_COOKIE)?.value;
  const code = requested && READY_LOCALES.includes(requested) ? requested
    : fromCookie && READY_LOCALES.includes(fromCookie) ? fromCookie : DEFAULT_LOCALE;
  return {
    locale: withLatinDigits(code),
    messages: (await import(`@varchasv/i18n/messages/${code}.json`)).default,
    timeZone: "Asia/Kolkata",
  };
});
