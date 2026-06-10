import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { getWhatsappUrl } from "../utils/whatsapp.js";
import { categoryIcon, courseTitle, getCourseBySlug } from "../utils/courseHelpers.js";
import StatsGrid from "./StatsGrid.jsx";
import TopicsSection from "./TopicsSection.jsx";
import ProjectsSection from "./ProjectsSection.jsx";
import CertificationAccordion from "./CertificationAccordion.jsx";
import FdeCertificationStack from "./FdeCertificationStack.jsx";
import ComparisonSection from "./ComparisonSection.jsx";
import ExpertCta from "./ExpertCta.jsx";

function ListBlock({ items }) {
  const safeItems = Array.isArray(items) ? items : [];
  if (!safeItems.length) return <p className="muted">Details not provided in the source data.</p>;

  return (
    <ul>
      {safeItems.map((item, index) => <li key={`${item}-${index}`}>{item}</li>)}
    </ul>
  );
}

function NotFound() {
  return (
    <main className="course-root">
      <section className="not-found reveal">
        <span className="eyebrow">Course not found</span>
        <h1>We could not find that certification roadmap.</h1>
        <p>The course link may be incomplete or outdated. Return home and choose a course from the directory.</p>
        <Link className="button primary" to="/">Back to Home</Link>
      </section>
    </main>
  );
}

export default function CoursePage() {
  const { slug } = useParams();
  const course = getCourseBySlug(slug);

  useEffect(() => {
    document.title = course ? `${courseTitle(course)} Certifications` : "Course Not Found";
  }, [course]);

  if (!course) return <NotFound />;

  const certifications = Array.isArray(course.certifications) ? course.certifications : [];
  const hasCertifications = certifications.length > 0;
  const category = course.category || "Roadmap";

  return (
    <main className="course-root">
      <section className="course-hero reveal">
        <div className="course-hero-inner">
          <div className="course-hero-copy">
            <Link className="back-link" to="/"><span aria-hidden="true">&larr;</span> Back to Home</Link>
            <div className="course-title-stack">
              <span className={`badge badge-${category.toLowerCase()}`}>
                <span className="badge-icon" aria-hidden="true">{categoryIcon(category)}</span>{category}
              </span>
              {course.isFeatured && (
                <div className="featured-ribbon hero-ribbon">
                  <span aria-hidden="true">F</span>{course.featuredLabel || "Featured"}
                </div>
              )}
              <h1>{courseTitle(course)}</h1>
              <p>{course.overview}</p>
              {course.premiumHero && <p className="premium-hero-note">{course.premiumHero}</p>}
            </div>
          </div>
          <div className="course-hero-action">
            <span>Guided prep support</span>
            <a className="button primary" href={getWhatsappUrl(courseTitle(course))} target="_blank" rel="noopener">Hire an Expert</a>
          </div>
        </div>
      </section>

      <StatsGrid course={course} />

      <section className="course-layout">
        <aside className="knowledge-panel reveal" style={{ "--delay": "80ms" }}>
          <h2>Basic knowledge required</h2>
          <ListBlock items={course.basicKnowledge} />
        </aside>
        <section className="certifications-panel reveal" style={{ "--delay": "120ms" }}>
          <TopicsSection course={course} />
          <ProjectsSection course={course} />
          {hasCertifications && (
            <div className="section-heading compact">
              <div>
                <span className="eyebrow">{certifications.length === 1 ? "1 listed" : `${certifications.length} listed`}</span>
                <h2>Certifications</h2>
              </div>
            </div>
          )}
          {hasCertifications ? <CertificationAccordion certifications={certifications} courseSlug={course.slug} /> : <FdeCertificationStack />}
        </section>
      </section>

      <ComparisonSection course={course} />
      {/* <ExpertCta course={course} /> */}
    </main>
  );
}
