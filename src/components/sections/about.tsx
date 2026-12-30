"use client";

import { useLocale } from "@/components/locale-provider";
import { SectionHeading } from "@/components/section-heading";
import { Card, CardContent } from "@/components/ui/card";
import { site } from "@/content/site";

export function About() {
  const { t } = useLocale();

  return (
    <section id="about" aria-labelledby="about-title" className="border-t py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading id="about-title" index={2} label={t.about.label} title={t.about.title} />

        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
          <div className="space-y-5 text-lg leading-relaxed text-muted-foreground">
            {t.about.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <Card className="bg-card">
            <CardContent>
              <dl className="divide-y">
                {t.about.facts.map((fact) => (
                  <div key={fact.label} className="grid grid-cols-[8rem_1fr] gap-4 py-3 text-sm">
                    <dt className="text-muted-foreground">{fact.label}</dt>
                    <dd>{fact.value}</dd>
                  </div>
                ))}
                <div className="grid grid-cols-[8rem_1fr] gap-4 py-3 text-sm">
                  <dt className="text-muted-foreground">{t.about.githubLabel}</dt>
                  <dd>
                    <a
                      href={site.github.url}
                      target="_blank"
                      rel="noreferrer"
                      className="text-primary underline-offset-4 hover:underline"
                    >
                      {site.github.username}
                    </a>
                  </dd>
                </div>
              </dl>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
