import { Link } from "react-router-dom";
import { categoryIcon, certificationCountLabel, courseTitle, getComparisonCourses } from "../utils/courseHelpers.js";

export default function ComparisonSection({ course }) {
  const similar = getComparisonCourses(course);
  if (!similar.length) return null;

  return (
    <section className="insight-section compare-section reveal">
      <div className="section-heading compact">
        <div>
          <span className="eyebrow">Compare options</span>
          <h2>Compare with similar courses</h2>
          {course.slug === "forward-deployed-engineers-fdes" && (
            <p className="section-note">FDE combines engineering, deployment, customer communication, and solution ownership, so it overlaps with these tracks.</p>
          )}
        </div>
      </div>
      <div className="compare-grid">
        {similar.map((item, index) => {
          const category = item.category || "Roadmap";

          return (
          <article className="compare-card" key={item.slug || `${category}-${index}`}>
            <div>
              <span className={`badge badge-${category.toLowerCase()}`}>
                <span className="badge-icon" aria-hidden="true">{categoryIcon(category)}</span>{category}
              </span>
              <h3>{courseTitle(item)}</h3>
            </div>
            <dl>
              <div><dt>Difficulty</dt><dd><span className="compare-chip">{item.comparison?.difficulty || "Not specified"}</span></dd></div>
              <div><dt>Estimated time</dt><dd>{item.comparison?.estimatedTime || "Not specified"}</dd></div>
              <div><dt>Career relevance</dt><dd><span className="compare-chip">{item.comparison?.careerRelevance || "Not specified"}</span></dd></div>
              <div><dt>Best suited for</dt><dd>{item.comparison?.bestFor || "Not specified"}</dd></div>
              <div><dt>Project intensity</dt><dd><span className="compare-chip">{item.comparison?.projectIntensity || "Not specified"}</span></dd></div>
              <div><dt>Track type</dt><dd>{certificationCountLabel(item)}</dd></div>
            </dl>
            <Link className="button small" to={`/course/${item.slug}`}>View Course</Link>
          </article>
          );
        })}
      </div>
    </section>
  );
}
