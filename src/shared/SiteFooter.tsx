import type { MouseEvent } from 'react';
import type { Translation } from './translations';

type SiteFooterProps = { text: Translation };

export default function SiteFooter({ text }: SiteFooterProps) {
  const backToTop = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth';
    window.scrollTo({ top: 0, left: 0, behavior });
  };

  return <footer className="site-footer">
    <div className="container footer-content">
      <span>© 2026 Mahsa Mousavinia</span>
      <a href="#page-top" onClick={backToTop}>{text.backTop}</a>
    </div>
  </footer>;
}
