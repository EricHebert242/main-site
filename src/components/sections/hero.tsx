"use client";

import { ArrowRight } from "lucide-react";

import { useLocale } from "@/components/locale-provider";
import { buttonVariants } from "@/components/ui/button";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";

export function Hero() {
  const { t } = useLocale();

  return (
    <section id="home" className="pt-32 pb-20 sm:pb-28" aria-labelledby="hero-title">
      <div className="mx-auto max-w-6xl px-6">
        <p className="text-sm font-medium text-primary">{t.headline}</p>
        <h1
          id="hero-title"
          className="mt-4 max-w-3xl text-5xl leading-[1.05] font-bold tracking-tight text-foreground sm:text-6xl"
        >
          {site.name}
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
          {t.tagline}
        </p>

        <div className="mt-10 flex flex-wrap gap-3">
          <a href="#contact" className={cn(buttonVariants({ size: "lg" }), "h-11 px-5")}>
            {t.hero.cta}
            <ArrowRight data-icon="inline-end" />
          </a>
          <a
            href={site.github.url}
            target="_blank"
            rel="noreferrer"
            className={cn(buttonVariants({ variant: "outline", size: "lg" }), "h-11 px-5")}
          >
            {t.hero.github}
          </a>
        </div>

        <ul className="mt-16 grid gap-4 sm:grid-cols-3">
          {t.hero.highlights.map((item) => (
            <li key={item.title} className="rounded-lg border bg-card p-6">
              <h2 className="text-base font-semibold text-foreground">{item.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
