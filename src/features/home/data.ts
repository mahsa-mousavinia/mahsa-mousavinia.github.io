import type { Translation } from '../../shared/translations';

type SkillLevel = 'beginner' | 'intermediate' | 'advanced';
type SkillGroup = {
  title: keyof Translation;
  items: ReadonlyArray<readonly [name: string, level: SkillLevel]>;
};

export const skillGroups: readonly SkillGroup[] = [
  {
    title: 'skillGroupWeb',
    items: [
      ['HTML / CSS', 'intermediate'],
      ['JavaScript', 'beginner'],
      ['TypeScript', 'beginner'],
      ['React', 'beginner'],
      ['WordPress', 'advanced'],
      ['Elementor', 'advanced'],
    ],
  },
  {
    title: 'skillGroupDesign',
    items: [
      ['Adobe Illustrator', 'intermediate'],
      ['Adobe Photoshop', 'intermediate'],
    ],
  },
  {
    title: 'skillGroupOther',
    items: [
      ['MATLAB', 'advanced'],
      ['TECPLOT', 'intermediate'],
      ['LaTeX', 'intermediate'],
      ['Fortran 90', 'intermediate'],
    ],
  },
];

type Experience = readonly [date: keyof Translation, title: keyof Translation, description: keyof Translation];

export const experiences: readonly Experience[] = [
  ['exp1Date', 'exp1Title', 'exp1Text'],
  ['exp2Date', 'exp2Title', 'exp2Text'],
  ['exp3Date', 'exp3Title', 'exp3Text'],
  ['exp4Date', 'exp4Title', 'exp4Text'],
];