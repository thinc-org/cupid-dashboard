import type { Locale } from "@/lib/i18n/types";

const numbers = {
  en: new Intl.NumberFormat("en-US", { maximumFractionDigits: 1 }),
  th: new Intl.NumberFormat("th-TH-u-nu-latn", { maximumFractionDigits: 1 }),
};
export function formatCount(value: number, locale: Locale = "en") {
  return numbers[locale].format(Math.round(value));
}
export function formatDecimal(value: number, locale: Locale = "en") {
  return numbers[locale].format(value);
}
export function formatPercent(
  part: number,
  total: number,
  locale: Locale = "en",
) {
  return total > 0 ? formatDecimal((part / total) * 100, locale) + "%" : "0%";
}
function dateFormat(locale: Locale, full: boolean) {
  return new Intl.DateTimeFormat(
    locale === "th" ? "th-TH-u-ca-gregory-nu-latn" : "en-US",
    {
      timeZone: "UTC",
      day: "numeric",
      month: "short",
      year: full ? "numeric" : undefined,
    },
  );
}
const short = { en: dateFormat("en", false), th: dateFormat("th", false) };
const full = { en: dateFormat("en", true), th: dateFormat("th", true) };
export function formatShortDate(iso: string, locale: Locale = "en") {
  return short[locale].format(new Date(iso + "T00:00:00Z"));
}
export function formatFullDate(iso: string, locale: Locale = "en") {
  return full[locale].format(new Date(iso + "T00:00:00Z"));
}
