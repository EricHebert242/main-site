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

import { SectionHeading } from "@/components/section-heading";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { skillGroups } from "@/content/site";
import { cn } from "@/lib/utils";

// With an odd number of half-width cards, the last one would sit alone on its row,
// so it spans both columns instead.
const halfWidthCount = skillGroups.filter((group) => !group.featured).length;
const lastSpansFullWidth = halfWidthCount % 2 === 1;

const icons: Record<(typeof skillGroups)[number]["icon"], LucideIcon> = {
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
  return (
    <section id="skills" aria-labelledby="skills-title" className="border-t py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          id="skills-title"
          index={3}
          label="Skills"
          title="What I work with"
          description="Front-end first, with the full stack, security, and team leadership around it."
        />

        <div className="grid gap-4 sm:grid-cols-2">
          {skillGroups.map((group, index) => {
            const Icon = icons[group.icon];
            return (
              <Card
                key={group.title}
                className={cn(
                  "bg-card/60 transition-colors hover:border-primary/40",
                  group.featured && "border-primary/30 sm:col-span-2",
                  lastSpansFullWidth && index === skillGroups.length - 1 && "sm:col-span-2",
                )}
              >
                <CardHeader>
                  <CardTitle className="flex items-center gap-3">
                    <span className="flex size-8 items-center justify-center rounded-md bg-secondary text-secondary-foreground">
                      <Icon className="size-4" aria-hidden="true" />
                    </span>
                    {group.title}
                    {group.featured ? (
                      <span className="ml-auto font-mono text-xs font-normal tracking-wider text-primary uppercase">
                        Main focus
                      </span>
                    ) : null}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <li key={item}>
                        <Badge variant="secondary" className="font-mono font-normal">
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
