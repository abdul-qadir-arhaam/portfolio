import { ArrowDownRight, ArrowUpRight, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';
import { SITE_INFO } from '../data/portfolio';

export function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-[var(--border)]"
    >
      <div
        aria-hidden="true"
        className="hero-grid pointer-events-none absolute inset-0"
      />

      <div className="relative mx-auto max-w-[1040px] px-4 py-14 sm:px-8 sm:py-20 md:py-28 lg:py-32">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="mb-2 text-sm font-medium tracking-wide text-[var(--text-muted)] font-mono-label"
            >
              Hello, I&apos;m
            </motion.p>

            <motion.h1
              id="hero-heading"
              tabIndex={-1}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="text-[clamp(2.4rem,5.4vw,4.15rem)] font-medium tracking-[-0.04em] leading-[1.06] text-[var(--text)]"
            >
              {SITE_INFO.name}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="mt-4 text-[clamp(1.1rem,2vw,1.35rem)] font-normal tracking-[-0.02em] leading-snug text-[var(--text-secondary)]"
            >
              {SITE_INFO.tagline}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 max-w-[54ch] text-[0.98rem] leading-[1.7] text-[var(--text-muted)]"
            >
              {SITE_INFO.heroIntro}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center"
            >
              <a
                href="#projects"
                className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-md bg-[var(--text)] px-5 text-sm font-medium text-[var(--bg)] transition-all hover:opacity-88 active:scale-[0.99] sm:h-11 sm:w-auto"
              >
                <span>Explore My Work</span>
                <ArrowDownRight size={16} strokeWidth={1.75} aria-hidden="true" />
              </a>

              <a
                href="#contact"
                className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-md border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-5 text-sm font-medium text-[var(--text)] transition-colors hover:bg-[var(--bg-subtle)] active:bg-[var(--bg-subtle)] sm:h-11 sm:w-auto"
              >
                <span>Get In Touch</span>
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.32 }}
              className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[var(--text-muted)] font-mono-label"
            >
              <span className="inline-flex items-center gap-1.5">
                <MapPin size={13} strokeWidth={1.75} aria-hidden="true" />
                <span>{SITE_INFO.location}</span>
              </span>
              <span aria-hidden="true" className="hidden sm:inline text-[var(--border-strong)]">
                /
              </span>
              <a
                href={SITE_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[var(--text-secondary)] transition-colors hover:text-[var(--text)]"
              >
                <span>{SITE_INFO.githubHandle}</span>
                <ArrowUpRight size={13} strokeWidth={1.75} aria-hidden="true" />
              </a>
            </motion.div>
          </div>

          {/* Editorial portrait frame with transparent cutout & theme-aware outline */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto w-full max-w-[360px] lg:col-span-5 lg:max-w-[380px] lg:justify-self-end"
          >
            <figure className="m-0 overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)]">
              <div className="flex items-center justify-between border-b border-[var(--border)] px-4 py-2.5 text-[11px] text-[var(--text-muted)] font-mono-label">
                <span>abdul-qadir.portrait</span>
                <span aria-hidden="true" className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full border border-[var(--border-strong)]" />
                  <span className="h-2 w-2 rounded-full bg-[var(--accent)]" />
                </span>
              </div>

              <div className="relative flex items-end justify-center overflow-hidden bg-[var(--bg-subtle)]/45 px-4 pt-6 sm:px-6 sm:pt-7">
                <div
                  aria-hidden="true"
                  className="hero-grid pointer-events-none absolute inset-0 opacity-80"
                />
                <img
                  src="/images/abdul-qadir-portrait-light.webp"
                  alt="Portrait of Abdul Qadir Arhaam wearing a beige three-piece suit and black sunglasses"
                  width={640}
                  height={960}
                  fetchPriority="high"
                  decoding="async"
                  className="theme-portrait-light relative z-10 h-auto w-full max-w-[290px] select-none object-contain object-bottom sm:max-w-[310px]"
                />
                <img
                  src="/images/abdul-qadir-portrait-dark.webp"
                  alt="Portrait of Abdul Qadir Arhaam wearing a beige three-piece suit and black sunglasses"
                  width={640}
                  height={960}
                  fetchPriority="high"
                  decoding="async"
                  className="theme-portrait-dark relative z-10 h-auto w-full max-w-[290px] select-none object-contain object-bottom sm:max-w-[310px]"
                />
              </div>

              <figcaption className="flex items-center justify-between border-t border-[var(--border)] bg-[var(--bg-subtle)]/60 px-4 py-2.5 text-[11px] text-[var(--text-muted)] font-mono-label">
                <span>B.E. CSE (Data Science)</span>
                <span className="tabular-nums text-[var(--text-secondary)]">8.5 CGPA · VTU</span>
              </figcaption>
            </figure>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
