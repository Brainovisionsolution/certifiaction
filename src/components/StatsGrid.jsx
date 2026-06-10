import { statMeterValue } from "../utils/courseHelpers.js";

export default function StatsGrid({ course }) {
  const stats = Array.isArray(course.stats) ? course.stats : [];
  if (!stats.length) return null;

  return (
    <section className="insight-section stats-section reveal">
      <div className="section-heading compact">
        <div>
          <span className="eyebrow">Indicative stats</span>
          <h2>Path usefulness signals</h2>
        </div>
      </div>
      <div className="stats-grid">
        {stats.map((stat, index) => (
          <article className="stat-card reveal" style={{ "--delay": `${Math.min(index * 45, 240)}ms` }} key={`${stat.label}-${index}`}>
            <div className="stat-top">
              <span>{stat.label || "Signal"}</span>
              <strong>{stat.value || "Not specified"}{stat.unit || ""}</strong>
            </div>
            <div className="stat-meter" aria-hidden="true"><span style={{ width: `${statMeterValue(stat)}%` }} /></div>
            <p>{stat.context || "Details not provided in the source data."}</p>
            {stat.sourceUrl ? (
              <a className="source-link" href={stat.sourceUrl} target="_blank" rel="noopener">Source: {stat.sourceName || "Source"}</a>
            ) : (
              <span className="source-link is-static">Source: {stat.sourceName || "Source not specified"}</span>
            )}
          </article>
        ))}
      </div>
      <p className="stats-disclaimer">Stats are indicative and based on publicly available career/skill outlook sources. Actual outcomes depend on market, location, experience, and execution.</p>
    </section>
  );
}
