export interface NavLinkItem {
  label: string;
  href: string;
}

export interface StatItem {
  value: string;
  label: string;
  detail: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  iconName:
  | 'Layers'
  | 'Code2'
  | 'Server'
  | 'Layout'
  | 'Gauge'
  | 'Wrench';
  deliverables: string[];
  turnaround: string;
}

export type ProjectPreviewKind =
  | 'image'
  | 'easyproperty'
  | 'portfolio'
  | 'easypaisa';

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  year: string;
  description: string;
  imageWebp?: string;
  imageJpg?: string;
  imageAlt?: string;
  previewKind: ProjectPreviewKind;
  techStack: string[];
  highlights: string[];
  codeSummary: string;
  repoUrl?: string;
  liveUrl?: string;
}

export const PORTFOLIO_PROFILE = {
  brandFirst: 'Huzaifa',
  brandSecond: 'Dev',
  fullName: 'Muhammad Huzaifa',
  roles: ['MERN Stack Developer', 'Full Stack Developer'],
  email: 'huzaifaofficial135@gmail.com',
  location: 'Bhakkar, Pakistan',
  availability: 'Available for Projects & Roles',
  githubUrl: 'https://github.com/huzaifa0135',
  whatsappUrl: 'https://wa.me/923341365005',
  phone: '+92 334 1365005',
  portfolioUrl: 'https://huzaifa0135.github.io/my-Portfolio/',
  cvPdfUrl: `${import.meta.env.BASE_URL}assets/Muhammad-Huzaifa-CV.pdf`,
  heroBio:
    'I engineer fast, scalable full-stack web applications and crisp user interfaces with MongoDB, Express, React, and Node.js—built for real-world reliability and clean user flow.',
  aboutBio:
    'I specialize in building complete web applications from database schema design to responsive frontend interfaces. My focus is on writing clean, maintainable code with modern JavaScript, TypeScript, and the MERN stack to deliver dependable digital products.',
  aboutSecondaryBio:
    'From institutional portals and real-estate search platforms to interactive UI systems and core C++ problem-solving, I pair solid engineering fundamentals with thoughtful visual design.',
  portraitWebp: `${import.meta.env.BASE_URL}assets/profile.webp`,
  portraitWebpSmall: `${import.meta.env.BASE_URL}assets/profile-480.webp`,
  portraitJpg: `${import.meta.env.BASE_URL}assets/profile.jpg`,
  portraitJpgSmall: `${import.meta.env.BASE_URL}assets/profile-480.jpg`,
};

export const NAV_LINKS: NavLinkItem[] = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

export const ABOUT_STATS: StatItem[] = [
  { value: '4', label: 'Featured Projects', detail: 'Institutional portal, real-estate platform, portfolio, and C++ simulator' },
  { value: '6', label: 'Services Offered', detail: 'Full-stack, frontend, backend/API, UI/UX, performance, and bug fixing' },
  { value: '10+', label: 'Core Technologies', detail: 'React, Next.js, Node.js, Express, MongoDB, TypeScript, and more' },
  { value: 'UTC+5', label: 'Bhakkar, Pakistan', detail: 'Available for projects and roles' },
];

export const SERVICES_LIST: ServiceItem[] = [
  {
    id: 'full-stack-development',
    title: 'Full Stack Development',
    description:
      'End-to-end MERN stack web applications combining structured MongoDB schemas, Express APIs, and responsive React frontends.',
    iconName: 'Layers',
    deliverables: [
      'Complete frontend and backend architecture',
      'Authentication, role permissions & database modeling',
      'Production deployment and environment configuration',
    ],
    turnaround: '2–6 Weeks',
  },
  {
    id: 'frontend-react',
    title: 'Frontend (React)',
    description:
      'Modular, interactive React interfaces styled with Tailwind CSS and smooth Framer Motion transitions across every screen size.',
    iconName: 'Code2',
    deliverables: [
      'Reusable React component architecture',
      'Responsive layouts for mobile, tablet & desktop',
      'Clean state management and API integration',
    ],
    turnaround: '1–3 Weeks',
  },
  {
    id: 'backend-api',
    title: 'Backend & API',
    description:
      'Secure, well-documented RESTful APIs built with Node.js and Express, backed by indexed MongoDB data pipelines.',
    iconName: 'Server',
    deliverables: [
      'REST API endpoints with validation & error handling',
      'JWT authentication & protected route middleware',
      'Database indexing and query optimization',
    ],
    turnaround: '1–3 Weeks',
  },
  {
    id: 'ui-ux-implementation',
    title: 'UI/UX Implementation',
    description:
      'Pixel-accurate translation of design systems into accessible, high-contrast web interfaces with intuitive navigation.',
    iconName: 'Layout',
    deliverables: [
      'Design token setup with Tailwind CSS variables',
      'WCAG-compliant contrast and keyboard accessibility',
      'Dark & Light theme system implementation',
    ],
    turnaround: '1–2 Weeks',
  },
  {
    id: 'web-performance',
    title: 'Web Performance',
    description:
      'Auditing and optimizing bundle size, asset loading, and rendering bottlenecks for faster Core Web Vitals and snappy interactions.',
    iconName: 'Gauge',
    deliverables: [
      'Code splitting and lazy-loaded route bundles',
      'Image optimization & caching strategy',
      'Render cycle profiling and layout shift fixes',
    ],
    turnaround: '3–7 Days',
  },
  {
    id: 'bug-fixing',
    title: 'Bug Fixing',
    description:
      'Rapid diagnosis and resolution of tricky frontend layout glitches, state race conditions, and backend API integration errors.',
    iconName: 'Wrench',
    deliverables: [
      'Root-cause debugging across React & Node.js',
      'Cross-browser and mobile responsiveness fixes',
      'Clean regression-safe patches and verification',
    ],
    turnaround: '1–3 Days',
  },
];

export const FEATURED_PROJECTS: ProjectItem[] = [
  {
    id: 'gct-website',
    title: 'GCT Website',
    category: 'Institutional Web Portal',
    year: '2026',
    description: 'A modern web portal for Govt. College of Technology Bhakkar.',
    imageWebp: `${import.meta.env.BASE_URL}assets/projects/gct-website.webp`,
    imageJpg: `${import.meta.env.BASE_URL}assets/projects/gct-website.jpg`,
    imageAlt: 'Government College of Technology Bhakkar campus building',
    previewKind: 'image',
    techStack: ['React', 'Tailwind', 'Vite'],
    highlights: [
      'Department directories, admissions overview, and campus notices',
      'Mobile-first responsive layout engineered for fast campus access',
      'Clean Vite build pipeline with modular React section components',
    ],
    codeSummary:
      'Built with React, Tailwind CSS, and Vite using reusable card grids, accessible navigation landmarks, and lightweight asset loading.',
  },
  {
    id: 'easyproperty-web-portal',
    title: 'EasyProperty Web Portal',
    category: 'Real Estate Platform',
    year: '2026',
    description:
      'A real estate listing platform with property search and filters.',
    imageWebp: `${import.meta.env.BASE_URL}assets/projects/easyproperty-propertytrust.webp`,
    imageJpg: `${import.meta.env.BASE_URL}assets/projects/easyproperty-propertytrust.jpg`,
    imageAlt: 'PropertyTrust AI real-estate platform UI/UX showcase board',
    previewKind: 'image',
    techStack: ['React', 'Node.js', 'MongoDB'],
    highlights: [
      'Multi-criteria filtering by city, price range, area, and listing type',
      'MongoDB-backed property catalog with fast indexed search queries',
      'Structured property detail views with direct agent inquiry flows',
    ],
    codeSummary:
      'MERN architecture pairing a filterable React storefront with Express search endpoints and Mongoose property schemas.',
  },
  {
    id: 'personal-portfolio',
    title: 'Personal Portfolio',
    category: 'Developer Showcase',
    year: '2026',
    description:
      'Personal portfolio website with dark/light theme, animated sections, and a CV page.',
    imageWebp: `${import.meta.env.BASE_URL}assets/projects/personal-portfolio.webp`,
    imageJpg: `${import.meta.env.BASE_URL}assets/projects/personal-portfolio.jpg`,
    imageAlt: 'Screenshot of Muhammad Huzaifa personal portfolio hero section',
    previewKind: 'image',
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Vite'],
    highlights: [
      'Dual Dark/Light theme system powered by CSS variables and localStorage',
      'Custom infinite typewriter hook and compositor-only Framer Motion reveals',
      'Interactive project & service detail modals with zero layout overlap',
    ],
    codeSummary:
      'Crafted with React, Framer Motion, Lucide icons, and Tailwind CSS v4 semantic tokens for responsive desktop and mobile viewports.',
  },
  {
    id: 'easypaisa-cli-cpp',
    title: 'EasyPaisa Command Line (C++)',
    category: 'Console Banking Simulator',
    year: '2025',
    description:
      'Academic C++ console banking simulator built for OOP practice. Not affiliated with EasyPaisa.',
    previewKind: 'easypaisa',
    techStack: ['C++', 'OOP'],
    highlights: [
      'Object-oriented account, wallet, and transaction ledger classes',
      'Simulates money transfers, bill payments, mobile top-ups, and PIN checks',
      'Input validation and persistent transaction history handling',
    ],
    codeSummary:
      'Structured C++ console application applying encapsulation, inheritance, and menu-driven state validation for financial workflows.',
  },
];
