import { useEffect, useState } from 'react';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { Hero } from './components/sections/Hero';
import { About } from './components/sections/About';
import { Services } from './components/sections/Services';
import { Projects } from './components/sections/Projects';
import { Contact, type ContactPrefill } from './components/sections/Contact';
import { CvPage } from './components/ui/CvPage';

type ThemeMode = 'dark' | 'light';

export default function App() {
  // Tested version: dark by default, toggle is not persisted.
  const [theme, setTheme] = useState<ThemeMode>('dark');
  const [contactPrefill, setContactPrefill] = useState<ContactPrefill | null>(
    null
  );
  const [cvOpen, setCvOpen] = useState(false);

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

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-primary)] text-[var(--text-primary)]">
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Navbar
        theme={theme}
        onToggleTheme={handleToggleTheme}
        onRequestCV={() => setCvOpen(true)}
      />

      <main id="main" className="flex-1">
        <Hero />
        <About onRequestCV={() => setCvOpen(true)} />
        <Services onSelectServiceForContact={handleSelectServiceForContact} />
        <Projects />
        <Contact prefill={contactPrefill} />
      </main>

      <Footer />

      <CvPage open={cvOpen} onClose={() => setCvOpen(false)} />
    </div>
  );
}
