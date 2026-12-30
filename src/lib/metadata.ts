import type { Metadata, Viewport } from "next";

import { copy, localePaths, localeTags, locales, site, type Locale } from "@/content/site";

// Open Graph uses language_REGION tags.
const ogLocales: Record<Locale, string> = {
  en: "en_CA",
  fr: "fr_CA",
  pt: "pt_BR",
  es: "es_ES",
};

/** Shared head settings for every language's root layout. */
export const sharedMetadata: Metadata = {
  metadataBase: new URL(site.url),
  authors: [{ name: site.name, url: site.url }],
  keywords: [
    site.name,
    "tech lead",
    "team lead",
    "full stack developer",
    "front-end developer",
    "React",
    "Montreal",
  ],
};

export const sharedViewport: Viewport = {
  themeColor: "#ffffff",
  colorScheme: "light",
};

/** Hreflang links to every language version, with English as the default. */
function alternateLanguages(): Record<string, string> {
  const links: Record<string, string> = {};
  for (const code of locales) links[localeTags[code]] = localePaths[code];
  links["x-default"] = localePaths.en;
  return links;
}

/** Page metadata for one language, with hreflang links to all versions. */
export function buildMetadata(locale: Locale): Metadata {
  const c = copy[locale];
  const title = `${site.name} · ${c.role}`;
  const path = localePaths[locale];

  return {
    title,
    description: c.description,
    alternates: {
      canonical: path,
      languages: alternateLanguages(),
    },
    openGraph: {
      type: "website",
      url: path,
      siteName: site.name,
      title,
      description: c.description,
      locale: ogLocales[locale],
      alternateLocale: locales.filter((code) => code !== locale).map((code) => ogLocales[code]),
    },
    twitter: {
      card: "summary",
      title,
      description: c.description,
    },
  };
}
