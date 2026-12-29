import { Link, Navigate, useParams } from 'react-router-dom';
import ArrowIcon from '../../shared/icons/ArrowIcon';
import ChevronRightIcon from '../../shared/icons/ChevronRightIcon';
import GithubIcon from '../../shared/icons/GithubIcon';
import GlobeIcon from '../../shared/icons/GlobeIcon';
import ProjectScreenshot from '../../shared/ProjectScreenshot';
import type { Translation } from '../../shared/translations';
import { projects } from '../projects/projects';

type ProjectDetailPageProps = { text: Translation };

export default function ProjectDetailPage({ text }: ProjectDetailPageProps) {
  const { slug } = useParams();
  const project = projects.find(item => item.id === slug);

  if (!project) return <Navigate to="/projects" replace />;

  const { details } = project;

  return <>
    <section className="project-detail-hero">
      <div className="container">
        <div className="project-detail-topline">
          <Link to="/projects" className="project-detail-back"><span>{text.backProjects}</span><ChevronRightIcon width="20" height="20" /></Link>
          <span className="project-detail-period">{text[details.periodKey]}</span>
        </div>
        <article className="project-detail-panel">
          <div className="project-detail-visual">
            <ProjectScreenshot
              text={text}
              image={project.image}
              alt={`${project.title}: ${text.projectPreviewAlt}`}
              projectTitle={project.title}
              className="project-detail-screenshot"
            />
          </div>
          <div className="project-detail-copy">
            <span className="project-detail-badge">{text[details.typeKey]}</span>
            <h1>{project.title}</h1>
            <p className="project-detail-summary">{text[details.summaryKey]}</p>
            <div className="project-detail-actions">
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="button button-primary project-detail-action">
                <GlobeIcon width="17" height="17" /><span>{text.liveProjectLink}</span><span aria-hidden="true">↗</span>
              </a>
              {project.repositoryUrl && <a href={project.repositoryUrl} target="_blank" rel="noopener noreferrer" className="button button-link project-detail-action">
                <GithubIcon width="17" height="17" /><span>{text.repositoryLink}</span><span aria-hidden="true">↗</span>
              </a>}
            </div>
          </div>
        </article>
      </div>
    </section>

    <div className="project-detail-content">
      <div className="container">
        {details.contributorsKey && (
          <section className="project-team-strip" aria-labelledby="project-team-heading">
            <h2 id="project-team-heading">{text.contributorsTitle}</h2>
            <p>{text[details.contributorsKey]}</p>
          </section>
        )}

        <section className="project-story-grid" aria-label={`${text.problemTitle} / ${text.solutionTitle}`}>
          <article className="project-story-card">
            <span className="project-section-index">01</span>
            <h2>{text.problemTitle}</h2>
            <p>{text[details.problemKey]}</p>
          </article>
          <article className="project-story-card project-story-solution">
            <span className="project-section-index">02</span>
            <h2>{text.solutionTitle}</h2>
            <p>{text[details.solutionKey]}</p>
          </article>
        </section>

        <section className="project-learnings" aria-labelledby="project-learnings-heading">
          <header className="project-section-header">
            <span className="project-section-index">03</span>
            <h2 id="project-learnings-heading">{text[details.learningTitleKey]}</h2>
          </header>
          <div className="project-learnings-grid">
            {details.learningItems.map((item, index) => (
              <article className="project-learning-item" key={item.titleKey}>
                <span className="project-learning-number">{String(index + 1).padStart(2, '0')}</span>
                <h3>{text[item.titleKey]}</h3>
                <p>{text[item.bodyKey]}</p>
              </article>
            ))}
          </div>
        </section>

        {details.goal && (
          <section className="project-goal">
            <span className="project-section-index">04</span>
            <div><h2>{text[details.goal.titleKey]}</h2><p>{text[details.goal.bodyKey]}</p></div>
          </section>
        )}

        <footer className="project-detail-footer">
          <div className="project-detail-tools">
            <span>{text.caseToolsLabel}</span>
            <div className="project-stack">
              {project.technologies.map(technology => <span key={technology}>{technology}</span>)}
            </div>
          </div>
          <div className="project-detail-footer-links">
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="text-link">
              {text.liveProjectLink}<ArrowIcon width="15" height="15" />
            </a>
            {project.repositoryUrl && <a href={project.repositoryUrl} target="_blank" rel="noopener noreferrer" className="text-link text-link-muted">{text.repositoryLink}</a>}
          </div>
        </footer>
      </div>
    </div>
  </>;
}
