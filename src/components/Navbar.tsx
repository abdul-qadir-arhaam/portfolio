import { useEffect, useState, type MouseEvent } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { NAV_LINKS, SITE_INFO } from '../data/portfolio';

function getSystemScheme(): 'light' | 'dark' {
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function readStoredScheme(): 'light' | 'dark' | null {
  try {
    const val = localStorage.getItem('color-scheme');
    return val === 'light' || val === 'dark' ? val : null;
  } catch {
    return null;
  }
}

function applyMetaScheme(value: 'light' | 'dark' | null) {
  const meta = document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]');
  if (meta) {
    meta.content = value ?? 'light dark';
  }
}

export function Navbar() {
  const [activeHref, setActiveHref] = useState('#home');
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  // Keep <meta name="color-scheme"> synchronized across browser tabs
  useEffect(() => {
    const handleStorage = (event: StorageEvent) => {
      if (event.key === 'color-scheme' || event.key === null) {
        const val = event.newValue;
        applyMetaScheme(val === 'light' || val === 'dark' ? val : null);
      }
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  // Track subtle sticky border elevation on scroll
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Observe sections to highlight active navigation link
  useEffect(() => {
    const sectionIds = NAV_LINKS.map((link) => link.href.slice(1));
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          setActiveHref(`#${visible[0].target.id}`);
        }
      },
      { rootMargin: '-25% 0px -60% 0px', threshold: 0 }
    );

    for (const el of elements) {
      observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  // Close mobile menu on Escape, lock body scroll while open, and auto-close on desktop resize
  useEffect(() => {
    if (!mobileOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    const onResize = () => {
      if (window.innerWidth >= 768) {
        setMobileOpen(false);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
    };
  }, [mobileOpen]);

  const toggleTheme = () => {
    const system = getSystemScheme();
    const stored = readStoredScheme();
    const rendered = stored ?? system;
    const target: 'light' | 'dark' = rendered === 'dark' ? 'light' : 'dark';

    if (target === system) {
      try {
        localStorage.removeItem('color-scheme');
      } catch {
        // Ignore storage restrictions
      }
      applyMetaScheme(null);
    } else {
      try {
        localStorage.setItem('color-scheme', target);
      } catch {
        // Ignore storage restrictions
      }
      applyMetaScheme(target);
    }
  };

  const handleMobileNavClick = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    event.preventDefault();
    const targetId = href.slice(1);
    setMobileOpen(false);
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.requestAnimationFrame(() => {
      document.getElementById(targetId)?.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
        block: 'start',
      });
    });
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        scrolled
          ? 'bg-[var(--header-bg)] backdrop-blur-md border-b border-[var(--border)]'
          : 'bg-[var(--bg)]/90 border-b border-transparent'
      }`}
    >
      <a
        href="#main-content"
        className="visually-hidden fixed top-3 left-3 z-50 rounded-md bg-[var(--text)] px-4 py-2 text-sm font-medium text-[var(--bg)] shadow-md"
      >
        Skip to main content
      </a>

      <div className="safe-px-bar mx-auto flex h-16 max-w-[1040px] items-center justify-between">
        <a
          href="#home"
          onClick={() => setMobileOpen(false)}
          className="group inline-flex min-h-[44px] items-center gap-2.5 text-[var(--text)] no-underline"
          aria-label={`${SITE_INFO.name} — Back to top`}
        >
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[var(--border-strong)] bg-[var(--bg-elevated)] font-mono-label text-xs font-medium tracking-tight transition-colors group-hover:border-[var(--text)] sm:h-8 sm:w-8">
            {SITE_INFO.wordmark}
          </span>
          <span className="text-sm font-medium tracking-[-0.02em]">
            Abdul Qadir
          </span>
        </a>

        <nav aria-label="Primary" className="hidden md:flex h-full items-center gap-1">
          {NAV_LINKS.map((link) => {
            const isActive = activeHref === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={isActive ? 'true' : undefined}
                className={`relative flex h-full items-center px-3 text-[0.875rem] transition-colors ${
                  isActive
                    ? 'font-medium text-[var(--text)]'
                    : 'text-[var(--text-muted)] hover:text-[var(--text)]'
                }`}
              >
                {link.label}
                {isActive ? (
                  <motion.span
                    layoutId="nav-active-indicator"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute inset-x-3 bottom-0 h-[1.5px] bg-[var(--text)]"
                  />
                ) : null}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-md border border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text)] active:bg-[var(--bg-subtle)] sm:h-9 sm:w-9"
          >
            <span className="theme-icon-sun items-center justify-center">
              <Moon size={17} strokeWidth={1.75} aria-hidden="true" />
              <span className="visually-hidden">Switch to dark theme</span>
            </span>
            <span className="theme-icon-moon items-center justify-center">
              <Sun size={17} strokeWidth={1.75} aria-hidden="true" />
              <span className="visually-hidden">Switch to light theme</span>
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-md border border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text)] active:bg-[var(--bg-subtle)] md:hidden"
          >
            {mobileOpen ? (
              <X size={18} strokeWidth={1.75} aria-hidden="true" />
            ) : (
              <Menu size={18} strokeWidth={1.75} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen ? (
          <>
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.16 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-x-0 top-16 bottom-0 z-30 bg-black/40 backdrop-blur-[2px] md:hidden"
            />
            <motion.nav
              id="mobile-navigation"
              aria-label="Mobile"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="fixed inset-x-0 top-16 z-40 max-h-[calc(100dvh-4rem)] overflow-y-auto border-b border-[var(--border)] bg-[var(--bg-elevated)] px-4 pt-3 pb-5 shadow-xl md:hidden"
            >
              <ul className="m-0 flex flex-col gap-1 list-none p-0">
                {NAV_LINKS.map((link) => {
                  const isActive = activeHref === link.href;
                  return (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        onClick={(event) => handleMobileNavClick(event, link.href)}
                        aria-current={isActive ? 'true' : undefined}
                        className={`flex min-h-[48px] items-center justify-between rounded-md px-3.5 py-2.5 text-[0.98rem] transition-colors active:bg-[var(--bg-subtle)] ${
                          isActive
                            ? 'bg-[var(--bg-subtle)] font-medium text-[var(--text)]'
                            : 'text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text)]'
                        }`}
                      >
                        <span>{link.label}</span>
                        {isActive ? (
                          <span
                            aria-hidden="true"
                            className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]"
                          />
                        ) : null}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </motion.nav>
          </>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
