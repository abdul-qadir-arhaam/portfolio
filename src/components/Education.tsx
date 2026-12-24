import { GraduationCap } from 'lucide-react';
import { EDUCATION } from '../data/portfolio';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

export function Education() {
  return (
    <section id="education" className="border-b border-[var(--border)] py-14 sm:py-20 md:py-24">
      <div className="mx-auto max-w-[1040px] px-4 sm:px-8">
        <Reveal>
          <SectionHeader
            index="04"
            eyebrow="Education"
            title="Academic background."
          />
        </Reveal>

        <ol className="relative m-0 list-none space-y-6 p-0 pl-7 sm:pl-9">
          {/* Vertical hairline rail */}
          <span
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-[9px] w-px bg-[var(--border-strong)] sm:left-[11px]"
          />

          {EDUCATION.map((item, idx) => (
            <li key={item.degree} className="relative">
              {/* Timeline marker */}
              <span
                aria-hidden="true"
                className={`absolute top-2 -left-7 flex h-5 w-5 items-center justify-center rounded-full border sm:-left-9 sm:h-6 sm:w-6 ${
                  item.current
                    ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]'
                    : 'border-[var(--border-strong)] bg-[var(--bg-elevated)] text-[var(--text-muted)]'
                }`}
              >
                <GraduationCap size={11} strokeWidth={2} />
              </span>

              <Reveal delay={idx * 0.05}>
                <div className="flex flex-col gap-4 rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] p-5 sm:flex-row sm:items-start sm:justify-between sm:p-6">
                  <div className="min-w-0">
                    <div className="mb-1.5 flex flex-wrap items-center gap-2">
                      <span className="text-[11px] uppercase tracking-wider text-[var(--text-muted)] font-mono-label">
                        {item.period}
                      </span>
                      {item.current ? (
                        <span className="rounded border border-[var(--accent-border)] bg-[var(--accent-soft)] px-1.5 py-0.5 text-[10px] font-medium text-[var(--accent)]">
                          Current
                        </span>
                      ) : null}
                    </div>

                    <h3 className="text-[1.03rem] font-medium tracking-[-0.015em] leading-snug text-[var(--text)]">
                      {item.degree}
                    </h3>

                    <p className="mt-1.5 text-[0.9rem] text-[var(--text-secondary)]">
                      {item.institution}
                    </p>
                    <p className="mt-0.5 text-[0.83rem] text-[var(--text-muted)]">
                      {item.boardOrUniversity}
                    </p>
                  </div>

                  <div className="shrink-0 border-t border-[var(--border)] pt-3 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-6 sm:text-right">
                    <p className="text-[11px] uppercase tracking-wider text-[var(--text-muted)] font-mono-label">
                      {item.scoreLabel}
                    </p>
                    <p className="mt-0.5 text-2xl font-medium tracking-[-0.03em] text-[var(--text)] tabular-nums">
                      {item.scoreValue}
                    </p>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
