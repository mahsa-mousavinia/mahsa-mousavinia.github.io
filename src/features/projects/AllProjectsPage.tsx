import type { Translation } from '../../shared/translations';
import ProjectCard from './ProjectCard';
import { projects } from './projects';

type AllProjectsPageProps = { text: Translation };

export default function AllProjectsPage({ text }: AllProjectsPageProps) {
  return (
    <div className="all-projects-page">
      <div className="container">
        <header className="all-projects-heading">
          <h1>{text.allProjectsTitle}</h1>
          <p>{text.allProjectsDescription}</p>
        </header>
        <div className="projects-grid">
          {projects.map(project => (
            <ProjectCard key={project.id} project={project} text={text} />
          ))}
        </div>
      </div>
    </div>
  );
}