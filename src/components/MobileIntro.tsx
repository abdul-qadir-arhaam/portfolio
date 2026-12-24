import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { SITE_INFO } from '../data/portfolio';

const SESSION_KEY = 'aq-mobile-intro-played';

function shouldPlayIntro(): boolean {
  if (typeof window === 'undefined') return false;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
  // Phones / narrow mobile viewports only
  if (!window.matchMedia('(max-width: 767px)').matches) return false;
  try {
    return sessionStorage.getItem(SESSION_KEY) !== '1';
  } catch {
    return true;
  }
}

export function MobileIntro() {
  const [visible, setVisible] = useState<boolean>(() => shouldPlayIntro());

  useEffect(() => {
    if (!visible) return;

    try {
      sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      // Ignore storage restrictions
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // Hold gently so the wordmark, tagline, and progress bar breathe before lifting the curtain
    const timer = window.setTimeout(() => {
      setVisible(false);
    }, 1850);

    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = previousOverflow;
    };
  }, [visible]);

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          key="mobile-intro"
          aria-hidden="true"
          initial={{ y: 0 }}
          exit={{
            y: '-100%',
            transition: { duration: 0.65, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[var(--bg)] px-6 md:hidden"
        >
          {/* Minimal architectural border rule glow */}
          <div
            aria-hidden="true"
            className="hero-grid pointer-events-none absolute inset-0 opacity-70"
          />

          <div className="relative flex flex-col items-center text-center">
            {/* AQ monogram mark */}
            <motion.div
              initial={{ opacity: 0, scale: 0.88, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="relative mb-5 flex h-16 w-16 items-center justify-center rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] shadow-xs"
            >
              <span className="font-mono-label text-xl font-medium tracking-[-0.04em] text-[var(--text)]">
                {SITE_INFO.wordmark}
              </span>
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.36, duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                className="absolute top-2 right-2 h-2 w-2 rounded-full bg-[var(--accent)]"
              />
            </motion.div>

            {/* Name reveal */}
            <div className="overflow-hidden">
              <motion.p
                initial={{ y: '110%', opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.25, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="m-0 text-[1.15rem] font-medium tracking-[-0.025em] text-[var(--text)]"
              >
                {SITE_INFO.name}
              </motion.p>
            </div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.48, duration: 0.45 }}
              className="mt-1.5 font-mono-label text-[11px] tracking-[0.14em] uppercase text-[var(--text-muted)]"
            >
              Data · AI · Code
            </motion.p>

            {/* Minimal hairline loading sweep */}
            <div className="mt-7 h-px w-36 overflow-hidden bg-[var(--border)]">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 0.2, duration: 1.55, ease: [0.22, 1, 0.36, 1] }}
                className="h-full w-full origin-left bg-[var(--accent)]"
              />
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
