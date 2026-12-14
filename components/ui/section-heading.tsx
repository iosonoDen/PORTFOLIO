type SectionHeadingProps = {
  id?: string;
  eyebrow: string;
  title: string;
  description?: string;
};

export function SectionHeading({ id, eyebrow, title, description }: SectionHeadingProps) {
  return (
    <header className="max-w-3xl">
      <p className="mb-3 font-mono text-[0.8125rem] text-[var(--accent)]">
        {eyebrow}
      </p>
      <h2
        id={id}
        className="text-[2.5rem] font-medium leading-[1.05] tracking-[-0.03em] text-[var(--ink)] sm:text-[4rem]"
      >
        {title}
      </h2>
      {description ? (
        <p className="mt-4 max-w-2xl text-base leading-7 text-[var(--muted)] sm:text-[1.0625rem]">
          {description}
        </p>
      ) : null}
    </header>
  );
}
