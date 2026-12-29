import { useState } from 'react';
import ChevronLeftIcon from '../../shared/icons/ChevronLeftIcon';
import ChevronRightIcon from '../../shared/icons/ChevronRightIcon';
import type { Translation } from '../../shared/translations';
import ProjectCard from '../projects/ProjectCard';
import SeeAllProjectsSlide from '../projects/SeeAllProjectsSlide';
import { projects } from '../projects/projects';

type ProjectsSectionProps = { text: Translation };

export default function ProjectsSection({ text }: ProjectsSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const slideCount = projects.length + 1;
  const activeProject = projects[activeIndex % projects.length];
  const isSeeAllSlide = activeIndex === projects.length;

  const showPrevious = () => setActiveIndex(index => (index - 1 + slideCount) % slideCount);
  const showNext = () => setActiveIndex(index => (index + 1) % slideCount);

  return (
    <section className="section" id="projects" aria-labelledby="projects-heading">
      <div className="container section-layout projects-layout">
        <div className="section-head">
          <h2 id="projects-heading" className="section-heading">{text.projectsTitle}</h2>
          <div className="projects-carousel-controls">
            <button type="button" className="carousel-control" onClick={showPrevious} aria-label={text.previousProject} title={text.previousProject}>
              <ChevronLeftIcon width="20" height="20" />
            </button>
            <button type="button" className="carousel-control" onClick={showNext} aria-label={text.nextProject} title={text.nextProject}>
              <ChevronRightIcon width="20" height="20" />
            </button>
          </div>
        </div>
        <div className="section-content">
          <div className="projects-carousel" aria-roledescription="carousel" aria-label={text.projectsTitle}>
            {isSeeAllSlide
              ? <SeeAllProjectsSlide text={text} />
              : <ProjectCard key={activeProject.id} project={activeProject} text={text} featured />}
            <div className="projects-carousel-dots" role="group" aria-label={text.projectsTitle}>
              {Array.from({ length: slideCount }, (_, index) => (
                <button
                  type="button"
                  key={index}
                  className={`carousel-dot${index === activeIndex ? ' is-active' : ''}`}
                  onClick={() => setActiveIndex(index)}
                  aria-label={index === projects.length ? text.seeAllProjects : `${text.projectSlide} ${index + 1}`}
                  aria-current={index === activeIndex ? 'true' : undefined}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}