import { experiences } from './data';
import type { Translation } from '../../shared/translations';

type ExperienceSectionProps = { text: Translation };

export default function ExperienceSection({ text }: ExperienceSectionProps) {
  return (
    <section className="section" id="experience" aria-labelledby="experience-heading">
      <div className="container section-layout">
        <h2 id="experience-heading" className="section-heading">{text.expTitle}</h2>
        <div className="section-content experience-list">
          {experiences.map(([date, title, description]) => (
            <article className="experience" key={date}>
              <span className="experience-date">{text[date]}</span>
              <div><h3>{text[title]}</h3><p>{text[description]}</p></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}