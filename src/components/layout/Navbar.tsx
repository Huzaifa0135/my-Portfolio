import { useEffect, useRef, useState } from 'react';
import { Menu, Moon, ShieldCheck, Sun, X } from 'lucide-react';
import { NAV_LINKS } from '../../data/portfolio';
import type { ProfileContent } from '../../lib/content';

interface NavbarProps {
  theme: 'dark' | 'light';
  profile: ProfileContent;
  onToggleTheme: () => void;
  onRequestCV: () => void;
  onAdmin: () => void;
}

export function Navbar({
  theme,
  profile,
  onToggleTheme,
  onRequestCV,
  onAdmin,
}: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const ticking = useRef(false);

  useEffect(() => {
    const handleScroll = () => {
      if (ticking.current) return;
      ticking.current = true;
      window.requestAnimationFrame(() => {
        setIsScrolled(window.scrollY > 24);
        ticking.current = false;
      });
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 ${isScrolled ? 'is-scrolled' : ''}`}
    >
      <div className="nav-shell">
        <div className="nav-bar">
          <a href="#home" className="brand">
            {profile.brandFirst}
            <span className="accent">{profile.brandSecond}</span>
          </a>

          <nav
            id="navLinks"
            aria-label="Primary navigation"
            className={`nav-links ${mobileMenuOpen ? 'open' : ''}`}
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onAdmin();
              }}
              className="nav-admin-mobile"
            >
              Admin
            </button>
          </nav>

          <div className="nav-actions">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={
                theme === 'dark'
                  ? 'Switch to light theme'
                  : 'Switch to dark theme'
              }
              className="theme-btn"
            >
              {theme === 'dark' ? (
                <Sun className="h-[18px] w-[18px]" aria-hidden="true" />
              ) : (
                <Moon className="h-[18px] w-[18px]" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={onAdmin}
              className="btn btn-outline btn-sm nav-admin"
            >
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              Admin
            </button>

            <button
              type="button"
              onClick={onRequestCV}
              className="btn btn-accent btn-sm nav-cv"
            >
              Request CV
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="navLinks"
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              className="theme-btn nav-hamburger"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" strokeWidth={2.2} aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" strokeWidth={2.2} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
