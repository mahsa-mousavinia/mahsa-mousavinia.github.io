import type { Translation } from '../../shared/translations';

type ContactSectionProps = { text: Translation };

export default function ContactSection({ text }: ContactSectionProps) {
  return (
    <section className="section contact-section" id="contact" aria-labelledby="contact-heading">
      <div className="container section-layout">
        <h2 id="contact-heading" className="section-heading">{text.contactTitle}</h2>
        <div className="section-content">
          <p className="contact-copy">{text.contactDescription}</p>
          <div className="social-links contact-links">
            <a href="mailto:mahsamousavi47@gmail.com">Email ↗</a>
            <a href="https://github.com/mahsa-mousavinia" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
            <a href="https://www.linkedin.com/in/mahsa-mousavinia/" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
          </div>
        </div>
      </div>
    </section>
  );
}