import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight, Check, Lock, Users, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { GitHubIcon } from './Icons';
import {
  PROJECT_FILTERS,
  PROJECTS,
  type Project,
  type ProjectFilter,
} from '../data/portfolio';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

const MAX_INLINE_FEATURES = 4;

export function Projects() {
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const filterCounts = useMemo(() => {
    const counts = new Map<ProjectFilter, number>();
    for (const filter of PROJECT_FILTERS) {
      counts.set(
        filter,
        filter === 'All'
          ? PROJECTS.length
          : PROJECTS.filter((project) => project.categories.includes(filter)).length
      );
    }
    return counts;
  }, []);

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All') return PROJECTS;
    return PROJECTS.filter((project) => project.categories.includes(activeFilter));
  }, [activeFilter]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (selectedProject) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [selectedProject]);

  const handleDialogClose = () => {
    setSelectedProject(null);
  };

  const handleBackdropClick = (event: React.MouseEvent<HTMLDialogElement>) => {
    if (event.target === dialogRef.current) {
      dialogRef.current.close();
    }
  };

  return (
    <section id="projects" className="border-b border-[var(--border)] py-14 sm:py-20 md:py-24">
      <div className="mx-auto max-w-[1040px] px-4 sm:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <Reveal>
            <SectionHeader
              index="03"
              eyebrow="Selected Work"
              title="Featured projects."
              description="Practical software across AI, data workflows, document parsing, and full-stack web development."
            />
          </Reveal>
        </div>

        {/* Clean segmented filter tabs — horizontally swipeable on phones */}
        <Reveal delay={0.05}>
          <div
            role="group"
            aria-label="Filter projects by category"
            className="no-scrollbar -mx-4 mb-8 flex flex-nowrap items-center gap-2 overflow-x-auto border-b border-[var(--border)] px-4 pb-4 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0"
          >
            {PROJECT_FILTERS.map((filter) => {
              const isActive = activeFilter === filter;
              const count = filterCounts.get(filter) ?? 0;
              return (
                <button
                  key={filter}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveFilter(filter)}
                  className={`relative min-h-[40px] shrink-0 cursor-pointer whitespace-nowrap rounded-md border px-3.5 py-2 text-[0.84rem] transition-colors sm:min-h-0 sm:py-1.5 ${
                    isActive
                      ? 'border-transparent font-medium text-[var(--bg)]'
                      : 'border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text)] active:bg-[var(--bg-subtle)]'
                  }`}
                >
                  {isActive ? (
                    <motion.span
                      layoutId="project-filter-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute inset-0 -z-0 rounded-md bg-[var(--text)]"
                    />
                  ) : null}
                  <span className="relative z-10 inline-flex items-center gap-1.5">
                    <span>{filter}</span>
                    <span
                      className={`font-mono-label text-[11px] ${
                        isActive ? 'opacity-75' : 'text-[var(--text-muted)]'
                      }`}
                    >
                      {count}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </Reveal>

        <div aria-live="polite" className="visually-hidden">
          Showing {filteredProjects.length} {filteredProjects.length === 1 ? 'project' : 'projects'}
          {activeFilter !== 'All' ? ` in ${activeFilter}` : ''}.
        </div>

        {/* Project cards grid */}
        <motion.div
          layout
          className="grid grid-cols-1 gap-5 md:grid-cols-2"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => {
              const visibleFeatures = project.features.slice(0, MAX_INLINE_FEATURES);
              const hiddenCount = project.features.length - visibleFeatures.length;

              return (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="project-card group flex h-full flex-col rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] p-5 transition-[border-color,transform] duration-200 hover:-translate-y-0.5 hover:border-[var(--border-strong)] sm:p-6"
                >
                  {/* Top metadata row */}
                  <div className="mb-4 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2 text-[11px] tracking-wider uppercase text-[var(--text-muted)] font-mono-label">
                      <span>{project.index}</span>
                      <span aria-hidden="true">/</span>
                      <span>{project.domain}</span>
                    </div>

                    {project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View ${project.shortTitle} source code on GitHub`}
                        className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[var(--border)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text)] active:bg-[var(--bg-subtle)] sm:h-8 sm:w-8"
                      >
                        <GitHubIcon size={15} />
                      </a>
                    ) : (
                      <span
                        className="inline-flex items-center gap-1 rounded border border-[var(--border)] bg-[var(--bg-subtle)]/70 px-2 py-1 text-[10px] font-mono-label text-[var(--text-muted)]"
                        title="No public GitHub repository provided"
                      >
                        <Lock size={10} strokeWidth={1.75} aria-hidden="true" />
                        <span>Private</span>
                      </span>
                    )}
                  </div>

                  {/* Title & description */}
                  <h3 className="text-[1.16rem] font-medium tracking-[-0.02em] leading-snug text-[var(--text)]">
                    {project.title}
                  </h3>

                  {project.teamLabel ? (
                    <p className="mt-2 inline-flex w-fit items-center gap-1.5 rounded border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--accent)] font-mono-label">
                      <Users size={11} strokeWidth={1.75} aria-hidden="true" />
                      <span>{project.teamLabel}</span>
                    </p>
                  ) : null}

                  <p className="mt-2.5 text-[0.9rem] leading-[1.65] text-[var(--text-secondary)]">
                    {project.summary}
                  </p>

                  {project.roleContribution ? (
                    <p className="mt-2.5 rounded border border-[var(--border)] bg-[var(--bg-subtle)]/60 px-3 py-1.5 text-[0.78rem] leading-snug text-[var(--text-secondary)]">
                      <span className="font-medium text-[var(--text)]">My contribution: </span>
                      {project.roleContribution}
                    </p>
                  ) : null}

                  {project.note ? (
                    <p className="mt-2.5 rounded border border-[var(--border)] bg-[var(--bg-subtle)]/60 px-3 py-1.5 text-[0.78rem] leading-snug text-[var(--text-muted)]">
                      {project.note}
                    </p>
                  ) : null}

                  {/* Key features preview */}
                  <div className="mt-5">
                    <p className="mb-2 text-[11px] uppercase tracking-wider text-[var(--text-muted)] font-mono-label">
                      Key features
                    </p>
                    <ul className="m-0 list-none space-y-1.5 p-0">
                      {visibleFeatures.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-2 text-[0.84rem] leading-snug text-[var(--text-secondary)]"
                        >
                          <Check
                            size={13}
                            strokeWidth={2}
                            aria-hidden="true"
                            className="mt-1 shrink-0 text-[var(--accent)]"
                          />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                    {hiddenCount > 0 ? (
                      <p className="mt-2 text-xs text-[var(--text-muted)] font-mono-label">
                        +{hiddenCount} more {hiddenCount === 1 ? 'feature' : 'features'} in details
                      </p>
                    ) : null}
                  </div>

                  {/* Tech stack */}
                  <ul className="mt-5 mb-6 flex flex-wrap gap-1.5 list-none p-0">
                    {project.stack.map((tech) => (
                      <li
                        key={tech}
                        className="rounded border border-[var(--border)] bg-[var(--bg-subtle)]/60 px-2 py-0.5 text-[0.75rem] text-[var(--text-muted)] font-mono-label"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>

                  {/* Card footer actions */}
                  <div className="mt-auto flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-[var(--border)] pt-3.5 sm:pt-4">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex min-h-[40px] cursor-pointer items-center text-[0.86rem] font-medium text-[var(--text)] underline decoration-[var(--border-strong)] underline-offset-4 transition-colors hover:decoration-[var(--text)] active:opacity-75 sm:min-h-0 sm:text-[0.84rem]"
                    >
                      View full details
                    </button>

                    <div className="flex items-center gap-3.5">
                      {project.liveUrl ? (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[40px] items-center gap-1 px-1 text-[0.85rem] font-medium text-[var(--accent)] transition-opacity hover:opacity-80 active:opacity-70 sm:min-h-0 sm:px-0 sm:text-[0.83rem]"
                        >
                          <span>Live</span>
                          <ArrowUpRight size={14} strokeWidth={1.75} aria-hidden="true" />
                        </a>
                      ) : null}

                      {project.githubUrl ? (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[40px] items-center gap-1 px-1 text-[0.85rem] font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text)] active:opacity-75 sm:min-h-0 sm:px-0 sm:text-[0.83rem]"
                        >
                          <span>GitHub</span>
                          <ArrowUpRight size={14} strokeWidth={1.75} aria-hidden="true" />
                        </a>
                      ) : (
                        <span className="text-[0.76rem] text-[var(--text-muted)] font-mono-label">
                          {project.repoStatusLabel ?? 'No public link'}
                        </span>
                      )}
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Accessible native modal dialog for complete project details */}
      <dialog
        ref={dialogRef}
        onClose={handleDialogClose}
        onClick={handleBackdropClick}
        aria-labelledby="project-dialog-title"
        className="project-dialog"
      >
        {selectedProject ? (
          <div className="flex max-h-[88dvh] flex-col sm:max-h-[calc(100dvh-3rem)]">
            {/* Subtle mobile bottom-sheet handle bar */}
            <div aria-hidden="true" className="flex justify-center pt-2.5 sm:hidden">
              <span className="h-1 w-10 rounded-full bg-[var(--border-strong)]" />
            </div>

            <div className="flex shrink-0 items-start justify-between gap-4 border-b border-[var(--border)] px-5 py-4 sm:px-6 sm:py-5">
              <div>
                <p className="mb-1.5 text-[11px] uppercase tracking-widest text-[var(--text-muted)] font-mono-label">
                  {selectedProject.index} / {selectedProject.domain}
                </p>
                <h3
                  id="project-dialog-title"
                  className="text-lg font-medium tracking-[-0.025em] leading-snug text-[var(--text)] sm:text-xl"
                >
                  {selectedProject.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => dialogRef.current?.close()}
                aria-label="Close project details"
                className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-md border border-[var(--border)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text)] active:bg-[var(--bg-subtle)] sm:h-8 sm:w-8"
              >
                <X size={17} strokeWidth={1.75} aria-hidden="true" />
              </button>
            </div>

            <div className="flex-1 space-y-6 overflow-y-auto overscroll-contain px-5 py-5 sm:px-6 sm:py-6">
              <div>
                <h4 className="mb-2 text-[11px] uppercase tracking-wider text-[var(--text-muted)] font-mono-label">
                  Overview
                </h4>
                {selectedProject.teamLabel ? (
                  <p className="mb-3 inline-flex items-center gap-1.5 rounded border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--accent)] font-mono-label">
                    <Users size={11} strokeWidth={1.75} aria-hidden="true" />
                    <span>{selectedProject.teamLabel}</span>
                  </p>
                ) : null}
                <p className="text-[0.95rem] leading-[1.7] text-[var(--text-secondary)]">
                  {selectedProject.description}
                </p>
                {selectedProject.roleContribution ? (
                  <p className="mt-3 rounded-md border border-[var(--border)] bg-[var(--bg-subtle)]/70 px-3.5 py-2 text-[0.84rem] leading-relaxed text-[var(--text-secondary)]">
                    <span className="font-medium text-[var(--text)]">My contribution: </span>
                    {selectedProject.roleContribution}
                  </p>
                ) : null}
                {selectedProject.note ? (
                  <p className="mt-3 rounded-md border border-[var(--border)] bg-[var(--bg-subtle)]/70 px-3.5 py-2 text-[0.83rem] text-[var(--text-secondary)]">
                    {selectedProject.note}
                  </p>
                ) : null}
              </div>

              <div>
                <h4 className="mb-2.5 text-[11px] uppercase tracking-wider text-[var(--text-muted)] font-mono-label">
                  All Key Features ({selectedProject.features.length})
                </h4>
                <ul className="m-0 list-none space-y-2 p-0">
                  {selectedProject.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2.5 text-[0.9rem] leading-relaxed text-[var(--text-secondary)]"
                    >
                      <Check
                        size={14}
                        strokeWidth={2}
                        aria-hidden="true"
                        className="mt-1 shrink-0 text-[var(--accent)]"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="mb-2.5 text-[11px] uppercase tracking-wider text-[var(--text-muted)] font-mono-label">
                  Technology Stack
                </h4>
                <ul className="m-0 flex flex-wrap gap-2 list-none p-0">
                  {selectedProject.stack.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-md border border-[var(--border)] bg-[var(--bg-subtle)] px-2.5 py-1 text-[0.8rem] text-[var(--text-secondary)] font-mono-label"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="safe-pb-sheet flex shrink-0 flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] bg-[var(--bg-subtle)]/40 px-5 pt-4 sm:px-6 sm:py-4">
              <div className="flex flex-1 flex-wrap items-center gap-2.5 sm:flex-none">
                {selectedProject.liveUrl ? (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 flex-1 items-center justify-center gap-1.5 rounded-md bg-[var(--accent)] px-4 text-sm font-medium text-[var(--accent-text)] transition-opacity hover:opacity-88 active:opacity-80 sm:h-10 sm:flex-none"
                  >
                    <span>Live Demo</span>
                    <ArrowUpRight size={14} strokeWidth={1.75} aria-hidden="true" />
                  </a>
                ) : null}

                {selectedProject.githubUrl ? (
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-md px-4 text-sm font-medium transition-opacity hover:opacity-88 active:opacity-80 sm:h-10 sm:flex-none ${
                      selectedProject.liveUrl
                        ? 'border border-[var(--border-strong)] bg-[var(--bg-elevated)] text-[var(--text)] hover:bg-[var(--bg-subtle)]'
                        : 'bg-[var(--text)] text-[var(--bg)]'
                    }`}
                  >
                    <GitHubIcon size={15} />
                    <span>GitHub</span>
                    <ArrowUpRight size={14} strokeWidth={1.75} aria-hidden="true" />
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-1.5 text-xs font-mono-label text-[var(--text-muted)]">
                    <Lock size={12} strokeWidth={1.75} aria-hidden="true" />
                    <span>Source repository not publicly linked</span>
                  </span>
                )}
              </div>

              <button
                type="button"
                onClick={() => dialogRef.current?.close()}
                className="inline-flex h-11 cursor-pointer items-center justify-center rounded-md border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-5 text-sm font-medium text-[var(--text)] transition-colors hover:bg-[var(--bg-subtle)] active:bg-[var(--bg-subtle)] sm:h-10 sm:px-4"
              >
                Close
              </button>
            </div>
          </div>
        ) : null}
      </dialog>
    </section>
  );
}
