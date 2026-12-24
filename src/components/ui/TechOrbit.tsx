import type { CSSProperties, ReactNode } from 'react';
import type { SkillItem } from '../../lib/content';

interface TechBadge {
  label: string;
  icon: ReactNode;
}

function textIcon(text: string, fill: string, fontSize = 15): ReactNode {
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true">
      <text
        x="20"
        y="26"
        textAnchor="middle"
        fontFamily="Outfit, sans-serif"
        fontWeight="800"
        fontSize={fontSize}
        fill={fill}
      >
        {text}
      </text>
    </svg>
  );
}

const TECH_BADGES: TechBadge[] = [
  {
    label: 'React',
    icon: (
      <svg viewBox="0 0 40 40" aria-hidden="true">
        <circle cx="20" cy="20" r="3.2" fill="#61DAFB" />
        <g fill="none" stroke="#61DAFB" strokeWidth="1.8">
          <ellipse cx="20" cy="20" rx="17" ry="7" />
          <ellipse cx="20" cy="20" rx="17" ry="7" transform="rotate(60 20 20)" />
          <ellipse cx="20" cy="20" rx="17" ry="7" transform="rotate(120 20 20)" />
        </g>
      </svg>
    ),
  },
  { label: 'Next.js', icon: textIcon('N', '#111111', 22) },
  {
    label: 'MongoDB',
    icon: (
      <svg viewBox="0 0 40 40" aria-hidden="true">
        <path
          d="M20 3c5 6 8 11 8 17a8 8 0 1 1-16 0c0-6 3-11 8-17z"
          fill="#47A248"
        />
        <path d="M20 12v22" stroke="#2f6b31" strokeWidth="2" />
      </svg>
    ),
  },
  {
    label: 'JavaScript',
    icon: (
      <svg viewBox="0 0 40 40" aria-hidden="true">
        <rect x="4" y="4" width="32" height="32" rx="4" fill="#F0DB4F" />
        <text
          x="27"
          y="31"
          textAnchor="middle"
          fontFamily="Outfit, sans-serif"
          fontWeight="800"
          fontSize="15"
          fill="#111111"
        >
          JS
        </text>
      </svg>
    ),
  },
  {
    label: 'HTML5',
    icon: (
      <svg viewBox="0 0 40 40" aria-hidden="true">
        <path d="M7 4h26l-2.4 27L20 35 9.4 31z" fill="#E44D26" />
        <text
          x="20"
          y="27"
          textAnchor="middle"
          fontFamily="Outfit, sans-serif"
          fontWeight="800"
          fontSize="16"
          fill="#ffffff"
        >
          5
        </text>
      </svg>
    ),
  },
  {
    label: 'CSS3',
    icon: (
      <svg viewBox="0 0 40 40" aria-hidden="true">
        <path d="M7 4h26l-2.4 27L20 35 9.4 31z" fill="#1572B6" />
        <text
          x="20"
          y="27"
          textAnchor="middle"
          fontFamily="Outfit, sans-serif"
          fontWeight="800"
          fontSize="16"
          fill="#ffffff"
        >
          3
        </text>
      </svg>
    ),
  },
  {
    label: 'Node.js',
    icon: (
      <svg viewBox="0 0 40 40" aria-hidden="true">
        <path
          d="M20 3l14 8v18l-14 8-14-8V11z"
          fill="none"
          stroke="#83CD29"
          strokeWidth="2.6"
        />
        <text
          x="20"
          y="26"
          textAnchor="middle"
          fontFamily="Outfit, sans-serif"
          fontWeight="800"
          fontSize="13"
          fill="#3c873a"
        >
          JS
        </text>
      </svg>
    ),
  },
  { label: 'Express', icon: textIcon('ex', '#111111', 16) },
  {
    label: 'Tailwind CSS',
    icon: (
      <svg viewBox="0 0 40 40" aria-hidden="true">
        <path
          d="M6 15c2-5 5-7 9-7 6 0 7 5 11 5 3 0 5-2 8-6-2 5-5 7-9 7-6 0-7-5-11-5-3 0-5 2-8 6zM6 27c2-5 5-7 9-7 6 0 7 5 11 5 3 0 5-2 8-6-2 5-5 7-9 7-6 0-7-5-11-5-3 0-5 2-8 6z"
          fill="#38bdf8"
        />
      </svg>
    ),
  },
  {
    label: 'TypeScript',
    icon: (
      <svg viewBox="0 0 40 40" aria-hidden="true">
        <rect x="4" y="4" width="32" height="32" rx="4" fill="#007acc" />
        <text
          x="24"
          y="31"
          textAnchor="middle"
          fontFamily="Outfit, sans-serif"
          fontWeight="800"
          fontSize="14"
          fill="#ffffff"
        >
          TS
        </text>
      </svg>
    ),
  },
];

function badgeForSkill(skill: SkillItem): TechBadge {
  const known = TECH_BADGES.find(
    (badge) => badge.label.toLowerCase() === skill.name.toLowerCase(),
  );
  if (known) return known;
  return {
    label: skill.name,
    icon: textIcon(
      skill.short || skill.name.slice(0, 2),
      skill.color || '#FF3B2F',
      skill.short.length > 2 ? 12 : 16,
    ),
  };
}

/**
 * Ring of technology badges orbiting the hero portrait, as in the tested
 * version: dashed ring, 55s spin, badges counter-rotate to stay upright,
 * hover/focus pauses, reduced-motion stops it. Skills come from managed
 * portfolio content; known technologies keep their approved icons.
 */
export function TechOrbit({ skills }: { skills: SkillItem[] }) {
  const badges = skills.slice(0, 12).map(badgeForSkill);
  const angleStep = badges.length ? 360 / badges.length : 36;
  return (
    <>
      <div className="orbit-ring" aria-hidden="true" />
      <div className="tech-orbit" aria-hidden="true">
        {badges.map((badge, index) => {
          const angle = index * angleStep;
          return (
            <span
              key={badge.label}
              title={badge.label}
              className="absolute left-1/2 top-1/2"
              style={{
                transform: `rotate(${angle}deg) translateY(calc(var(--pw) / -2))`,
              }}
            >
              <span
                className="tech-orbit-badge"
                style={
                  {
                    '--counter-from': `${-angle}deg`,
                  } as CSSProperties
                }
              >
                {badge.icon}
              </span>
            </span>
          );
        })}
      </div>
      <span className="sr-only">
        Technologies: {skills.map((skill) => skill.name).join(', ')}
      </span>
    </>
  );
}
