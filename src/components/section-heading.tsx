type SectionHeadingProps = {
  id: string;
  index: number;
  label: string;
  title: string;
  description?: string;
};

/** Section label, heading, and optional description used at the top of each section. */
export function SectionHeading({ id, index, label, title, description }: SectionHeadingProps) {
  return (
    <div className="mb-12 max-w-2xl">
      <p className="text-sm font-medium text-primary">
        {String(index).padStart(2, "0")} · {label}
      </p>
      <h2 id={id} className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
        {title}
      </h2>
      {description ? <p className="mt-4 text-lg text-muted-foreground">{description}</p> : null}
    </div>
  );
}
