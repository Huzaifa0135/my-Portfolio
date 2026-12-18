export interface NavLinkItem {
  label: string;
  href: string;
}

export interface StatItem {
  value: string;
  label: string;
  detail: string;
}

export type ServiceIconName =
  | 'Code'
  | 'Monitor'
  | 'Server'
  | 'PenTool'
  | 'Zap'
  | 'Wrench';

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

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  year: string;
  description: string;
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
  caseStudySections: CaseStudySection[];
  caseStudyGithubLink?: boolean;
}

export const PORTFOLIO_PROFILE = {
  brandFirst: 'Huzaifa',
  brandSecond: 'Dev',
  fullName: 'Muhammad Huzaifa',
  roles: ['MERN Stack Developer', 'Full Stack Developer'],
  email: 'huzaifaofficial135@gmail.com',
  location: 'Bhakkar, Pakistan',
  availability: 'Available for projects & roles',
  githubUrl: 'https://github.com/huzaifa0135',
  whatsappUrl: 'https://wa.me/923341365005',
  phone: '+92 334 1365005',
  portfolioUrl: 'https://huzaifa0135.github.io/my-Portfolio/',
  cvPdfUrl: `${import.meta.env.BASE_URL}assets/Muhammad-Huzaifa-CV.pdf`,
  heroLead:
    'I build fast, responsive web applications with React on the front end and Node.js, Express & MongoDB behind them — from institutional portals to property platforms — with clean UI, secure APIs, and code that’s easy to maintain.',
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
  {
    value: '4',
    label: 'Featured Projects',
    detail:
      'An institutional portal, a real-estate platform, this portfolio site, and a C++ banking simulator — detailed in the Projects section.',
  },
  {
    value: '6',
    label: 'Services Offered',
    detail:
      'Full-stack builds, React frontends, APIs, UI implementation, performance work, and bug fixing.',
  },
  {
    value: '10+',
    label: 'Core Technologies',
    detail:
      'React, Next.js, Node.js, Express, MongoDB, TypeScript, Tailwind CSS and more — the stack I actually ship with.',
  },
  {
    value: 'UTC+5',
    label: 'Bhakkar, Pakistan',
    detail:
      'Working remotely in the Asia/Karachi timezone, available for projects and developer roles.',
  },
];

export const SERVICES_LIST: ServiceItem[] = [
  {
    id: 'full-stack-development',
    title: 'Full Stack Development',
    description:
      'Complete web applications, front to back, in the MERN stack.',
    iconName: 'Code',
    included: [
      'React frontend with responsive layout',
      'Node.js & Express backend with REST APIs',
      'MongoDB data modelling',
      'Authentication & protected routes where needed',
    ],
    contactType: 'Full-stack web application',
  },
  {
    id: 'frontend-react',
    title: 'Frontend Development — React',
    description:
      'Fast, polished interfaces built as reusable components.',
    iconName: 'Monitor',
    included: [
      'Component-based React builds with Vite',
      'Tailwind CSS styling, mobile-first',
      'Framer Motion interactions where they help',
      'Forms, dashboards & listing interfaces',
    ],
    contactType: 'Frontend / React build',
  },
  {
    id: 'backend-api',
    title: 'Backend & API Development',
    description:
      'Reliable APIs and data layers your frontend can depend on.',
    iconName: 'Server',
    included: [
      'RESTful API design & implementation',
      'Express routing & middleware',
      'JWT authentication & authorisation',
      'MongoDB schemas & queries',
    ],
    contactType: 'Backend / API development',
  },
  {
    id: 'ui-ux-implementation',
    title: 'UI/UX Implementation',
    description:
      'Turning designs and ideas into working, usable screens.',
    iconName: 'PenTool',
    included: [
      'Pixel-faithful build from your design or brief',
      'Accessible labels, focus states & semantics',
      'Consistent spacing, type & colour system',
      'Responsive behaviour at every width',
    ],
    contactType: 'Something else',
  },
  {
    id: 'web-performance',
    title: 'Web Performance',
    description: 'Making existing pages load faster and feel snappier.',
    iconName: 'Zap',
    included: [
      'Load & rendering bottleneck review',
      'Asset & bundle optimisation',
      'Image and layout-shift fixes',
      'Before / after checks on real devices',
    ],
    contactType: 'Bug fixing / performance',
  },
  {
    id: 'bug-fixing',
    title: 'Bug Fixing',
    description:
      'Tracking down what’s broken — and fixing the cause, not the symptom.',
    iconName: 'Wrench',
    included: [
      'Reproduction & root-cause diagnosis',
      'Frontend, API & data-layer fixes',
      'Clear explanation of what went wrong',
      'Regression check on related flows',
    ],
    contactType: 'Bug fixing / performance',
  },
];

export const CONTACT_PROJECT_TYPES: string[] = [
  'Full-stack web application',
  'Frontend / React build',
  'Backend / API development',
  'Website for a business or institution',
  'Bug fixing / performance',
  'Job opportunity / role',
  'Something else',
];

export const FEATURED_PROJECTS: ProjectItem[] = [
  {
    id: 'gct-website',
    title: 'GCT Website',
    category: 'Institutional Portal',
    year: '2026',
    description:
      'A public-facing portal for Govt. College of Technology Bhakkar — one clear place for programs, admissions, and college news, instead of scattered notices and word of mouth.',
    imageWebp: `${import.meta.env.BASE_URL}assets/projects/gct-website.webp`,
    imageJpg: `${import.meta.env.BASE_URL}assets/projects/gct-website.jpg`,
    imageAlt:
      'Govt. College of Technology Bhakkar campus building — the college the GCT Website portal was built for',
    imageWidth: 880,
    imageHeight: 550,
    techStack: ['React', 'Tailwind CSS', 'Vite'],
    caseStudyTitle: 'GCT Website — Case study',
    caseStudyMeta: 'Institutional Portal · 2026',
    caseStudyGithubLink: true,
    caseStudySections: [
      {
        heading: 'The problem',
        paragraphs: [
          'Govt. College of Technology Bhakkar needed a single, trustworthy place online for programs, admissions, and college information — accessible to students and families who mostly arrive on mobile phones.',
        ],
      },
      {
        heading: 'What I built',
        checkBullets: [
          'Academic program catalog organised by department',
          'Admissions inquiry forms for prospective students',
          'Faculty directory and a campus news area',
          'Mobile-first, responsive layout throughout',
        ],
      },
      {
        heading: 'How it’s built',
        paragraphs: [
          'React with Tailwind CSS, bundled with Vite for fast loads. The interface is component-based so departments, programs, and news items can be updated consistently. The photo on the project card shows the GCT Bhakkar campus building itself.',
        ],
      },
      {
        heading: 'Status',
        paragraphs: [
          'Repository and live links will be added here once published. In the meantime, you can see my other work on GitHub.',
        ],
      },
    ],
  },
  {
    id: 'easyproperty-web-portal',
    title: 'EasyProperty Web Portal',
    category: 'Real Estate Platform',
    year: '2026',
    description:
      'A full-stack real-estate platform: browse and filter property listings on a React frontend, backed by a Node.js API with JWT-authenticated access.',
    imageWebp: `${import.meta.env.BASE_URL}assets/projects/easyproperty-propertytrust.webp`,
    imageJpg: `${import.meta.env.BASE_URL}assets/projects/easyproperty-propertytrust.jpg`,
    imageAlt: 'PropertyTrust AI real-estate platform UI/UX showcase board',
    imageWidth: 880,
    imageHeight: 587,
    imagePositionTop: true,
    note: 'Image: the PropertyTrust AI UI/UX design board created for this platform.',
    techStack: ['React', 'Node.js', 'MongoDB'],
    caseStudyTitle: 'EasyProperty Web Portal — Case study',
    caseStudyMeta: 'Real Estate Platform · 2026',
    caseStudySections: [
      {
        heading: 'The problem',
        paragraphs: [
          'Property hunting is usually scattered across chats and classifieds. EasyProperty brings listings into one searchable platform, with an authenticated backend so listing management isn’t open to everyone.',
        ],
      },
      {
        heading: 'What I built',
        checkBullets: [
          'Property search with filters',
          'Listing browsing and detail views',
          'RESTful API backend in Node.js',
          'JWT authentication for protected actions',
          'MongoDB data layer for listings and users',
        ],
      },
      {
        heading: 'How it’s built',
        paragraphs: [
          'React frontend talking to an Express REST API, with MongoDB for storage and JWT-based auth. The image above is the PropertyTrust AI UI/UX design board created for this platform — it maps out the home, search, property details, dashboard, and verification screens the portal is built from.',
        ],
      },
      {
        heading: 'Status',
        paragraphs: [
          'Repository and live links will be added here once published.',
        ],
      },
    ],
  },
  {
    id: 'personal-portfolio',
    title: 'Personal Portfolio',
    category: 'Personal Portfolio',
    year: '2026',
    description:
      'My own portfolio site — the one you’re looking at. A single-page showcase of my services and projects, with a dark/light theme and a layout designed to load fast and read clearly on any screen.',
    imageWebp: `${import.meta.env.BASE_URL}assets/projects/personal-portfolio.webp`,
    imageJpg: `${import.meta.env.BASE_URL}assets/projects/personal-portfolio.jpg`,
    imageAlt: 'Screenshot of Muhammad Huzaifa personal portfolio hero section',
    imageWidth: 880,
    imageHeight: 408,
    imagePositionTop: true,
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Vite'],
    caseStudyTitle: 'Personal Portfolio — Case study',
    caseStudyMeta: 'Personal Portfolio · 2026',
    caseStudyGithubLink: true,
    caseStudySections: [
      {
        heading: 'What it is',
        paragraphs: [
          'This site — my own portfolio. It presents my services, featured projects, and contact details in one fast page, and it’s the same design and codebase you’re browsing right now.',
        ],
      },
      {
        heading: 'What I built',
        checkBullets: [
          'Single-page layout: hero, about, services, projects, and contact',
          'Dark and light themes with a persistent colour system',
          'Animated project row and scroll-in service cards',
          'Contact form that composes an email in the visitor’s own mail app',
          'Fully responsive, mobile-first layout',
        ],
      },
      {
        heading: 'How it’s built',
        paragraphs: [
          'React with TypeScript and Tailwind CSS, bundled with Vite. Images are served as WebP with JPEG fallbacks and lazy loading so the page stays quick on mobile connections.',
        ],
      },
      {
        heading: 'Status',
        paragraphs: [
          'You’re looking at it. The code lives in my GitHub profile.',
        ],
      },
    ],
  },
  {
    id: 'easypaisa-cli-cpp',
    title: 'EasyPaisa Command Line',
    category: 'Console Application',
    year: '2025',
    description:
      'An academic / practice project: a C++ console program that simulates core mobile-banking flows — accounts, balances, and transfers — built to practise object-oriented design.',
    note: 'Academic simulator only — not affiliated with EasyPaisa.',
    techStack: ['C++', 'OOP'],
    caseStudyTitle: 'EasyPaisa Command Line — Case study',
    caseStudyMeta: 'Console Application · Academic Project · 2025',
    caseStudySections: [
      {
        heading: 'What it is',
        paragraphs: [
          'An academic / practice project: a C++ console program that simulates the core flows of a mobile-banking app — accounts, balances, and transfers — in a menu-driven terminal interface.',
        ],
      },
      {
        heading: 'What it demonstrates',
        checkBullets: [
          'Object-oriented design in C++ — classes for accounts and transactions',
          'Input validation and flow control in a CLI',
          'Structuring a larger program into maintainable parts',
        ],
      },
      {
        heading: 'Important note',
        paragraphs: [
          'This is a learning simulator only. It is not affiliated with, endorsed by, or built for EasyPaisa, and it handles no real money or real accounts.',
        ],
      },
      {
        heading: 'Status',
        paragraphs: ['Repository link will be added here once published.'],
      },
    ],
  },
];
