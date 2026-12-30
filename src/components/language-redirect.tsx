"use client";

import { useEffect } from "react";

import { LANGUAGE_STORAGE_KEY } from "@/components/locale-provider";
import { defaultLocale, localePaths, locales, type Locale } from "@/content/site";

/** The first language the browser prefers that the site has; otherwise English. */
function browserLocale(): Locale {
  for (const tag of navigator.languages ?? [navigator.language]) {
    const primary = tag.slice(0, 2).toLowerCase();
    const match = locales.find((code) => code === primary);
    if (match) return match;
  }
  return defaultLocale;
}

/**
 * On the English home page, sends the visitor to their language's page.
 * A saved choice wins: if the visitor picked a language before, that one applies,
 * and English stays English. Runs only in the browser, so search engines always
 * see the English page at /.
 */
export function LanguageRedirect() {
  useEffect(() => {
    const saved = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
    const wanted =
      locales.find((code) => code === saved) ?? (saved ? defaultLocale : browserLocale());
    if (wanted !== defaultLocale) window.location.replace(localePaths[wanted]);
  }, []);

  return null;
}
