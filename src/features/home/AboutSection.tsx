import type { Translation } from '../../shared/translations';

type AboutSectionProps = { text: Translation };

export default function AboutSection({ text }: AboutSectionProps) {
  return (
    <section className="section" id="about" aria-labelledby="about-heading">
      <div className="container section-layout">
        <h2 id="about-heading" className="section-heading">{text.aboutTitle}</h2>
        <div className="section-content body-copy">
          <p>{text.aboutText1}</p>
          <p>{text.aboutText2}</p>
        </div>
      </div>
    </section>
  );
}