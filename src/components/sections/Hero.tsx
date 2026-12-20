import type { CSSProperties } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { fadeSlideUp, revealScale, staggerContainer } from '../../lib/motionVariants';
import { PORTFOLIO_PROFILE } from '../../data/portfolio';
import { useTypewriter } from '../../hooks/useTypewriter';
import { TechOrbit } from '../ui/TechOrbit';

export function Hero() {
  const prefersReducedMotion = useReducedMotion();
  const typedRole = useTypewriter(PORTFOLIO_PROFILE.roles);
  const roleText = prefersReducedMotion
    ? PORTFOLIO_PROFILE.roles[0]
    : typedRole;

  return (
    <section id="home" className="overflow-hidden pt-24 pb-16 md:pt-36 md:pb-28">
      <div className="wrap">
        <div className="flex flex-col items-center gap-8 md:flex-row md:gap-12">
          {/* Portrait first on mobile under navbar; text left, portrait right on desktop */}
          <motion.div variants={staggerContainer} initial={prefersReducedMotion ? false : 'hidden'} animate="visible" className="order-2 min-w-0 flex-1 text-center md:order-none md:text-left">
            <motion.p variants={fadeSlideUp} className="mb-3.5 text-sm font-semibold text-[var(--text-muted)]">
              {PORTFOLIO_PROFILE.location}
              <span className="mx-2 text-[var(--accent)]" aria-hidden="true">
                •
              </span>
              {PORTFOLIO_PROFILE.availability}
            </motion.p>

            <motion.h1 variants={fadeSlideUp} className="mb-3.5 font-display text-[clamp(2.25rem,4.2vw,3.75rem)] font-bold leading-[1.12] tracking-[-0.02em] text-[var(--text-primary)]">
              Hi, I’m{' '}
              <span className="text-[var(--accent)]">Muhammad Huzaifa</span>
            </motion.h1>

            <motion.p
              variants={fadeSlideUp}
              className="mb-[18px] min-h-[1.5em] text-[clamp(1.15rem,2.4vw,1.5rem)] font-semibold text-[var(--text-primary)]"
              aria-label="I am a MERN Stack Developer and Full Stack Developer"
            >
              I am a{' '}
              <span className="text-[var(--accent)]" aria-hidden="true">
                {roleText}
              </span>
              <span className="type-cursor" aria-hidden="true" />
            </motion.p>

            <motion.p variants={fadeSlideUp} className="mx-auto max-w-[36rem] text-[17px] text-[var(--text-muted)] md:mx-0">
              {PORTFOLIO_PROFILE.heroLead}
            </motion.p>

            <motion.div variants={fadeSlideUp} className="mt-[30px] flex flex-wrap justify-center gap-3.5 md:justify-start">
              <a href="#contact" className="btn btn-accent">
                Hire Me
              </a>
              <a href="#projects" className="btn btn-outline">
                View Work
              </a>
            </motion.div>

            <motion.div variants={fadeSlideUp} className="mt-[26px] flex flex-wrap justify-center gap-x-[22px] gap-y-2 text-sm font-semibold text-[var(--text-muted)] md:justify-start">
              <a
                href={`mailto:${PORTFOLIO_PROFILE.email}`}
                className="underline decoration-dotted underline-offset-4 transition-colors hover:text-[var(--accent)]"
              >
                {PORTFOLIO_PROFILE.email}
              </a>
              <a
                href={PORTFOLIO_PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-dotted underline-offset-4 transition-colors hover:text-[var(--accent)]"
              >
                github.com/huzaifa0135
              </a>
            </motion.div>
          </motion.div>

          {/* Portrait with orbiting tech-icon ring */}
          <motion.div
            variants={revealScale}
            initial={prefersReducedMotion ? false : 'hidden'}
            animate="visible"
            className="tech-orbit-wrap relative order-1 aspect-square shrink-0 md:order-none [--pw:min(68vw,17.5rem)] md:[--pw:min(30rem,92vw)]"
            style={{ width: 'var(--pw)' } as CSSProperties}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-[12%] rounded-full bg-[var(--accent-glow)] blur-[60px]"
            />
            <div className="absolute inset-[10%] z-[1] rounded-full border-2 border-[rgba(255,59,47,0.5)] bg-[var(--bg-surface)] p-2 shadow-[0_0_70px_var(--accent-glow)]">
              <picture>
                <source
                  type="image/webp"
                  srcSet={`${PORTFOLIO_PROFILE.portraitWebpSmall} 480w, ${PORTFOLIO_PROFILE.portraitWebp} 800w`}
                  sizes="(max-width: 767px) 220px, 384px"
                />
                <img
                  src={PORTFOLIO_PROFILE.portraitJpg}
                  srcSet={`${PORTFOLIO_PROFILE.portraitJpgSmall} 480w, ${PORTFOLIO_PROFILE.portraitJpg} 800w`}
                  sizes="(max-width: 767px) 220px, 384px"
                  width={800}
                  height={800}
                  alt="Portrait of Muhammad Huzaifa, MERN Stack and Full Stack Developer"
                  fetchPriority="high"
                  decoding="async"
                  className="h-full w-full rounded-full bg-[var(--bg-surface-elevated)] object-cover [object-position:50%_12%]"
                />
              </picture>
            </div>
            <TechOrbit />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
