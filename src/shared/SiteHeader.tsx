import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import type { Language, Translation } from './translations';
import MenuIcon from './icons/MenuIcon';
import MoonIcon from './icons/MoonIcon';
import SunIcon from './icons/SunIcon';

type SiteHeaderProps = {
  language: Language;
  onLanguageChange: (language: Language) => void;
  theme: 'dark' | 'light';
  onThemeChange: (theme: 'dark' | 'light') => void;
  text: Translation;
};

const navigation = [
  ['about', 'navAbout'],
  ['projects', 'navProjects'],
  ['skills', 'navSkills'],
  ['experience', 'navExperience'],
  ['courses', 'navCourses'],
  ['contact', 'navContact'],
] as const;

function NavigationLinks({ text, onNavigate }: { text: Translation; onNavigate: () => void }) {
  return navigation.map(([id, label]) => (
    <Link to={`/#${id}`} key={id} onClick={onNavigate}>{text[label]}</Link>
  ));
}

export default function SiteHeader({ language, onLanguageChange, theme, onThemeChange, text }: SiteHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    if (!menuOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    const closeOnResize = () => {
      if (window.innerWidth >= 900) setMenuOpen(false);
    };
    document.addEventListener('keydown', closeOnEscape);
    window.addEventListener('resize', closeOnResize);
    return () => {
      document.removeEventListener('keydown', closeOnEscape);
      window.removeEventListener('resize', closeOnResize);
    };
  }, [menuOpen]);

  return <>
    <a className="skip-link" href="#main">{text.skip}</a>
    <header className="site-header">
      <div className="container header-layout">
        <Link className="site-brand" to="/" aria-label="Mahsa Mousavinia">mahsa<span className="brand-dot">.</span></Link>
        <nav className="nav-desktop" aria-label="Main navigation"><NavigationLinks text={text} onNavigate={closeMenu} /></nav>
        <div className="header-controls">
          <button type="button" className="header-button language-switch" onClick={() => onLanguageChange(language === 'fa' ? 'en' : 'fa')} aria-label={language === 'fa' ? 'Switch to English' : 'تغییر زبان به فارسی'}>{language === 'fa' ? 'EN' : 'فا'}</button>
          <button type="button" className="header-button icon-button" onClick={() => onThemeChange(theme === 'dark' ? 'light' : 'dark')} aria-label={language === 'fa' ? 'تغییر تم روشن و تاریک' : 'Toggle light and dark mode'}>
            <MoonIcon className="moon" width="19" height="19" />
            <SunIcon className="sun" width="19" height="19" />
          </button>
          <button type="button" className="header-button icon-button menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label={language === 'fa' ? 'باز کردن منو' : 'Open menu'} aria-controls="mobile-menu" aria-expanded={menuOpen}>
            <MenuIcon width="20" height="20" />
          </button>
        </div>
      </div>
      <nav className="mobile-menu" id="mobile-menu" hidden={!menuOpen} aria-label="Mobile navigation"><NavigationLinks text={text} onNavigate={closeMenu} /></nav>
    </header>
  </>;
}
