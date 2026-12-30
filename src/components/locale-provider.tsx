"use client";

import { createContext, useContext, useEffect, type ReactNode } from "react";

import { copy, defaultLocale, localeTags, type Locale } from "@/content/site";

/** Key in localStorage that remembers the visitor's language choice. */
export const LANGUAGE_STORAGE_KEY = "locale";

type LocaleContextValue = {
  locale: Locale;
  t: (typeof copy)[Locale];
};

const LocaleContext = createContext<LocaleContextValue>({
  locale: defaultLocale,
  t: copy[defaultLocale],
});

/** Provides one language to the page. The route decides it (/ is English, /fr is French). */
export function LocaleProvider({ locale, children }: { locale: Locale; children: ReactNode }) {
  useEffect(() => {
    document.documentElement.lang = localeTags[locale];
  }, [locale]);

  return (
    <LocaleContext.Provider value={{ locale, t: copy[locale] }}>{children}</LocaleContext.Provider>
  );
}

export function useLocale(): LocaleContextValue {
  return useContext(LocaleContext);
}
