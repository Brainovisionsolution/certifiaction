import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { getWhatsappUrl } from "../utils/whatsapp.js";

const logoUrl = "https://brainovision.in/logos/bovyellow.png";

export default function Navbar() {
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const onCoursePage = location.pathname.startsWith("/course") || location.pathname === "/course.html";
  const onCertificationsPage = location.pathname === "/certifications" || location.pathname === "/certifications.html";

  useEffect(() => {
    const updateHeaderState = () => setScrolled(window.scrollY > 12);
    updateHeaderState();
    window.addEventListener("scroll", updateHeaderState, { passive: true });
    return () => window.removeEventListener("scroll", updateHeaderState);
  }, []);

  return (
    <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
      <Link className="brand" to="/" aria-label="Brainovision certification roadmaps home">
        <img className="brand-logo" src={logoUrl} alt="Brainovision Solutions India Pvt Ltd" />
        <span className="brand-text">Certification Roadmaps</span>
      </Link>
      <nav className="top-nav" aria-label="Primary navigation">
        <Link className={!onCoursePage && location.pathname === "/" ? "is-active" : ""} to="/">Home</Link>
        <Link className={onCoursePage || location.hash === "#courses" ? "is-active" : ""} to="/#courses">Courses</Link>
        <Link className={onCertificationsPage ? "is-active" : ""} to="/certifications">Certifications</Link>
        <a className="nav-cta" href={getWhatsappUrl()} target="_blank" rel="noopener">Hire an Expert</a>
      </nav>
    </header>
  );
}
