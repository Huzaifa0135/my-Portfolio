import { useEffect, useRef, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { NAV_LINKS, PORTFOLIO_PROFILE } from '../../data/portfolio';

interface NavbarProps {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  onRequestCV: () => void;
}

export function Navbar({ theme, onToggleTheme, onRequestCV }: NavbarProps) {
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
            {PORTFOLIO_PROFILE.brandFirst}
            <span className="accent">{PORTFOLIO_PROFILE.brandSecond}</span>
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
