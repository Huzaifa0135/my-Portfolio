import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion, type Variants } from 'motion/react';
import type { PortfolioContent } from '../../lib/content';
import { EASE_SERVICES, revealLeft, revealUp, revealViewport } from '../../lib/motionVariants';

interface AboutProps {
  content: PortfolioContent;
  onRequestCV: () => void;
}

/**
 * Same entrance as My Services cards: left column slides in from the
 * left, right column from the right, fade/scale settle, staggered,
 * replaying on scroll re-entry.
 */
function aboutCardVariants(index: number, reducedMotion: boolean): Variants {
  if (reducedMotion) {
    return { hidden: { opacity: 1 }, visible: { opacity: 1 } };
  }
  const fromLeft = index % 2 === 0;
  return {
    hidden: { opacity: 0, x: fromLeft ? -64 : 64, scale: 0.96 },
    visible: {
      opacity: 1,
      x: 0,
      scale: 1,
      transition: {
        duration: 0.85,
        ease: EASE_SERVICES,
        delay: index * 0.09,
      },
    },
  };
}

/** Counts up to the numeric part of a stat value when it scrolls in. */
function CountUpValue({ value }: { value: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const inView = useInView(ref, { amount: 0.4 });
  const prefersReducedMotion = useReducedMotion();
  const match = value.match(/^(\d+)(\+?)$/);
  const target = match ? Number(match[1]) : null;
  const suffix = match ? match[2] : '';
  const [shown, setShown] = useState(0);

  useEffect(() => {
    if (target === null) return;
    if (prefersReducedMotion) {
      setShown(target);
      return;
    }
    if (!inView) {
      setShown(0);
      return;
    }
    let frame = 0;
    const start = performance.now();
    const duration = 900;
    const tick = (now: number) => {
      const q = Math.min((now - start) / duration, 1);
      setShown(Math.round(target * (1 - Math.pow(1 - q, 3))));
      if (q < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, target, prefersReducedMotion]);

  return (
    <p
      ref={ref}
      className="font-display text-[38px] font-bold leading-none text-[var(--accent)]"
    >
      {target === null ? value : `${shown}${suffix}`}
    </p>
  );
}

export function About({ content, onRequestCV }: AboutProps) {
  const { profile, projects, services, skills } = content;
  const stats = [
    {
      value: String(projects.length),
      label: 'Featured Projects',
      detail:
        'Real projects described honestly — detailed in the Projects section below.',
    },
    {
      value: String(services.length),
      label: 'Services Offered',
      detail:
        'Full-stack builds, React frontends, APIs, UI implementation, performance work, and bug fixing.',
    },
    {
      value: `${skills.length}${skills.length >= 10 ? '+' : ''}`,
      label: 'Core Technologies',
      detail: `${skills
        .slice(0, 7)
        .map((skill) => skill.name)
        .join(', ')}${skills.length > 7 ? ' and more' : ''} — the stack I actually ship with.`,
    },
    {
      value: 'UTC+5',
      label: profile.location,
      detail:
        'Working remotely in the Asia/Karachi timezone, available for projects and developer roles.',
    },
  ];
  const prefersReducedMotion = useReducedMotion();
  return (
    <section
      id="about"
      className="section-pad overflow-x-clip border-t border-[var(--border-subtle)]"
    >
      <div className="wrap">
        {/* Heading first, at the top of the section */}
        <motion.div
          variants={revealUp}
          initial={prefersReducedMotion ? false : 'hidden'}
          whileInView="visible"
          viewport={revealViewport}
          className="sec-head"
        >
          <p className="eyebrow">Introduction</p>
          <h2>About Me</h2>
        </motion.div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left: About text, details, Request CV (first on mobile) */}
          <motion.div
            variants={revealLeft}
            initial={prefersReducedMotion ? false : 'hidden'}
            whileInView="visible"
            viewport={revealViewport}
            className="lg:col-span-6"
          >
            <p className="mb-4 text-[16.5px] text-[var(--text-muted)]">
              {profile.aboutLead}
            </p>
            <p className="mb-4 text-[16.5px] text-[var(--text-muted)]">
              {profile.aboutDetail}
            </p>

            <dl className="mb-7 mt-6 grid grid-cols-1 gap-x-6 gap-y-3.5 border-t border-[var(--border-subtle)] pt-[22px] min-[481px]:grid-cols-2">
              <div className="text-[14.5px]">
                <dt className="inline font-semibold text-[var(--text-muted)]">
                  Name
                </dt>
                <dd className="ml-1.5 inline font-bold text-[var(--text-primary)]">
                  {profile.fullName}
                </dd>
              </div>
              <div className="text-[14.5px]">
                <dt className="inline font-semibold text-[var(--text-muted)]">
                  Email
                </dt>
                <dd className="ml-1.5 inline font-bold">
                  <a
                    href={`mailto:${profile.email}`}
                    className="text-[var(--accent)]"
                  >
                    {profile.email}
                  </a>
                </dd>
              </div>
              <div className="text-[14.5px]">
                <dt className="inline font-semibold text-[var(--text-muted)]">
                  Location
                </dt>
                <dd className="ml-1.5 inline font-bold text-[var(--text-primary)]">
                  {profile.location}
                </dd>
              </div>
              <div className="text-[14.5px]">
                <dt className="inline font-semibold text-[var(--text-muted)]">
                  Focus
                </dt>
                <dd className="ml-1.5 inline font-bold text-[var(--text-primary)]">
                  {profile.focus}
                </dd>
              </div>
            </dl>

            <button type="button" onClick={onRequestCV} className="btn btn-accent">
              Request CV
            </button>
          </motion.div>

          {/* Right: equal-height 2x2 stat cards (below text on mobile) */}
          <div className="grid grid-cols-2 gap-5 lg:col-span-6">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                variants={aboutCardVariants(index, Boolean(prefersReducedMotion))}
                initial={prefersReducedMotion ? false : 'hidden'}
                whileInView="visible"
                viewport={{ once: false, amount: 0.08, margin: '0px 0px -6% 0px' }}
                whileHover={prefersReducedMotion ? undefined : { y: -6 }}
                className="group relative h-full overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 transition-[border-color,box-shadow] duration-300 hover:border-[var(--accent)] hover:shadow-[0_18px_36px_rgba(0,0,0,0.28),0_0_24px_var(--accent-glow)] lg:p-8"
              >
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-0 h-[3px] w-full origin-left scale-x-0 bg-gradient-to-r from-[var(--accent)] to-[#ff7a45] transition-transform duration-500 group-hover:scale-x-100"
                />
                <CountUpValue value={stat.value} />
                <h3 className="mb-1.5 mt-3 font-display text-[17px] font-bold text-[var(--text-primary)]">
                  {stat.label}
                </h3>
                <p className="m-0 text-sm text-[var(--text-muted)]">
                  {stat.detail}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
