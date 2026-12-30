"use client";

import {
  Cloud,
  LayoutTemplate,
  Monitor,
  Plug,
  Server,
  Sparkles,
  ShieldCheck,
  Users,
  Wrench,
  type LucideIcon,
} from "lucide-react";

import { useLocale } from "@/components/locale-provider";
import { SectionHeading } from "@/components/section-heading";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { skillLayout, type SkillIcon } from "@/content/site";
import { cn } from "@/lib/utils";

const icons: Record<SkillIcon, LucideIcon> = {
  layout: LayoutTemplate,
  users: Users,
  sparkles: Sparkles,
  server: Server,
  shield: ShieldCheck,
  plug: Plug,
  cloud: Cloud,
  monitor: Monitor,
  tool: Wrench,
};

export function Skills() {
  const { t } = useLocale();
  const groups = t.skills.groups.map((group, index) => ({ ...group, ...skillLayout[index] }));

  // With an odd number of half-width cards, the last one would sit alone on its row,
  // so it spans both columns instead.
  const halfWidthCount = groups.filter((group) => !group.featured).length;
  const lastSpansFullWidth = halfWidthCount % 2 === 1;

  return (
    <section id="skills" aria-labelledby="skills-title" className="border-t py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          id="skills-title"
          index={3}
          label={t.skills.label}
          title={t.skills.title}
          description={t.skills.description}
        />

        <div className="grid gap-4 sm:grid-cols-2">
          {groups.map((group, index) => {
            const Icon = icons[group.icon];
            return (
              <Card
                key={group.title}
                className={cn(
                  "bg-card transition-colors hover:border-primary/40",
                  group.featured && "border-primary/30 sm:col-span-2",
                  lastSpansFullWidth && index === groups.length - 1 && "sm:col-span-2",
                )}
              >
                <CardHeader>
                  <CardTitle className="flex items-center gap-3">
                    <span className="flex size-8 items-center justify-center rounded-md bg-secondary text-secondary-foreground">
                      <Icon className="size-4" aria-hidden="true" />
                    </span>
                    {group.title}
                    {group.featured ? (
                      <span className="ml-auto text-xs font-medium text-primary">
                        {t.skills.mainFocus}
                      </span>
                    ) : null}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <li key={item}>
                        <Badge variant="secondary" className="font-normal">
                          {item}
                        </Badge>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
