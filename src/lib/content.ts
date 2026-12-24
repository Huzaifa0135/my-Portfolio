import defaultContentJson from '../data/portfolio-content.json';

export type ServiceIconName =
  | 'Code'
  | 'Monitor'
  | 'Server'
  | 'PenTool'
  | 'Zap'
  | 'Wrench';

export interface ProfileContent {
  brandFirst: string;
  brandSecond: string;
  fullName: string;
  roles: string[];
  email: string;
  location: string;
  availability: string;
  githubUrl: string;
  whatsappUrl: string;
  phone: string;
  portfolioUrl: string;
  cvPdfPath: string;
  heroLead: string;
  aboutLead: string;
  aboutDetail: string;
  focus: string;
  portraitWebp: string;
  portraitWebpSmall: string;
  portraitJpg: string;
  portraitJpgSmall: string;
}

export interface SkillItem {
  id: string;
  name: string;
  short: string;
  color: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  iconName: ServiceIconName;
  included: string[];
  contactType: string;
}

export interface CaseStudySection {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  checkBullets?: string[];
}

export interface PendingImage {
  fileName: string;
  mimeType: string;
  /** Base64 without the data: prefix. Draft-only; removed on publish. */
  base64: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  year: string;
  description: string;
  image?: string;
  imageWebp?: string;
  imageJpg?: string;
  imageAlt?: string;
  imageWidth?: number;
  imageHeight?: number;
  imagePositionTop?: boolean;
  note?: string;
  techStack: string[];
  caseStudyTitle: string;
  caseStudyMeta: string;
  caseStudySummary?: string;
  caseStudySections: CaseStudySection[];
  caseStudyGithubLink?: boolean;
  liveUrl?: string;
  githubUrl?: string;
  pendingImage?: PendingImage;
}

export interface PortfolioContent {
  profile: ProfileContent;
  skills: SkillItem[];
  services: ServiceItem[];
  contactProjectTypes: string[];
  projects: ProjectItem[];
}

export const CONTENT_STORAGE_KEY = 'huzaifa-portfolio-content-draft-v1';
export const ADMIN_PIN_STORAGE_KEY = 'huzaifa-portfolio-admin-pin-v1';
export const GITHUB_TOKEN_STORAGE_KEY = 'huzaifa-portfolio-github-token-v1';
export const DEFAULT_ADMIN_PIN = '5005';

export const GITHUB_OWNER = 'Huzaifa0135';
export const GITHUB_REPO = 'my-Portfolio';
export const GITHUB_BRANCH = 'main';
export const CONTENT_REPO_PATH = 'src/data/portfolio-content.json';

const SERVICE_ICONS: ServiceIconName[] = [
  'Code',
  'Monitor',
  'Server',
  'PenTool',
  'Zap',
  'Wrench',
];

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function text(value: unknown, fallback = ''): string {
  return typeof value === 'string' ? value : fallback;
}

function textList(value: unknown, fallback: string[] = []): string[] {
  if (!Array.isArray(value)) return [...fallback];
  const list = value.filter(
    (item): item is string => typeof item === 'string' && item.trim().length > 0,
  );
  return list.length ? list : [...fallback];
}

export function slugify(value: string): string {
  const slug = value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return slug || `item-${Date.now()}`;
}

export function uniqueId(base: string, existing: string[]): string {
  const root = slugify(base);
  if (!existing.includes(root)) return root;
  let suffix = 2;
  while (existing.includes(`${root}-${suffix}`)) suffix += 1;
  return `${root}-${suffix}`;
}

function normalizeSections(value: unknown): CaseStudySection[] {
  if (!Array.isArray(value)) return [];
  return value.filter(isRecord).map((section) => ({
    heading: text(section.heading, 'Details'),
    paragraphs: Array.isArray(section.paragraphs)
      ? textList(section.paragraphs)
      : undefined,
    bullets: Array.isArray(section.bullets)
      ? textList(section.bullets)
      : undefined,
    checkBullets: Array.isArray(section.checkBullets)
      ? textList(section.checkBullets)
      : undefined,
  }));
}

/**
 * Validate/normalize content coming from localStorage, an imported file, or
 * the bundled JSON. Unknown fields (including any token-like field) are
 * dropped, so exports and published JSON can never carry a GitHub token.
 */
export function normalizeContent(value: unknown): PortfolioContent {
  const fallback = defaultContentJson as unknown as PortfolioContent;
  if (!isRecord(value)) return structuredClone(fallback);

  const rawProfile = isRecord(value.profile) ? value.profile : {};
  const profile: ProfileContent = {
    brandFirst: text(rawProfile.brandFirst, fallback.profile.brandFirst),
    brandSecond: text(rawProfile.brandSecond, fallback.profile.brandSecond),
    fullName: text(rawProfile.fullName, fallback.profile.fullName),
    roles: textList(rawProfile.roles, fallback.profile.roles),
    email: text(rawProfile.email, fallback.profile.email),
    location: text(rawProfile.location, fallback.profile.location),
    availability: text(rawProfile.availability, fallback.profile.availability),
    githubUrl: text(rawProfile.githubUrl, fallback.profile.githubUrl),
    whatsappUrl: text(rawProfile.whatsappUrl, fallback.profile.whatsappUrl),
    phone: text(rawProfile.phone, fallback.profile.phone),
    portfolioUrl: text(rawProfile.portfolioUrl, fallback.profile.portfolioUrl),
    cvPdfPath: text(rawProfile.cvPdfPath, fallback.profile.cvPdfPath),
    heroLead: text(rawProfile.heroLead, fallback.profile.heroLead),
    aboutLead: text(rawProfile.aboutLead, fallback.profile.aboutLead),
    aboutDetail: text(rawProfile.aboutDetail, fallback.profile.aboutDetail),
    focus: text(rawProfile.focus, fallback.profile.focus),
    portraitWebp: text(rawProfile.portraitWebp, fallback.profile.portraitWebp),
    portraitWebpSmall: text(
      rawProfile.portraitWebpSmall,
      fallback.profile.portraitWebpSmall,
    ),
    portraitJpg: text(rawProfile.portraitJpg, fallback.profile.portraitJpg),
    portraitJpgSmall: text(
      rawProfile.portraitJpgSmall,
      fallback.profile.portraitJpgSmall,
    ),
  };

  const skillsRaw = Array.isArray(value.skills) ? value.skills : fallback.skills;
  const skills = skillsRaw.filter(isRecord).map((skill, index) => ({
    id: text(skill.id) || uniqueId(text(skill.name, `skill-${index + 1}`), []),
    name: text(skill.name, `Skill ${index + 1}`),
    short: text(skill.short, text(skill.name, 'S').slice(0, 2)),
    color: /^#[0-9a-f]{6}$/i.test(text(skill.color))
      ? text(skill.color)
      : '#FF3B2F',
  }));

  const servicesRaw = Array.isArray(value.services)
    ? value.services
    : fallback.services;
  const services = servicesRaw.filter(isRecord).map((service, index) => ({
    id:
      text(service.id) ||
      uniqueId(text(service.title, `service-${index + 1}`), []),
    title: text(service.title, `Service ${index + 1}`),
    description: text(service.description),
    iconName: SERVICE_ICONS.includes(service.iconName as ServiceIconName)
      ? (service.iconName as ServiceIconName)
      : 'Code',
    included: textList(service.included),
    contactType: text(service.contactType, 'Something else'),
  }));

  const projectsRaw = Array.isArray(value.projects)
    ? value.projects
    : fallback.projects;
  const projects = projectsRaw.filter(isRecord).map((project, index) => {
    const title = text(project.title, `Project ${index + 1}`);
    const pending = isRecord(project.pendingImage)
      ? project.pendingImage
      : null;
    return {
      id: text(project.id) || uniqueId(title, []),
      title,
      category: text(project.category, 'Project'),
      year: text(project.year, String(new Date().getFullYear())),
      description: text(project.description),
      image: text(project.image) || undefined,
      imageWebp: text(project.imageWebp) || undefined,
      imageJpg: text(project.imageJpg) || undefined,
      imageAlt: text(project.imageAlt) || undefined,
      imageWidth:
        typeof project.imageWidth === 'number' ? project.imageWidth : undefined,
      imageHeight:
        typeof project.imageHeight === 'number'
          ? project.imageHeight
          : undefined,
      imagePositionTop: project.imagePositionTop === true || undefined,
      note: text(project.note) || undefined,
      techStack: textList(project.techStack),
      caseStudyTitle: text(project.caseStudyTitle, `${title} — Case study`),
      caseStudyMeta: text(
        project.caseStudyMeta,
        `${text(project.category, 'Project')} · ${text(project.year)}`,
      ),
      caseStudySummary: text(project.caseStudySummary),
      caseStudySections: normalizeSections(project.caseStudySections),
      caseStudyGithubLink: project.caseStudyGithubLink === true || undefined,
      liveUrl: text(project.liveUrl),
      githubUrl: text(project.githubUrl),
      pendingImage:
        pending &&
        text(pending.fileName) &&
        text(pending.base64)
          ? {
              fileName: text(pending.fileName),
              mimeType: text(pending.mimeType, 'image/jpeg'),
              base64: text(pending.base64),
            }
          : undefined,
    } satisfies ProjectItem;
  });

  return {
    profile,
    skills: skills.length ? skills : structuredClone(fallback.skills),
    services: services.length ? services : structuredClone(fallback.services),
    contactProjectTypes: textList(
      value.contactProjectTypes,
      fallback.contactProjectTypes,
    ),
    projects: projects.length ? projects : structuredClone(fallback.projects),
  };
}

export const DEFAULT_CONTENT: PortfolioContent = normalizeContent(
  defaultContentJson,
);

export function loadInitialContent(): PortfolioContent {
  try {
    const draft = window.localStorage.getItem(CONTENT_STORAGE_KEY);
    if (draft) return normalizeContent(JSON.parse(draft));
  } catch {
    // A damaged draft must never blank the public site.
  }
  return structuredClone(DEFAULT_CONTENT);
}

export function saveDraft(content: PortfolioContent): void {
  try {
    window.localStorage.setItem(
      CONTENT_STORAGE_KEY,
      JSON.stringify(normalizeContent(content)),
    );
  } catch {
    // Storage can be full when a large pending image is attached. The
    // in-memory preview still works; admin surfaces publish/export options.
  }
}

export function clearDraft(): void {
  try {
    window.localStorage.removeItem(CONTENT_STORAGE_KEY);
  } catch {
    // Ignore private-mode storage errors.
  }
}

/** Resolve a stored asset path for GitHub Pages subpath and Vercel root. */
export function assetUrl(path?: string): string {
  if (!path) return '';
  if (/^(https?:|data:|blob:)/i.test(path)) return path;
  return `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;
}

export function getStoredAdminPin(): string {
  try {
    return window.localStorage.getItem(ADMIN_PIN_STORAGE_KEY) || DEFAULT_ADMIN_PIN;
  } catch {
    return DEFAULT_ADMIN_PIN;
  }
}

export function setStoredAdminPin(pin: string): void {
  try {
    if (pin === DEFAULT_ADMIN_PIN) {
      window.localStorage.removeItem(ADMIN_PIN_STORAGE_KEY);
    } else {
      window.localStorage.setItem(ADMIN_PIN_STORAGE_KEY, pin);
    }
  } catch {
    // Convenience gate only; storage failure keeps the default PIN.
  }
}

export function resetAdminPin(): void {
  try {
    window.localStorage.removeItem(ADMIN_PIN_STORAGE_KEY);
  } catch {
    // Ignore.
  }
}

function utf8ToBase64(value: string): string {
  const bytes = new TextEncoder().encode(value);
  let binary = '';
  const chunkSize = 0x8000;
  for (let i = 0; i < bytes.length; i += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunkSize));
  }
  return window.btoa(binary);
}

interface GitHubErrorBody {
  message?: string;
}

async function githubRequest(
  token: string,
  path: string,
  init: RequestInit = {},
): Promise<Response> {
  return fetch(`https://api.github.com${path}`, {
    ...init,
    headers: {
      Accept: 'application/vnd.github+json',
      Authorization: `Bearer ${token}`,
      'X-GitHub-Api-Version': '2022-11-28',
      ...(init.body ? { 'Content-Type': 'application/json' } : {}),
      ...init.headers,
    },
  });
}

async function readGitHubError(response: Response): Promise<string> {
  const body = (await response.json().catch(() => null)) as GitHubErrorBody | null;
  const detail = body?.message ? ` ${body.message}` : '';
  if (response.status === 401) {
    return `GitHub rejected the token (401). Check that it has not expired and paste it again.${detail}`;
  }
  if (response.status === 403) {
    return `GitHub refused the write (403). The token needs Contents: Read and write for ${GITHUB_OWNER}/${GITHUB_REPO} only.${detail}`;
  }
  if (response.status === 404) {
    return `GitHub could not find the repository/file (404). Check the token was granted access to ${GITHUB_OWNER}/${GITHUB_REPO}.${detail}`;
  }
  if (response.status === 409 || response.status === 422) {
    return `GitHub reported a conflict (${response.status}). Refresh the page, review your draft, and publish again.${detail}`;
  }
  return `GitHub request failed (${response.status}).${detail}`;
}

async function putRepoFile(
  token: string,
  repoPath: string,
  base64Content: string,
  message: string,
): Promise<void> {
  const encodedPath = repoPath
    .split('/')
    .map((part) => encodeURIComponent(part))
    .join('/');
  const getResponse = await githubRequest(
    token,
    `/repos/${GITHUB_OWNER}/${GITHUB_REPO}/contents/${encodedPath}?ref=${GITHUB_BRANCH}`,
  );
  let sha: string | undefined;
  if (getResponse.ok) {
    const existing = (await getResponse.json()) as { sha?: string };
    sha = existing.sha;
  } else if (getResponse.status !== 404) {
    throw new Error(await readGitHubError(getResponse));
  }

  const putResponse = await githubRequest(
    token,
    `/repos/${GITHUB_OWNER}/${GITHUB_REPO}/contents/${encodedPath}`,
    {
      method: 'PUT',
      body: JSON.stringify({
        message,
        content: base64Content,
        branch: GITHUB_BRANCH,
        ...(sha ? { sha } : {}),
      }),
    },
  );
  if (!putResponse.ok) throw new Error(await readGitHubError(putResponse));
}

function safeImageFileName(project: ProjectItem): string {
  const original = project.pendingImage?.fileName ?? 'project-image.jpg';
  const extensionMatch = original.toLowerCase().match(/\.(png|jpe?g|webp|gif|avif)$/);
  const extension = extensionMatch ? extensionMatch[1].replace('jpeg', 'jpg') : 'jpg';
  return `${slugify(project.title)}-${Date.now()}.${extension}`;
}

export interface PublishResult {
  content: PortfolioContent;
  uploadedImages: number;
}

/**
 * Publish visitor-visible content by committing the JSON (and any newly
 * uploaded project images first) to the portfolio repository. The token is
 * supplied by the owner at runtime and is never part of the content.
 */
export async function publishContentToGitHub(
  token: string,
  draft: PortfolioContent,
  onStatus?: (message: string) => void,
): Promise<PublishResult> {
  const cleanToken = token.trim();
  if (!cleanToken) throw new Error('Paste your GitHub token first.');

  const content = normalizeContent(structuredClone(draft));
  let uploadedImages = 0;

  for (const project of content.projects) {
    if (!project.pendingImage) continue;
    const fileName = safeImageFileName(project);
    const repoPath = `public/assets/projects/${fileName}`;
    onStatus?.(`Uploading image for “${project.title}”…`);
    await putRepoFile(
      cleanToken,
      repoPath,
      project.pendingImage.base64,
      `Add project image for ${project.title}`,
    );
    project.image = `assets/projects/${fileName}`;
    project.imageWebp = undefined;
    project.imageJpg = undefined;
    project.pendingImage = undefined;
    uploadedImages += 1;
  }

  // A manually pasted data URL would bloat the JSON and is not a published
  // asset. Keep the publish honest instead of silently committing megabytes.
  const dataUrlProject = content.projects.find((project) =>
    project.image?.startsWith('data:'),
  );
  if (dataUrlProject) {
    throw new Error(
      `“${dataUrlProject.title}” uses a pasted data-URL image. Upload the image file in Admin instead so it can be committed as a real asset, or use an https image URL.`,
    );
  }

  onStatus?.('Publishing portfolio content to GitHub…');
  const json = `${JSON.stringify(normalizeContent(content), null, 2)}\n`;
  await putRepoFile(
    cleanToken,
    CONTENT_REPO_PATH,
    utf8ToBase64(json),
    'Update portfolio content from admin panel',
  );

  return { content: normalizeContent(content), uploadedImages };
}
