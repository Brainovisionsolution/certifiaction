import { getWhatsappUrl } from "../utils/whatsapp.js";
import { courseTitle } from "../utils/courseHelpers.js";

export default function ProjectsSection({ course }) {
  const projects = Array.isArray(course.projectTypes) ? course.projectTypes : [];
  if (!projects.length) return null;

  return (
    <section className="insight-section projects-section reveal">
      <div className="section-heading compact">
        <div>
          <span className="eyebrow">Practical work</span>
          <h2>Project types you can build</h2>
        </div>
        <a className="button secondary" href={getWhatsappUrl(courseTitle(course))} target="_blank" rel="noopener">Need help building this?</a>
      </div>
      <div className="project-grid">
        {projects.map((item, index) => {
          const tags = Array.isArray(item.tags) ? item.tags : [];

          return (
          <article className="project-card reveal" style={{ "--delay": `${Math.min(index * 45, 240)}ms` }} key={`${item.title || "project"}-${index}`}>
            <h3>{item.title || "Project"}</h3>
            <p>{item.outcome || "Details not provided in the source data."}</p>
            <div className="tag-row">
              {tags.map((tag, tagIndex) => <span key={`${tag}-${tagIndex}`}>{tag}</span>)}
            </div>
          </article>
          );
        })}
      </div>
    </section>
  );
}
