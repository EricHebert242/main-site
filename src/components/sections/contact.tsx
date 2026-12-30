"use client";

import { ArrowUpRight, Link as LinkIcon, MapPin } from "lucide-react";

import { ContactForm } from "@/components/contact-form";
import { GitHubIcon } from "@/components/icons";
import { useLocale } from "@/components/locale-provider";
import { SectionHeading } from "@/components/section-heading";
import { site } from "@/content/site";

export function Contact() {
  const { t } = useLocale();

  const links = [
    { label: "GitHub", value: site.github.username, href: site.github.url, icon: <GitHubIcon /> },
    ...(site.linkedin
      ? [
          {
            label: "LinkedIn",
            value: t.contact.linkedinValue,
            href: site.linkedin,
            icon: <LinkIcon className="size-4" />,
          },
        ]
      : []),
  ];

  return (
    <section id="contact" aria-labelledby="contact-title" className="border-t py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          id="contact-title"
          index={4}
          label={t.contact.label}
          title={t.contact.title}
          description={t.contact.description}
        />

        <div className="grid gap-10 lg:grid-cols-[1fr_1.6fr]">
          <ul className="space-y-3">
            <li className="flex items-center gap-3 rounded-lg border bg-card p-4 text-sm">
              <MapPin className="size-4 text-primary" aria-hidden="true" />
              <span className="text-muted-foreground">{t.contact.location}</span>
              <span className="ml-auto">{site.location}</span>
            </li>
            {links.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center gap-3 rounded-lg border bg-card p-4 text-sm transition-colors hover:border-primary/40"
                >
                  <span className="text-primary">{link.icon}</span>
                  <span className="text-muted-foreground">{link.label}</span>
                  <span className="ml-auto flex items-center gap-1">
                    {link.value}
                    <ArrowUpRight
                      className="size-3.5 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </a>
              </li>
            ))}
          </ul>

          <ContactForm />
        </div>
      </div>
    </section>
  );
}
