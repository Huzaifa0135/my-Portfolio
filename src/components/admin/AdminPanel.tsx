import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
  type ReactNode,
} from 'react';
import {
  ArrowDown,
  ArrowUp,
  Download,
  Github,
  Lock,
  Plus,
  RotateCcw,
  ShieldCheck,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import {
  DEFAULT_ADMIN_PIN,
  GITHUB_BRANCH,
  GITHUB_OWNER,
  GITHUB_REPO,
  GITHUB_TOKEN_STORAGE_KEY,
  getStoredAdminPin,
  normalizeContent,
  publishContentToGitHub,
  resetAdminPin,
  setStoredAdminPin,
  uniqueId,
  type PortfolioContent,
  type ProjectItem,
  type ServiceIconName,
  type ServiceItem,
  type SkillItem,
} from '../../lib/content';

type AdminTab = 'projects' | 'skills' | 'services' | 'profile' | 'publish';

interface AdminPanelProps {
  open: boolean;
  content: PortfolioContent;
  onChange: (content: PortfolioContent) => void;
  onReset: () => void;
  onClose: () => void;
}

const SERVICE_ICON_OPTIONS: ServiceIconName[] = [
  'Code',
  'Monitor',
  'Server',
  'PenTool',
  'Zap',
  'Wrench',
];

function Field({
  label,
  children,
  hint,
}: {
  label: string;
  children: ReactNode;
  hint?: string;
}) {
  return (
    <label className="block">
      <span className="admin-label">{label}</span>
      {children}
      {hint && (
        <span className="mt-1 block text-xs text-[var(--text-muted)]">
          {hint}
        </span>
      )}
    </label>
  );
}

function moveItem<T>(items: T[], index: number, delta: -1 | 1): T[] {
  const target = index + delta;
  if (target < 0 || target >= items.length) return items;
  const next = [...items];
  [next[index], next[target]] = [next[target], next[index]];
  return next;
}

function linesToList(value: string): string[] {
  return value.split('\n');
}

export function AdminPanel({
  open,
  content,
  onChange,
  onReset,
  onClose,
}: AdminPanelProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const pinInputRef = useRef<HTMLInputElement>(null);
  const previouslyFocused = useRef<Element | null>(null);
  const importInputRef = useRef<HTMLInputElement>(null);

  const [unlocked, setUnlocked] = useState(false);
  const [pin, setPin] = useState('');
  const [pinError, setPinError] = useState('');
  const [tab, setTab] = useState<AdminTab>('projects');
  const [status, setStatus] = useState('');
  const [selectedProjectId, setSelectedProjectId] = useState(
    content.projects[0]?.id ?? '',
  );
  const [selectedServiceId, setSelectedServiceId] = useState(
    content.services[0]?.id ?? '',
  );
  const [token, setToken] = useState('');
  const [publishing, setPublishing] = useState(false);
  const [currentPin, setCurrentPin] = useState('');
  const [newPin, setNewPin] = useState('');
  const [confirmPin, setConfirmPin] = useState('');

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      previouslyFocused.current = document.activeElement;
      dialog.showModal();
      try {
        setToken(window.localStorage.getItem(GITHUB_TOKEN_STORAGE_KEY) ?? '');
      } catch {
        setToken('');
      }
      window.setTimeout(() => pinInputRef.current?.focus(), 50);
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  useEffect(() => {
    if (!content.projects.some((project) => project.id === selectedProjectId)) {
      setSelectedProjectId(content.projects[0]?.id ?? '');
    }
    if (!content.services.some((service) => service.id === selectedServiceId)) {
      setSelectedServiceId(content.services[0]?.id ?? '');
    }
  }, [content.projects, content.services, selectedProjectId, selectedServiceId]);

  const handleClose = () => {
    setUnlocked(false);
    setPin('');
    setPinError('');
    onClose();
    if (previouslyFocused.current instanceof HTMLElement) {
      previouslyFocused.current.focus();
    }
  };

  const unlock = (event: FormEvent) => {
    event.preventDefault();
    if (pin === getStoredAdminPin()) {
      setUnlocked(true);
      setPin('');
      setPinError('');
      setStatus('Admin unlocked. Changes preview immediately on this site.');
    } else {
      setPinError('Incorrect PIN. Try again, or reset it to the default.');
    }
  };

  const forgotPin = () => {
    resetAdminPin();
    setPin('');
    setPinError('');
    setStatus(
      'PIN reset to your default PIN. Enter that default PIN to unlock.',
    );
    pinInputRef.current?.focus();
  };

  const update = (next: PortfolioContent, message?: string) => {
    onChange(next);
    if (message) setStatus(message);
  };

  const selectedProject =
    content.projects.find((project) => project.id === selectedProjectId) ??
    content.projects[0];
  const selectedService =
    content.services.find((service) => service.id === selectedServiceId) ??
    content.services[0];

  const updateProject = (patch: Partial<ProjectItem>) => {
    if (!selectedProject) return;
    update({
      ...content,
      projects: content.projects.map((project) =>
        project.id === selectedProject.id ? { ...project, ...patch } : project,
      ),
    });
  };

  const addProject = () => {
    const id = uniqueId(
      'new-project',
      content.projects.map((project) => project.id),
    );
    const project: ProjectItem = {
      id,
      title: 'New Project',
      category: 'Web Application',
      year: String(new Date().getFullYear()),
      description: 'Describe what this project does and who it helps.',
      imageAlt: 'New Project showcase',
      techStack: ['React'],
      caseStudyTitle: 'New Project — Case study',
      caseStudyMeta: `Web Application · ${new Date().getFullYear()}`,
      caseStudySummary: '',
      caseStudySections: [],
      liveUrl: '',
      githubUrl: '',
    };
    update(
      { ...content, projects: [...content.projects, project] },
      'New project added. Edit it, preview it below, then publish when ready.',
    );
    setSelectedProjectId(id);
  };

  const deleteProject = () => {
    if (!selectedProject || content.projects.length <= 1) return;
    if (!window.confirm(`Delete “${selectedProject.title}” from the portfolio?`)) {
      return;
    }
    const projects = content.projects.filter(
      (project) => project.id !== selectedProject.id,
    );
    update({ ...content, projects }, 'Project deleted from the draft preview.');
    setSelectedProjectId(projects[0]?.id ?? '');
  };

  const handleProjectImage = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file || !selectedProject) return;
    if (!file.type.startsWith('image/')) {
      setStatus('Please choose an image file.');
      return;
    }
    if (file.size > 2.5 * 1024 * 1024) {
      setStatus(
        'That image is larger than 2.5 MB. Please compress it first for fast loading and reliable browser draft storage.',
      );
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = String(reader.result ?? '');
      const base64 = dataUrl.split(',')[1] ?? '';
      if (!base64) {
        setStatus('The image could not be read. Please try another file.');
        return;
      }
      updateProject({
        image: dataUrl,
        imageWebp: undefined,
        imageJpg: undefined,
        imageAlt: `${selectedProject.title} showcase`,
        pendingImage: {
          fileName: file.name,
          mimeType: file.type,
          base64,
        },
      });
      setStatus(
        'Image attached. It previews now and will be committed to public/assets/projects/ when you publish.',
      );
    };
    reader.onerror = () =>
      setStatus('The image could not be read. Please try another file.');
    reader.readAsDataURL(file);
  };

  const updateSkill = (id: string, patch: Partial<SkillItem>) => {
    update({
      ...content,
      skills: content.skills.map((skill) =>
        skill.id === id ? { ...skill, ...patch } : skill,
      ),
    });
  };

  const addSkill = () => {
    const id = uniqueId(
      'new-skill',
      content.skills.map((skill) => skill.id),
    );
    update(
      {
        ...content,
        skills: [
          ...content.skills,
          { id, name: 'New Skill', short: 'NS', color: '#FF3B2F' },
        ],
      },
      'Skill added. It appears in the hero tech ring and About count.',
    );
  };

  const updateService = (patch: Partial<ServiceItem>) => {
    if (!selectedService) return;
    update({
      ...content,
      services: content.services.map((service) =>
        service.id === selectedService.id ? { ...service, ...patch } : service,
      ),
    });
  };

  const addService = () => {
    const id = uniqueId(
      'new-service',
      content.services.map((service) => service.id),
    );
    const service: ServiceItem = {
      id,
      title: 'New Service',
      description: 'Describe this service clearly.',
      iconName: 'Code',
      included: ['What is included'],
      contactType: content.contactProjectTypes[0] ?? 'Something else',
    };
    update(
      { ...content, services: [...content.services, service] },
      'New service added. Edit it, then publish when ready.',
    );
    setSelectedServiceId(id);
  };

  const deleteService = () => {
    if (!selectedService || content.services.length <= 1) return;
    if (!window.confirm(`Delete “${selectedService.title}”?`)) return;
    const services = content.services.filter(
      (service) => service.id !== selectedService.id,
    );
    update({ ...content, services }, 'Service deleted from the draft preview.');
    setSelectedServiceId(services[0]?.id ?? '');
  };

  const exportJson = () => {
    // normalizeContent drops unknown/token fields. The GitHub token lives
    // under a separate localStorage key and is never part of content.
    const exported = normalizeContent(content);
    const blob = new Blob([`${JSON.stringify(exported, null, 2)}\n`], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'portfolio-content.json';
    link.click();
    URL.revokeObjectURL(url);
    setStatus('Content JSON exported. It does not contain your GitHub token.');
  };

  const importJson = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    try {
      const parsed = JSON.parse(await file.text()) as unknown;
      const imported = normalizeContent(parsed);
      update(imported, 'Content imported into the draft preview.');
      setSelectedProjectId(imported.projects[0]?.id ?? '');
      setSelectedServiceId(imported.services[0]?.id ?? '');
    } catch {
      setStatus('That file is not valid portfolio JSON. Nothing was changed.');
    }
  };

  const saveToken = () => {
    try {
      if (token.trim()) {
        window.localStorage.setItem(GITHUB_TOKEN_STORAGE_KEY, token.trim());
        setStatus('GitHub token saved only in this browser.');
      } else {
        window.localStorage.removeItem(GITHUB_TOKEN_STORAGE_KEY);
        setStatus('GitHub token removed from this browser.');
      }
    } catch {
      setStatus('This browser could not save the token. You can still paste it for one publish.');
    }
  };

  const removeToken = () => {
    setToken('');
    try {
      window.localStorage.removeItem(GITHUB_TOKEN_STORAGE_KEY);
    } catch {
      // Ignore storage errors.
    }
    setStatus('GitHub token removed from this browser.');
  };

  const publish = async () => {
    if (publishing) return;
    setPublishing(true);
    setStatus('Preparing publish…');
    try {
      const result = await publishContentToGitHub(token, content, setStatus);
      update(
        result.content,
        `Published to ${GITHUB_OWNER}/${GITHUB_REPO} (${GITHUB_BRANCH})${
          result.uploadedImages
            ? ` with ${result.uploadedImages} image file(s)`
            : ''
        }. Vercel and GitHub Pages will redeploy automatically; visitors will see the update after deployment finishes.`,
      );
    } catch (error) {
      setStatus(
        error instanceof Error
          ? error.message
          : 'Publishing failed. Check the token and try again.',
      );
    } finally {
      setPublishing(false);
    }
  };

  const changePin = (event: FormEvent) => {
    event.preventDefault();
    if (currentPin !== getStoredAdminPin()) {
      setStatus('Current PIN is incorrect. PIN was not changed.');
      return;
    }
    if (newPin.length < 4) {
      setStatus('New PIN must be at least 4 characters.');
      return;
    }
    if (newPin !== confirmPin) {
      setStatus('New PIN and confirmation do not match.');
      return;
    }
    setStoredAdminPin(newPin);
    setCurrentPin('');
    setNewPin('');
    setConfirmPin('');
    setStatus(
      newPin === DEFAULT_ADMIN_PIN
        ? 'PIN set back to your default PIN.'
        : 'Admin PIN changed for this browser.',
    );
  };

  const tabs: Array<{ id: AdminTab; label: string }> = [
    { id: 'projects', label: 'Projects' },
    { id: 'skills', label: 'Skills' },
    { id: 'services', label: 'Services' },
    { id: 'profile', label: 'Profile & Settings' },
    { id: 'publish', label: 'Publish' },
  ];

  return (
    <dialog
      ref={dialogRef}
      className="admin-dialog"
      aria-labelledby="admin-title"
      onClose={handleClose}
      onClick={(event) => {
        if (event.target === dialogRef.current) handleClose();
      }}
    >
      <div className="flex max-h-[94dvh] flex-col">
        <div className="sticky top-0 z-[5] flex flex-wrap items-center gap-3 border-b border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-3.5 sm:px-6">
          <span className="grid h-11 w-11 place-items-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]">
            <ShieldCheck className="h-6 w-6" aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <h2
              id="admin-title"
              className="font-display text-xl font-bold text-[var(--text-primary)]"
            >
              Portfolio Admin
            </h2>
            <p className="text-[13px] text-[var(--text-muted)]">
              Manage projects, skills, services and profile content.
            </p>
          </div>
          <div className="ml-auto flex items-center gap-2">
            {unlocked && (
              <button
                type="button"
                className="admin-small-btn"
                onClick={() => {
                  setUnlocked(false);
                  setStatus('Admin locked.');
                }}
              >
                <Lock className="mr-1 inline h-4 w-4" aria-hidden="true" />
                Lock
              </button>
            )}
            <button
              type="button"
              onClick={handleClose}
              aria-label="Close admin panel"
              className="theme-btn"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="overflow-y-auto px-4 py-5 sm:px-6 sm:py-6">
          {!unlocked ? (
            <form onSubmit={unlock} className="mx-auto max-w-md">
              <div className="admin-card">
                <h3 className="mb-2 font-display text-lg font-bold">
                  Enter owner PIN
                </h3>
                <p className="mb-4 text-sm leading-relaxed text-[var(--text-muted)]">
                  The default PIN is the one you chose. This PIN is only a
                  convenience gate in the browser code — real publishing is
                  protected by your GitHub token in the Publish tab.
                </p>
                <Field label="Admin PIN">
                  <input
                    ref={pinInputRef}
                    className="admin-input"
                    type="password"
                    inputMode="numeric"
                    autoComplete="current-password"
                    value={pin}
                    onChange={(event) => setPin(event.target.value)}
                    placeholder="Enter PIN"
                  />
                </Field>
                {pinError && (
                  <p role="alert" className="mt-3 text-sm font-bold text-[var(--accent)]">
                    {pinError}
                  </p>
                )}
                <button type="submit" className="btn btn-accent mt-4 w-full">
                  Unlock admin panel
                </button>
                <button
                  type="button"
                  onClick={forgotPin}
                  className="mt-3 w-full text-sm font-bold text-[var(--accent)] hover:underline"
                >
                  Forgot PIN — reset to default
                </button>
              </div>
              {status && (
                <p role="status" className="mt-4 text-center text-sm font-semibold text-[var(--text-muted)]">
                  {status}
                </p>
              )}
            </form>
          ) : (
            <>
              <div
                className="mb-5 flex flex-wrap gap-2"
                role="tablist"
                aria-label="Admin sections"
              >
                {tabs.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={tab === item.id}
                    className="admin-tab"
                    onClick={() => setTab(item.id)}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              <p
                role="status"
                aria-live="polite"
                className="mb-5 min-h-5 text-sm font-semibold text-[var(--accent)]"
              >
                {status}
              </p>

              {tab === 'projects' && selectedProject && (
                <div className="grid gap-5 lg:grid-cols-[280px_1fr]">
                  <div className="admin-card h-fit">
                    <div className="mb-3 flex items-center justify-between gap-2">
                      <h3 className="font-display font-bold">Projects</h3>
                      <button type="button" className="admin-small-btn" onClick={addProject}>
                        <Plus className="mr-1 inline h-4 w-4" aria-hidden="true" />
                        Add
                      </button>
                    </div>
                    <div className="grid gap-2">
                      {content.projects.map((project, index) => (
                        <div
                          key={project.id}
                          className={`flex items-center gap-1 rounded-lg border p-2 ${
                            project.id === selectedProject.id
                              ? 'border-[var(--accent)] bg-[var(--accent-soft)]'
                              : 'border-[var(--border-subtle)]'
                          }`}
                        >
                          <button
                            type="button"
                            className="min-w-0 flex-1 truncate text-left text-sm font-bold"
                            onClick={() => setSelectedProjectId(project.id)}
                          >
                            {project.title}
                          </button>
                          <button
                            type="button"
                            aria-label={`Move ${project.title} up`}
                            className="admin-small-btn !px-2"
                            disabled={index === 0}
                            onClick={() =>
                              update({
                                ...content,
                                projects: moveItem(content.projects, index, -1),
                              })
                            }
                          >
                            <ArrowUp className="h-4 w-4" aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            aria-label={`Move ${project.title} down`}
                            className="admin-small-btn !px-2"
                            disabled={index === content.projects.length - 1}
                            onClick={() =>
                              update({
                                ...content,
                                projects: moveItem(content.projects, index, 1),
                              })
                            }
                          >
                            <ArrowDown className="h-4 w-4" aria-hidden="true" />
                          </button>
                        </div>
                      ))}
                    </div>
                    <button
                      type="button"
                      className="admin-small-btn mt-4 w-full"
                      disabled={content.projects.length <= 1}
                      onClick={deleteProject}
                    >
                      <Trash2 className="mr-1 inline h-4 w-4" aria-hidden="true" />
                      Delete selected project
                    </button>
                  </div>

                  <div className="admin-card">
                    <h3 className="mb-4 font-display text-lg font-bold">
                      Edit project
                    </h3>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <Field label="Title">
                        <input
                          className="admin-input"
                          value={selectedProject.title}
                          onChange={(e) => updateProject({ title: e.target.value })}
                        />
                      </Field>
                      <Field label="Category">
                        <input
                          className="admin-input"
                          value={selectedProject.category}
                          onChange={(e) => updateProject({ category: e.target.value })}
                        />
                      </Field>
                      <Field label="Year">
                        <input
                          className="admin-input"
                          value={selectedProject.year}
                          onChange={(e) => updateProject({ year: e.target.value })}
                        />
                      </Field>
                      <Field label="Tech stack (comma separated)">
                        <input
                          className="admin-input"
                          value={selectedProject.techStack.join(', ')}
                          onChange={(e) =>
                            updateProject({
                              techStack: e.target.value
                                .split(',')
                                .map((item) => item.trim())
                                .filter(Boolean),
                            })
                          }
                        />
                      </Field>
                    </div>
                    <div className="mt-4 grid gap-4">
                      <Field label="Description">
                        <textarea
                          className="admin-input"
                          value={selectedProject.description}
                          onChange={(e) =>
                            updateProject({ description: e.target.value })
                          }
                        />
                      </Field>
                      <div className="grid gap-4 sm:grid-cols-2">
                        <Field
                          label="Image URL or repo asset path"
                          hint="Example: assets/projects/my-project.webp or an https URL."
                        >
                          <input
                            className="admin-input"
                            value={
                              selectedProject.pendingImage
                                ? ''
                                : (selectedProject.image ??
                                  selectedProject.imageWebp ??
                                  '')
                            }
                            placeholder={
                              selectedProject.pendingImage
                                ? 'Uploaded image attached — publish to commit it'
                                : 'assets/projects/example.webp'
                            }
                            onChange={(e) =>
                              updateProject({
                                image: e.target.value,
                                imageWebp: undefined,
                                imageJpg: undefined,
                                pendingImage: undefined,
                              })
                            }
                          />
                        </Field>
                        <Field
                          label="Or upload project image"
                          hint="Max 2.5 MB. On publish it is committed to public/assets/projects/."
                        >
                          <input
                            className="admin-input"
                            type="file"
                            accept="image/*"
                            onChange={handleProjectImage}
                          />
                        </Field>
                      </div>
                      {selectedProject.pendingImage && (
                        <p className="text-sm font-semibold text-[var(--accent)]">
                          Attached: {selectedProject.pendingImage.fileName}. It
                          will be uploaded as a real repo file when you publish.
                        </p>
                      )}
                      <Field label="Image alt text">
                        <input
                          className="admin-input"
                          value={selectedProject.imageAlt ?? ''}
                          onChange={(e) =>
                            updateProject({ imageAlt: e.target.value })
                          }
                        />
                      </Field>
                      <div className="grid gap-4 sm:grid-cols-2">
                        <Field label="Live URL">
                          <input
                            className="admin-input"
                            type="url"
                            placeholder="https://…"
                            value={selectedProject.liveUrl ?? ''}
                            onChange={(e) =>
                              updateProject({ liveUrl: e.target.value })
                            }
                          />
                        </Field>
                        <Field label="GitHub URL">
                          <input
                            className="admin-input"
                            type="url"
                            placeholder="https://github.com/…"
                            value={selectedProject.githubUrl ?? ''}
                            onChange={(e) =>
                              updateProject({ githubUrl: e.target.value })
                            }
                          />
                        </Field>
                      </div>
                      <Field label="Card note">
                        <input
                          className="admin-input"
                          value={selectedProject.note ?? ''}
                          onChange={(e) => updateProject({ note: e.target.value })}
                        />
                      </Field>
                      <Field label="Case-study summary">
                        <textarea
                          className="admin-input"
                          value={selectedProject.caseStudySummary ?? ''}
                          onChange={(e) =>
                            updateProject({ caseStudySummary: e.target.value })
                          }
                        />
                      </Field>
                      <div className="grid gap-4 sm:grid-cols-2">
                        <Field label="Case-study title">
                          <input
                            className="admin-input"
                            value={selectedProject.caseStudyTitle}
                            onChange={(e) =>
                              updateProject({ caseStudyTitle: e.target.value })
                            }
                          />
                        </Field>
                        <Field label="Case-study meta">
                          <input
                            className="admin-input"
                            value={selectedProject.caseStudyMeta}
                            onChange={(e) =>
                              updateProject({ caseStudyMeta: e.target.value })
                            }
                          />
                        </Field>
                      </div>
                      <details className="rounded-lg border border-[var(--border-subtle)] p-3">
                        <summary className="cursor-pointer text-sm font-bold">
                          Advanced: case-study sections JSON
                        </summary>
                        <textarea
                          key={selectedProject.id}
                          className="admin-input mt-3 font-mono text-xs"
                          rows={10}
                          defaultValue={JSON.stringify(
                            selectedProject.caseStudySections,
                            null,
                            2,
                          )}
                          id="case-study-sections-json"
                        />
                        <button
                          type="button"
                          className="admin-small-btn mt-3"
                          onClick={() => {
                            const element = document.getElementById(
                              'case-study-sections-json',
                            ) as HTMLTextAreaElement | null;
                            try {
                              const parsed = JSON.parse(element?.value ?? '[]');
                              if (
                                !Array.isArray(parsed) ||
                                parsed.some(
                                  (section) =>
                                    !section ||
                                    typeof section !== 'object' ||
                                    typeof section.heading !== 'string',
                                )
                              ) {
                                throw new Error();
                              }
                              updateProject({ caseStudySections: parsed });
                              setStatus('Case-study sections updated.');
                            } catch {
                              setStatus(
                                'Case-study sections JSON is invalid. Nothing was changed.',
                              );
                            }
                          }}
                        >
                          Apply sections JSON
                        </button>
                      </details>
                    </div>
                  </div>
                </div>
              )}

              {tab === 'skills' && (
                <div className="admin-card">
                  <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h3 className="font-display text-lg font-bold">Skills</h3>
                      <p className="text-sm text-[var(--text-muted)]">
                        First 12 skills appear in the hero tech ring. All skills
                        count in About and the CV.
                      </p>
                    </div>
                    <button type="button" className="btn btn-accent btn-sm" onClick={addSkill}>
                      <Plus className="h-4 w-4" aria-hidden="true" />
                      Add skill
                    </button>
                  </div>
                  <div className="grid gap-3">
                    {content.skills.map((skill, index) => (
                      <div
                        key={skill.id}
                        className="grid items-end gap-3 rounded-lg border border-[var(--border-subtle)] p-3 sm:grid-cols-[1fr_110px_90px_auto]"
                      >
                        <Field label="Skill name">
                          <input
                            className="admin-input"
                            value={skill.name}
                            onChange={(e) =>
                              updateSkill(skill.id, { name: e.target.value })
                            }
                          />
                        </Field>
                        <Field label="Short badge">
                          <input
                            className="admin-input"
                            maxLength={3}
                            value={skill.short}
                            onChange={(e) =>
                              updateSkill(skill.id, { short: e.target.value })
                            }
                          />
                        </Field>
                        <Field label="Colour">
                          <input
                            className="admin-input !p-1"
                            type="color"
                            value={skill.color}
                            onChange={(e) =>
                              updateSkill(skill.id, { color: e.target.value })
                            }
                          />
                        </Field>
                        <div className="flex gap-1">
                          <button
                            type="button"
                            aria-label={`Move ${skill.name} up`}
                            className="admin-small-btn !px-2"
                            disabled={index === 0}
                            onClick={() =>
                              update({
                                ...content,
                                skills: moveItem(content.skills, index, -1),
                              })
                            }
                          >
                            <ArrowUp className="h-4 w-4" aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            aria-label={`Move ${skill.name} down`}
                            className="admin-small-btn !px-2"
                            disabled={index === content.skills.length - 1}
                            onClick={() =>
                              update({
                                ...content,
                                skills: moveItem(content.skills, index, 1),
                              })
                            }
                          >
                            <ArrowDown className="h-4 w-4" aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            aria-label={`Delete ${skill.name}`}
                            className="admin-small-btn !px-2"
                            disabled={content.skills.length <= 1}
                            onClick={() => {
                              if (!window.confirm(`Delete skill “${skill.name}”?`)) return;
                              update(
                                {
                                  ...content,
                                  skills: content.skills.filter(
                                    (item) => item.id !== skill.id,
                                  ),
                                },
                                'Skill deleted from the draft preview.',
                              );
                            }}
                          >
                            <Trash2 className="h-4 w-4" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {tab === 'services' && selectedService && (
                <div className="grid gap-5 lg:grid-cols-[280px_1fr]">
                  <div className="admin-card h-fit">
                    <div className="mb-3 flex items-center justify-between gap-2">
                      <h3 className="font-display font-bold">Services</h3>
                      <button type="button" className="admin-small-btn" onClick={addService}>
                        <Plus className="mr-1 inline h-4 w-4" aria-hidden="true" />
                        Add
                      </button>
                    </div>
                    <div className="grid gap-2">
                      {content.services.map((service, index) => (
                        <div
                          key={service.id}
                          className={`flex items-center gap-1 rounded-lg border p-2 ${
                            service.id === selectedService.id
                              ? 'border-[var(--accent)] bg-[var(--accent-soft)]'
                              : 'border-[var(--border-subtle)]'
                          }`}
                        >
                          <button
                            type="button"
                            className="min-w-0 flex-1 truncate text-left text-sm font-bold"
                            onClick={() => setSelectedServiceId(service.id)}
                          >
                            {service.title}
                          </button>
                          <button
                            type="button"
                            aria-label={`Move ${service.title} up`}
                            className="admin-small-btn !px-2"
                            disabled={index === 0}
                            onClick={() =>
                              update({
                                ...content,
                                services: moveItem(content.services, index, -1),
                              })
                            }
                          >
                            <ArrowUp className="h-4 w-4" aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            aria-label={`Move ${service.title} down`}
                            className="admin-small-btn !px-2"
                            disabled={index === content.services.length - 1}
                            onClick={() =>
                              update({
                                ...content,
                                services: moveItem(content.services, index, 1),
                              })
                            }
                          >
                            <ArrowDown className="h-4 w-4" aria-hidden="true" />
                          </button>
                        </div>
                      ))}
                    </div>
                    <button
                      type="button"
                      className="admin-small-btn mt-4 w-full"
                      disabled={content.services.length <= 1}
                      onClick={deleteService}
                    >
                      <Trash2 className="mr-1 inline h-4 w-4" aria-hidden="true" />
                      Delete selected service
                    </button>
                  </div>

                  <div className="admin-card">
                    <h3 className="mb-4 font-display text-lg font-bold">
                      Edit service
                    </h3>
                    <div className="grid gap-4">
                      <Field label="Title">
                        <input
                          className="admin-input"
                          value={selectedService.title}
                          onChange={(e) => updateService({ title: e.target.value })}
                        />
                      </Field>
                      <Field label="Description">
                        <textarea
                          className="admin-input"
                          value={selectedService.description}
                          onChange={(e) =>
                            updateService({ description: e.target.value })
                          }
                        />
                      </Field>
                      <div className="grid gap-4 sm:grid-cols-2">
                        <Field label="Icon">
                          <select
                            className="admin-input"
                            value={selectedService.iconName}
                            onChange={(e) =>
                              updateService({
                                iconName: e.target.value as ServiceIconName,
                              })
                            }
                          >
                            {SERVICE_ICON_OPTIONS.map((icon) => (
                              <option key={icon} value={icon}>
                                {icon}
                              </option>
                            ))}
                          </select>
                        </Field>
                        <Field label="Contact form project type">
                          <select
                            className="admin-input"
                            value={selectedService.contactType}
                            onChange={(e) =>
                              updateService({ contactType: e.target.value })
                            }
                          >
                            {content.contactProjectTypes.map((type) => (
                              <option key={type} value={type}>
                                {type}
                              </option>
                            ))}
                          </select>
                        </Field>
                      </div>
                      <Field label="What’s included (one item per line)">
                        <textarea
                          className="admin-input"
                          rows={6}
                          value={selectedService.included.join('\n')}
                          onChange={(e) =>
                            updateService({ included: linesToList(e.target.value) })
                          }
                        />
                      </Field>
                    </div>
                  </div>
                </div>
              )}

              {tab === 'profile' && (
                <div className="admin-card">
                  <h3 className="mb-4 font-display text-lg font-bold">
                    Profile & overall settings
                  </h3>
                  <div className="grid gap-4 sm:grid-cols-2">
                    {(
                      [
                        ['brandFirst', 'Brand first part'],
                        ['brandSecond', 'Brand accent part'],
                        ['fullName', 'Full name'],
                        ['email', 'Contact email'],
                        ['location', 'Location'],
                        ['availability', 'Availability'],
                        ['githubUrl', 'GitHub URL'],
                        ['whatsappUrl', 'WhatsApp URL'],
                        ['phone', 'Phone'],
                        ['portfolioUrl', 'Portfolio URL'],
                        ['focus', 'About focus'],
                        ['cvPdfPath', 'CV PDF asset path'],
                      ] as const
                    ).map(([key, label]) => (
                      <Field key={key} label={label}>
                        <input
                          className="admin-input"
                          value={content.profile[key]}
                          onChange={(e) =>
                            update({
                              ...content,
                              profile: {
                                ...content.profile,
                                [key]: e.target.value,
                              },
                            })
                          }
                        />
                      </Field>
                    ))}
                  </div>
                  <div className="mt-4 grid gap-4">
                    <Field label="Hero roles (one per line)">
                      <textarea
                        className="admin-input"
                        rows={3}
                        value={content.profile.roles.join('\n')}
                        onChange={(e) =>
                          update({
                            ...content,
                            profile: {
                              ...content.profile,
                              roles: linesToList(e.target.value),
                            },
                          })
                        }
                      />
                    </Field>
                    <Field label="Hero introduction">
                      <textarea
                        className="admin-input"
                        value={content.profile.heroLead}
                        onChange={(e) =>
                          update({
                            ...content,
                            profile: {
                              ...content.profile,
                              heroLead: e.target.value,
                            },
                          })
                        }
                      />
                    </Field>
                    <Field label="About introduction">
                      <textarea
                        className="admin-input"
                        value={content.profile.aboutLead}
                        onChange={(e) =>
                          update({
                            ...content,
                            profile: {
                              ...content.profile,
                              aboutLead: e.target.value,
                            },
                          })
                        }
                      />
                    </Field>
                    <Field label="About detail">
                      <textarea
                        className="admin-input"
                        value={content.profile.aboutDetail}
                        onChange={(e) =>
                          update({
                            ...content,
                            profile: {
                              ...content.profile,
                              aboutDetail: e.target.value,
                            },
                          })
                        }
                      />
                    </Field>
                    <Field label="Contact project types (one per line)">
                      <textarea
                        className="admin-input"
                        rows={7}
                        value={content.contactProjectTypes.join('\n')}
                        onChange={(e) =>
                          update({
                            ...content,
                            contactProjectTypes: linesToList(e.target.value),
                          })
                        }
                      />
                    </Field>
                  </div>
                </div>
              )}

              {tab === 'publish' && (
                <div className="grid gap-5">
                  <div className="admin-card">
                    <h3 className="mb-2 flex items-center gap-2 font-display text-lg font-bold">
                      <Github className="h-5 w-5 text-[var(--accent)]" aria-hidden="true" />
                      Publish for all visitors
                    </h3>
                    <p className="mb-3 text-sm leading-relaxed text-[var(--text-muted)]">
                      Draft changes preview immediately in this browser. To make
                      them visitor-visible, publish commits{' '}
                      <code className="font-mono text-[13px]">
                        src/data/portfolio-content.json
                      </code>{' '}
                      to {GITHUB_OWNER}/{GITHUB_REPO} ({GITHUB_BRANCH}). Vercel
                      and GitHub Pages then redeploy automatically.
                    </p>
                    <ol className="mb-4 list-decimal space-y-1.5 pl-5 text-sm leading-relaxed text-[var(--text-muted)]">
                      <li>
                        Open{' '}
                        <a
                          className="font-bold text-[var(--accent)] hover:underline"
                          href="https://github.com/settings/personal-access-tokens/new"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          GitHub fine-grained token settings
                        </a>
                        .
                      </li>
                      <li>
                        Repository access: <strong>Only select repositories</strong>{' '}
                        → choose <strong>{GITHUB_REPO}</strong> only.
                      </li>
                      <li>
                        Repository permissions: <strong>Contents → Read and write</strong>.
                        Leave other permissions as no access where possible.
                      </li>
                      <li>Generate the token and paste it below. Never share it.</li>
                    </ol>
                    <Field
                      label="GitHub fine-grained token"
                      hint="Stored only in this browser if you press Save token. It is never committed, exported, or included in content JSON."
                    >
                      <input
                        className="admin-input"
                        type="password"
                        autoComplete="off"
                        value={token}
                        onChange={(e) => setToken(e.target.value)}
                        placeholder="github_pat_…"
                      />
                    </Field>
                    <div className="mt-4 flex flex-wrap gap-2">
                      <button
                        type="button"
                        className="btn btn-accent"
                        disabled={publishing}
                        onClick={publish}
                      >
                        <Upload className="h-4 w-4" aria-hidden="true" />
                        {publishing ? 'Publishing…' : 'Publish to GitHub'}
                      </button>
                      <button type="button" className="admin-small-btn" onClick={saveToken}>
                        Save token in this browser
                      </button>
                      <button type="button" className="admin-small-btn" onClick={removeToken}>
                        Remove saved token
                      </button>
                    </div>
                  </div>

                  <div className="grid gap-5 lg:grid-cols-2">
                    <div className="admin-card">
                      <h3 className="mb-3 font-display font-bold">
                        Backup / restore content
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        <button type="button" className="admin-small-btn" onClick={exportJson}>
                          <Download className="mr-1 inline h-4 w-4" aria-hidden="true" />
                          Export JSON
                        </button>
                        <button
                          type="button"
                          className="admin-small-btn"
                          onClick={() => importInputRef.current?.click()}
                        >
                          <Upload className="mr-1 inline h-4 w-4" aria-hidden="true" />
                          Import JSON
                        </button>
                        <input
                          ref={importInputRef}
                          type="file"
                          accept="application/json,.json"
                          className="hidden"
                          onChange={importJson}
                        />
                        <button
                          type="button"
                          className="admin-small-btn"
                          onClick={() => {
                            if (
                              window.confirm(
                                'Reset the draft preview to the original published content?',
                              )
                            ) {
                              onReset();
                              setStatus('Draft reset to original content.');
                            }
                          }}
                        >
                          <RotateCcw className="mr-1 inline h-4 w-4" aria-hidden="true" />
                          Reset original
                        </button>
                      </div>
                      <p className="mt-3 text-sm text-[var(--text-muted)]">
                        Export contains portfolio content only — never your
                        GitHub token or PIN.
                      </p>
                    </div>

                    <form className="admin-card" onSubmit={changePin}>
                      <h3 className="mb-3 font-display font-bold">Change admin PIN</h3>
                      <div className="grid gap-3">
                        <Field label="Current PIN">
                          <input
                            className="admin-input"
                            type="password"
                            inputMode="numeric"
                            value={currentPin}
                            onChange={(e) => setCurrentPin(e.target.value)}
                          />
                        </Field>
                        <Field label="New PIN">
                          <input
                            className="admin-input"
                            type="password"
                            inputMode="numeric"
                            value={newPin}
                            onChange={(e) => setNewPin(e.target.value)}
                          />
                        </Field>
                        <Field label="Confirm new PIN">
                          <input
                            className="admin-input"
                            type="password"
                            inputMode="numeric"
                            value={confirmPin}
                            onChange={(e) => setConfirmPin(e.target.value)}
                          />
                        </Field>
                      </div>
                      <button type="submit" className="admin-small-btn mt-4">
                        Change PIN
                      </button>
                      <p className="mt-3 text-sm text-[var(--text-muted)]">
                        PIN changes are stored in this browser. “Forgot PIN”
                        resets it to your default PIN.
                      </p>
                    </form>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </dialog>
  );
}
