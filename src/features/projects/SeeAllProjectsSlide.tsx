import ChevronRightIcon from '../../shared/icons/ChevronRightIcon';
import { Link } from 'react-router-dom';
import type { Translation } from '../../shared/translations';

type SeeAllProjectsSlideProps = { text: Translation };

export default function SeeAllProjectsSlide({ text }: SeeAllProjectsSlideProps) {
  return (
    <Link className="projects-see-all-slide" to="/projects">
      <h3>{text.allProjectsTitle}</h3>
      <p>{text.allProjectsDescription}</p>
      <span className="projects-see-all-action">
        {text.seeAllProjects}
        <ChevronRightIcon width="20" height="20" />
      </span>
    </Link>
  );
}