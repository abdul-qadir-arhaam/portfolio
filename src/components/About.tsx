import { ABOUT_FACTS, ABOUT_PARAGRAPHS } from '../data/portfolio';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

export function About() {
  return (
    <section id="about" className="border-b border-[var(--border)] py-14 sm:py-20 md:py-24">
      <div className="mx-auto max-w-[1040px] px-4 sm:px-8">
        <Reveal>
          <SectionHeader
            index="01"
            eyebrow="About"
            title="Curiosity driven by data and practical engineering."
          />
        </Reveal>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          <Reveal delay={0.05} className="lg:col-span-7">
            <div className="space-y-4 text-[0.99rem] leading-[1.78] text-[var(--text-secondary)]">
              {ABOUT_PARAGRAPHS.map((paragraph, idx) => (
                <p
                  key={idx}
                  className={idx === 0 ? 'text-[1.04rem] text-[var(--text)] leading-[1.72]' : ''}
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-5">
            <div className="rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)]">
              <div className="border-b border-[var(--border)] px-5 py-3 text-xs tracking-wider uppercase text-[var(--text-muted)] font-mono-label">
                Snapshot
              </div>
              <dl className="m-0 divide-y divide-[var(--border)]">
                {ABOUT_FACTS.map((fact) => (
                  <div
                    key={fact.label}
                    className="flex flex-col gap-0.5 px-5 py-3.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
                  >
                    <dt className="text-xs font-mono-label text-[var(--text-muted)] shrink-0">
                      {fact.label}
                    </dt>
                    <dd className="m-0 text-sm font-medium text-[var(--text)] sm:text-right tabular-nums">
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
