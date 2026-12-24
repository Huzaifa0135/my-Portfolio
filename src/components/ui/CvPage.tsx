import { useEffect, useRef } from 'react';
import { assetUrl, type PortfolioContent } from '../../lib/content';

interface CvPageProps {
  open: boolean;
  content: PortfolioContent;
  onClose: () => void;
}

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

export function CvPage({ open, content, onClose }: CvPageProps) {
  const profile = content.profile;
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
            {profile.fullName} — {profile.roles[0]}
          </p>
        </div>
        <div className="ml-auto flex flex-wrap items-center gap-2">
          <a
            ref={downloadRef}
            href={assetUrl(profile.cvPdfPath)}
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
            {profile.fullName.split(' ').slice(0, -1).join(' ') || profile.fullName}{' '}
            <span className="text-[var(--accent)]">
              {profile.fullName.split(' ').slice(-1)[0]}
            </span>
          </h2>
          <p className="mt-2 text-[15px] font-bold uppercase tracking-[0.04em] text-[var(--accent)]">
            {profile.roles.join(' | ')}
          </p>
          <p className="mt-2.5 text-[13.5px] leading-[1.6] text-[#444]">
            {profile.location} ·{' '}
            <a
              href={`mailto:${profile.email}`}
              className="text-[#111] underline decoration-dotted decoration-[#999] underline-offset-4 hover:text-[var(--accent)]"
            >
              {profile.email}
            </a>{' '}
            ·{' '}
            <a
              href={`tel:${profile.phone.replace(/[^+0-9]/g, '')}`}
              className="text-[#111] underline decoration-dotted decoration-[#999] underline-offset-4 hover:text-[var(--accent)]"
            >
              {profile.phone}
            </a>
            <br />
            GitHub:{' '}
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#111] underline decoration-dotted decoration-[#999] underline-offset-4 hover:text-[var(--accent)]"
            >
              {profile.githubUrl.replace(/^https?:\/\//, '')}
            </a>{' '}
            · Portfolio:{' '}
            <a
              href={profile.portfolioUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#111] underline decoration-dotted decoration-[#999] underline-offset-4 hover:text-[var(--accent)]"
            >
              {profile.portfolioUrl.replace(/^https?:\/\//, '')}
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
              <p>
                <strong className="text-[#111]">Core technologies:</strong>{' '}
                {content.skills.map((skill) => skill.name).join(', ')}
              </p>
              <p>
                <strong className="text-[#111]">Services:</strong>{' '}
                {content.services.map((service) => service.title).join(', ')}
              </p>
            </div>
          </CvSection>

          <CvSection title="Projects">
            {content.projects.map((project, index) => (
              <div key={project.id} className="mb-3.5">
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
                <p className="mt-[3px]">{project.description}</p>
                <p className="text-[13px] font-semibold text-[#555]">
                  {project.techStack.join(', ')}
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
                {content.services.map((service) => service.title).join(', ')}.
              </p>
            </CvSection>
          </div>
        </article>
      </div>
    </dialog>
  );
}
