import { courses } from "../data/courses.js";

export function courseTitle(course) {
  return course.displayTitle || course.title;
}

export function certificationCountLabel(course) {
  const certifications = Array.isArray(course.certifications) ? course.certifications : [];
  if (!certifications.length) return course.roadmapType || "Guidance roadmap";
  return `${certifications.length} certification${certifications.length === 1 ? "" : "s"}`;
}

export function categoryIcon(category) {
  return {
    Technology: "T",
    Business: "B",
    Productivity: "P",
    Career: "C"
  }[category] || "R";
}

export function sortedCourses() {
  return [...courses].sort((a, b) => {
    const aRank = a.isFeatured ? a.featuredRank || 1 : 99;
    const bRank = b.isFeatured ? b.featuredRank || 1 : 99;
    if (aRank !== bRank) return aRank - bRank;
    return courses.indexOf(a) - courses.indexOf(b);
  });
}

export function statMeterValue(stat) {
  const numeric = Number(String(stat.value).replace(/[^0-9.]/g, ""));
  if (!Number.isFinite(numeric)) return 64;
  if (stat.unit === "/100") return Math.min(numeric, 100);
  if (String(stat.value).includes("%")) return Math.min(numeric, 100);
  return Math.min(Math.max(numeric, 42), 92);
}

export function getCourseBySlug(slug) {
  return courses.find((course) => course.slug === slug);
}

export function getCertificationEntries() {
  return sortedCourses().flatMap((course) => {
    const certifications = Array.isArray(course.certifications) ? course.certifications : [];

    return certifications.map((certification, index) => ({
      ...certification,
      entryId: `${course.slug}-${index}-${certification.name || "certification"}`,
      courseSlug: course.slug,
      courseTitle: courseTitle(course),
      courseCategory: course.category || "Roadmap"
    }));
  });
}

export function getComparisonCourses(course) {
  const compareCategory = course.compareCategory || course.category;
  const fdeRelatedSlugs = [
    "genai-agents-automation",
    "full-stack-web-development-apis",
    "cloud-devops",
    "career-communication"
  ];

  const preferred = course.slug === "forward-deployed-engineers-fdes"
    ? fdeRelatedSlugs.map(getCourseBySlug).filter(Boolean)
    : sortedCourses()
      .filter((item) => item.slug !== course.slug && (item.compareCategory || item.category) === compareCategory)
      .slice(0, 4);

  const fallback = sortedCourses()
    .filter((item) => item.slug !== course.slug && !preferred.some((match) => match.slug === item.slug))
    .slice(0, Math.max(0, 4 - preferred.length));

  return [...preferred, ...fallback].slice(0, 4);
}
