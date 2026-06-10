import { getWhatsappUrl } from "../utils/whatsapp.js";
import { courseTitle } from "../utils/courseHelpers.js";

export default function ExpertCta({ course }) {
  return (
    <section className="course-cta reveal">
      <div>
        <span className="eyebrow">Expert guidance</span>
        <h2>Need help choosing the right certification?</h2>
        <p>Talk to a Brainovision expert and get a guided preparation plan.</p>
      </div>
      <a className="button primary" href={getWhatsappUrl(courseTitle(course))} target="_blank" rel="noopener">Hire an Expert</a>
    </section>
  );
}
