import type { Translation } from '../../shared/translations';

type CoursesSectionProps = { text: Translation };

export default function CoursesSection({ text }: CoursesSectionProps) {
  return (
    <section className="section" id="courses" aria-labelledby="courses-heading">
      <div className="container section-layout">
        <h2 id="courses-heading" className="section-heading">{text.coursesTitle}</h2>
        <div className="section-content course-row">
          <div><h3>{text.courseName}</h3><p>{text.courseText}</p></div>
          <span className="course-tag">{text.courseLabel}</span>
        </div>
      </div>
    </section>
  );
}