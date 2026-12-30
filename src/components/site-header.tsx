"use client";

import { useState } from "react";
import { Menu } from "lucide-react";

import { LanguageSwitcher } from "@/components/language-switcher";
import { useLocale } from "@/components/locale-provider";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { useActiveSection } from "@/hooks/use-active-section";
import { navItems } from "@/content/site";
import { cn } from "@/lib/utils";

const sectionIds = navItems.map((item) => item.id);

export function SiteHeader() {
  const { t } = useLocale();
  const active = useActiveSection(sectionIds);
  const [open, setOpen] = useState(false);

  return (
    <>
      <a
        href="#about"
        className="sr-only z-50 rounded-md bg-primary px-3 py-2 text-primary-foreground focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        {t.ui.skipToContent}
      </a>
      <header className="fixed inset-x-0 top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <a
            href="#home"
            className="flex flex-col items-center gap-1.5 font-mono leading-none"
            aria-label={t.ui.backToTop}
          >
            <span className="text-sm font-medium tracking-wider">
              EH<span className="text-primary">.</span>
            </span>
            {/* The negative right margin cancels the letter spacing after the last
                character, so the tag stays centered under the monogram. */}
            <span className="-mr-[0.18em] text-xs tracking-[0.18em] text-primary">
              &lt;<span className="text-muted-foreground">Coder</span>/&gt;
            </span>
          </a>

          <div className="flex items-center gap-2">
            <nav aria-label="Main" className="hidden md:block">
              <ul className="flex items-center gap-1">
                {navItems.map((item) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      aria-current={active === item.id ? "true" : undefined}
                      className={cn(
                        "relative rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground",
                        "aria-[current=true]:text-foreground",
                        "after:absolute after:inset-x-3 after:bottom-1 after:h-px after:bg-primary after:opacity-0 after:transition-opacity aria-[current=true]:after:opacity-100",
                      )}
                    >
                      {t.nav[item.id]}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <LanguageSwitcher />

            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger
                render={
                  <Button
                    variant="ghost"
                    size="icon"
                    className="md:hidden"
                    aria-label={t.ui.openMenu}
                  />
                }
              >
                <Menu />
              </SheetTrigger>
              <SheetContent side="right" className="w-64 bg-card p-6 pt-14">
                <SheetTitle className="sr-only">{t.ui.menu}</SheetTitle>
                <nav aria-label="Mobile">
                  <ul className="flex flex-col gap-1">
                    {navItems.map((item, index) => (
                      <li key={item.id}>
                        <a
                          href={`#${item.id}`}
                          onClick={() => setOpen(false)}
                          aria-current={active === item.id ? "true" : undefined}
                          className="flex items-baseline gap-3 rounded-md px-3 py-2.5 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground aria-[current=true]:text-foreground"
                        >
                          <span className="text-xs text-primary tabular-nums">
                            {String(index + 1).padStart(2, "0")}
                          </span>
                          {t.nav[item.id]}
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>
    </>
  );
}
