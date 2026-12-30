import type { MetadataRoute } from "next";

import { localePaths, localeTags, locales, site } from "@/content/site";

// Built once at `next build`, so the sitemap is a static file.
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  // Every language version links to every other one, as hreflang alternates.
  const languages: Record<string, string> = {};
  for (const code of locales) languages[localeTags[code]] = `${site.url}${localePaths[code]}`;

  return locales.map((code) => ({
    url: `${site.url}${localePaths[code]}`,
    lastModified,
    changeFrequency: "monthly",
    priority: code === "en" ? 1 : 0.9,
    alternates: { languages },
  }));
}
