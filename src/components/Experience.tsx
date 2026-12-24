import { Award, Check, Users } from 'lucide-react';
import { ACHIEVEMENTS, LEADERSHIP_ROLE, OTHER_INTERESTS } from '../data/portfolio';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

export function Experience() {
  return (
    <section id="experience" className="border-b border-[var(--border)] py-14 sm:py-20 md:py-24">
      <div className="mx-auto max-w-[1040px] px-4 sm:px-8">
        <Reveal>
          <SectionHeader
            index="05"
            eyebrow="Beyond Coding"
            title="Leadership & activities."
            description="Student leadership, hackathons, certifications, and interests outside the editor."
          />
        </Reveal>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Featured leadership role */}
          <Reveal delay={0.04} className="lg:col-span-7">
            <article className="flex h-full flex-col rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] p-5 sm:p-6">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--accent)] font-mono-label">
                  <Users size={12} strokeWidth={1.75} aria-hidden="true" />
                  <span>Leadership</span>
                </span>
                <span className="text-[11px] uppercase tracking-wider text-[var(--text-muted)] font-mono-label">
                  {LEADERSHIP_ROLE.scope}
                </span>
              </div>

              <h3 className="text-[1.22rem] font-medium tracking-[-0.02em] text-[var(--text)]">
                {LEADERSHIP_ROLE.title}
              </h3>

              <ul className="mt-5 mb-7 list-none space-y-3 p-0">
                {LEADERSHIP_ROLE.points.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-[0.92rem] leading-relaxed text-[var(--text-secondary)]"
                  >
                    <Check
                      size={14}
                      strokeWidth={2}
                      aria-hidden="true"
                      className="mt-1 shrink-0 text-[var(--accent)]"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              {/* Interests footer strip inside the editorial block */}
              <div className="mt-auto border-t border-[var(--border)] pt-5">
                <p className="mb-2.5 text-[11px] uppercase tracking-wider text-[var(--text-muted)] font-mono-label">
                  Other Interests
                </p>
                <ul className="m-0 flex flex-wrap gap-2 list-none p-0">
                  {OTHER_INTERESTS.map((interest) => (
                    <li
                      key={interest}
                      className="rounded-md border border-[var(--border)] bg-[var(--bg-subtle)]/70 px-2.5 py-1 text-[0.8rem] text-[var(--text-secondary)]"
                    >
                      {interest}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          </Reveal>

          {/* Achievements & certifications stack */}
          <div className="flex flex-col gap-4 lg:col-span-5">
            {ACHIEVEMENTS.map((item, idx) => (
              <Reveal key={item.title} delay={0.08 + idx * 0.04}>
                <article className="rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] p-5 transition-colors hover:border-[var(--border-strong)]">
                  <div className="mb-2 flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
                    <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-[var(--text-muted)] font-mono-label">
                      <Award size={12} strokeWidth={1.75} aria-hidden="true" className="text-[var(--accent)]" />
                      <span>{item.tag}</span>
                    </span>
                    <span className="text-[11px] text-[var(--text-muted)] font-mono-label">
                      {item.subtitle}
                    </span>
                  </div>
                  <h3 className="text-[1rem] font-medium tracking-[-0.015em] text-[var(--text)]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-[0.875rem] leading-relaxed text-[var(--text-secondary)]">
                    {item.description}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
