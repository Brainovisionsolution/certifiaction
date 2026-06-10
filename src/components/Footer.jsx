import { useLocation } from "react-router-dom";
import { getCourseBySlug, courseTitle } from "../utils/courseHelpers.js";
import { getWhatsappUrl } from "../utils/whatsapp.js";

const logoUrl = "https://brainovision.in/logos/bovyellow.png";

export default function Footer() {
  const location = useLocation();
  const courseSlug = location.pathname.startsWith("/course/") ? decodeURIComponent(location.pathname.split("/course/")[1] || "") : "";
  const course = courseSlug ? getCourseBySlug(courseSlug) : null;
  const courseName = course ? courseTitle(course) : "";

  return (
    <footer className="site-footer reveal">
      <div className="footer-brand">
        <img className="footer-logo" src={logoUrl} alt="Brainovision Solutions India Pvt Ltd" />
        <span>Brainovision Solutions India PVT LTD</span>
      </div>
      <div>
        <strong>Want a guided preparation plan?</strong>
        <p>Use the expert CTA with this course name included in the WhatsApp message.</p>
        <small>© Brainovision Solutions India Pvt Ltd. All rights reserved.</small>
      </div>
      <a className="button primary" href={getWhatsappUrl(courseName)} target="_blank" rel="noopener">Hire an Expert</a>
    </footer>
  );
}
