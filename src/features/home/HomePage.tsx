import AboutSection from './AboutSection';
import ContactSection from './ContactSection';
import CoursesSection from './CoursesSection';
import ExperienceSection from './ExperienceSection';
import HeroSection from './HeroSection';
import ProjectsSection from './ProjectsSection';
import SkillsSection from './SkillsSection';
import type { Translation } from '../../shared/translations';

type HomePageProps = { text: Translation };

export default function HomePage({ text }: HomePageProps) {
  return (
    <>
      <HeroSection text={text} />
      <AboutSection text={text} />
      <ProjectsSection text={text} />
      <SkillsSection text={text} />
      <ExperienceSection text={text} />
      <CoursesSection text={text} />
      <ContactSection text={text} />
    </>
  );
}
