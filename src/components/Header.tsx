import { useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';

interface HeaderProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

const NAV_LINKS = [
  { href: '#work', label: 'Work' },
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#contact', label: 'Contact' },
];

export default function Header({ theme, onToggleTheme }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  return (
    <header className="portfolio-header">
      <div className="portfolio-nav-bar">
        <a href="#top" onClick={() => setMobileOpen(false)} className="portfolio-brand">
          Prince Hermione
        </a>
        <nav aria-label="Primary navigation" className="portfolio-nav-links">
          {NAV_LINKS.map(({ href, label }) => (
            <a key={href} href={href} className={label === 'Contact' ? 'portfolio-contact-link' : undefined}>
              {label}
            </a>
          ))}
        </nav>
        <div className="portfolio-nav-actions">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
            className="portfolio-icon-button"
          >
            {theme === 'light' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
          </button>
          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMobileOpen((value) => !value)}
            className="portfolio-menu-button portfolio-icon-button"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>
      {mobileOpen && (
        <nav id="mobile-navigation" aria-label="Mobile navigation" className="portfolio-mobile-nav">
          {NAV_LINKS.map(({ href, label }) => (
            <a key={href} href={href} onClick={() => setMobileOpen(false)} className="rounded-lg px-3 py-3 hover:bg-[var(--p-1b1926)]">
              {label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
