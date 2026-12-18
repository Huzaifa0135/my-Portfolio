import { useEffect, useRef } from 'react';
import { PORTFOLIO_PROFILE } from '../../data/portfolio';

interface CvPageProps {
  open: boolean;
  onClose: () => void;
}

const SKILLS: Array<[string, string]> = [
  [
    'Frontend',
    'React, Next.js, JavaScript, TypeScript, HTML5, CSS3, Tailwind CSS, Bootstrap',
  ],
  ['Backend', 'Node.js, Express, REST APIs, JWT authentication'],
  ['Database', 'MongoDB'],
  ['Tools', 'Git, GitHub, Vite'],
  [
    'Additional',
    'Graphics design, mobile app development, hardware/software troubleshooting',
  ],
];

const PROJECTS: Array<{
  title: string;
  year?: string;
  detail: string;
  stack: string;
}> = [
  {
    title: 'GCT Website',
    year: '2026',
    detail:
      'Institutional web portal for Government College of Technology Bhakkar.',
    stack: 'React, Tailwind CSS, Vite',
  },
  {
    title: 'EasyProperty Web Portal',
    year: '2026',
    detail:
      'Real-estate platform with property search and filtering and a REST/JWT backend; UI/UX design showcased as PropertyTrust AI.',
    stack: 'React, Node.js, MongoDB',
  },
  {
    title: 'Personal Portfolio',
    detail:
      'Personal portfolio website with dark/light theme, animated sections, and contact workflow.',
    stack: 'React, TypeScript, Tailwind CSS, Vite',
  },
  {
    title: 'EasyPaisa Command Line',
    year: '2025',
    detail:
      'Academic C++ console banking simulator built for OOP practice; not affiliated with EasyPaisa.',
    stack: 'C++, OOP',
  },
];

const EDUCATION: string[] = [
  'Diploma in Computer Information Technology — Government College of Technology Bhakkar (In progress, expected 2027)',
  'Short Course: Certified in Computer Application — Government College of Technology Bhakkar (2024, completed)',
  'Matriculation / O-Level, Computer Science — Government Model High School Bhakkar (2023)',
];

function CvSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mt-[22px] !p-0">
      <h3 className="mb-2 border-b-[1.5px] border-[#111] pb-1.5 font-display text-[13px] font-bold uppercase tracking-[0.14em] text-[var(--accent)]">
        {title}
      </h3>
      <div className="text-[14.5px] text-[#262626]">{children}</div>
    </section>
  );
}

export function CvPage({ open, onClose }: CvPageProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const downloadRef = useRef<HTMLAnchorElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const previouslyFocused = useRef<Element | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      previouslyFocused.current = document.activeElement;
      dialog.showModal();
      if (scrollRef.current) scrollRef.current.scrollTop = 0;
      window.setTimeout(() => downloadRef.current?.focus(), 50);
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  const handleClose = () => {
    onClose();
    if (previouslyFocused.current instanceof HTMLElement) {
      previouslyFocused.current.focus();
    }
  };

  return (
    <dialog
      ref={dialogRef}
      className="portfolio-dialog cv-dialog"
      aria-labelledby="cv-title"
      onClose={handleClose}
      onClick={(e) => {
        if (e.target === dialogRef.current) handleClose();
      }}
    >
      <div className="cv-toolbar sticky top-0 z-[5] flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-3.5 sm:px-5 sm:py-4">
        <div>
          <p className="font-display text-[17px] font-bold text-[var(--text-primary)]">
            Curriculum Vitae
          </p>
          <p className="text-[13px] text-[var(--text-muted)]">
            Muhammad Huzaifa — MERN Stack Developer
          </p>
        </div>
        <div className="ml-auto flex flex-wrap items-center gap-2">
          <a
            ref={downloadRef}
            href={PORTFOLIO_PROFILE.cvPdfUrl}
            download="Muhammad-Huzaifa-CV.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-accent btn-sm"
          >
            Download CV (PDF)
          </a>
          <button
            type="button"
            onClick={handleClose}
            className="btn btn-outline btn-sm"
          >
            ← Back to Portfolio
          </button>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close CV"
            className="theme-btn"
          >
            ✕
          </button>
        </div>
      </div>

      <div
        ref={scrollRef}
        className="max-h-[calc(94dvh-73px)] overflow-y-auto bg-[var(--bg-primary)] px-3 pb-7 pt-[18px] sm:px-6 sm:pb-9 sm:pt-6"
      >
        {/* A4-style CV sheet: always white, selectable text */}
        <article className="cv-sheet mx-auto max-w-[794px] rounded bg-white px-5 py-7 leading-[1.55] text-[#171717] shadow-[0_20px_50px_rgba(0,0,0,0.35)] min-[641px]:px-12 min-[641px]:pb-10 min-[641px]:pt-11">
          <h2
            id="cv-title"
            className="font-display text-[28px] font-extrabold uppercase leading-none tracking-[0.02em] text-[#111] min-[561px]:text-[34px]"
          >
            Muhammad <span className="text-[var(--accent)]">Huzaifa</span>
          </h2>
          <p className="mt-2 text-[15px] font-bold uppercase tracking-[0.04em] text-[var(--accent)]">
            MERN Stack Developer | Full Stack Developer
          </p>
          <p className="mt-2.5 text-[13.5px] leading-[1.6] text-[#444]">
            {PORTFOLIO_PROFILE.location} ·{' '}
            <a
              href={`mailto:${PORTFOLIO_PROFILE.email}`}
              className="text-[#111] underline decoration-dotted decoration-[#999] underline-offset-4 hover:text-[var(--accent)]"
            >
              {PORTFOLIO_PROFILE.email}
            </a>{' '}
            ·{' '}
            <a
              href="tel:+923341365005"
              className="text-[#111] underline decoration-dotted decoration-[#999] underline-offset-4 hover:text-[var(--accent)]"
            >
              {PORTFOLIO_PROFILE.phone}
            </a>
            <br />
            GitHub:{' '}
            <a
              href={PORTFOLIO_PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#111] underline decoration-dotted decoration-[#999] underline-offset-4 hover:text-[var(--accent)]"
            >
              github.com/huzaifa0135
            </a>{' '}
            · Portfolio:{' '}
            <a
              href={PORTFOLIO_PROFILE.portfolioUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#111] underline decoration-dotted decoration-[#999] underline-offset-4 hover:text-[var(--accent)]"
            >
              huzaifa0135.github.io/my-Portfolio
            </a>
          </p>
          <div className="mt-[18px] h-[3px] bg-[var(--accent)]" aria-hidden="true" />

          <CvSection title="Professional Summary">
            <p>
              Computer Information Technology diploma student at Government
              College of Technology Bhakkar (expected 2027) and MERN stack /
              full-stack developer. Builds responsive web applications with
              MongoDB, Express, React, and Node.js, with a strong focus on
              clean UI/UX implementation and real-world reliability.
              Background also includes hardware and software troubleshooting
              and professional Urdu documentation. Committed to continuous
              learning, with an interest in skill-based certifications in AI
              and cybersecurity after graduation.
            </p>
          </CvSection>

          <CvSection title="Technical Skills">
            <div className="grid gap-1.5">
              {SKILLS.map(([label, value]) => (
                <p key={label}>
                  <strong className="text-[#111]">{label}:</strong> {value}
                </p>
              ))}
            </div>
          </CvSection>

          <CvSection title="Projects">
            {PROJECTS.map((project, index) => (
              <div key={project.title} className="mb-3.5">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                  <h4 className="font-display text-[15px] font-bold text-[#111]">
                    {index + 1}. {project.title}
                  </h4>
                  {project.year && (
                    <span className="whitespace-nowrap text-[13px] font-bold text-[var(--accent)]">
                      {project.year}
                    </span>
                  )}
                </div>
                <p className="mt-[3px]">{project.detail}</p>
                <p className="text-[13px] font-semibold text-[#555]">
                  {project.stack}
                </p>
              </div>
            ))}
          </CvSection>

          <CvSection title="Education">
            <ul className="list-disc pl-[18px]">
              {EDUCATION.map((item) => (
                <li key={item} className="mb-[7px]">
                  {item}
                </li>
              ))}
            </ul>
          </CvSection>

          <div className="grid grid-cols-1 gap-6 min-[561px]:grid-cols-2">
            <CvSection title="Languages">
              <p>Urdu — Intermediate · English — Intermediate</p>
            </CvSection>
            <CvSection title="Core Strengths">
              <p>
                Full-stack development, React frontend, backend &amp; API
                development, UI/UX implementation, web performance, bug
                fixing.
              </p>
            </CvSection>
          </div>
        </article>
      </div>
    </dialog>
  );
}
