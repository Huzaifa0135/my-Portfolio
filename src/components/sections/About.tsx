import { motion, useReducedMotion } from 'motion/react';
import type { PortfolioContent } from '../../lib/content';
import { fadeSlideUp, revealRight, revealViewport, staggerContainer } from '../../lib/motionVariants';

interface AboutProps {
  content: PortfolioContent;
  onRequestCV: () => void;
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
    <section id="about" className="section-pad border-t border-[var(--border-subtle)]">
      <div className="wrap">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left: 2x2 stats grid (first on mobile) */}
          <motion.div variants={staggerContainer} initial={prefersReducedMotion ? false : 'hidden'} whileInView="visible" viewport={revealViewport} className="grid grid-cols-1 gap-5 min-[481px]:grid-cols-2 lg:col-span-6">
            {stats.map((stat) => (
              <motion.div
                key={stat.label}
                variants={fadeSlideUp}
                whileHover={prefersReducedMotion ? undefined : { y: -6 }}
                className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-7 transition-[border-color,box-shadow] duration-300 hover:border-[var(--accent)] hover:shadow-[0_18px_36px_rgba(0,0,0,0.28)] lg:p-8"
              >
                <p className="font-display text-[38px] font-bold leading-none text-[var(--accent)]">
                  {stat.value}
                </p>
                <h3 className="mb-1.5 mt-3 font-display text-[17px] font-bold text-[var(--text-primary)]">
                  {stat.label}
                </h3>
                <p className="m-0 text-sm text-[var(--text-muted)]">
                  {stat.detail}
                </p>
              </motion.div>
            ))}
          </motion.div>

          {/* Right: About Me */}
          <motion.div variants={revealRight} initial={prefersReducedMotion ? false : 'hidden'} whileInView="visible" viewport={revealViewport} className="lg:col-span-6">
            <div className="sec-head !mb-5">
              <p className="eyebrow">Introduction</p>
              <h2>About Me</h2>
            </div>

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
        </div>
      </div>
    </section>
  );
}
