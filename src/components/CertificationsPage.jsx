import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { categoryIcon, getCertificationEntries } from "../utils/courseHelpers.js";
import { getWhatsappUrl } from "../utils/whatsapp.js";

const allProviders = "All providers";
const fallbackProvider = "Provider not specified";

const normalize = (value) => String(value || "").trim().toLowerCase();

function PreviewList({ title, items, limit = 3 }) {
  const safeItems = Array.isArray(items) ? items : [];
  const visibleItems = safeItems.slice(0, limit);
  const hiddenCount = Math.max(safeItems.length - visibleItems.length, 0);

  return (
    <section>
      <h3>{title}</h3>
      {visibleItems.length ? (
        <ul>
          {visibleItems.map((item, index) => (
            <li key={`${title}-${item}-${index}`}>{item}</li>
          ))}
          {hiddenCount > 0 && <li className="muted">+{hiddenCount} more in the course roadmap</li>}
        </ul>
      ) : (
        <p className="muted">Details not provided in the source data.</p>
      )}
    </section>
  );
}

function CertificationCard({ entry }) {
  const category = entry.courseCategory || "Roadmap";
  const provider = entry.provider || fallbackProvider;
  const title = entry.name || "Certification";

  return (
    <article className="certification-card">
      <div className="certification-card-top">
        <span className={`badge badge-${category.toLowerCase()}`}>
          <span className="badge-icon" aria-hidden="true">{categoryIcon(category)}</span>{category}
        </span>
        <span className="count">{entry.preparationTime || "Time not specified"}</span>
      </div>

      <div className="certification-title-stack">
        <h3>{title}</h3>
        <p>{provider}</p>
      </div>

      <Link className="certification-course-link" to={`/course/${entry.courseSlug}`}>
        {entry.courseTitle}
      </Link>

      <div className="certification-preview-grid">
        <PreviewList title="How to apply" items={entry.process} />
        <PreviewList title="Knowledge required" items={entry.knowledgeRequired} />
      </div>

      <div className="certification-card-actions">
        {entry.url ? (
          <a className="text-link" href={entry.url} target="_blank" rel="noopener">Open platform</a>
        ) : (
          <span className="muted">Platform link not provided.</span>
        )}
        <a className="button small" href={getWhatsappUrl(`${entry.courseTitle} - ${title}`)} target="_blank" rel="noopener">
          Hire Expert
        </a>
      </div>
    </article>
  );
}

export default function CertificationsPage() {
  const entries = useMemo(() => getCertificationEntries(), []);
  const [searchQuery, setSearchQuery] = useState("");
  const [providerFilter, setProviderFilter] = useState(allProviders);

  useEffect(() => {
    document.title = "BoV | All Certifications";
  }, []);

  const providerOptions = useMemo(() => {
    return [allProviders, ...new Set(entries.map((entry) => entry.provider || fallbackProvider))]
      .sort((a, b) => (a === allProviders ? -1 : b === allProviders ? 1 : a.localeCompare(b)));
  }, [entries]);

  const filteredEntries = useMemo(() => {
    const query = normalize(searchQuery);
    const activeProvider = normalize(providerFilter);

    return entries.filter((entry) => {
      const provider = entry.provider || fallbackProvider;
      const matchesProvider = providerFilter === allProviders || normalize(provider) === activeProvider;
      const searchableText = [
        entry.name,
        provider,
        entry.courseTitle,
        entry.courseCategory,
        entry.preparationTime,
        ...(entry.process || []),
        ...(entry.knowledgeRequired || [])
      ].join(" ").toLowerCase();

      return matchesProvider && (!query || searchableText.includes(query));
    });
  }, [entries, providerFilter, searchQuery]);

  const hasActiveFilters = searchQuery.trim() || providerFilter !== allProviders;
  const clearFilters = () => {
    setSearchQuery("");
    setProviderFilter(allProviders);
  };

  return (
    <main className="certifications-root">
      <section className="course-hero certifications-hero reveal">
        <div className="course-hero-inner">
          <div className="course-hero-copy">
            <Link className="back-link" to="/"><span aria-hidden="true">&larr;</span> Back to Home</Link>
            <div className="course-title-stack">
              <span className="eyebrow">Certification directory</span>
              <h1>All Certifications</h1>
              <p>Browse every certification entry from the roadmap library in one place, without opening each course first.</p>
            </div>
          </div>

          <div className="course-hero-action certifications-hero-action">
            <span>Certification entries</span>
            <strong>{entries.length}</strong>
            <a className="button primary" href={getWhatsappUrl("All Certifications")} target="_blank" rel="noopener">
              Hire an Expert
            </a>
          </div>
        </div>
      </section>

      <section className="section certifications-directory" aria-labelledby="certifications-directory-title">
        <div className="section-heading directory-tools reveal">
          <div>
            <span className="eyebrow">Separate listing</span>
            <h2 id="certifications-directory-title">Find a certification directly</h2>
            <p className="section-note">Each card is a single certification entry from a course roadmap, with the originating course linked for full context.</p>
          </div>

          <div className="certification-controls">
            <label className="search-box">
              <span className="sr-only">Search certifications</span>
              <input
                type="search"
                placeholder="Search certifications, providers, or skills"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
              />
            </label>

            <label className="select-box">
              <span className="sr-only">Filter by provider</span>
              <select value={providerFilter} onChange={(event) => setProviderFilter(event.target.value)}>
                {providerOptions.map((provider) => (
                  <option key={provider} value={provider}>{provider}</option>
                ))}
              </select>
            </label>
          </div>
        </div>

        <div className="certification-result-bar reveal">
          <span>{filteredEntries.length} of {entries.length} certification entries</span>
          {hasActiveFilters && (
            <button className="filter-chip" type="button" onClick={clearFilters}>Clear filters</button>
          )}
        </div>

        {filteredEntries.length ? (
          <div className="certification-grid">
            {filteredEntries.map((entry) => (
              <CertificationCard key={entry.entryId} entry={entry} />
            ))}
          </div>
        ) : (
          <div className="empty-state reveal" role="status">
            <h3>No certifications found</h3>
            <p>Try clearing the search or selecting another provider.</p>
            <button className="button small" type="button" onClick={clearFilters}>Show all certifications</button>
          </div>
        )}
      </section>
    </main>
  );
}
