import type { CSSProperties } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { fadeSlideUp, revealScale, staggerContainer } from '../../lib/motionVariants';
import {
  assetUrl,
  type ProfileContent,
  type SkillItem,
} from '../../lib/content';
import { useTypewriter } from '../../hooks/useTypewriter';
import { TechOrbit } from '../ui/TechOrbit';

interface HeroProps {
  profile: ProfileContent;
  skills: SkillItem[];
}

export function Hero({ profile, skills }: HeroProps) {
  const prefersReducedMotion = useReducedMotion();
  const typedRole = useTypewriter(profile.roles);
  const roleText = prefersReducedMotion
    ? profile.roles[0] ?? profile.focus
    : typedRole || profile.roles[0] || profile.focus;

  return (
    <section id="home" className="overflow-hidden pt-24 pb-16 md:pt-36 md:pb-28">
      <div className="wrap">
        <div className="flex flex-col items-center gap-8 md:flex-row md:gap-12">
          {/* Portrait first on mobile under navbar; text left, portrait right on desktop */}
          <motion.div variants={staggerContainer} initial={prefersReducedMotion ? false : 'hidden'} animate="visible" className="order-2 min-w-0 flex-1 text-center md:order-none md:text-left">
            <motion.p variants={fadeSlideUp} className="mb-3.5 text-sm font-semibold text-[var(--text-muted)]">
              {profile.location}
              <span className="mx-2 text-[var(--accent)]" aria-hidden="true">
                •
              </span>
              {profile.availability}
            </motion.p>

            <motion.h1 variants={fadeSlideUp} className="mb-3.5 font-display text-[clamp(2.25rem,4.2vw,3.75rem)] font-bold leading-[1.12] tracking-[-0.02em] text-[var(--text-primary)]">
              Hi, I’m{' '}
              <span className="text-[var(--accent)]">{profile.fullName}</span>
            </motion.h1>

            <motion.p
              variants={fadeSlideUp}
              className="mb-[18px] min-h-[1.5em] text-[clamp(1.15rem,2.4vw,1.5rem)] font-semibold text-[var(--text-primary)]"
              aria-label={`I am a ${profile.roles.join(' and ')}`}
            >
              I am a{' '}
              <span className="text-[var(--accent)]" aria-hidden="true">
                {roleText}
              </span>
              <span className="type-cursor" aria-hidden="true" />
            </motion.p>

            <motion.p variants={fadeSlideUp} className="mx-auto max-w-[36rem] text-[17px] text-[var(--text-muted)] md:mx-0">
              {profile.heroLead}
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
                href={`mailto:${profile.email}`}
                className="underline decoration-dotted underline-offset-4 transition-colors hover:text-[var(--accent)]"
              >
                {profile.email}
              </a>
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-dotted underline-offset-4 transition-colors hover:text-[var(--accent)]"
              >
                {profile.githubUrl.replace(/^https?:\/\//, '')}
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
              className="pointer-events-none absolute inset-[2%] rounded-full bg-[radial-gradient(circle,var(--accent-glow),transparent_65%)]"
            />
            <div className="absolute inset-[10%] z-[1] rounded-full border-2 border-[rgba(255,59,47,0.5)] bg-[var(--bg-surface)] p-2 shadow-[0_0_70px_var(--accent-glow)]">
              <picture>
                <source
                  type="image/webp"
                  srcSet={`${assetUrl(profile.portraitWebpSmall)} 480w, ${assetUrl(profile.portraitWebp)} 800w`}
                  sizes="(max-width: 767px) 220px, 384px"
                />
                <img
                  src={assetUrl(profile.portraitJpg)}
                  srcSet={`${assetUrl(profile.portraitJpgSmall)} 480w, ${assetUrl(profile.portraitJpg)} 800w`}
                  sizes="(max-width: 767px) 220px, 384px"
                  width={800}
                  height={800}
                  alt={`Portrait of ${profile.fullName}, ${profile.roles.join(' and ')}`}
                  fetchPriority="high"
                  decoding="async"
                  className="h-full w-full rounded-full bg-[var(--bg-surface-elevated)] object-cover [object-position:50%_12%]"
                />
              </picture>
            </div>
            <TechOrbit skills={skills} />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
