import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import Layout from "./components/Layout.jsx";
import HomePage from "./components/HomePage.jsx";
import CoursePage from "./components/CoursePage.jsx";
import CertificationsPage from "./components/CertificationsPage.jsx";

function LegacyCourseRedirect() {
  const location = useLocation();
  const slug = new URLSearchParams(location.search).get("course");
  return <Navigate to={slug ? `/course/${slug}` : "/"} replace />;
}

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="/certifications" element={<CertificationsPage />} />
        <Route path="/certifications.html" element={<Navigate to="/certifications" replace />} />
        <Route path="/course/:slug" element={<CoursePage />} />
        <Route path="/course.html" element={<LegacyCourseRedirect />} />
        <Route path="*" element={<CoursePage />} />
      </Route>
    </Routes>
  );
}
