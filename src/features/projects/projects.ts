import codeSmellPreview from '../../assets/images/projects/code smell.webp';
import firstCommitPreview from '../../assets/images/projects/first commit.webp';
import mapsPreview from '../../assets/images/projects/maps school.webp';
import type { Translation } from '../../shared/translations';

export type Project = {
  id: string;
  title: string;
  descriptionKey: keyof Translation;
  image: string;
  liveUrl: string;
  repositoryUrl?: string;
  technologies: readonly string[];
  imagePosition?: string;
  detailsUrl: string;
  details: ProjectDetails;
};

type ProjectDetails = {
  summaryKey: keyof Translation;
  roleKey: keyof Translation;
  typeKey: keyof Translation;
  periodKey: keyof Translation;
  problemKey: keyof Translation;
  solutionKey: keyof Translation;
  learningTitleKey: keyof Translation;
  learningItems: ReadonlyArray<{
    titleKey: keyof Translation;
    bodyKey: keyof Translation;
  }>;
  contributorsKey?: keyof Translation;
  goal?: { titleKey: keyof Translation; bodyKey: keyof Translation };
};

export const projects: readonly Project[] = [
  {
    id: 'first-commit',
    title: 'First Commit',
    descriptionKey: 'firstCommitDescription',
    image: firstCommitPreview,
    liveUrl: 'https://theclique-firstcommit.vercel.app/',
    repositoryUrl: 'https://github.com/TheCliqueTeam/First-Commit',
    detailsUrl: '/projects/first-commit',
    technologies: ['React', 'TypeScript', 'Vite', 'React Router', 'HTML / CSS'],
    details: {
      summaryKey: 'firstCommitDetailSummary',
      roleKey: 'firstCommitRole',
      typeKey: 'firstCommitType',
      periodKey: 'firstCommitPeriod',
      problemKey: 'firstCommitProblem',
      solutionKey: 'firstCommitSolution',
      learningTitleKey: 'firstCommitLearningTitle',
      contributorsKey: 'firstCommitContributors',
      learningItems: [
        { titleKey: 'firstCommitTeamworkTitle', bodyKey: 'firstCommitTeamworkText' },
        { titleKey: 'firstCommitReactTitle', bodyKey: 'firstCommitReactText' },
        { titleKey: 'firstCommitDocsTitle', bodyKey: 'firstCommitDocsText' },
      ],
    },
  },
  {
    id: 'code-smell-shop',
    title: 'Code Smell Shop',
    descriptionKey: 'codeSmellDescription',
    image: codeSmellPreview,
    liveUrl: 'https://code-smell-shop.vercel.app/',
    repositoryUrl: 'https://github.com/mahsa-mousavinia/code-smell-shop',
    detailsUrl: '/projects/code-smell-shop',
    technologies: ['React', 'JavaScript', 'HTML / CSS'],
    imagePosition: 'center 14%',
    details: {
      summaryKey: 'codeSmellDetailSummary',
      roleKey: 'codeSmellRole',
      typeKey: 'codeSmellType',
      periodKey: 'codeSmellPeriod',
      problemKey: 'codeSmellProblem',
      solutionKey: 'codeSmellSolution',
      learningTitleKey: 'codeSmellLearningTitle',
      learningItems: [
        { titleKey: 'codeSmellPlanningTitle', bodyKey: 'codeSmellPlanningText' },
        { titleKey: 'codeSmellReusableTitle', bodyKey: 'codeSmellReusableText' },
        { titleKey: 'codeSmellResponsiveTitle', bodyKey: 'codeSmellResponsiveText' },
      ],
    },
  },
  {
    id: 'maps-school',
    title: 'MAPS School',
    descriptionKey: 'projectDescription',
    image: mapsPreview,
    liveUrl: 'https://www.mapsoman.com/',
    detailsUrl: '/projects/maps-school',
    technologies: ['WordPress', 'Elementor', 'HTML / CSS', 'UI/UX'],
    details: {
      summaryKey: 'mapsProjectSummary',
      roleKey: 'caseRole',
      typeKey: 'mapsProjectType',
      periodKey: 'mapsProjectPeriod',
      problemKey: 'caseAbout1',
      solutionKey: 'caseAbout2',
      learningTitleKey: 'caseWorkTitle',
      learningItems: [
        { titleKey: 'work1Title', bodyKey: 'work1Text' },
        { titleKey: 'work2Title', bodyKey: 'work2Text' },
        { titleKey: 'work3Title', bodyKey: 'work3Text' },
        { titleKey: 'work4Title', bodyKey: 'work4Text' },
      ],
      goal: { titleKey: 'caseGoalTitle', bodyKey: 'caseGoalText' },
    },
  },
];