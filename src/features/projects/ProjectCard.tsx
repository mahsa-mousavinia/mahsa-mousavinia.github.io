import ArrowIcon from '../../shared/icons/ArrowIcon';
import { Link } from 'react-router-dom';
import type { Translation } from '../../shared/translations';
import type { Project } from './projects';

type ProjectCardProps = {
  project: Project;
  text: Translation;
  featured?: boolean;
};

export default function ProjectCard({ project, text, featured = false }: ProjectCardProps) {
  const cardClass = featured ? 'project project--featured' : 'project-card';
  const detailsClass = featured ? 'project-details' : 'project-card-details';

  return (
    <article className={cardClass}>
      <div className="project-card-media">
        <img
          src={project.image}
          alt={`${project.title}: ${text.projectPreviewAlt}`}
          loading="lazy"
          decoding="async"
          style={{ objectPosition: project.imagePosition ?? 'center' }}
        />
      </div>
      <div className={detailsClass}>
        {featured && project.id === 'maps-school' && (
          <div className="project-meta project-card-meta"><span className="status">{text.projectStatus}</span></div>
        )}
        <h3 className="project-title">{project.title}</h3>
        <p className="project-description">{text[project.descriptionKey]}</p>
        <div className="project-stack">
          {project.technologies.map(technology => <span key={technology}>{technology}</span>)}
        </div>
        <div className="project-links project-card-links">
          <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="text-link">
            <span>{text.liveProjectLink}</span><ArrowIcon width="15" height="15" />
          </a>
          {project.repositoryUrl && <a href={project.repositoryUrl} target="_blank" rel="noopener noreferrer" className="text-link text-link-muted">{text.repositoryLink}</a>}
          <Link to={project.detailsUrl} className="text-link text-link-muted">{text.caseLink}</Link>
        </div>
      </div>
    </article>
  );
}