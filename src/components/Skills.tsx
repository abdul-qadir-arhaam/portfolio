import { SKILL_CATEGORIES } from '../data/portfolio';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

export function Skills() {
  return (
    <section id="skills" className="border-b border-[var(--border)] py-14 sm:py-20 md:py-24">
      <div className="mx-auto max-w-[1040px] px-4 sm:px-8">
        <Reveal>
          <SectionHeader
            index="02"
            eyebrow="Skills"
            title="Technical toolkit."
            description="Technologies, frameworks, and tools I work with across coursework, personal projects, and collaborative builds."
          />
        </Reveal>

        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--border)] md:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((category, idx) => (
            <Reveal
              key={category.title}
              delay={idx * 0.04}
              className={`flex flex-col bg-[var(--bg-elevated)] p-5 sm:p-6 ${
                idx === SKILL_CATEGORIES.length - 1 ? 'md:col-span-2 lg:col-span-2' : ''
              }`}
            >
              <div className="mb-3 flex items-center justify-between gap-3">
                <h3 className="text-[1.02rem] font-medium tracking-[-0.015em] text-[var(--text)]">
                  {category.title}
                </h3>
                <span className="font-mono-label text-[11px] text-[var(--text-muted)]">
                  {category.index}
                </span>
              </div>

              <p className="mb-5 text-[0.86rem] leading-relaxed text-[var(--text-muted)]">
                {category.description}
              </p>

              <ul className="mt-auto flex flex-wrap gap-2 list-none p-0 m-0">
                {category.skills.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-md border border-[var(--border)] bg-[var(--bg-subtle)]/70 px-2.5 py-1 text-[0.82rem] font-medium text-[var(--text-secondary)] transition-colors duration-150 hover:border-[var(--border-strong)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text)]"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
