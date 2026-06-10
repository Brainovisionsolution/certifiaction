import { useEffect, useId, useRef, useState } from "react";

function ListBlock({ items }) {
  const safeItems = Array.isArray(items) ? items : [];

  if (!safeItems.length) {
    return <p className="muted">Details not provided in the source data.</p>;
  }

  return (
    <ul>
      {safeItems.map((item, index) => (
        <li key={`${item}-${index}`}>{item}</li>
      ))}
    </ul>
  );
}

export default function CertificationAccordion({ certifications, courseSlug }) {
  const safeCertifications = Array.isArray(certifications) ? certifications : [];
  const [openIndex, setOpenIndex] = useState(0);
  const rootId = useId();
  const triggerRefs = useRef([]);

  useEffect(() => {
    setOpenIndex(safeCertifications.length ? 0 : null);
    triggerRefs.current = [];
  }, [courseSlug, safeCertifications.length]);

  const handleKeyDown = (event, index) => {
    if (
      !safeCertifications.length ||
      (event.key !== "ArrowDown" && event.key !== "ArrowUp")
    ) {
      return;
    }

    const direction = event.key === "ArrowDown" ? 1 : -1;
    const nextIndex =
      (index + direction + safeCertifications.length) %
      safeCertifications.length;

    event.preventDefault();
    triggerRefs.current[nextIndex]?.focus();
  };

  if (!safeCertifications.length) return null;

  return (
    <div className="accordion-list">
      {safeCertifications.map((certification, index) => {
        const isOpen = openIndex === index;
        const panelId = `${rootId}-panel-${index}`;
        const triggerId = `${rootId}-trigger-${index}`;

        return (
          <article
            className={`accordion-card${isOpen ? " is-open" : ""}`}
            key={`${courseSlug || "course"}-${certification.name || index}`}
          >
            <button
              id={triggerId}
              className="accordion-trigger"
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              ref={(node) => {
                triggerRefs.current[index] = node;
              }}
              onClick={() =>
                setOpenIndex((current) => (current === index ? null : index))
              }
              onKeyDown={(event) => handleKeyDown(event, index)}
            >
              <span>
                <strong>{certification.name || "Certification"}</strong>
                <em>{certification.provider || "Provider not specified"}</em>
              </span>
              <span className="accordion-icon" aria-hidden="true" />
            </button>

            {isOpen && (
              <div
                className="accordion-panel"
                id={panelId}
                role="region"
                aria-labelledby={triggerId}
              >
                <div className="accordion-panel-inner">
                  <div className="cert-meta">
                    <span>
                      Preparation:{" "}
                      {certification.preparationTime || "Not specified"}
                    </span>

                    {certification.url ? (
                      <a
                        className="text-link"
                        href={certification.url}
                        target="_blank"
                        rel="noopener"
                      >
                        Open platform
                      </a>
                    ) : (
                      <span>Platform link not provided in the source data.</span>
                    )}
                  </div>

                  <div className="detail-grid">
                    <section>
                      <h3>How to apply</h3>
                      <ListBlock items={certification.process} />
                    </section>

                    <section>
                      <h3>Knowledge required</h3>
                      <ListBlock items={certification.knowledgeRequired} />
                    </section>
                  </div>
                </div>
              </div>
            )}
          </article>
        );
      })}
    </div>
  );
}