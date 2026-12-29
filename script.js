(function () {
  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  // ---------- Helpers ----------
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // Toast feedback
  let toastTimer = null;
  function showToast(msg) {
    const toast = $("#toast");
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
  }

  // Copy to clipboard buttons
  function bindCopyTriggers(root = document) {
    $$("[data-copy]", root).forEach((el) => {
      el.addEventListener("click", (e) => {
        e.stopPropagation();
        const text = el.getAttribute("data-copy");
        const label = el.getAttribute("data-copy-label") || "Copied!";
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(
            () => showToast(label),
            () => showToast(text)
          );
        } else {
          const input = document.createElement("input");
          input.value = text;
          document.body.appendChild(input);
          input.select();
          document.execCommand("copy");
          document.body.removeChild(input);
          showToast(label);
        }
      });
    });
  }

  // ---------- Custom SVG Previews for Featured Projects ----------
  function getProjectPreviewMarkup(project) {
    if (project.previewType === "image" && project.previewImage) {
      return `
        <img src="${escapeHtml(project.previewImage)}" alt="${escapeHtml(project.title)} preview" />
        <span class="project-ribbon">${escapeHtml(project.tag)}</span>
      `;
    }

    if (project.previewType === "doc-pipeline") {
      return `
        <div class="pipeline-art" style="background:linear-gradient(135deg,#eef4fb 0%,#dde9f7 100%);">
          <svg viewBox="0 0 380 140" width="100%" height="100%" aria-hidden="true">
            <!-- Stage 1: Document -->
            <rect x="16" y="28" width="76" height="88" rx="8" fill="#ffffff" stroke="#b9cde5" stroke-width="2" />
            <rect x="28" y="46" width="52" height="6" rx="3" fill="#11284b" opacity="0.8" />
            <rect x="28" y="60" width="44" height="5" rx="2.5" fill="#9fb4cc" />
            <rect x="28" y="72" width="50" height="5" rx="2.5" fill="#9fb4cc" />
            <rect x="28" y="84" width="38" height="5" rx="2.5" fill="#9fb4cc" />
            <text x="54" y="132" text-anchor="middle" font-size="10" font-weight="700" fill="#263f63">DOCX / Scan</text>

            <!-- Arrow 1 -->
            <path d="M99 72 L123 72" stroke="#3b82c4" stroke-width="2.5" stroke-linecap="round" />
            <path d="M117 66 L125 72 L117 78" stroke="#3b82c4" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round" />

            <!-- Stage 2: OCR + Gemini -->
            <rect x="131" y="34" width="118" height="76" rx="10" fill="#11284b" />
            <rect x="145" y="48" width="90" height="20" rx="5" fill="#3b82c4" />
            <text x="190" y="62" text-anchor="middle" font-size="9.5" font-weight="700" fill="#ffffff">PaddleOCR</text>
            <rect x="145" y="76" width="90" height="20" rx="5" fill="rgba(255,255,255,0.16)" />
            <text x="190" y="90" text-anchor="middle" font-size="9.5" font-weight="700" fill="#dbeafe">Gemini 2.5 Flash</text>
            <text x="190" y="132" text-anchor="middle" font-size="10" font-weight="700" fill="#263f63">2-Stage Pipeline</text>

            <!-- Arrow 2 -->
            <path d="M256 72 L280 72" stroke="#3b82c4" stroke-width="2.5" stroke-linecap="round" />
            <path d="M274 66 L282 72 L274 78" stroke="#3b82c4" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round" />

            <!-- Stage 3: JSON Output -->
            <rect x="288" y="28" width="76" height="88" rx="8" fill="#ffffff" stroke="#3b82c4" stroke-width="2" />
            <text x="300" y="51" font-size="10" font-weight="700" fill="#3b82c4">{</text>
            <rect x="306" y="58" width="44" height="5" rx="2.5" fill="#11284b" opacity="0.7" />
            <rect x="306" y="70" width="34" height="5" rx="2.5" fill="#3b82c4" opacity="0.85" />
            <rect x="306" y="82" width="42" height="5" rx="2.5" fill="#9fb4cc" />
            <text x="300" y="102" font-size="10" font-weight="700" fill="#3b82c4">}</text>
            <text x="326" y="132" text-anchor="middle" font-size="10" font-weight="700" fill="#263f63">JSON / CSV</text>
          </svg>
        </div>
        <span class="project-ribbon">${escapeHtml(project.tag)}</span>
      `;
    }

    if (project.previewType === "vision-iot") {
      return `
        <div class="vision-art" style="background:linear-gradient(135deg,#0f2647 0%,#1d4272 100%);">
          <svg viewBox="0 0 380 140" width="100%" height="100%" aria-hidden="true">
            <!-- Grid lines -->
            <g stroke="rgba(255,255,255,0.08)" stroke-width="1">
              <line x1="0" y1="35" x2="380" y2="35" />
              <line x1="0" y1="70" x2="380" y2="70" />
              <line x1="0" y1="105" x2="380" y2="105" />
              <line x1="95" y1="0" x2="95" y2="140" />
              <line x1="190" y1="0" x2="190" y2="140" />
              <line x1="285" y1="0" x2="285" y2="140" />
            </g>
            <!-- Ultrasound waves -->
            <g fill="none" stroke="#60a5fa" stroke-width="2" opacity="0.85">
              <path d="M98 54 A24 24 0 0 1 98 92" />
              <path d="M112 42 A40 40 0 0 1 112 104" opacity="0.6" />
              <path d="M126 30 A56 56 0 0 1 126 116" opacity="0.35" />
            </g>
            <!-- Sensor hub -->
            <circle cx="70" cy="73" r="22" fill="#3b82c4" />
            <circle cx="70" cy="73" r="10" fill="#dbeafe" />
            <text x="70" y="114" text-anchor="middle" font-size="9.5" font-weight="700" fill="#bfdbfe">RPi + Sonar</text>

            <!-- Detection bounding box -->
            <rect x="192" y="26" width="136" height="82" rx="6" fill="rgba(59,130,196,0.14)" stroke="#60a5fa" stroke-width="2" stroke-dasharray="6 4" />
            <rect x="192" y="12" width="96" height="17" rx="4" fill="#3b82c4" />
            <text x="240" y="24" text-anchor="middle" font-size="9" font-weight="700" fill="#fff">Obstacle · 86.2%</text>
            <circle cx="260" cy="67" r="18" fill="rgba(255,255,255,0.18)" stroke="#93c5fd" stroke-width="1.5" />
            <path d="M250 67 L270 67 M260 57 L260 77" stroke="#dbeafe" stroke-width="1.8" stroke-linecap="round" />
            <text x="260" y="126" text-anchor="middle" font-size="9.5" font-weight="700" fill="#bfdbfe">OpenCV + Voice Audio</text>
          </svg>
        </div>
        <span class="project-ribbon" style="background:#3b82c4;">${escapeHtml(project.tag)}</span>
      `;
    }

    return "";
  }

  // ---------- Render About Section ----------
  $("#aboutLead").textContent = data.profile.shortBio;
  $("#aboutParagraphs").innerHTML = data.profile.longBio
    .map((p) => `<p>${escapeHtml(p)}</p>`)
    .join("");
  $("#statsStack").innerHTML = data.profile.stats
    .map(
      (s) => `
      <div class="stat-sticker">
        <span class="stat-number">${escapeHtml(s.value)}</span>
        <span class="stat-label">${escapeHtml(s.label)}</span>
      </div>
    `
    )
    .join("");

  // ---------- Render Skills + Interactive Filter ----------
  const skillFiltersEl = $("#skillFilters");
  const skillsGridEl = $("#skillsGrid");
  const skillCategories = ["All", ...data.skills.map((s) => s.category)];

  function renderSkills(activeCategory = "All") {
    skillFiltersEl.innerHTML = skillCategories
      .map(
        (cat) => `
        <button
          type="button"
          role="tab"
          aria-selected="${cat === activeCategory}"
          class="filter-pill ${cat === activeCategory ? "active" : ""}"
          data-skill-cat="${escapeHtml(cat)}"
        >${escapeHtml(cat)}</button>
      `
      )
      .join("");

    const filtered =
      activeCategory === "All"
        ? data.skills
        : data.skills.filter((s) => s.category === activeCategory);

    skillsGridEl.innerHTML = filtered
      .map(
        (group) => `
        <article class="skill-card">
          <div class="skill-card-head">
            <h3>${escapeHtml(group.category)}</h3>
            <span class="skill-level-badge">${escapeHtml(group.level)}</span>
          </div>
          <p class="skill-summary">${escapeHtml(group.summary)}</p>
          <div class="tag-cloud">
            ${group.items.map((item) => `<span class="tag-chip">${escapeHtml(item)}</span>`).join("")}
          </div>
        </article>
      `
      )
      .join("");

    $$("[data-skill-cat]", skillFiltersEl).forEach((btn) => {
      btn.addEventListener("click", () => renderSkills(btn.getAttribute("data-skill-cat")));
    });
  }
  renderSkills("All");

  // ---------- Render Work Experience Timeline ----------
  const timelineEl = $("#experienceTimeline");
  timelineEl.innerHTML = data.experience
    .map(
      (exp, idx) => `
      <article class="timeline-item ${idx === 0 ? "open" : ""}" data-exp-id="${escapeHtml(exp.id)}">
        <button type="button" class="timeline-trigger" aria-expanded="${idx === 0}">
          <div class="timeline-meta-left">
            <span class="timeline-role">${escapeHtml(exp.role)}</span>
            <span class="timeline-company">${escapeHtml(exp.company)}</span>
          </div>
          <div class="timeline-meta-right">
            <span class="timeline-badge">${escapeHtml(exp.badge)}</span>
            <span class="timeline-period">${escapeHtml(exp.period)}</span>
            <span class="timeline-chevron" aria-hidden="true">+</span>
          </div>
        </button>
        <div class="timeline-body">
          <ul>
            ${exp.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join("")}
          </ul>
          <div class="tag-cloud">
            ${exp.tags.map((t) => `<span class="tag-chip">${escapeHtml(t)}</span>`).join("")}
          </div>
        </div>
      </article>
    `
    )
    .join("");

  $$(".timeline-trigger", timelineEl).forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = btn.closest(".timeline-item");
      const isOpen = item.classList.toggle("open");
      btn.setAttribute("aria-expanded", String(isOpen));
    });
  });

  // ---------- Render Featured Projects (EXACTLY 3 in front) ----------
  const allProjects = [...data.featuredProjects, ...data.moreProjects];
  const featuredGridEl = $("#featuredProjectsGrid");
  featuredGridEl.innerHTML = data.featuredProjects
    .map(
      (p) => `
      <article class="project-card" data-project-id="${escapeHtml(p.id)}">
        <div class="project-visual" data-open-project="${escapeHtml(p.id)}" role="button" tabindex="0" aria-label="View details for ${escapeHtml(p.title)}">
          ${getProjectPreviewMarkup(p)}
        </div>
        <div class="project-content">
          <h3 class="project-title" data-open-project="${escapeHtml(p.id)}">${escapeHtml(p.title)}</h3>
          <p class="project-subtitle">${escapeHtml(p.subtitle)}</p>
          <p class="project-desc">${escapeHtml(p.shortDescription)}</p>
          <div class="metrics-row">
            ${p.metrics.map((m) => `<span class="metric-badge">${escapeHtml(m)}</span>`).join("")}
          </div>
          <div class="project-actions">
            ${
              p.links.live
                ? `<a href="${escapeHtml(p.links.live)}" target="_blank" rel="noopener noreferrer" class="proj-btn proj-btn-primary">Live App ↗</a>`
                : ""
            }
            ${
              p.links.paper
                ? `<a href="${escapeHtml(p.links.paper)}" target="_blank" rel="noopener noreferrer" class="proj-btn proj-btn-primary">Read Paper ↗</a>`
                : ""
            }
            <a href="${escapeHtml(p.links.github)}" target="_blank" rel="noopener noreferrer" class="proj-btn">GitHub ↗</a>
            <button type="button" class="proj-btn" data-open-project="${escapeHtml(p.id)}">Details</button>
          </div>
        </div>
      </article>
    `
    )
    .join("");

  // ---------- Render "View More" Projects Drawer ----------
  const viewMoreBtn = $("#viewMoreBtn");
  const moreDrawer = $("#moreProjectsDrawer");
  const projectFiltersEl = $("#projectFilters");
  const moreGridEl = $("#moreProjectsGrid");

  const extraCats = ["All", ...new Set(data.moreProjects.map((p) => p.category))];

  function renderMoreProjects(activeCat = "All") {
    projectFiltersEl.innerHTML = extraCats
      .map(
        (cat) => `
        <button
          type="button"
          role="tab"
          aria-selected="${cat === activeCat}"
          class="filter-pill ${cat === activeCat ? "active" : ""}"
          data-proj-cat="${escapeHtml(cat)}"
        >${escapeHtml(cat)}</button>
      `
      )
      .join("");

    const filtered =
      activeCat === "All"
        ? data.moreProjects
        : data.moreProjects.filter((p) => p.category === activeCat);

    moreGridEl.innerHTML = filtered
      .map(
        (p) => `
        <article class="project-card more-card" data-project-id="${escapeHtml(p.id)}">
          <span class="more-cat-tag">${escapeHtml(p.category)}</span>
          <h4 class="project-title" data-open-project="${escapeHtml(p.id)}" style="font-size:1.08rem;">${escapeHtml(p.title)}</h4>
          <p class="project-subtitle">${escapeHtml(p.subtitle)}</p>
          <p class="project-desc">${escapeHtml(p.shortDescription)}</p>
          <div class="metrics-row">
            ${p.metrics.map((m) => `<span class="metric-badge">${escapeHtml(m)}</span>`).join("")}
          </div>
          <div class="project-actions">
            <a href="${escapeHtml(p.links.github)}" target="_blank" rel="noopener noreferrer" class="proj-btn">GitHub ↗</a>
            <button type="button" class="proj-btn" data-open-project="${escapeHtml(p.id)}">Details</button>
          </div>
        </article>
      `
      )
      .join("");

    $$("[data-proj-cat]", projectFiltersEl).forEach((btn) => {
      btn.addEventListener("click", () => renderMoreProjects(btn.getAttribute("data-proj-cat")));
    });

    bindProjectModalTriggers(moreGridEl);
  }
  renderMoreProjects("All");

  viewMoreBtn.addEventListener("click", () => {
    const isHidden = moreDrawer.hasAttribute("hidden");
    if (isHidden) {
      moreDrawer.removeAttribute("hidden");
      viewMoreBtn.textContent = "− SHOW LESS PROJECTS";
      viewMoreBtn.setAttribute("aria-expanded", "true");
      setTimeout(() => moreDrawer.scrollIntoView({ behavior: "smooth", block: "nearest" }), 60);
    } else {
      moreDrawer.setAttribute("hidden", "");
      viewMoreBtn.textContent = `+ VIEW MORE PROJECTS (${data.moreProjects.length})`;
      viewMoreBtn.setAttribute("aria-expanded", "false");
    }
  });

  // ---------- Render Education, Publications & Certifications ----------
  $("#educationList").innerHTML = data.education
    .map(
      (edu) => `
      <div class="edu-entry">
        <div class="edu-entry-head">
          <h4>${escapeHtml(edu.degree)}</h4>
          <span class="year-pill">${escapeHtml(edu.year)}</span>
        </div>
        <p class="edu-inst">${escapeHtml(edu.institution)}</p>
        <p class="edu-focus">${escapeHtml(edu.focus)}</p>
      </div>
    `
    )
    .join("");

  $("#awardsList").innerHTML = data.publicationsAndAwards
    .map(
      (item) => `
      <div class="award-entry">
        <div class="award-type-row">
          <span class="award-type-tag">${escapeHtml(item.type)}</span>
          <span class="year-pill" style="background:var(--blue-tint);color:var(--blue-dark);">${escapeHtml(item.year)}</span>
        </div>
        <h4>${escapeHtml(item.title)}</h4>
        <p>${escapeHtml(item.detail)}</p>
        ${
          item.link
            ? `<a href="${escapeHtml(item.link)}" target="_blank" rel="noopener noreferrer" class="award-link">${escapeHtml(item.linkLabel || "Learn More")} ↗</a>`
            : ""
        }
      </div>
    `
    )
    .join("");

  $("#certGrid").innerHTML = data.certifications
    .map(
      (c) => `
      <div class="cert-card">
        <span class="cert-issuer">${escapeHtml(c.issuer)}</span>
        <p class="cert-title">${escapeHtml(c.title)}</p>
        <span class="cert-year">${escapeHtml(c.year)}</span>
      </div>
    `
    )
    .join("");

  // ---------- Interactive Paper Modal (Desk Props + Projects) ----------
  const modalBackdrop = $("#modalBackdrop");
  const modalBody = $("#modalBody");
  const modalClose = $("#modalClose");
  let lastFocused = null;

  function openModal(html) {
    lastFocused = document.activeElement;
    modalBody.innerHTML = html;
    modalBackdrop.removeAttribute("hidden");
    document.body.style.overflow = "hidden";
    bindCopyTriggers(modalBody);
    modalClose.focus();
  }

  function closeModal() {
    modalBackdrop.setAttribute("hidden", "");
    document.body.style.overflow = "";
    if (lastFocused && typeof lastFocused.focus === "function") {
      lastFocused.focus();
    }
  }

  modalClose.addEventListener("click", closeModal);
  modalBackdrop.addEventListener("click", (e) => {
    if (e.target === modalBackdrop) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modalBackdrop.hasAttribute("hidden")) closeModal();
  });

  function openSectionModal(type) {
    if (type === "about") {
      openModal(`
        <p class="modal-eyebrow">About Me</p>
        <h2 class="modal-title" id="modalTitle">${escapeHtml(data.profile.fullName)}</h2>
        <p class="modal-subtitle">${escapeHtml(data.profile.role)} · ${escapeHtml(data.profile.location)}</p>
        ${data.profile.longBio.map((p) => `<p>${escapeHtml(p)}</p>`).join("")}
        <div class="modal-section-block">
          <h3 class="panel-heading" style="margin-bottom:10px;font-size:1.1rem;">Contact &amp; Links</h3>
          <div class="contact-inline-row" style="margin-top:0;">
            <button type="button" class="contact-chip copy-trigger" data-copy="${escapeHtml(data.profile.email)}" data-copy-label="Email copied!">
              ${escapeHtml(data.profile.email)} (Copy)
            </button>
            <a class="contact-chip" href="tel:${escapeHtml(data.profile.phone.replace(/\s+/g, ""))}">${escapeHtml(data.profile.phone)}</a>
            <a class="contact-chip" href="${escapeHtml(data.profile.socials.linkedin)}" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
            <a class="contact-chip" href="${escapeHtml(data.profile.socials.github)}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
          </div>
        </div>
        <div class="modal-actions">
          <a href="${escapeHtml(data.profile.resumeUrl)}" target="_blank" rel="noopener noreferrer" class="pill-info-btn">Open Resume PDF ↗</a>
          <a href="#projects" class="proj-btn" id="modalJumpProjects">Jump to Projects</a>
        </div>
      `);
      const jump = $("#modalJumpProjects", modalBody);
      if (jump) jump.addEventListener("click", closeModal);
      return;
    }

    if (type === "experience") {
      openModal(`
        <p class="modal-eyebrow">Career Timeline</p>
        <h2 class="modal-title" id="modalTitle">Work Experience</h2>
        ${data.experience
          .map(
            (exp) => `
          <div class="modal-section-block">
            <div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;align-items:baseline;">
              <h3 style="margin:0;font-family:var(--font-serif);color:var(--navy);">${escapeHtml(exp.role)}</h3>
              <span class="year-pill">${escapeHtml(exp.period)}</span>
            </div>
            <p class="modal-subtitle" style="margin:4px 0 8px;">${escapeHtml(exp.company)} · ${escapeHtml(exp.badge)}</p>
            <ul class="modal-list">
              ${exp.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join("")}
            </ul>
            <div class="tag-cloud">${exp.tags.map((t) => `<span class="tag-chip">${escapeHtml(t)}</span>`).join("")}</div>
          </div>
        `
          )
          .join("")}
      `);
      return;
    }

    if (type === "education") {
      openModal(`
        <p class="modal-eyebrow">Academic &amp; Honors</p>
        <h2 class="modal-title" id="modalTitle">Education &amp; Publications</h2>
        ${data.education
          .map(
            (edu) => `
          <div class="modal-section-block">
            <div style="display:flex;justify-content:space-between;gap:10px;align-items:baseline;flex-wrap:wrap;">
              <h3 style="margin:0;font-family:var(--font-serif);color:var(--navy);">${escapeHtml(edu.degree)}</h3>
              <span class="year-pill">${escapeHtml(edu.year)}</span>
            </div>
            <p class="modal-subtitle" style="margin:4px 0 4px;">${escapeHtml(edu.institution)}</p>
            <p style="margin:0;font-size:0.9rem;color:var(--ink-muted);">${escapeHtml(edu.focus)}</p>
          </div>
        `
          )
          .join("")}
        <div class="modal-section-block">
          <h3 style="margin:0 0 12px;font-family:var(--font-serif);color:var(--navy);">Publications &amp; Awards</h3>
          ${data.publicationsAndAwards
            .map(
              (a) => `
            <p style="margin:0 0 10px;font-size:0.9rem;">
              <strong>${escapeHtml(a.title)}</strong> (${escapeHtml(a.year)}) — ${escapeHtml(a.detail)}
              ${
                a.link
                  ? ` <a href="${escapeHtml(a.link)}" target="_blank" rel="noopener noreferrer" style="color:var(--blue);font-weight:700;">Read Chapter ↗</a>`
                  : ""
              }
            </p>
          `
            )
            .join("")}
        </div>
      `);
      return;
    }

    if (type === "skills") {
      openModal(`
        <p class="modal-eyebrow">Technical Toolkit</p>
        <h2 class="modal-title" id="modalTitle">Skills &amp; Certifications</h2>
        ${data.skills
          .map(
            (g) => `
          <div class="modal-section-block">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
              <h3 style="margin:0;font-family:var(--font-serif);color:var(--navy);font-size:1.1rem;">${escapeHtml(g.category)}</h3>
              <span class="skill-level-badge">${escapeHtml(g.level)}</span>
            </div>
            <p style="margin:4px 0 10px;font-size:0.86rem;color:var(--ink-muted);">${escapeHtml(g.summary)}</p>
            <div class="tag-cloud">${g.items.map((i) => `<span class="tag-chip">${escapeHtml(i)}</span>`).join("")}</div>
          </div>
        `
          )
          .join("")}
        <div class="modal-actions">
          <a href="#skills" class="pill-info-btn" id="modalJumpSkills">Explore Full Skills Grid</a>
        </div>
      `);
      const jump = $("#modalJumpSkills", modalBody);
      if (jump) jump.addEventListener("click", closeModal);
    }
  }

  function openProjectModal(projectId) {
    const project = allProjects.find((p) => p.id === projectId);
    if (!project) return;
    openModal(`
      <p class="modal-eyebrow">${escapeHtml(project.category || "Project Spotlight")}</p>
      <h2 class="modal-title" id="modalTitle">${escapeHtml(project.title)}</h2>
      <p class="modal-subtitle">${escapeHtml(project.subtitle)}</p>
      ${
        project.previewImage
          ? `<img class="modal-preview-img" src="${escapeHtml(project.previewImage)}" alt="${escapeHtml(project.title)} screenshot" />`
          : ""
      }
      <div class="metrics-row">
        ${project.metrics.map((m) => `<span class="metric-badge">${escapeHtml(m)}</span>`).join("")}
      </div>
      <p>${escapeHtml(project.shortDescription)}</p>
      <ul class="modal-list">
        ${project.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join("")}
      </ul>
      <div class="tag-cloud">
        ${project.tech.map((t) => `<span class="tag-chip">${escapeHtml(t)}</span>`).join("")}
      </div>
      <div class="modal-actions">
        ${
          project.links.live
            ? `<a href="${escapeHtml(project.links.live)}" target="_blank" rel="noopener noreferrer" class="pill-info-btn">Open Live App ↗</a>`
            : ""
        }
        ${
          project.links.paper
            ? `<a href="${escapeHtml(project.links.paper)}" target="_blank" rel="noopener noreferrer" class="pill-info-btn">Read IGI Paper ↗</a>`
            : ""
        }
        <a href="${escapeHtml(project.links.github)}" target="_blank" rel="noopener noreferrer" class="proj-btn">View on GitHub ↗</a>
      </div>
    `);
  }

  function bindProjectModalTriggers(root = document) {
    $$("[data-open-project]", root).forEach((el) => {
      el.addEventListener("click", (e) => {
        e.stopPropagation();
        openProjectModal(el.getAttribute("data-open-project"));
      });
      if (el.getAttribute("role") === "button") {
        el.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            openProjectModal(el.getAttribute("data-open-project"));
          }
        });
      }
    });
  }

  // Bind desk card modal triggers
  $$("[data-open-modal]").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.stopPropagation();
      openSectionModal(el.getAttribute("data-open-modal"));
    });
    if (el.getAttribute("role") === "button") {
      el.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openSectionModal(el.getAttribute("data-open-modal"));
        }
      });
    }
  });

  bindProjectModalTriggers(featuredGridEl);
  bindCopyTriggers(document);

  // ---------- Nav scroll shadow, active link & mobile menu ----------
  const siteNav = $("#siteNav");
  const navToggle = $("#navToggle");
  const mobileMenu = $("#mobileMenu");
  const navLinks = $$(".nav-links a");
  const sections = navLinks
    .map((a) => document.querySelector(a.getAttribute("href")))
    .filter(Boolean);

  window.addEventListener(
    "scroll",
    () => {
      if (window.scrollY > 40) {
        siteNav.classList.add("scrolled");
      } else {
        siteNav.classList.remove("scrolled");
      }
      const pos = window.scrollY + 180;
      let currentId = "";
      sections.forEach((sec) => {
        if (sec.offsetTop <= pos) currentId = sec.id;
      });
      navLinks.forEach((a) => {
        a.classList.toggle("active", a.getAttribute("href") === "#" + currentId);
      });
    },
    { passive: true }
  );

  navToggle.addEventListener("click", () => {
    const open = mobileMenu.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(open));
    mobileMenu.setAttribute("aria-hidden", String(!open));
  });

  $$("a", mobileMenu).forEach((link) => {
    link.addEventListener("click", () => {
      mobileMenu.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
      mobileMenu.setAttribute("aria-hidden", "true");
    });
  });
})();
