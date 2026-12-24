export type {
  CaseStudySection,
  PortfolioContent,
  ProfileContent,
  ProjectItem,
  ServiceIconName,
  ServiceItem,
  SkillItem,
} from '../lib/content';

export interface NavLinkItem {
  label: string;
  href: string;
}

export const NAV_LINKS: NavLinkItem[] = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];
