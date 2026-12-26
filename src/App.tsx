import { useEffect, useState } from 'react';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { Hero } from './components/sections/Hero';
import { About } from './components/sections/About';
import { Services } from './components/sections/Services';
import { Projects } from './components/sections/Projects';
import { Contact, type ContactPrefill } from './components/sections/Contact';
import { CvPage } from './components/ui/CvPage';
import { AdminPanel } from './components/admin/AdminPanel';
import { Preloader } from './components/ui/Preloader';
import {
  clearDraft,
  DEFAULT_CONTENT,
  loadInitialContent,
  saveDraft,
  type PortfolioContent,
} from './lib/content';

type ThemeMode = 'dark' | 'light';

export default function App() {
  // Tested version: dark by default, toggle is not persisted.
  const [theme, setTheme] = useState<ThemeMode>('dark');
  const [contactPrefill, setContactPrefill] = useState<ContactPrefill | null>(
    null
  );
  const [cvOpen, setCvOpen] = useState(false);
  const [adminOpen, setAdminOpen] = useState(false);
  const [content, setContent] = useState<PortfolioContent>(() =>
    loadInitialContent(),
  );

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleSelectServiceForContact = (prefill: ContactPrefill) => {
    setContactPrefill(prefill);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleContentChange = (next: PortfolioContent) => {
    setContent(next);
    saveDraft(next);
  };

  const handleResetContent = () => {
    clearDraft();
    setContent(structuredClone(DEFAULT_CONTENT));
  };

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-primary)] text-[var(--text-primary)]">
      <Preloader />
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Navbar
        theme={theme}
        profile={content.profile}
        onToggleTheme={handleToggleTheme}
        onRequestCV={() => setCvOpen(true)}
        onAdmin={() => setAdminOpen(true)}
      />

      <main id="main" className="flex-1">
        <Hero profile={content.profile} skills={content.skills} />
        <About content={content} onRequestCV={() => setCvOpen(true)} />
        <Services
          services={content.services}
          onSelectServiceForContact={handleSelectServiceForContact}
        />
        <Projects content={content} />
        <Contact content={content} prefill={contactPrefill} />
      </main>

      <Footer profile={content.profile} onAdmin={() => setAdminOpen(true)} />

      <CvPage
        open={cvOpen}
        content={content}
        onClose={() => setCvOpen(false)}
      />
      <AdminPanel
        open={adminOpen}
        content={content}
        onChange={handleContentChange}
        onReset={handleResetContent}
        onClose={() => setAdminOpen(false)}
      />
    </div>
  );
}
