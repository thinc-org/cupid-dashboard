"use client";
import {
  createContext,
  useContext,
  useState,
  useEffect,
  type ReactNode,
} from "react";
import { LOCALE_COOKIE, type Locale, type Messages } from "./types";
import { en } from "./messages/en";
import { th } from "./messages/th";
const I18n = createContext<{
  locale: Locale;
  setLocale: (value: Locale) => void;
  messages: Messages;
} | null>(null);
export function I18nProvider({
  initialLocale,
  children,
}: {
  initialLocale: Locale;
  children: ReactNode;
}) {
  const [locale, update] = useState(initialLocale);
  const messages = locale === "th" ? th : en;
  useEffect(() => {
    try {
      if (
        !document.cookie
          .split("; ")
          .some((c) => c.startsWith(LOCALE_COOKIE + "=")) &&
        localStorage.getItem(LOCALE_COOKIE) === "th"
      )
        update("th");
    } catch {
      /* Storage may be disabled. */
    }
  }, []);
  useEffect(() => {
    document.documentElement.lang = locale;
    document.title = messages.title;
  }, [locale, messages]);
  function setLocale(next: Locale) {
    update(next);
    try {
      document.cookie =
        LOCALE_COOKIE + "=" + next + "; Path=/; Max-Age=31536000; SameSite=Lax";
    } catch {
      /* Cookies may be blocked. */
    }
    try {
      localStorage.setItem(LOCALE_COOKIE, next);
    } catch {
      /* Storage may be disabled. */
    }
  }
  return (
    <I18n.Provider value={{ locale, setLocale, messages }}>
      {children}
    </I18n.Provider>
  );
}
export function useI18n() {
  const context = useContext(I18n);
  if (!context) throw new Error("Missing I18nProvider");
  return context;
}
