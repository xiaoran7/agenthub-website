import { useEffect, useRef, useState } from 'react';
import { Github, Menu, Moon, Sun, X, ArrowUpRight } from 'lucide-react';
import type { Locale, SiteContent, ThemeMode } from '../types/content';

interface NavbarProps {
  content: SiteContent;
  locale: Locale;
  onLocaleChange: (locale: Locale) => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
  version: string;
  releaseUrl: string;
}

const GITHUB_URL = 'https://github.com/xiaoran7/agenthub';

export function Navbar({
  content,
  locale,
  onLocaleChange,
  theme,
  onToggleTheme,
  version,
  releaseUrl,
}: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        menuBtnRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  const navItems = [
    { href: '#how', label: content.nav.howItWorks },
    { href: '#features', label: content.nav.features },
    { href: '#showcase', label: content.nav.showcase },
    { href: '#security', label: content.nav.security },
    { href: '#compare', label: content.nav.compare },
    { href: '#faq', label: content.nav.faq },
  ];

  return (
    <>
      <header className="site-header">
        <div className="header-left">
          <a href="#top" className="brand-link" onClick={() => setMenuOpen(false)}>
            <img
              src="./icons/agenthub-logo.png"
              alt="AgentHub logo"
              className="brand-mark"
              width={32}
              height={32}
            />
            <span>AgentHub</span>
          </a>
          <a
            href={releaseUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="version-pill"
            title={content.install.latestReleaseLabel}
          >
            {version}
          </a>
        </div>

        <nav className="header-nav" aria-label={content.nav.primaryLabel}>
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="nav-link">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <div className="lang-switch" role="group" aria-label={content.nav.languageLabel}>
            <button
              type="button"
              className="lang-btn"
              aria-pressed={locale === 'en'}
              onClick={() => onLocaleChange('en')}
            >
              EN
            </button>
            <button
              type="button"
              className="lang-btn"
              aria-pressed={locale === 'zh'}
              onClick={() => onLocaleChange('zh')}
            >
              中文
            </button>
          </div>

          <button
            type="button"
            className="icon-btn"
            onClick={onToggleTheme}
            aria-label={theme === 'light' ? content.nav.switchToDark : content.nav.switchToLight}
            title={theme === 'light' ? content.nav.switchToDark : content.nav.switchToLight}
          >
            <span className="theme-icon-moon" aria-hidden="true">
              <Moon size={18} strokeWidth={1.9} />
            </span>
            <span className="theme-icon-sun" aria-hidden="true">
              <Sun size={18} strokeWidth={1.9} />
            </span>
            <span className="sr-only">
              {theme === 'light' ? content.nav.switchToDark : content.nav.switchToLight}
            </span>
          </button>

          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="icon-btn header-github-desktop"
            aria-label={content.nav.github}
            title={content.nav.github}
          >
            <Github size={18} strokeWidth={1.9} />
          </a>

          <a href="#install" className="btn btn-primary btn-sm header-cta-desktop">
            {content.nav.getStarted}
            <ArrowUpRight size={15} strokeWidth={2.2} />
          </a>

          <button
            ref={menuBtnRef}
            type="button"
            className="icon-btn mobile-menu-btn"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={content.nav.toggleMenu}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </header>

      {menuOpen && (
        <nav id="mobile-nav-drawer" className="mobile-drawer" aria-label={content.nav.mobileLabel}>
          {navItems.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
              {item.label}
            </a>
          ))}
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMenuOpen(false)}
          >
            {content.nav.github}
          </a>
          <a href="#install" onClick={() => setMenuOpen(false)}>
            {content.nav.getStarted}
          </a>
        </nav>
      )}
    </>
  );
}
