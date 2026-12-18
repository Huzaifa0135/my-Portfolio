import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, Github, Mail } from 'lucide-react';
import { PORTFOLIO_PROFILE } from '../../data/portfolio';
import { useTypewriter } from '../../hooks/useTypewriter';
import { EASE_OUT_EXPO, fadeSlideUp } from '../../lib/motionVariants';
import { TechOrbit } from '../ui/TechOrbit';

export function Hero() {
  const prefersReducedMotion = useReducedMotion();
  const typedRole = useTypewriter(PORTFOLIO_PROFILE.roles, {
    typeSpeed: 72,
    deleteSpeed: 40,
    pauseMs: 1500,
  });
  const roleText = prefersReducedMotion
    ? PORTFOLIO_PROFILE.roles[0]
    : typedRole;

  return (
    <section
      id="home"
      className="relative overflow-x-clip pt-24 pb-16 md:pt-36 md:pb-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-10 md:flex-row lg:gap-14">
          {/* Text first on mobile so name/role/CTA show on the first screen */}
          <motion.div
            variants={fadeSlideUp}
            initial="hidden"
            animate="visible"
            className="order-1 flex w-full flex-col items-start md:w-1/2"
          >
            <p className="mb-4 text-sm font-medium tracking-wide text-[var(--text-muted)]">
              <span>{PORTFOLIO_PROFILE.location}</span>
              <span className="mx-2 text-[#FF3B2F]" aria-hidden="true">
                ·
              </span>
              <span>{PORTFOLIO_PROFILE.availability}</span>
            </p>

            <h1 className="font-display text-[clamp(2.25rem,4.2vw,3.75rem)] font-bold leading-[1.08] tracking-tight text-balance text-[var(--text-primary)]">
              HI I AM{' '}
              <span className="block text-[#FF3B2F] sm:inline">
                MUHAMMAD HUZAIFA
              </span>
            </h1>

            {/* Typing effect: continuously alternates the two roles */}
            <div className="mt-5 flex min-h-[2.25rem] items-center font-display text-xl font-semibold text-[var(--text-primary)] sm:text-2xl">
              <span className="mr-2 text-[var(--text-muted)]">I am a</span>
              <span aria-live="off">{roleText}</span>
              <span
                aria-hidden="true"
                className="animate-cursor-blink ml-1 inline-block h-[1.15em] w-[3px] bg-[#FF3B2F]"
              />
            </div>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-[var(--text-muted)] sm:text-lg">
              {PORTFOLIO_PROFILE.heroBio}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.15 }}
                className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-xl bg-[#FF3B2F] px-6 py-3.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#e62e22] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF3B2F] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-primary)]"
              >
                <span>Hire Me</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </motion.a>

              <motion.a
                href="#projects"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.15 }}
                className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-xl border border-[#FF3B2F] bg-transparent px-6 py-3.5 text-sm font-semibold text-[#FF3B2F] transition-colors duration-150 hover:bg-[#FF3B2F]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF3B2F] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-primary)]"
              >
                <span>View Work</span>
              </motion.a>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
              <a
                href={`mailto:${PORTFOLIO_PROFILE.email}`}
                className="inline-flex items-center gap-2 font-medium text-[var(--text-muted)] transition-colors hover:text-[#FF3B2F]"
              >
                <Mail className="h-4 w-4 text-[#FF3B2F]" aria-hidden="true" />
                {PORTFOLIO_PROFILE.email}
              </a>
              <a
                href={PORTFOLIO_PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Muhammad Huzaifa on GitHub"
                className="inline-flex items-center gap-2 font-medium text-[var(--text-muted)] transition-colors hover:text-[#FF3B2F]"
              >
                <Github className="h-4 w-4 text-[#FF3B2F]" aria-hidden="true" />
                github.com/huzaifa0135
              </a>
            </div>
          </motion.div>

          {/* Portrait with orbiting tech-icon ring */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, ease: EASE_OUT_EXPO }}
            className="order-2 flex w-full justify-center md:w-1/2 md:justify-end"
          >
            <div className="tech-orbit-wrap relative aspect-square w-[min(68vw,17.5rem)] sm:w-80 lg:w-[30rem]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-[14%] rounded-full bg-[#FF3B2F]/25 blur-3xl"
              />

              <div className="absolute inset-[10%] rounded-full border border-[#FF3B2F]/50 bg-[var(--bg-surface)] p-2 shadow-[0_0_70px_-14px_rgba(255,59,47,0.5)]">
                <div className="h-full w-full overflow-hidden rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)]">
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
                      className="h-full w-full object-cover object-top"
                    />
                  </picture>
                </div>
              </div>

              <TechOrbit />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
