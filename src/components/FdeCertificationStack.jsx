import { Link } from "react-router-dom";
import { courseTitle, getCourseBySlug } from "../utils/courseHelpers.js";

const groups = [
  {
    title: "AI + GenAI Foundation",
    why: "FDEs increasingly implement AI-enabled tools and must understand AI concepts, LLMs, prompting, and responsible use.",
    courseSlug: "genai-agents-automation",
    certifications: ["Elements of AI", "Google - Introduction to Generative AI", "Google - Introduction to Large Language Models", "Microsoft - Generative AI Fundamentals", "IBM - AI Fundamentals"]
  },
  {
    title: "Full Stack + API Foundation",
    why: "FDE work often involves backend logic, APIs, databases, dashboards, and product integration with client systems.",
    courseSlug: "full-stack-web-development-apis",
    certifications: ["Elements of AI", "Google - Introduction to Generative AI", "Google - Introduction to Large Language Models", "Microsoft - Generative AI Fundamentals", "IBM - AI Fundamentals"]
  },
  {
    title: "Cloud + DevOps Foundation",
    why: "Deployment ownership requires cloud basics, Linux, GitHub workflows, DevOps fundamentals, and platform confidence.",
    courseSlug: "cloud-devops",
    certifications: ["Microsoft Azure Fundamentals Learning Path", "Google Cloud Computing Foundations", "IBM DevOps Fundamentals", "Linux Foundation Introduction to Linux", "GitHub Foundations Learning Path"]
  },
  {
    title: "Data + Analytics Foundation",
    why: "FDEs frequently translate client data into dashboards, reporting flows, and operational insights.",
    courseSlug: "data-analytics-power-bi",
    certifications: ["Microsoft Power BI Data Analyst Learning Path", "Google Data Analytics Professional Certificate (Free Audit)", "SQL Certification Courses", "Accenture Data Analytics Virtual Internship"]
  },
  {
    title: "Communication + Client Delivery Foundation",
    why: "A strong FDE must gather requirements, present tradeoffs, manage stakeholders, and communicate clearly with customer teams.",
    courseSlug: "career-communication",
    certifications: ["Simplilearn - Introduction to Business Communication", "Great Learning - Effective Communication", "Great Learning - Communication Management", "Alison - Communication Essentials", "Alison - Upgrade Your Communication Skills for Career and Life Success"]
  }
];

export default function FdeCertificationStack() {
  return (
    <section className="fde-stack-section reveal">
      <div className="section-heading compact">
        <div>
          <span className="eyebrow">Skill-aligned certifications</span>
          <h2>Recommended Certification Stack for FDE</h2>
          <p className="section-note">FDE is a role-based roadmap. The PDF describes the required technical and business skills, so this page recommends a cross-functional certification stack from the existing course library instead of pretending there is one single FDE certification.</p>
        </div>
      </div>
      <div className="fde-stack-grid">
        {groups.map((group, index) => {
          const relatedCourse = getCourseBySlug(group.courseSlug);
          return (
            <article className="fde-stack-card reveal" style={{ "--delay": `${Math.min(index * 45, 240)}ms` }} key={group.title}>
              <div>
                <span className="stack-label">Recommended stack</span>
                <h3>{group.title}</h3>
                <p>{group.why}</p>
              </div>
              <ul>
                {group.certifications.map((certification) => (
                  <li key={certification}><span>Supporting certification</span>{certification}</li>
                ))}
              </ul>
              <Link className="button small" to={`/course/${group.courseSlug}`}>Open {relatedCourse ? courseTitle(relatedCourse) : "related course"}</Link>
            </article>
          );
        })}
      </div>
    </section>
  );
}
