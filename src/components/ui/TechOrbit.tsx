interface TechBadge {
  label: string;
  short: string;
  color: string;
}

const TECH_BADGES: TechBadge[] = [
  { label: 'React', short: '⚛', color: '#61DAFB' },
  { label: 'Next.js', short: 'N', color: '#f5f5f5' },
  { label: 'MongoDB', short: 'M', color: '#47A248' },
  { label: 'JavaScript', short: 'JS', color: '#F7DF1E' },
  { label: 'HTML5', short: 'H5', color: '#E34F26' },
  { label: 'CSS3', short: 'C3', color: '#1572B6' },
  { label: 'Node.js', short: '⬢', color: '#5FA04E' },
  { label: 'Express', short: 'ex', color: '#f5f5f5' },
  { label: 'Tailwind CSS', short: '≋', color: '#38BDF8' },
  { label: 'TypeScript', short: 'TS', color: '#3178C6' },
];

/**
 * Ring of technology badges orbiting the hero portrait.
 * The ring rotates slowly (CSS), each badge counter-rotates so it
 * stays upright, hovering pauses it, and reduced-motion stops it.
 */
export function TechOrbit() {
  return (
    <div
      className="tech-orbit absolute inset-0 z-10"
      role="img"
      aria-label="Technologies: React, Next.js, MongoDB, JavaScript, HTML5, CSS3, Node.js, Express, Tailwind CSS, TypeScript"
    >
      {TECH_BADGES.map((badge, index) => {
        const angle = (index / TECH_BADGES.length) * Math.PI * 2 - Math.PI / 2;
        const left = 50 + 50 * Math.cos(angle);
        const top = 50 + 50 * Math.sin(angle);
        return (
          <span
            key={badge.label}
            title={badge.label}
            className="absolute -translate-x-1/2 -translate-y-1/2"
            style={{ left: `${left}%`, top: `${top}%` }}
          >
            <span className="tech-orbit-badge flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-lg">
              <span
                aria-hidden="true"
                className="font-display text-[11px] font-bold leading-none"
                style={{ color: badge.color }}
              >
                {badge.short}
              </span>
            </span>
          </span>
        );
      })}
    </div>
  );
}
