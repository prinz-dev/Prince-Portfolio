import { useEffect, useState } from 'react';
import Header from './components/Header';
import StudioScene from './components/StudioScene';
import ContactDetails from './components/ContactDetails';

type Theme = 'light' | 'dark';

function initialTheme(): Theme {
  try {
    const saved = localStorage.getItem('prince_portfolio_theme');
    if (saved === 'light' || saved === 'dark') return saved;
  } catch { /* Storage may be unavailable. */ }
  return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
}

export default function App() {
  const [theme, setTheme] = useState<Theme>(initialTheme);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem('prince_portfolio_theme', theme); } catch { /* Storage may be unavailable. */ }
  }, [theme]);

  return (
    <div className="min-h-screen bg-[var(--p-0b0a10)] text-[var(--p-f5f4f9)]">
      <Header theme={theme} onToggleTheme={() => setTheme((value) => value === 'light' ? 'dark' : 'light')} />
      <main id="top">
        <section className="studio-stage relative overflow-hidden" aria-label="Prince Hermione studio portrait">
          <div className="studio-stage-light" aria-hidden="true" />
          <StudioScene theme={theme} />
        </section>
        <section id="work" className="empty-section" aria-label="Work" tabIndex={-1} />
        <section id="about" className="empty-section" aria-label="About" tabIndex={-1} />
        <section id="skills" className="empty-section" aria-label="Skills" tabIndex={-1} />
        <ContactDetails />
      </main>
    </div>
  );
}
