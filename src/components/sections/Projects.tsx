import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { revealUp, revealViewport } from '../../lib/motionVariants';
import {
  assetUrl,
  type PortfolioContent,
  type ProjectItem,
} from '../../lib/content';

const AUTO_ROTATE_MS = 4000;
const SWIPE_THRESHOLD_PX = 48;

function ProjectPhoto({
  project,
  variant = 'card',
}: {
  project: ProjectItem;
  variant?: 'card' | 'dialog';
}) {
  const hasImage = Boolean(project.image || project.imageWebp || project.imageJpg);
  if (!hasImage) {
    return (
      <div className="flex h-full flex-col bg-[var(--bg-surface-elevated)] p-[18px]">
        <span className="self-start rounded-full border border-white/20 bg-black/50 px-[9px] py-[5px] font-mono text-[10.5px] uppercase tracking-wide text-[#ffd9d5]">
          {project.category} — concept visual
        </span>
        <div className="mt-auto rounded-[10px] border border-white/[0.14] bg-[#101410] p-3.5 text-[#d9e8d2] shadow-[0_14px_30px_rgba(0,0,0,0.3)]">
          <div className="mb-2.5 flex gap-1.5" aria-hidden="true">
            <span className="h-2 w-2 rounded-full bg-[#d8d2c6]" />
            <span className="h-2 w-2 rounded-full bg-[#d8d2c6]" />
            <span className="h-2 w-2 rounded-full bg-[#d8d2c6]" />
          </div>
          <p className="font-mono text-[13px]">$ ./{project.id}</p>
          <p className="mt-1 font-mono text-[11.5px] leading-relaxed text-[#8fa387]">
{project.description}
          </p>
          <div className="mt-3 flex gap-1.5">
            {project.techStack.slice(0, 3).map((chip) => (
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

  if (!project.imageWebp && !project.imageJpg && project.image) {
    return (
      <img
        src={assetUrl(project.image)}
        alt={project.imageAlt ?? `${project.title} showcase`}
        width={project.imageWidth}
        height={project.imageHeight}
        loading="lazy"
        decoding="async"
        fetchPriority="low"
        sizes="(max-width: 639px) 72vw, 27rem"
        draggable={false}
        className={
          variant === 'dialog'
            ? 'h-auto max-h-[62vh] w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] object-contain'
            : `h-full w-full select-none object-cover ${project.imagePositionTop ? 'object-top' : 'object-center'}`
        }
      />
    );
  }

  return (
    <picture>
      {project.imageWebp && (
        <source type="image/webp" srcSet={assetUrl(project.imageWebp)} />
      )}
      <img
        src={assetUrl(project.imageJpg ?? project.image)}
        alt={project.imageAlt ?? `${project.title} showcase`}
        width={project.imageWidth}
        height={project.imageHeight}
        loading="lazy"
        decoding="async"
        fetchPriority="low"
        sizes="(max-width: 639px) 72vw, 27rem"
        draggable={false}
        className={
          variant === 'dialog'
            ? 'h-auto max-h-[62vh] w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] object-contain'
            : `h-full w-full select-none object-cover ${project.imagePositionTop ? 'object-top' : 'object-center'}`
        }
      />
    </picture>
  );
}

interface ProjectsProps {
  content: PortfolioContent;
}

export function Projects({ content }: ProjectsProps) {
  const projects = content.projects;
  const profile = content.profile;
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  // virtualIndex keeps increasing/decreasing past the ends instead of
  // wrapping 3 -> 0, so every card always travels the shortest way around
  // the loop and the far card crosses behind the stage while invisible.
  const [virtualIndex, setVirtualIndex] = useState(0);
  const [cycle, setCycle] = useState(0);
  // Rotation pauses only while the pointer is over the centre (focused)
  // card, or that card contains keyboard focus. Hovering/touching the
  // section, side cards, tabs, or dots never pauses it.
  const [isCentreHovered, setIsCentreHovered] = useState(false);
  const [isCentreFocused, setIsCentreFocused] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const [isOffScreen, setIsOffScreen] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);
  const [isSmallScreen, setIsSmallScreen] = useState(false);

  const dialogRef = useRef<HTMLDialogElement>(null);
  const dragStartX = useRef<number | null>(null);
  const lastDragEndedAt = useRef(0);
  const remainingRef = useRef(AUTO_ROTATE_MS);
  const deadlineRef = useRef(0);
  const lastCycleRef = useRef(0);
  const prefersReducedMotion = useReducedMotion();

  const total = projects.length;
  const selectedIndex = ((virtualIndex % total) + total) % total;
  const paused = Boolean(
    total <= 1 ||
      prefersReducedMotion ||
      isCentreHovered ||
      isCentreFocused ||
      isHidden ||
      isOffScreen ||
      activeProject,
  );

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (activeProject && !dialog.open) dialog.showModal();
    else if (!activeProject && dialog.open) dialog.close();
  }, [activeProject]);

  useEffect(() => {
    const query = window.matchMedia('(max-width: 639px)');
    const onChange = () => setIsSmallScreen(query.matches);
    onChange();
    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
  }, []);

  // Pause rotation work while the coverflow is off-screen (performance);
  // it resumes by itself when scrolled back into view.
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      ([entry]) => setIsOffScreen(!entry.isIntersecting),
      { rootMargin: '120px' },
    );
    observer.observe(stage);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onVisibility = () => setIsHidden(document.hidden);
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);

  const go = (delta: number) => {
    if (delta === 0) {
      setCycle((c) => c + 1);
      return;
    }
    setVirtualIndex((v) => v + delta);
    setCycle((c) => c + 1);
  };

  const select = (index: number) => {
    // Shortest signed distance from the current card to the target.
    let delta = (((index - selectedIndex) % total) + total) % total;
    if (delta > total / 2) delta -= total;
    go(delta);
  };

  // Sequential auto-rotate every 4 seconds, continuously. It pauses only
  // on the centre card (see above) plus dialog/hidden/reduced-motion
  // safety pauses. Remaining time is preserved across a pause so the
  // progress line and timer stay in sync; any manual move resets both.
  useEffect(() => {
    if (cycle !== lastCycleRef.current) {
      lastCycleRef.current = cycle;
      remainingRef.current = AUTO_ROTATE_MS;
    }
    if (paused) return;
    deadlineRef.current = Date.now() + remainingRef.current;
    const timer = window.setTimeout(() => {
      setVirtualIndex((v) => v + 1);
      setCycle((c) => c + 1);
    }, remainingRef.current);
    return () => {
      window.clearTimeout(timer);
      remainingRef.current = Math.max(0, deadlineRef.current - Date.now());
    };
  }, [paused, virtualIndex, cycle]);

  // Fixed slots -2..+2 around the centre, keyed by absolute virtual
  // position. Each step every existing copy moves exactly one slot in the
  // same direction, a new invisible copy enters at the far slot, and the
  // old far copy leaves — offsets can never drift, so the centre and both
  // side cards are always present and the stage can never go blank.
  const slots =
    total <= 1 ? [0] : total <= 3 ? [-1, 0, 1] : [-2, -1, 0, 1, 2];

  const endDrag = (clientX: number | null) => {
    if (dragStartX.current === null) return;
    const startX = dragStartX.current;
    dragStartX.current = null;
    if (clientX === null) return;
    const deltaX = clientX - startX;
    if (Math.abs(deltaX) >= SWIPE_THRESHOLD_PX) {
      lastDragEndedAt.current = Date.now();
      go(deltaX < 0 ? 1 : -1);
    }
  };

  return (
    <section
      id="projects"
      className="section-pad overflow-x-clip border-t border-[var(--border-subtle)]"
    >
      <div className="wrap">
        <motion.div
          variants={revealUp}
          initial={prefersReducedMotion ? false : 'hidden'}
          whileInView="visible"
          viewport={revealViewport}
          className="sec-head"
        >
          <p className="eyebrow">Selected Work</p>
          <h2>Featured Projects</h2>
          <p>
{projects.length} real {projects.length === 1 ? 'project' : 'projects'},
            described honestly. The cards rotate by themselves every few
            seconds — tap a side card, swipe, or choose a project name below
            to explore it, and open each case study for the problem, what I
            built, and how it’s put together.
          </p>
        </motion.div>

        <div>
          {/* 3D coverflow: centre card large and front, neighbours smaller,
              rotated in perspective, far card faded out behind. */}
          <div
            role="region"
            aria-roledescription="carousel"
            aria-label="Featured projects. Use left and right arrow keys to change project."
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'ArrowRight') {
                e.preventDefault();
                go(1);
              } else if (e.key === 'ArrowLeft') {
                e.preventDefault();
                go(-1);
              } else if (e.key === 'Home') {
                e.preventDefault();
                select(0);
              } else if (e.key === 'End') {
                e.preventDefault();
                select(total - 1);
              }
            }}
            onPointerDown={(e) => {
              if (!e.isPrimary) return;
              dragStartX.current = e.clientX;
            }}
            onPointerUp={(e) => endDrag(e.clientX)}
            onPointerCancel={() => endDrag(null)}
            onPointerLeave={(e) => {
              if (dragStartX.current !== null) endDrag(e.clientX);
            }}
            ref={stageRef}
            className="coverflow-stage relative mx-auto h-[500px] max-w-6xl cursor-grab touch-pan-y select-none active:cursor-grabbing sm:h-[524px]"
          >
            {slots.map((offset) => {
              const virtualPosition = virtualIndex + offset;
              const index =
                ((virtualPosition % total) + total) % total;
              const project = projects[index];
              const distance = Math.abs(offset);
              const isCentre = offset === 0;
              return (
                <motion.article
                  key={virtualPosition}
                  initial={false}
                  animate={{
                    x: `calc(-50% + (var(--coverflow-offset) * ${offset}))`,
                    rotateY: prefersReducedMotion
                      ? 0
                      : offset * (isSmallScreen ? 24 : 28),
                    scale: isCentre
                      ? 1
                      : distance === 1
                        ? isSmallScreen
                          ? 0.78
                          : 0.82
                        : 0.68,
                    opacity: distance >= 2 ? 0 : 1,
                    filter: isCentre
                      ? 'brightness(1)'
                      : `brightness(${isSmallScreen ? 0.88 : 0.72})`,
                  }}
                  transition={
                    prefersReducedMotion
                      ? { duration: 0 }
                      : { type: 'spring', stiffness: 180, damping: 26, mass: 0.8 }
                  }
                  style={{
                    zIndex: 30 - distance * 10,
                    pointerEvents: distance >= 2 ? 'none' : 'auto',
                    transformStyle: 'preserve-3d',
                  }}
                  aria-hidden={!isCentre || undefined}
                  aria-label={
                    isCentre
                      ? `Project ${index + 1} of ${total}: ${project.title}`
                      : undefined
                  }
                  onPointerEnter={() => {
                    if (isCentre) setIsCentreHovered(true);
                  }}
                  onPointerLeave={() => {
                    if (isCentre) setIsCentreHovered(false);
                  }}
                  onFocus={() => {
                    if (isCentre) setIsCentreFocused(true);
                  }}
                  onBlur={(e) => {
                    if (
                      isCentre &&
                      !e.currentTarget.contains(e.relatedTarget as Node)
                    ) {
                      setIsCentreFocused(false);
                    }
                  }}
                  onClick={() => {
                    if (isCentre) return;
                    // A swipe ends with a click on the card under the
                    // pointer; ignore that click so one gesture moves once.
                    if (Date.now() - lastDragEndedAt.current < 250) return;
                    go(offset);
                  }}
                  className={`absolute left-1/2 top-0 flex h-[478px] w-[min(320px,72vw)] flex-col overflow-hidden rounded-2xl border bg-[var(--bg-surface)] sm:h-[500px] sm:w-[min(27rem,86vw)] ${
                    isCentre
                      ? 'border-[var(--accent)] shadow-[0_24px_48px_rgba(0,0,0,0.38)]'
                      : 'cursor-pointer border-[var(--border-subtle)] shadow-[0_16px_34px_rgba(0,0,0,0.3)]'
                  }`}
                >
                  <div className="h-[150px] shrink-0 overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] sm:h-[168px]">
                    <ProjectPhoto project={project} />
                  </div>
                  <div className="flex min-h-0 flex-1 flex-col p-4 sm:p-6">
                    <p className="mb-2.5 flex gap-2.5 font-mono text-xs uppercase tracking-[0.04em] text-[var(--text-muted)]">
                      <span className="truncate">{project.category}</span>
                      <span className="font-semibold text-[var(--accent)]">
                        {project.year}
                      </span>
                      <span className="ml-auto text-[var(--text-muted)]">
                        {index + 1} / {total}
                      </span>
                    </p>
                    <h3 className="mb-2 line-clamp-2 min-h-[52px] font-display text-[21px] font-bold leading-tight text-[var(--text-primary)] sm:min-h-[56px] sm:text-[24px]">
                      {project.title}
                    </h3>
                    <p className="mb-3 line-clamp-3 min-h-[63px] text-sm leading-relaxed text-[var(--text-muted)] sm:mb-4 sm:min-h-[70px] sm:text-[15px]">
                      {project.description}
                    </p>
                    <div className="mb-4 flex max-h-[64px] flex-wrap gap-[7px] overflow-hidden">
                      {project.techStack.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-[var(--border-subtle)] bg-[var(--accent-soft)] px-[11px] py-1.5 font-mono text-xs font-medium text-[var(--text-primary)]"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.techStack.length > 4 && (
                        <span className="rounded-full border border-[var(--border-subtle)] px-[11px] py-1.5 font-mono text-xs font-medium text-[var(--text-muted)]">
                          +{project.techStack.length - 4}
                        </span>
                      )}
                    </div>
                    <div className="mt-auto">
                      <button
                        type="button"
                        tabIndex={isCentre ? undefined : -1}
                        onClick={(e) => {
                          e.stopPropagation();
                          if (isCentre) setActiveProject(project);
                          else go(offset);
                        }}
                        className="btn btn-accent btn-sm"
                      >
                        View case study
                      </button>
                      <p className="mb-0 mt-2 line-clamp-2 min-h-[32px] text-[12.5px] leading-snug text-[var(--text-muted)]">
                        {project.note ?? ''}
                      </p>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>

          {/* Project name tabs with the 4-second progress line, plus dots. */}
          <div
            className="mt-2 flex flex-wrap items-start justify-center gap-x-2 gap-y-1"
            role="group"
            aria-label="Choose a project"
          >
            {projects.map((project, index) => {
              const isActive = index === selectedIndex;
              return (
                <button
                  key={project.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => select(index)}
                  className={`relative px-3 pb-2.5 pt-2 text-sm font-semibold transition-colors ${
                    isActive
                      ? 'text-[var(--text-primary)]'
                      : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {project.title}
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-3 bottom-0 h-[2px] rounded-full bg-[var(--border-subtle)]"
                  />
                  {isActive && !prefersReducedMotion && (
                    <span
                      key={`${virtualIndex}-${cycle}`}
                      aria-hidden="true"
                      className="coverflow-progress absolute bottom-0 left-3 h-[2px] rounded-full bg-[var(--accent)]"
                      style={{
                        animationPlayState: paused ? 'paused' : 'running',
                      }}
                    />
                  )}
                  {isActive && prefersReducedMotion && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-3 bottom-0 h-[2px] rounded-full bg-[var(--accent)]"
                    />
                  )}
                </button>
              );
            })}
          </div>

          <div
            className="mt-1 flex items-center justify-center gap-1"
            role="group"
            aria-label="Project position"
          >
            {projects.map((project, index) => {
              const isActive = index === selectedIndex;
              return (
                <button
                  key={project.id}
                  type="button"
                  aria-label={`Show project ${index + 1}: ${project.title}`}
                  aria-current={isActive || undefined}
                  onClick={() => select(index)}
                  className="grid h-8 w-8 place-items-center"
                >
                  <span
                    aria-hidden="true"
                    className={`rounded-full transition-all duration-300 ${
                      isActive
                        ? 'h-2.5 w-7 bg-[var(--accent)]'
                        : 'h-2.5 w-2.5 bg-[var(--text-muted)] opacity-50'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          <p className="sr-only" aria-live="polite">
            Project {selectedIndex + 1} of {total}:{' '}
            {projects[selectedIndex].title}
          </p>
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

            {(activeProject.image || activeProject.imageWebp || activeProject.imageJpg) && (
              <div className="mb-1 mt-3.5">
                <ProjectPhoto project={activeProject} variant="dialog" />
              </div>
            )}

            {activeProject.caseStudySummary && (
              <p className="mt-4 text-[15px] leading-relaxed text-[var(--text-muted)]">
                {activeProject.caseStudySummary}
              </p>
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

            {(activeProject.liveUrl || activeProject.githubUrl) && (
              <p className="mt-5 flex flex-wrap gap-4">
                {activeProject.liveUrl && (
                  <a
                    href={activeProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold text-[var(--accent)] hover:underline"
                  >
                    Live project
                  </a>
                )}
                {activeProject.githubUrl && (
                  <a
                    href={activeProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold text-[var(--accent)] hover:underline"
                  >
                    Project code on GitHub
                  </a>
                )}
              </p>
            )}

            {activeProject.caseStudyGithubLink && !activeProject.githubUrl && (
              <p className="mt-5">
                <a
                  href={profile.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-[var(--accent)] hover:underline"
                >
                  {profile.githubUrl.replace(/^https?:\/\//, '')}
                </a>
              </p>
            )}
          </div>
        )}
      </dialog>
    </section>
  );
}
