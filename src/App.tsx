import { useEffect, useState } from 'react';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { Hero } from './components/sections/Hero';
import { About } from './components/sections/About';
import { Services } from './components/sections/Services';
import { Projects } from './components/sections/Projects';
import { Contact } from './components/sections/Contact';
import { CvPage } from './components/ui/CvPage';

type ThemeMode = 'dark' | 'light';

const THEME_STORAGE_KEY = 'huzaifa-theme';

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>(() => {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      return saved === 'light' ? 'light' : 'dark';
    } catch {
      return 'dark';
    }
  });

  const [prefilledSubject, setPrefilledSubject] = useState('');
  const [cvOpen, setCvOpen] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage errors in restricted contexts
    }
  }, [theme]);

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleSelectServiceForContact = (serviceTitle: string) => {
    setPrefilledSubject(serviceTitle);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-primary)] text-[var(--text-primary)] selection:bg-[#FF3B2F] selection:text-white">
      <Navbar
        theme={theme}
        onToggleTheme={handleToggleTheme}
        onRequestCV={() => setCvOpen(true)}
      />

      <main className="flex-1">
        <Hero />
        <About onRequestCV={() => setCvOpen(true)} />
        <Services onSelectServiceForContact={handleSelectServiceForContact} />
        <Projects />
        <Contact prefilledSubject={prefilledSubject} />
      </main>

      <Footer />

      <CvPage open={cvOpen} onClose={() => setCvOpen(false)} />
    </div>
  );
}
