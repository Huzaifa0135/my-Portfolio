import { Github, Mail, ShieldCheck } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { revealUp, revealViewport } from '../../lib/motionVariants';
import type { ProfileContent } from '../../lib/content';

interface FooterProps {
  profile: ProfileContent;
  onAdmin: () => void;
}

export function Footer({ profile, onAdmin }: FooterProps) {
  const prefersReducedMotion = useReducedMotion();
  return (
    <footer className="bg-[var(--bg-surface)] border-t border-[var(--border-subtle)] py-10">
      <motion.div variants={revealUp} initial={prefersReducedMotion ? false : 'hidden'} whileInView="visible" viewport={revealViewport} className="wrap flex flex-wrap items-center justify-between gap-5">
        <div>
          <a href="#home" className="brand">
            {profile.brandFirst}
            <span className="accent">{profile.brandSecond}</span>
          </a>
          <p className="mt-1 text-sm text-[var(--text-muted)]">
            &copy; 2026 {profile.fullName}. All rights reserved.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <a
            href={profile.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Muhammad Huzaifa on GitHub"
            className="grid h-10 w-10 place-items-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] text-[var(--text-primary)] transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            <Github className="h-[19px] w-[19px]" aria-hidden="true" />
          </a>
          <a
            href={`mailto:${profile.email}`}
            aria-label="Email Muhammad Huzaifa"
            className="grid h-10 w-10 place-items-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] text-[var(--text-primary)] transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            <Mail className="h-[19px] w-[19px]" aria-hidden="true" />
          </a>
          <button
            type="button"
            onClick={onAdmin}
            className="btn btn-outline btn-sm"
          >
            <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            Admin
          </button>
        </div>
      </motion.div>
    </footer>
  );
}
