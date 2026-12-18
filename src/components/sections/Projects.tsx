import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Layers, Terminal, Wallet, X } from 'lucide-react';
import { FEATURED_PROJECTS, type ProjectItem } from '../../data/portfolio';
import { fadeSlideUp } from '../../lib/motionVariants';

function ProjectCoverVisual({
  project,
  contain = false,
}: {
  project: ProjectItem;
  contain?: boolean;
}) {
  if (project.previewKind === 'image' && project.imageWebp && project.imageJpg) {
    return (
      <picture>
        <source type="image/webp" srcSet={project.imageWebp} />
        <img
          src={project.imageJpg}
          alt={project.imageAlt ?? `${project.title} showcase`}
          width={880}
          height={550}
          loading="lazy"
          decoding="async"
          className={`h-full w-full transition-transform duration-300 group-hover:scale-105 ${
            contain ? 'object-contain' : 'object-cover object-top'
          }`}
        />
      </picture>
    );
  }

  // EasyPaisa: labelled terminal concept visual (academic simulator)
  return (
    <div className="flex h-full w-full select-none flex-col justify-between bg-[#0d0d10] p-5 font-mono">
      <div className="flex items-center justify-between border-b border-white/10 pb-2.5 text-[11px] text-neutral-400">
        <span className="flex items-center gap-1.5 font-semibold text-neutral-200">
          <Terminal className="h-3.5 w-3.5 text-[#FF3B2F]" aria-hidden="true" />
          easypaisa_cli.exe
        </span>
        <span>C++ / OOP · Academic simulator</span>
      </div>

      <div className="space-y-1.5 text-xs leading-relaxed text-neutral-300">
        <p className="text-[#FF3B2F]">&gt; EasyPaisa Account Menu</p>
        <p>[1] Send Money &nbsp; [2] Mobile Load</p>
        <p>[3] Bill Payment &nbsp;[4] Balance Inquiry</p>
        <p className="pt-1 text-emerald-400">
          TXN #8421 Confirmed · Rs. 4,500 Sent
        </p>
      </div>

      <div className="flex items-center justify-between border-t border-white/10 pt-2 text-[11px] text-neutral-400">
        <span className="flex items-center gap-1.5">
          <Wallet className="h-3.5 w-3.5 text-[#FF3B2F]" aria-hidden="true" />
          Wallet Balance
        </span>
        <span className="font-semibold tabular-nums text-white">
          PKR 28,450.00
        </span>
      </div>
    </div>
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
    <article
      aria-hidden={duplicate || undefined}
      className="group flex w-[85vw] max-w-[400px] shrink-0 flex-col overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] transition-all duration-200 hover:-translate-y-1.5 hover:border-[#FF3B2F]/60 hover:shadow-[0_18px_40px_-18px_rgba(255,59,47,0.35)] sm:w-[400px]"
    >
      <div className="aspect-[16/10] w-full overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)]">
        <ProjectCoverVisual project={project} />
      </div>

      <div className="flex flex-1 flex-col p-6">
        <p className="text-xs font-medium text-[var(--text-muted)]">
          <span>{project.category}</span>
          <span className="mx-1.5" aria-hidden="true">
            ·
          </span>
          <span className="tabular-nums">{project.year}</span>
        </p>

        <h3 className="mt-2 font-display text-xl font-bold text-[var(--text-primary)]">
          {project.title}
        </h3>

        <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">
          {project.description}
        </p>

        <p className="mt-4 text-xs font-semibold tracking-wide text-[#FF3B2F]">
          {project.techStack.join(' · ')}
        </p>

        <div className="mt-auto pt-6">
          <button
            type="button"
            tabIndex={duplicate ? -1 : undefined}
            onClick={() => onOpen(project)}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#FF3B2F] transition-colors duration-150 hover:text-[var(--text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF3B2F] rounded-sm cursor-pointer"
          >
            <span>View case study</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
}

export function Projects() {
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [marqueePaused, setMarqueePaused] = useState(false);

  useEffect(() => {
    if (!activeProject) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveProject(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeProject]);

  return (
    <section
      id="projects"
      className="overflow-x-clip border-t border-[var(--border-subtle)] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={fadeSlideUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="max-w-2xl"
        >
          <p className="text-sm font-semibold tracking-wide text-[#FF3B2F]">
            Selected Work
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-balance text-[var(--text-primary)] sm:text-4xl">
            Featured Projects
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[var(--text-muted)]">
            Real-world web portals, MERN platforms, and object-oriented software
            built with clean architecture and responsive interfaces.
          </p>
        </motion.div>
      </div>

      {/* One row moving slowly from left to right; pauses on hover/focus/touch */}
      <div
        className={`projects-marquee mt-12 overflow-hidden ${
          marqueePaused ? 'is-paused' : ''
        }`}
        onTouchStart={() => setMarqueePaused(true)}
        onTouchEnd={() => setMarqueePaused(false)}
      >
        <div className="projects-marquee-track flex w-max">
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

      {/* Case study dialog */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
            onClick={() => setActiveProject(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.98 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-2xl"
            >
              <div className="group relative aspect-[16/10] w-full bg-[var(--bg-surface-elevated)]">
                <ProjectCoverVisual project={activeProject} contain />
                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  aria-label="Close case study"
                  className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-black/75 text-white transition-colors hover:bg-[#FF3B2F] cursor-pointer"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="p-6 sm:p-8">
                <p className="text-xs font-medium text-[var(--text-muted)]">
                  {activeProject.category} · {activeProject.year}
                </p>
                <h3
                  id="project-modal-title"
                  className="mt-1 font-display text-2xl font-bold text-[var(--text-primary)]"
                >
                  {activeProject.title}
                </h3>

                <p className="mt-4 text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
                  {activeProject.description}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">
                  {activeProject.codeSummary}
                </p>

                <div className="mt-5 border-t border-[var(--border-subtle)] pt-5">
                  <h4 className="flex items-center gap-2 text-sm font-semibold text-[var(--text-primary)]">
                    <Layers className="h-4 w-4 text-[#FF3B2F]" aria-hidden="true" />
                    <span>Engineering Highlights</span>
                  </h4>
                  <ul className="mt-3 space-y-2">
                    {activeProject.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex items-start gap-2 text-sm text-[var(--text-muted)]"
                      >
                        <span aria-hidden="true" className="font-bold text-[#FF3B2F]">
                          ·
                        </span>
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-subtle)] pt-5">
                  <p className="text-xs font-semibold text-[#FF3B2F]">
                    {activeProject.techStack.join(' · ')}
                  </p>
                  <button
                    type="button"
                    onClick={() => setActiveProject(null)}
                    className="whitespace-nowrap rounded-xl bg-[#FF3B2F] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#e62e22] cursor-pointer"
                  >
                    Done
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
