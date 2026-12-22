type SectionHeadingProps = {
  id: string;
  index: number;
  label: string;
  title: string;
  description?: string;
};

/** The "02 / ABOUT" label plus heading used at the top of each section. */
export function SectionHeading({ id, index, label, title, description }: SectionHeadingProps) {
  return (
    <div className="mb-10 max-w-2xl">
      <p className="font-mono text-xs tracking-[0.18em] text-primary uppercase">
        {String(index).padStart(2, "0")} / {label}
      </p>
      <h2 id={id} className="mt-3 text-3xl font-medium tracking-tight sm:text-4xl">
        {title}
      </h2>
      {description ? <p className="mt-4 text-muted-foreground">{description}</p> : null}
    </div>
  );
}
