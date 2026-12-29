import portrait from '../../assets/images/mahsa.webp';
import ArrowIcon from '../../shared/icons/ArrowIcon';
import type { Translation } from '../../shared/translations';

type HeroSectionProps = { text: Translation };

export default function HeroSection({ text }: HeroSectionProps) {
  return (
    <section className="hero" aria-labelledby="hero-heading">
      <div className="container hero-inner">
        <div className="hero-copy">
          <p className="overline">{text.heroIntro}</p>
          <h1 id="hero-heading">{text.heroTitle}</h1>
          <p className="hero-description">{text.heroDescription}</p>
          <div className="hero-actions">
            <a href="#projects" className="button button-primary"><span>{text.seeProjects}</span><ArrowIcon width="16" height="16" /></a>
            <a href="#contact" className="button button-link"><span>{text.contactAction}</span><ArrowIcon width="16" height="16" /></a>
          </div>
        </div>
        <div className="hero-portrait">
          <img src={portrait} alt={text.portraitAlt} width="960" height="960" decoding="async" fetchPriority="high" />
        </div>
      </div>
    </section>
  );
}