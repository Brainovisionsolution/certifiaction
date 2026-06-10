const WHATSAPP_NUMBER = "919502444362";

function createWhatsAppUrl(courseName = "") {
  const base = courseName
    ? `Hi, I need help with certification guidance for ${courseName}.`
    : "Hi, I need help with certification guidance.";
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(base)}`;
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function listMarkup(items) {
  if (!items || !items.length) return "<p class=\"muted\">Not specified in the PDF.</p>";
  return `<ul>${items.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>`;
}

function updateWhatsAppLinks(courseName = "") {
  document.querySelectorAll("[data-whatsapp-link]").forEach((link) => {
    link.href = createWhatsAppUrl(courseName);
    link.target = "_blank";
    link.rel = "noopener";
  });
}

function certificationCountLabel(course) {
  if (!course.certifications.length) return course.roadmapType || "Guidance roadmap";
  return `${course.certifications.length} certification${course.certifications.length === 1 ? "" : "s"}`;
}

function courseTitle(course) {
  return course.displayTitle || course.title;
}

function categoryIcon(category) {
  return {
    Technology: "T",
    Business: "B",
    Productivity: "P",
    Career: "C"
  }[category] || "R";
}

function courseSectionLabel(course) {
  return course.certifications.length ? `${course.certifications.length} listed` : "Guidance roadmap";
}

function courseSectionTitle(course) {
  return course.certifications.length ? "Certifications" : "Roadmap";
}

function sortedCourses() {
  return [...courses].sort((a, b) => {
    const aRank = a.isFeatured ? a.featuredRank || 1 : 99;
    const bRank = b.isFeatured ? b.featuredRank || 1 : 99;
    if (aRank !== bRank) return aRank - bRank;
    return courses.indexOf(a) - courses.indexOf(b);
  });
}

function statMeterValue(stat) {
  const numeric = Number(String(stat.value).replace(/[^0-9.]/g, ""));
  if (!Number.isFinite(numeric)) return 64;
  if (stat.unit === "/100") return Math.min(numeric, 100);
  if (String(stat.value).includes("%")) return Math.min(numeric, 100);
  return Math.min(Math.max(numeric, 42), 92);
}

function renderStats(course) {
  if (!course.stats || !course.stats.length) return "";
  return `
    <section class="insight-section stats-section reveal">
      <div class="section-heading compact">
        <div>
          <span class="eyebrow">Indicative stats</span>
          <h2>Path usefulness signals</h2>
        </div>
      </div>
      <div class="stats-grid">
        ${course.stats.map((stat, index) => `
          <article class="stat-card reveal" style="--delay: ${Math.min(index * 45, 240)}ms">
            <div class="stat-top">
              <span>${escapeHtml(stat.label)}</span>
              <strong>${escapeHtml(stat.value)}${escapeHtml(stat.unit || "")}</strong>
            </div>
            <div class="stat-meter" aria-hidden="true"><span style="width: ${statMeterValue(stat)}%"></span></div>
            <p>${escapeHtml(stat.context)}</p>
            ${stat.sourceUrl ? `<a class="source-link" href="${escapeHtml(stat.sourceUrl)}" target="_blank" rel="noopener">Source: ${escapeHtml(stat.sourceName)}</a>` : `<span class="source-link is-static">Source: ${escapeHtml(stat.sourceName)}</span>`}
          </article>
        `).join("")}
      </div>
      <p class="stats-disclaimer">Stats are indicative and based on publicly available career/skill outlook sources. Actual outcomes depend on market, location, experience, and execution.</p>
    </section>
  `;
}

function renderTopics(course) {
  if (!course.topicsCovered || !course.topicsCovered.length) return "";
  return `
    <section class="insight-section topics-section reveal">
      <div class="section-heading compact">
        <div>
          <span class="eyebrow">Learning scope</span>
          <h2>Topics covered</h2>
        </div>
      </div>
      <div class="topic-grid">
        ${course.topicsCovered.map((topic) => `<span class="topic-chip">${escapeHtml(topic)}</span>`).join("")}
      </div>
    </section>
  `;
}

function renderProjects(course) {
  if (!course.projectTypes || !course.projectTypes.length) return "";
  return `
    <section class="insight-section projects-section reveal">
      <div class="section-heading compact">
        <div>
          <span class="eyebrow">Practical work</span>
          <h2>Project types you can build</h2>
        </div>
        <a class="button secondary" data-whatsapp-link href="#">Need help building this?</a>
      </div>
      <div class="project-grid">
        ${course.projectTypes.map((item, index) => `
          <article class="project-card reveal" style="--delay: ${Math.min(index * 45, 240)}ms">
            <h3>${escapeHtml(item.title)}</h3>
            <p>${escapeHtml(item.outcome)}</p>
            <div class="tag-row">${item.tags.map((tag) => `<span>${escapeHtml(tag)}</span>`).join("")}</div>
          </article>
        `).join("")}
      </div>
    </section>
  `;
}

function renderComparison(course) {
  const compareCategory = course.compareCategory || course.category;
  const fdeRelatedSlugs = [
    "genai-agents-automation",
    "full-stack-web-development-apis",
    "cloud-devops",
    "career-communication"
  ];
  const preferred = course.slug === "forward-deployed-engineers-fdes"
    ? fdeRelatedSlugs.map((slug) => courses.find((item) => item.slug === slug)).filter(Boolean)
    : sortedCourses()
      .filter((item) => item.slug !== course.slug && (item.compareCategory || item.category) === compareCategory)
      .slice(0, 4);
  const fallback = sortedCourses()
    .filter((item) => item.slug !== course.slug && !preferred.some((match) => match.slug === item.slug))
    .slice(0, Math.max(0, 4 - preferred.length));
  const similar = [...preferred, ...fallback].slice(0, 4);

  if (!similar.length) return "";

  return `
    <section class="insight-section compare-section reveal">
      <div class="section-heading compact">
        <div>
          <span class="eyebrow">Compare options</span>
          <h2>Compare with similar courses</h2>
          ${course.slug === "forward-deployed-engineers-fdes" ? `<p class="section-note">FDE combines engineering, deployment, customer communication, and solution ownership, so it overlaps with these tracks.</p>` : ""}
        </div>
      </div>
      <div class="compare-grid">
        ${similar.map((item) => `
          <article class="compare-card">
            <div>
              <span class="badge badge-${escapeHtml(item.category.toLowerCase())}"><span class="badge-icon" aria-hidden="true">${escapeHtml(categoryIcon(item.category))}</span>${escapeHtml(item.category)}</span>
              <h3>${escapeHtml(courseTitle(item))}</h3>
            </div>
            <dl>
              <div><dt>Difficulty</dt><dd><span class="compare-chip">${escapeHtml(item.comparison?.difficulty || "Not specified")}</span></dd></div>
              <div><dt>Estimated time</dt><dd>${escapeHtml(item.comparison?.estimatedTime || "Not specified")}</dd></div>
              <div><dt>Career relevance</dt><dd><span class="compare-chip">${escapeHtml(item.comparison?.careerRelevance || "Not specified")}</span></dd></div>
              <div><dt>Best suited for</dt><dd>${escapeHtml(item.comparison?.bestFor || "Not specified")}</dd></div>
              <div><dt>Project intensity</dt><dd><span class="compare-chip">${escapeHtml(item.comparison?.projectIntensity || "Not specified")}</span></dd></div>
              <div><dt>Track type</dt><dd>${escapeHtml(certificationCountLabel(item))}</dd></div>
            </dl>
            <a class="button small" href="course.html?course=${encodeURIComponent(item.slug)}">View Course</a>
          </article>
        `).join("")}
      </div>
    </section>
  `;
}

function fdeRecommendedStack() {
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

  return `
    <section class="fde-stack-section reveal">
      <div class="section-heading compact">
        <div>
          <span class="eyebrow">Skill-aligned certifications</span>
          <h2>Recommended Certification Stack for FDE</h2>
          <p class="section-note">FDE is a role-based roadmap. The PDF describes the required technical and business skills, so this page recommends a cross-functional certification stack from the existing course library instead of pretending there is one single FDE certification.</p>
        </div>
      </div>
      <div class="fde-stack-grid">
        ${groups.map((group, index) => {
          const relatedCourse = courses.find((course) => course.slug === group.courseSlug);
          return `
            <article class="fde-stack-card reveal" style="--delay: ${Math.min(index * 45, 240)}ms">
              <div>
                <span class="stack-label">Recommended stack</span>
                <h3>${escapeHtml(group.title)}</h3>
                <p>${escapeHtml(group.why)}</p>
              </div>
              <ul>
                ${group.certifications.map((certification) => `<li><span>Supporting certification</span>${escapeHtml(certification)}</li>`).join("")}
              </ul>
              <a class="button small" href="course.html?course=${encodeURIComponent(group.courseSlug)}">Open ${escapeHtml(relatedCourse ? courseTitle(relatedCourse) : "related course")}</a>
            </article>
          `;
        }).join("")}
      </div>
    </section>
  `;
}

function applyRevealAnimations() {
  const revealItems = document.querySelectorAll(".reveal");

  if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    revealItems.forEach((item) => item.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver((entries, activeObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        activeObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });

  revealItems.forEach((item) => observer.observe(item));
}

function setupHeaderScroll() {
  const header = document.querySelector(".site-header");
  if (!header) return;

  function updateHeaderState() {
    header.classList.toggle("is-scrolled", window.scrollY > 12);
  }

  updateHeaderState();
  window.addEventListener("scroll", updateHeaderState, { passive: true });
}

function renderHome() {
  const grid = document.querySelector("#courseGrid");
  const search = document.querySelector("#courseSearch");
  const emptyState = document.querySelector("#emptyState");
  const totalCertifications = document.querySelector("#totalCertifications");
  const filterButtons = document.querySelectorAll("[data-filter]");
  let activeFilter = "All";

  totalCertifications.textContent = courses.reduce((total, course) => total + course.certifications.length, 0);

  function renderCards(query = "") {
    const normalized = query.trim().toLowerCase();
    const filtered = sortedCourses().filter((course) => {
      const haystack = [
        courseTitle(course),
        course.title,
        course.category,
        course.featuredLabel || "",
        course.summary,
        ...(course.topicsCovered || []),
        ...course.certifications.map((certification) => certification.name)
      ].join(" ").toLowerCase();
      const matchesSearch = haystack.includes(normalized);
      const matchesFilter =
        activeFilter === "All" ||
        (activeFilter === "Featured" && course.isFeatured) ||
        course.category === activeFilter;
      return matchesSearch && matchesFilter;
    });

    grid.innerHTML = filtered.map((course, index) => {
      const buttonLabel = course.certifications.length ? "View Certifications" : (course.isFeatured ? "Explore Flagship Roadmap" : "View Roadmap");
      return `
      <article class="course-card reveal ${course.isFeatured ? "featured-card" : ""}" data-category="${escapeHtml(course.category)}" style="--delay: ${Math.min(index * 45, 360)}ms">
        <a class="card-link" href="course.html?course=${encodeURIComponent(course.slug)}" aria-label="${escapeHtml(buttonLabel)} for ${escapeHtml(courseTitle(course))}"></a>
        ${course.isFeatured ? `<div class="featured-ribbon"><span aria-hidden="true">♛</span>${escapeHtml(course.featuredLabel || "Featured")}</div>` : ""}
        <div class="card-top">
          <span class="badge badge-${escapeHtml(course.category.toLowerCase())}"><span class="badge-icon" aria-hidden="true">${escapeHtml(categoryIcon(course.category))}</span>${escapeHtml(course.category)}</span>
          <span class="count">${escapeHtml(certificationCountLabel(course))}</span>
        </div>
        <h3>${escapeHtml(courseTitle(course))}</h3>
        <p>${escapeHtml(course.summary)}</p>
        <a class="button small" href="course.html?course=${encodeURIComponent(course.slug)}">${escapeHtml(buttonLabel)}</a>
      </article>
    `;
    }).join("");

    emptyState.hidden = filtered.length > 0;
    applyRevealAnimations();
  }

  filterButtons.forEach((button) => {
    button.setAttribute("aria-pressed", String(button.classList.contains("is-active")));
    button.addEventListener("click", () => {
      activeFilter = button.dataset.filter;
      filterButtons.forEach((item) => {
        const isActive = item === button;
        item.classList.toggle("is-active", isActive);
        item.setAttribute("aria-pressed", String(isActive));
      });
      renderCards(search.value);
    });
  });

  search.addEventListener("input", (event) => renderCards(event.target.value));
  renderCards();
  updateWhatsAppLinks();
}

function renderCourse() {
  const root = document.querySelector("#courseRoot");
  const params = new URLSearchParams(window.location.search);
  const slug = params.get("course");
  const course = courses.find((item) => item.slug === slug);

  if (!course) {
    document.title = "Course Not Found";
    root.innerHTML = `
      <section class="not-found reveal">
        <span class="eyebrow">Course not found</span>
        <h1>We could not find that certification roadmap.</h1>
        <p>The course link may be incomplete or outdated. Return home and choose a course from the directory.</p>
        <a class="button primary" href="index.html">Back to Home</a>
      </section>
    `;
    updateWhatsAppLinks();
    applyRevealAnimations();
    return;
  }

  document.title = `${courseTitle(course)} Certifications`;
  updateWhatsAppLinks(course.title);

  const certifications = course.certifications.length
    ? course.certifications.map((certification, index) => `
      <article class="accordion-card reveal ${index === 0 ? "is-open" : ""}" style="--delay: ${Math.min(index * 45, 360)}ms">
        <button class="accordion-trigger" type="button" aria-expanded="${index === 0 ? "true" : "false"}" aria-controls="cert-panel-${index}">
          <span>
            <strong>${escapeHtml(certification.name)}</strong>
            <em>${escapeHtml(certification.provider)}</em>
          </span>
          <span class="accordion-icon" aria-hidden="true"></span>
        </button>
        <div class="accordion-panel" id="cert-panel-${index}" ${index === 0 ? "" : "hidden"}>
          <div class="cert-meta">
            <span>Preparation: ${escapeHtml(certification.preparationTime || "Not specified")}</span>
            ${certification.url ? `<a class="text-link" href="${escapeHtml(certification.url)}" target="_blank" rel="noopener">Open platform</a>` : "<span>Platform link: TODO in data file</span>"}
          </div>
          <div class="detail-grid">
            <section>
              <h3>How to apply</h3>
              ${listMarkup(certification.process)}
            </section>
            <section>
              <h3>Knowledge required</h3>
              ${listMarkup(certification.knowledgeRequired)}
            </section>
          </div>
        </div>
      </article>
    `).join("")
    : fdeRecommendedStack();

  root.innerHTML = `
    <section class="course-hero reveal">
      <div class="course-hero-inner">
        <div class="course-hero-copy">
          <a class="back-link" href="index.html"><span aria-hidden="true">&larr;</span> Back to Home</a>
          <div class="course-title-stack">
            <span class="badge badge-${escapeHtml(course.category.toLowerCase())}"><span class="badge-icon" aria-hidden="true">${escapeHtml(categoryIcon(course.category))}</span>${escapeHtml(course.category)}</span>
            ${course.isFeatured ? `<div class="featured-ribbon hero-ribbon"><span aria-hidden="true">♛</span>${escapeHtml(course.featuredLabel || "Featured")}</div>` : ""}
            <h1>${escapeHtml(courseTitle(course))}</h1>
            <p>${escapeHtml(course.overview)}</p>
            ${course.premiumHero ? `<p class="premium-hero-note">${escapeHtml(course.premiumHero)}</p>` : ""}
          </div>
        </div>
        <div class="course-hero-action">
          <span>Guided prep support</span>
          <a class="button primary" data-whatsapp-link href="#">Hire an Expert</a>
        </div>
      </div>
    </section>

    ${renderStats(course)}

    <section class="course-layout">
      <aside class="knowledge-panel reveal" style="--delay: 80ms">
        <h2>Basic knowledge required</h2>
        ${listMarkup(course.basicKnowledge)}
      </aside>
      <section class="certifications-panel reveal" style="--delay: 120ms">
        ${renderTopics(course)}
        ${renderProjects(course)}
        ${course.certifications.length ? `
          <div class="section-heading compact">
            <div>
              <span class="eyebrow">${escapeHtml(courseSectionLabel(course))}</span>
              <h2>${escapeHtml(courseSectionTitle(course))}</h2>
            </div>
          </div>
        ` : ""}
        ${certifications}
      </section>
    </section>

    ${renderComparison(course)}

    <section class="course-cta reveal">
      <div>
        <span class="eyebrow">Expert guidance</span>
        <h2>Need help choosing the right certification?</h2>
        <p>Talk to a Brainovision expert and get a guided preparation plan.</p>
      </div>
      <a class="button primary" data-whatsapp-link href="#">Hire an Expert</a>
    </section>
  `;

  root.querySelectorAll(".accordion-card.is-open .accordion-panel").forEach((panel) => {
    panel.style.maxHeight = `${panel.scrollHeight}px`;
  });

  root.querySelectorAll(".accordion-trigger").forEach((trigger) => {
    trigger.addEventListener("keydown", (event) => {
      if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
      const triggers = [...root.querySelectorAll(".accordion-trigger")];
      const currentIndex = triggers.indexOf(trigger);
      const direction = event.key === "ArrowDown" ? 1 : -1;
      const next = triggers[(currentIndex + direction + triggers.length) % triggers.length];
      event.preventDefault();
      next.focus();
    });

    trigger.addEventListener("click", () => {
      const expanded = trigger.getAttribute("aria-expanded") === "true";
      const panel = trigger.nextElementSibling;
      const card = trigger.closest(".accordion-card");
      trigger.setAttribute("aria-expanded", String(!expanded));

      if (expanded) {
        panel.style.maxHeight = `${panel.scrollHeight}px`;
        requestAnimationFrame(() => {
          panel.style.maxHeight = "0px";
          card.classList.remove("is-open");
        });
        panel.addEventListener("transitionend", function hidePanel(event) {
          if (event.propertyName === "max-height") {
            panel.hidden = true;
            panel.removeEventListener("transitionend", hidePanel);
          }
        });
      } else {
        panel.hidden = false;
        card.classList.add("is-open");
        panel.style.maxHeight = "0px";
        requestAnimationFrame(() => {
          panel.style.maxHeight = `${panel.scrollHeight}px`;
        });
      }
    });
  });

  updateWhatsAppLinks(course.title);
  applyRevealAnimations();
}

setupHeaderScroll();

if (document.body.dataset.page === "home") {
  renderHome();
}

if (document.body.dataset.page === "course") {
  renderCourse();
}
