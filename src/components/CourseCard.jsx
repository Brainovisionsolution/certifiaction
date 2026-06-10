import { Link } from "react-router-dom";
import { categoryIcon, certificationCountLabel, courseTitle } from "../utils/courseHelpers.js";

export default function CourseCard({ course, index = 0 }) {
  const certifications = Array.isArray(course.certifications) ? course.certifications : [];
  const category = course.category || "Roadmap";
  const buttonLabel = certifications.length
    ? "View Certifications"
    : (course.isFeatured ? "Explore Flagship Roadmap" : "View Roadmap");

  return (
    <article
      className={`course-card reveal${course.isFeatured ? " featured-card" : ""}`}
      data-category={category}
      style={{ "--delay": `${Math.min(index * 45, 360)}ms` }}
    >
      <Link className="card-link" to={`/course/${course.slug}`} aria-label={`${buttonLabel} for ${courseTitle(course)}`} />
      {course.isFeatured && (
        <div className="featured-ribbon">
          <span aria-hidden="true">F</span>{course.featuredLabel || "Featured"}
        </div>
      )}
      <div className="card-top">
        <span className={`badge badge-${category.toLowerCase()}`}>
          <span className="badge-icon" aria-hidden="true">{categoryIcon(category)}</span>{category}
        </span>
        <span className="count">{certificationCountLabel(course)}</span>
      </div>
      <h3>{courseTitle(course)}</h3>
      <p>{course.summary}</p>
      <Link className="button small" to={`/course/${course.slug}`}>{buttonLabel}</Link>
    </article>
  );
}
