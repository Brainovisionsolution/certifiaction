import { useEffect, useMemo, useState } from "react";
import { courses } from "../data/courses.js";
import { getWhatsappUrl } from "../utils/whatsapp.js";
import { courseTitle, sortedCourses } from "../utils/courseHelpers.js";
import CourseCard from "./CourseCard.jsx";
import FeaturedCourseCard from "./FeaturedCourseCard.jsx";
import CourseFilters from "./CourseFilters.jsx";

const normalize = (value) => String(value || "").trim().toLowerCase();

export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const totalCertifications = courses.reduce((total, course) => {
    const certifications = Array.isArray(course.certifications) ? course.certifications : [];
    return total + certifications.length;
  }, 0);

  useEffect(() => {
    document.title = "BoV | Certification Roadmaps";
  }, []);

  const filteredCourses = useMemo(() => {
    const query = normalize(searchQuery);

    return sortedCourses().filter((course) => {
      // FDE is a Career course and is also flagged as Featured. The Featured filter
      // uses only isFeatured so it stays independent from category labels.
      const matchesCategory =
        activeCategory === "All" ||
        (activeCategory === "Featured" && course.isFeatured === true) ||
        normalize(course.category) === normalize(activeCategory);

      const searchableText = [
        courseTitle(course),
        course.title,
        course.category,
        course.featuredLabel || "",
        course.summary,
        ...(course.topicsCovered || []),
        ...(course.certifications || []).map((certification) => certification.name)
      ].join(" ").toLowerCase();

      const matchesSearch = !query || searchableText.includes(query);

      return matchesCategory && matchesSearch;
    });
  }, [searchQuery, activeCategory]);

  const showAllCourses = () => {
    setActiveCategory("All");
    setSearchQuery("");
  };

  return (
    <main>
      <section className="hero reveal">
        <div className="hero-copy">
          <span className="eyebrow">Brainovision Certification Roadmaps</span>
          <h1>Build a certification path around the role you want.</h1>
          <p>Explore practical roadmaps across FDE, AI, full stack, cloud, analytics, business, productivity, and career growth with expert support when you need it.</p>
          <div className="hero-actions">
            <a className="button primary" href="#courses">Explore Courses</a>
            <a className="button secondary" href={getWhatsappUrl()} target="_blank" rel="noopener">Hire an Expert</a>
          </div>
        </div>
        <aside className="hero-panel" aria-label="Certification roadmap summary">
          <div>
            <h2>Flagship roadmap</h2>
            <strong>FDE</strong>
            <span>Forward Deployed Engineers first</span>
          </div>
          <div>
            <h2>Listed certifications</h2>
            <strong>{totalCertifications}</strong>
            <span>Across the course library</span>
          </div>
          <div>
            <h2>Course categories</h2>
            <strong>4</strong>
            <span>Technology, Business, Productivity, Career</span>
          </div>
        </aside>
      </section>

      <section className="section" id="courses">
        <div className="section-heading directory-tools reveal">
          <div>
            <span className="eyebrow">Course directory</span>
            <h2>Choose your certification roadmap</h2>
          </div>
          <label className="search-box">
            <span className="sr-only">Search courses</span>
            <input
              type="search"
              placeholder="Search courses, certifications, or topics"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
            />
          </label>
        </div>

        <CourseFilters activeFilter={activeCategory} onFilterChange={setActiveCategory} />

        {filteredCourses.length ? (
          <div className={`course-grid${filteredCourses.length === 1 ? " is-single" : ""}`}>
            {filteredCourses.map((course, index) => (
              course.isFeatured
                ? <FeaturedCourseCard key={course.slug} course={course} index={index} />
                : <CourseCard key={course.slug} course={course} index={index} />
            ))}
          </div>
        ) : (
          <div className="empty-state reveal" role="status">
            <h3>No courses found</h3>
            <p>Try clearing the search or selecting another category.</p>
            <button className="button small" type="button" onClick={showAllCourses}>Show all courses</button>
          </div>
        )}
      </section>

      <section className="section trust-section reveal">
        <div className="section-heading compact">
          <div>
            <span className="eyebrow">Why this helps</span>
            <h2>Designed for practical certification decisions</h2>
          </div>
        </div>
        <div className="trust-grid">
          <article className="trust-card">
            <span className="trust-icon">01</span>
            <h3>Role-first guidance</h3>
            <p>FDE is handled as a cross-functional role roadmap instead of a single fake certification.</p>
          </article>
          <article className="trust-card">
            <span className="trust-icon">02</span>
            <h3>Project context</h3>
            <p>Each track connects learning topics with portfolio projects and practical outcomes.</p>
          </article>
          <article className="trust-card">
            <span className="trust-icon">03</span>
            <h3>Expert support</h3>
            <p>Every CTA opens WhatsApp with the relevant course context for guided preparation help.</p>
          </article>
        </div>
      </section>
    </main>
  );
}
