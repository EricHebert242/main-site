import { LanguageRedirect } from "@/components/language-redirect";
import { LocaleProvider } from "@/components/locale-provider";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { About } from "@/components/sections/about";
import { Contact } from "@/components/sections/contact";
import { Hero } from "@/components/sections/hero";
import { Skills } from "@/components/sections/skills";
import type { Locale } from "@/content/site";

/** The whole home page in one language. Each route renders it with its own locale. */
export function SiteHome({
  locale,
  redirectFromBrowser = false,
}: {
  locale: Locale;
  redirectFromBrowser?: boolean;
}) {
  return (
    <LocaleProvider locale={locale}>
      {redirectFromBrowser ? <LanguageRedirect /> : null}
      <SiteHeader />
      <main className="flex-1">
        <Hero />
        <About />
        <Skills />
        <Contact />
      </main>
      <SiteFooter />
    </LocaleProvider>
  );
}
