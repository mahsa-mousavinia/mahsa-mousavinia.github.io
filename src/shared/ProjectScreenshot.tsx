import { useState } from 'react';
import type { Translation } from './translations';

type ProjectScreenshotProps = {
  text: Translation;
  image: string;
  alt: string;
  projectTitle: string;
  className?: string;
};

export default function ProjectScreenshot({ text, image, alt, projectTitle, className }: ProjectScreenshotProps) {
  const [status, setStatus] = useState<'loading' | 'loaded' | 'error'>('loading');
  const frameClass = [
    'project-media',
    className,
    status === 'loaded' && 'has-image',
    status === 'error' && 'is-error',
  ].filter(Boolean).join(' ');

  return (
    <div className={frameClass} aria-busy={status === 'loading'}>
      <img
        className="project-image"
        src={image}
        alt={alt}
        decoding="async"
        loading="lazy"
        onLoad={() => setStatus('loaded')}
        onError={() => setStatus('error')}
      />
      <div className="project-fallback" role="status">
        <span className="fallback-mini">mapsoman.com</span>
        <strong>{projectTitle}</strong>
        <span>{status === 'error' ? text.projectImageError : text.projectFallback}</span>
      </div>
    </div>
  );
}