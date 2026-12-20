import { Github, Mail } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { revealUp, revealViewport } from '../../lib/motionVariants';
import { PORTFOLIO_PROFILE } from '../../data/portfolio';

export function Footer() {
  const prefersReducedMotion = useReducedMotion();
  return (
    <footer className="bg-[var(--bg-surface)] border-t border-[var(--border-subtle)] py-10">
      <motion.div variants={revealUp} initial={prefersReducedMotion ? false : 'hidden'} whileInView="visible" viewport={revealViewport} className="wrap flex flex-wrap items-center justify-between gap-5">
        <div>
          <a href="#home" className="brand">
            {PORTFOLIO_PROFILE.brandFirst}
            <span className="accent">{PORTFOLIO_PROFILE.brandSecond}</span>
          </a>
          <p className="mt-1 text-sm text-[var(--text-muted)]">
            &copy; 2026 {PORTFOLIO_PROFILE.fullName}. All rights reserved.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <a
            href={PORTFOLIO_PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Muhammad Huzaifa on GitHub"
            className="grid h-10 w-10 place-items-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] text-[var(--text-primary)] transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            <Github className="h-[19px] w-[19px]" aria-hidden="true" />
          </a>
          <a
            href={`mailto:${PORTFOLIO_PROFILE.email}`}
            aria-label="Email Muhammad Huzaifa"
            className="grid h-10 w-10 place-items-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] text-[var(--text-primary)] transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            <Mail className="h-[19px] w-[19px]" aria-hidden="true" />
          </a>
        </div>
      </motion.div>
    </footer>
  );
}
