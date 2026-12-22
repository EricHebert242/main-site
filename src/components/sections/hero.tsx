import { ArrowDown, ArrowRight } from "lucide-react";

import { GitHubIcon } from "@/components/icons";
import { buttonVariants } from "@/components/ui/button";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-svh items-center overflow-hidden pt-16"
      aria-labelledby="hero-title"
    >
      <div aria-hidden="true" className="bg-blueprint absolute inset-0" />

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-14 px-6 py-20 lg:grid-cols-[1.15fr_1fr]">
        <div className="animate-in duration-700 fade-in slide-in-from-bottom-2">
          <p className="font-mono text-xs tracking-[0.18em] text-primary uppercase">01 / Intro</p>
          <h1 id="hero-title" className="mt-4 text-5xl font-medium tracking-tight sm:text-6xl">
            {site.name}
          </h1>
          <p className="mt-3 font-mono text-lg text-secondary-foreground">{site.headline}</p>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
            {site.tagline}
          </p>

          <div className="mt-10 flex flex-wrap gap-3">
            <a href="#contact" className={cn(buttonVariants({ size: "lg" }), "h-10 px-4")}>
              Get in touch
              <ArrowRight data-icon="inline-end" />
            </a>
            <a
              href={site.github.url}
              target="_blank"
              rel="noreferrer"
              className={cn(buttonVariants({ variant: "outline", size: "lg" }), "h-10 px-4")}
            >
              <GitHubIcon />
              GitHub
            </a>
          </div>
        </div>

        <CodeCard />
      </div>

      <a
        href="#about"
        aria-label="Scroll to About"
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 items-center gap-2 font-mono text-xs text-muted-foreground transition-colors hover:text-foreground sm:flex"
      >
        scroll <ArrowDown className="size-3.5 animate-bounce" />
      </a>
    </section>
  );
}

function CodeCard() {
  return (
    <figure
      aria-hidden="true"
      className="hidden animate-in overflow-hidden rounded-xl border bg-card/90 font-mono text-[13px] leading-6 shadow-2xl shadow-black/40 duration-700 fade-in slide-in-from-bottom-4 lg:block"
    >
      <div className="flex items-center gap-2 border-b px-4 py-3">
        <span className="size-2.5 rounded-full bg-input" />
        <span className="size-2.5 rounded-full bg-input" />
        <span className="size-2.5 rounded-full bg-input" />
        <span className="ml-3 text-xs text-muted-foreground">developer.ts</span>
      </div>
      <pre className="overflow-x-auto p-5">
        <code>
          <Line n={1}>
            <K>const</K> <V>developer</V> = {"{"}
          </Line>
          <Line n={2}>
            {"  "}
            <P>name</P>: <S>&apos;{site.name}&apos;</S>,
          </Line>
          <Line n={3}>
            {"  "}
            <P>role</P>: <S>&apos;{site.role}&apos;</S>,
          </Line>
          <Line n={4}>
            {"  "}
            <P>focus</P>: [<S>&apos;front-end&apos;</S>, <S>&apos;full stack&apos;</S>],
          </Line>
          <Line n={5}>
            {"  "}
            <P>basedIn</P>: <S>&apos;{site.location}&apos;</S>,
          </Line>
          <Line n={6}>
            {"  "}
            <P>openTo</P>: <S>&apos;new challenges&apos;</S>,
          </Line>
          <Line n={7}>{"};"}</Line>
        </code>
      </pre>
    </figure>
  );
}

function Line({ n, children }: { n: number; children: React.ReactNode }) {
  return (
    <span className="block">
      <span className="mr-5 inline-block w-4 text-right text-muted-foreground/50 select-none">
        {n}
      </span>
      {children}
    </span>
  );
}

const K = ({ children }: { children: React.ReactNode }) => (
  <span className="text-primary">{children}</span>
);
const V = ({ children }: { children: React.ReactNode }) => (
  <span className="text-foreground">{children}</span>
);
const P = ({ children }: { children: React.ReactNode }) => (
  <span className="text-secondary-foreground">{children}</span>
);
const S = ({ children }: { children: React.ReactNode }) => (
  <span className="text-[#a5d6a7]">{children}</span>
);
