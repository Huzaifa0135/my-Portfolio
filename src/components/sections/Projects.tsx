import { useEffect, useRef, useState } from 'react';
import {
  FEATURED_PROJECTS,
  PORTFOLIO_PROFILE,
  type ProjectItem,
} from '../../data/portfolio';

function ProjectPhoto({
  project,
  dialog = false,
}: {
  project: ProjectItem;
  dialog?: boolean;
}) {
  if (!project.imageWebp || !project.imageJpg) {
    // EasyPaisa labelled terminal concept visual, as in the tested version
    return (
      <div className="flex min-h-[190px] flex-col border-b border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] p-[18px]">
        <span className="self-start rounded-full border border-white/20 bg-black/50 px-[9px] py-[5px] font-mono text-[10.5px] uppercase tracking-wide text-[#ffd9d5]">
          Concept visual — terminal
        </span>
        <div className="mt-auto rounded-[10px] border border-white/[0.14] bg-[#101410] p-3.5 text-[#d9e8d2] shadow-[0_14px_30px_rgba(0,0,0,0.3)]">
          <div className="mb-2.5 flex gap-1.5" aria-hidden="true">
            <span className="h-2 w-2 rounded-full bg-[#d8d2c6]" />
            <span className="h-2 w-2 rounded-full bg-[#d8d2c6]" />
            <span className="h-2 w-2 rounded-full bg-[#d8d2c6]" />
          </div>
          <p className="font-mono text-[13px]">$ ./easypaisa-simulator</p>
          <p className="mt-1 font-mono text-[11.5px] leading-relaxed text-[#8fa387]">
            1 · Check balance&nbsp;&nbsp;2 · Transfer&nbsp;&nbsp;3 · History
            <br />
            Account verified. Choose an option…
          </p>
          <div className="mt-3 flex gap-1.5">
            {['C++', 'OOP', 'CLI'].map((chip) => (
              <span
                key={chip}
                className="rounded-full border border-[rgba(255,59,47,0.35)] bg-[var(--accent-soft)] px-2 py-1 text-[10.5px] font-bold text-[var(--accent)]"
              >
                {chip}
              </span>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <picture>
      <source type="image/webp" srcSet={project.imageWebp} />
      <img
        src={project.imageJpg}
        alt={project.imageAlt ?? `${project.title} showcase`}
        width={project.imageWidth}
        height={project.imageHeight}
        loading="lazy"
        decoding="async"
        className={
          dialog
            ? 'h-auto max-h-[62vh] w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] object-contain'
            : `h-full w-full object-cover ${project.imagePositionTop ? 'object-top' : 'object-center'}`
        }
      />
    </picture>
  );
}

function ProjectCard({
  project,
  duplicate = false,
  onOpen,
}: {
  project: ProjectItem;
  duplicate?: boolean;
  onOpen: (project: ProjectItem) => void;
}) {
  return (
    <article className="flex w-[min(380px,86vw)] shrink-0 flex-col overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] transition-colors hover:border-[var(--accent)]">
      {project.imageWebp ? (
        <div className="aspect-[16/10] overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)]">
          <ProjectPhoto project={project} />
        </div>
      ) : (
        <ProjectPhoto project={project} />
      )}

      <div className="flex flex-1 flex-col p-6">
        <p className="mb-2.5 flex gap-2.5 font-mono text-xs uppercase tracking-[0.04em] text-[var(--text-muted)]">
          <span>{project.category}</span>
          <span className="font-semibold text-[var(--accent)]">
            {project.year}
          </span>
        </p>
        <h3 className="mb-2 font-display text-[22px] font-bold text-[var(--text-primary)]">
          {project.title}
        </h3>
        <p className="mb-4 flex-1 text-[14.5px] text-[var(--text-muted)]">
          {project.description}
        </p>
        <div className="mb-[18px] flex flex-wrap gap-[7px]">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-[var(--border-subtle)] bg-[var(--accent-soft)] px-[11px] py-1.5 font-mono text-xs font-medium text-[var(--text-primary)]"
            >
              {tech}
            </span>
          ))}
        </div>
        <button
          type="button"
          tabIndex={duplicate ? -1 : undefined}
          onClick={() => onOpen(project)}
          className="btn btn-accent btn-sm self-start"
        >
          View case study
        </button>
        {project.note && (
          <p className="mb-0 mt-3 text-[12.5px] text-[var(--text-muted)]">
            {project.note}
          </p>
        )}
      </div>
    </article>
  );
}

export function Projects() {
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [marqueePaused, setMarqueePaused] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const resumeTimer = useRef<number | undefined>(undefined);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (activeProject && !dialog.open) {
      dialog.showModal();
    } else if (!activeProject && dialog.open) {
      dialog.close();
    }
  }, [activeProject]);

  return (
    <section
      id="projects"
      className="section-pad overflow-x-clip border-t border-[var(--border-subtle)]"
    >
      <div className="wrap">
        <div className="sec-head">
          <p className="eyebrow">Selected Work</p>
          <h2>Featured Projects</h2>
          <p>
            Four real projects, described honestly. The row moves on its own —
            hover or tap to pause it — and each case study covers the problem,
            what I built, and how it’s put together.
          </p>
        </div>
      </div>

      {/* One row moving slowly left to right; pause on hover/focus/touch */}
      <div
        className={`projects-marquee ${marqueePaused ? 'is-paused' : ''}`}
        onTouchStart={() => {
          window.clearTimeout(resumeTimer.current);
          setMarqueePaused(true);
        }}
        onTouchEnd={() => {
          resumeTimer.current = window.setTimeout(
            () => setMarqueePaused(false),
            1200
          );
        }}
      >
        <div className="projects-marquee-track">
          {[false, true].map((duplicate) => (
            <div
              key={duplicate ? 'clone' : 'original'}
              className="flex gap-8 pr-8"
              aria-hidden={duplicate || undefined}
            >
              {FEATURED_PROJECTS.map((project) => (
                <ProjectCard
                  key={`${duplicate ? 'clone-' : ''}${project.id}`}
                  project={project}
                  duplicate={duplicate}
                  onOpen={setActiveProject}
                />
              ))}
            </div>
          ))}
        </div>
      </div>

      <dialog
        ref={dialogRef}
        className="portfolio-dialog"
        aria-labelledby="project-dialog-title"
        onClose={() => setActiveProject(null)}
        onClick={(e) => {
          if (e.target === dialogRef.current) setActiveProject(null);
        }}
      >
        {activeProject && (
          <div className="relative p-7">
            <button
              type="button"
              onClick={() => setActiveProject(null)}
              aria-label="Close case study"
              className="dialog-close"
            >
              ✕
            </button>
            <p className="mb-1 font-mono text-xs uppercase tracking-[0.04em] text-[var(--text-muted)]">
              {activeProject.caseStudyMeta}
            </p>
            <h3
              id="project-dialog-title"
              className="mb-1 pr-11 font-display text-2xl font-bold text-[var(--text-primary)]"
            >
              {activeProject.caseStudyTitle}
            </h3>

            {activeProject.imageWebp && (
              <div className="mb-1 mt-3.5">
                <ProjectPhoto project={activeProject} dialog />
              </div>
            )}

            {activeProject.caseStudySections.map((section) => (
              <div key={section.heading}>
                <h4 className="mb-2 mt-5 text-[13px] font-bold uppercase tracking-[0.07em] text-[var(--accent)]">
                  {section.heading}
                </h4>
                {section.paragraphs?.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="text-[15px] text-[var(--text-muted)]"
                  >
                    {paragraph}
                  </p>
                ))}
                {section.checkBullets && (
                  <ul className="my-1.5 grid list-none gap-2 p-0">
                    {section.checkBullets.map((item) => (
                      <li
                        key={item}
                        className="relative pl-[26px] text-[15px] text-[var(--text-primary)] before:absolute before:left-0 before:font-extrabold before:text-[var(--accent)] before:content-['✓']"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                )}
                {section.bullets && (
                  <ul className="my-1.5 grid list-disc gap-2 pl-5">
                    {section.bullets.map((item) => (
                      <li
                        key={item}
                        className="text-[15px] text-[var(--text-muted)]"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}

            {activeProject.caseStudyGithubLink && (
              <p className="mt-5">
                <a
                  href={PORTFOLIO_PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-[var(--accent)] hover:underline"
                >
                  github.com/huzaifa0135
                </a>
              </p>
            )}
          </div>
        )}
      </dialog>
    </section>
  );
}
