import { skillGroups } from './data';
import type { Translation } from '../../shared/translations';

type SkillsSectionProps = { text: Translation };

export default function SkillsSection({ text }: SkillsSectionProps) {
  return (
    <section className="section" id="skills" aria-labelledby="skills-heading">
      <div className="container section-layout skills-layout">
        <div className="section-head"><h2 id="skills-heading" className="section-heading">{text.skillsTitle}</h2></div>
        <div className="section-content skills-list">
          {skillGroups.map(group => (
            <div className="skill-group" key={group.title}>
              <h3>{text[group.title]}</h3>
              {group.items.map(([name, level]) => (
                <div className="skill-row" key={name}><span>{name}</span><span>{text[level]}</span></div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}