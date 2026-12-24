interface SectionHeaderProps {
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
}

export function SectionHeader({ index, eyebrow, title, description }: SectionHeaderProps) {
  return (
    <div className="mb-8 sm:mb-10 md:mb-12">
      <div className="mb-3 flex items-center gap-2.5 text-xs tracking-widest uppercase text-[var(--text-muted)] font-mono-label">
        <span>{index}</span>
        <span aria-hidden="true" className="inline-block h-px w-5 bg-[var(--border-strong)]" />
        <span>{eyebrow}</span>
      </div>
      <h2 className="text-[clamp(1.65rem,2.6vw,2.15rem)] font-medium tracking-[-0.03em] leading-[1.15] text-[var(--text)]">
        {title}
      </h2>
      {description ? (
        <p className="mt-3 max-w-[60ch] text-[0.975rem] leading-relaxed text-[var(--text-secondary)]">
          {description}
        </p>
      ) : null}
    </div>
  );
}
