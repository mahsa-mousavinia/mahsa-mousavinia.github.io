import { useEffect, useState } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import HomePage from './features/home/HomePage';
import ProjectDetailPage from './features/project-detail/ProjectDetailPage';
import AllProjectsPage from './features/projects/AllProjectsPage';
import { projects } from './features/projects/projects';
import SiteFooter from './shared/SiteFooter';
import SiteHeader from './shared/SiteHeader';
import useSitePreferences from './shared/hooks/useSitePreferences';

function getPageTitle(pathname: string, language: string) {
  if (pathname === '/projects') {
    return language === 'fa' ? 'همه‌ی پروژه‌ها | مهسا موسوی‌نیا' : 'All Projects | Mahsa Mousavinia';
  }

  if (pathname.startsWith('/projects/')) {
    const slug = pathname.split('/').at(-1);
    const project = projects.find(item => item.id === slug);
    const owner = language === 'fa' ? 'مهسا موسوی‌نیا' : 'Mahsa Mousavinia';
    return `${project?.title ?? 'Project'} | ${owner}`;
  }

  return language === 'fa'
    ? 'مهسا موسوی‌نیا | توسعه‌دهنده فرانت‌اند و طراح وب'
    : 'Mahsa Mousavinia | Front-End Developer Intern';
}

export default function App() {
  const location = useLocation();
  const [pageLoaded, setPageLoaded] = useState(document.readyState === 'complete');
  const { language, setLanguage, theme, setTheme, text } = useSitePreferences();

  useEffect(() => {
    document.title = getPageTitle(location.pathname, language);
  }, [location.pathname, language]);

  useEffect(() => {
    if (location.pathname !== '/' || !location.hash) return;
    requestAnimationFrame(() => document.getElementById(location.hash.slice(1))?.scrollIntoView());
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const finishLoading = () => setPageLoaded(true);
    if (document.readyState === 'complete') {
      finishLoading();
      return;
    }
    window.addEventListener('load', finishLoading, { once: true });
    return () => window.removeEventListener('load', finishLoading);
  }, []);

  return <>
    <div className={`page-load-progress${pageLoaded ? ' is-done' : ''}`} role="progressbar" aria-label={language === 'fa' ? 'در حال بارگذاری صفحه' : 'Loading page'} aria-hidden={pageLoaded} />
    <div id="page-top" aria-hidden="true" />
    <SiteHeader
      language={language}
      onLanguageChange={setLanguage}
      theme={theme}
      onThemeChange={setTheme}
      text={text}
    />
    <main id="main">
      <Routes>
        <Route path="/" element={<HomePage text={text} />} />
        <Route path="/projects" element={<AllProjectsPage text={text} />} />
        <Route path="/projects/:slug" element={<ProjectDetailPage text={text} />} />
        <Route path="/projects.html" element={<Navigate to="/projects" replace />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </main>
    <SiteFooter text={text} />
  </>;
}