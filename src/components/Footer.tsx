import { ArrowUpRight } from 'lucide-react';
import { SITE_INFO } from '../data/portfolio';
import { GitHubIcon, LinkedInIcon } from './Icons';

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {

  return (
    <footer className="border-t border-[var(--border)] bg-[var(--bg)]">
      <div className="safe-pb-footer mx-auto flex max-w-[1040px] flex-col gap-6 px-4 pt-10 sm:px-8 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm font-medium tracking-[-0.015em] text-[var(--text)]">
            {SITE_INFO.name}
          </p>
          <p className="mt-1 text-xs text-[var(--text-muted)]">
            Designed &amp; Built with curiosity. &copy; {CURRENT_YEAR}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-[var(--text-secondary)]">
          <a
            href={SITE_INFO.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md border border-[var(--border)] bg-[var(--bg-elevated)] px-3 transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text)] active:bg-[var(--bg-subtle)] sm:min-h-0 sm:border-0 sm:bg-transparent sm:px-0"
          >
            <GitHubIcon size={14} />
            <span>GitHub</span>
            <ArrowUpRight size={12} strokeWidth={1.75} aria-hidden="true" />
          </a>

          {SITE_INFO.isLinkedinPlaceholder ? (
            <span
              className="inline-flex items-center gap-1.5 text-[var(--text-muted)]"
              title="LinkedIn placeholder — update in src/data/portfolio.ts"
            >
              <LinkedInIcon size={14} />
              <span>LinkedIn (placeholder)</span>
            </span>
          ) : (
            <a
              href={SITE_INFO.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md border border-[var(--border)] bg-[var(--bg-elevated)] px-3 transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text)] active:bg-[var(--bg-subtle)] sm:min-h-0 sm:border-0 sm:bg-transparent sm:px-0"
            >
              <LinkedInIcon size={14} />
              <span>LinkedIn</span>
              <ArrowUpRight size={12} strokeWidth={1.75} aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </footer>
  );
}
