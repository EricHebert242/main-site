"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Check, ChevronDown, Globe } from "lucide-react";

import { LANGUAGE_STORAGE_KEY, useLocale } from "@/components/locale-provider";
import { localeNames, localePaths, localeTags, locales } from "@/content/site";
import { cn } from "@/lib/utils";

/**
 * Language dropdown. Each option is a real link to that language's page, so search
 * engines follow them, and the menu still works if a link is opened in a new tab.
 */
export function LanguageSwitcher() {
  const { locale, t } = useLocale();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const menuId = useId();

  // Close on a click outside the menu, or on Escape (returning focus to the button).
  useEffect(() => {
    if (!open) return;

    function onPointerDown(event: PointerEvent) {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    }

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div ref={rootRef} className="relative">
      <button
        ref={buttonRef}
        type="button"
        aria-label={t.ui.languages}
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => setOpen((value) => !value)}
        className="inline-flex h-8 items-center gap-1.5 rounded-md px-2 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
      >
        <Globe className="size-4" aria-hidden="true" />
        <span className="font-medium tabular-nums">{locale.toUpperCase()}</span>
        <ChevronDown
          className={cn("size-3.5 transition-transform", open && "rotate-180")}
          aria-hidden="true"
        />
      </button>

      {open ? (
        <ul
          id={menuId}
          aria-label={t.ui.languages}
          className="absolute right-0 z-50 mt-2 min-w-40 rounded-lg border bg-card p-1 shadow-lg"
        >
          {locales.map((code) => {
            const current = code === locale;
            return (
              <li key={code}>
                <a
                  href={localePaths[code]}
                  hrefLang={localeTags[code]}
                  lang={localeTags[code]}
                  aria-current={current ? "page" : undefined}
                  onClick={() => {
                    window.localStorage.setItem(LANGUAGE_STORAGE_KEY, code);
                    setOpen(false);
                  }}
                  className={cn(
                    "flex items-center justify-between gap-6 rounded-md px-3 py-2 text-sm transition-colors hover:bg-muted",
                    current ? "font-medium text-foreground" : "text-muted-foreground",
                  )}
                >
                  {localeNames[code]}
                  {current ? <Check className="size-4 text-primary" aria-hidden="true" /> : null}
                </a>
              </li>
            );
          })}
        </ul>
      ) : null}
    </div>
  );
}
