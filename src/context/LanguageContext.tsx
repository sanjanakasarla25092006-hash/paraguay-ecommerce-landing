"use client";

import React, { createContext, useContext, useEffect, useSyncExternalStore } from "react";
import type { Locale } from "@/data/site-config";
import { getDictionary } from "@/data/translations";
import { trackEvent } from "@/lib/analytics";

interface LanguageContextValue {
  locale: Locale;
  setLocale: (next: Locale) => void;
  t: ReturnType<typeof getDictionary>;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);
const LOCALE_STORAGE_KEY = "ferrotecnia_locale";
const LOCALE_CHANGE_EVENT = "ferrotecnia-locale-change";

function subscribeLocale(callback: () => void) {
  window.addEventListener(LOCALE_CHANGE_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(LOCALE_CHANGE_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

function readStoredLocale(): Locale {
  try {
    const saved = window.localStorage.getItem(LOCALE_STORAGE_KEY);
    return saved === "en" ? "en" : "es";
  } catch {
    return "es";
  }
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const locale = useSyncExternalStore(
    subscribeLocale,
    readStoredLocale,
    () => "es" as Locale
  );

  useEffect(() => {
    document.documentElement.lang = locale === "es" ? "es-PY" : "en";
  }, [locale]);

  const setLocale = (next: Locale) => {
    try {
      window.localStorage.setItem(LOCALE_STORAGE_KEY, next);
    } catch {
      // Ignore storage access errors
    }
    window.dispatchEvent(new Event(LOCALE_CHANGE_EVENT));
    trackEvent("language_switch", { locale: next });
  };

  const t = getDictionary(locale);

  return (
    <LanguageContext.Provider value={{ locale, setLocale, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return ctx;
}
