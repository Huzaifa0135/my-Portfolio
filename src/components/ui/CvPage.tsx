import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, Download, X } from 'lucide-react';
import { PORTFOLIO_PROFILE } from '../../data/portfolio';

interface CvPageProps {
  open: boolean;
  onClose: () => void;
}

const SKILLS: Array<[string, string]> = [
  ['Frontend', 'React, Next.js, JavaScript, TypeScript, HTML5, CSS3, Tailwind CSS, Bootstrap'],
  ['Backend', 'Node.js, Express, REST APIs, JWT authentication'],
  ['Database', 'MongoDB'],
  ['Tools', 'Git, GitHub, Vite'],
  ['Additional', 'Graphics design, mobile app development, hardware/software troubleshooting'],
];

const PROJECTS: Array<[string, string]> = [
  [
    'GCT Website (2026)',
    'Institutional web portal for Government College of Technology Bhakkar. React, Tailwind CSS, Vite.',
  ],
  [
    'EasyProperty Web Portal (2026)',
    'Real-estate platform with property search and filtering and a REST/JWT backend; UI/UX design showcased as PropertyTrust AI. React, Node.js, MongoDB.',
  ],
  [
    'Personal Portfolio',
    'Personal portfolio website with dark/light theme, animated sections, and contact workflow. React, TypeScript, Tailwind CSS, Vite.',
  ],
  [
    'EasyPaisa Command Line (2025)',
    'Academic C++ console banking simulator built for OOP practice; not affiliated with EasyPaisa. C++, OOP.',
  ],
];

const EDUCATION: Array<[string, string]> = [
  [
    'Diploma in Computer Information Technology',
    'Government College of Technology Bhakkar (in progress, expected 2027)',
  ],
  [
    'Short Course: Certified in Computer Application',
    'Government College of Technology Bhakkar (2024, completed)',
  ],
  [
    'Matriculation / O-Level, Computer Science',
    'Government Model High School Bhakkar (2023)',
  ],
];

function CvSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mt-6">
      <h3 className="border-b border-neutral-200 pb-1 text-[13px] font-bold uppercase tracking-[0.14em] text-[#e62e22]">
        {title}
      </h3>
      <div className="mt-3 text-[14px] leading-relaxed text-neutral-800">
        {children}
      </div>
    </section>
  );
}

export function CvPage({ open, onClose }: CvPageProps) {
  const downloadRef = useRef<HTMLAnchorElement>(null);
  const previouslyFocused = useRef<Element | null>(null);

  useEffect(() => {
    if (!open) return;
    previouslyFocused.current = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    downloadRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      if (previouslyFocused.current instanceof HTMLElement) {
        previouslyFocused.current.focus();
      }
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-[60] overflow-y-auto bg-black/80 p-3 backdrop-blur-sm sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cv-title"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            className="mx-auto w-full max-w-[820px]"
          >
            <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-2.5 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:border-[#FF3B2F] hover:text-[#FF3B2F] cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Back to Portfolio
              </button>
              <div className="flex items-center gap-2">
                <a
                  ref={downloadRef}
                  href={PORTFOLIO_PROFILE.cvPdfUrl}
                  download="Muhammad-Huzaifa-CV.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#FF3B2F] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#e62e22]"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  Download CV (PDF)
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close CV"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] transition-colors hover:border-[#FF3B2F] hover:text-[#FF3B2F] cursor-pointer"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* A4-style CV sheet: always white, selectable text */}
            <article className="rounded-lg bg-white px-6 py-8 text-neutral-900 shadow-2xl sm:px-12 sm:py-11">
              <h2
                id="cv-title"
                className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl"
              >
                MUHAMMAD HUZAIFA
              </h2>
              <p className="mt-1 font-display text-base font-bold text-[#e62e22] sm:text-lg">
                MERN Stack Developer | Full Stack Developer
              </p>
              <p className="mt-3 border-b-2 border-[#FF3B2F] pb-4 text-[13px] leading-relaxed text-neutral-600">
                {PORTFOLIO_PROFILE.location} ·{' '}
                <a
                  href={`mailto:${PORTFOLIO_PROFILE.email}`}
                  className="font-medium text-neutral-800 hover:text-[#e62e22]"
                >
                  {PORTFOLIO_PROFILE.email}
                </a>{' '}
                ·{' '}
                <a
                  href="tel:+923341365005"
                  className="font-medium text-neutral-800 hover:text-[#e62e22]"
                >
                  {PORTFOLIO_PROFILE.phone}
                </a>
                <br />
                GitHub:{' '}
                <a
                  href={PORTFOLIO_PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-neutral-800 hover:text-[#e62e22]"
                >
                  github.com/huzaifa0135
                </a>{' '}
                · Portfolio:{' '}
                <a
                  href={PORTFOLIO_PROFILE.portfolioUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-neutral-800 hover:text-[#e62e22]"
                >
                  huzaifa0135.github.io/my-Portfolio
                </a>
              </p>

              <CvSection title="Professional Summary">
                <p>
                  Computer Information Technology diploma student at Government
                  College of Technology Bhakkar (expected 2027) and MERN stack
                  / full-stack developer. Builds responsive web applications
                  with MongoDB, Express, React, and Node.js, with a strong
                  focus on clean UI/UX implementation and real-world
                  reliability. Background also includes hardware and software
                  troubleshooting and professional Urdu documentation. Committed
                  to continuous learning, with an interest in skill-based
                  certifications in AI and cybersecurity after graduation.
                </p>
              </CvSection>

              <CvSection title="Technical Skills">
                <dl className="space-y-1.5">
                  {SKILLS.map(([label, value]) => (
                    <div key={label} className="flex gap-3">
                      <dt className="w-24 shrink-0 font-semibold">{label}</dt>
                      <dd>{value}</dd>
                    </div>
                  ))}
                </dl>
              </CvSection>

              <CvSection title="Projects">
                <ul className="list-disc space-y-2 pl-5">
                  {PROJECTS.map(([title, detail]) => (
                    <li key={title}>
                      <strong>{title}</strong> — {detail}
                    </li>
                  ))}
                </ul>
              </CvSection>

              <CvSection title="Education">
                <ul className="list-disc space-y-2 pl-5">
                  {EDUCATION.map(([title, detail]) => (
                    <li key={title}>
                      <strong>{title}</strong> — {detail}
                    </li>
                  ))}
                </ul>
              </CvSection>

              <CvSection title="Languages">
                <p>Urdu — Intermediate · English — Intermediate</p>
              </CvSection>

              <CvSection title="Core Strengths">
                <p>
                  Full-stack development · React frontend · Backend &amp; API
                  development · UI/UX implementation · Web performance · Bug
                  fixing
                </p>
              </CvSection>
            </article>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
