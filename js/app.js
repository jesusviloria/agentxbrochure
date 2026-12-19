/* ==========================================================================
   Interactive Brochure Controller — Jesús Viloria · Soluciones Digitales
   ========================================================================== */

(function () {
  const DATA = window.JV_DATA;
  const MOCKUPS = window.JV_MOCKUPS;
  if (!DATA || !MOCKUPS) return;

  /* --- WhatsApp URL Builder --- */
  function buildWhatsAppUrl(type, customText) {
    const text = customText || DATA.whatsapp.messages[type] || DATA.whatsapp.messages.advisory;
    return `https://wa.me/${DATA.whatsapp.phone}?text=${encodeURIComponent(text)}`;
  }

  function hydrateWhatsAppLinks(root = document) {
    root.querySelectorAll("[data-wa]").forEach((el) => {
      const type = el.getAttribute("data-wa");
      const custom = el.getAttribute("data-wa-text");
      el.setAttribute("href", buildWhatsAppUrl(type, custom));
      el.setAttribute("target", "_blank");
      el.setAttribute("rel", "noopener noreferrer");
    });
  }

  /* --- Header Scroll & Mobile Drawer --- */
  function initNavigation() {
    const header = document.getElementById("site-header");
    const menuBtn = document.getElementById("menu-toggle");
    const drawer = document.getElementById("mobile-drawer");
    const navLinks = document.querySelectorAll(".site-nav__link");

    window.addEventListener(
      "scroll",
      () => {
        if (!header) return;
        header.classList.toggle("is-scrolled", window.scrollY > 12);
      },
      { passive: true }
    );

    function setDrawerOpen(isOpen) {
      if (!menuBtn || !drawer) return;
      menuBtn.setAttribute("aria-expanded", String(isOpen));
      menuBtn.setAttribute("aria-label", isOpen ? "Cerrar menú" : "Abrir menú");
      drawer.classList.toggle("is-open", isOpen);
      drawer.setAttribute("aria-hidden", String(!isOpen));
      document.body.style.overflow = isOpen ? "hidden" : "";
    }

    if (menuBtn && drawer) {
      menuBtn.addEventListener("click", () => {
        const expanded = menuBtn.getAttribute("aria-expanded") === "true";
        setDrawerOpen(!expanded);
      });

      drawer.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => setDrawerOpen(false));
      });

      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && drawer.classList.contains("is-open")) {
          setDrawerOpen(false);
        }
      });
    }

    // Active section indicator in desktop nav
    const sections = Array.from(document.querySelectorAll("main section[id]"));
    if ("IntersectionObserver" in window && sections.length) {
      const spy = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const id = entry.target.id;
              navLinks.forEach((a) => {
                a.classList.toggle("is-active", a.getAttribute("href") === `#${id}`);
              });
            }
          });
        },
        { rootMargin: "-35% 0px -55% 0px" }
      );
      sections.forEach((sec) => spy.observe(sec));
    }
  }

  /* --- Hero Interactive 3-Device Showcase --- */
  function initHeroShowcase() {
    const stage = document.getElementById("hero-devices");
    const tabs = document.querySelectorAll(".stage-tab");
    const slots = document.querySelectorAll(".hero-device-slot");
    if (!stage || !tabs.length) return;

    function setFocus(pos) {
      stage.setAttribute("data-focus", pos);
      tabs.forEach((tab) => {
        const active = tab.getAttribute("data-stage-focus") === pos;
        tab.classList.toggle("is-active", active);
        tab.setAttribute("aria-pressed", String(active));
      });
    }

    tabs.forEach((tab) => {
      tab.addEventListener("click", () => setFocus(tab.getAttribute("data-stage-focus")));
    });

    slots.forEach((slot) => {
      slot.addEventListener("click", () => setFocus(slot.getAttribute("data-slot")));
    });
  }

  /* --- Section 02: Interactive Services Brochure Explorer --- */
  function initServicesExplorer() {
    const listEl = document.getElementById("services-list");
    const stageEl = document.getElementById("service-preview-stage");
    const captionEl = document.getElementById("service-preview-caption");
    const noteEl = document.getElementById("service-preview-note");
    const ctaEl = document.getElementById("service-preview-cta");

    if (!listEl) return;

    let activeId = DATA.services[0].id;

    listEl.innerHTML = DATA.services
      .map((srv) => {
        const isActive = srv.id === activeId;
        const chips = srv.examples
          .map((ex) => `<span class="pill">${ex}</span>`)
          .join("");

        return `
          <article class="service-item ${isActive ? "is-active" : ""}" data-service-id="${srv.id}">
            <h3>
              <button
                type="button"
                class="service-trigger"
                aria-expanded="${isActive}"
                aria-controls="panel-${srv.id}"
              >
                <span class="service-num">${srv.num}</span>
                <span class="service-trigger__title">${srv.title}</span>
                <span class="service-trigger__icon" aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round">
                    <path d="M12 5v14M5 12h14"/>
                  </svg>
                </span>
              </button>
            </h3>
            <div class="service-panel" id="panel-${srv.id}">
              <p class="service-desc">${srv.description}</p>
              <div class="service-problem">
                <strong>Problema que resuelve</strong>
                ${srv.problem}
              </div>
              <div class="service-examples" aria-label="Ejemplos de aplicación">
                ${chips}
              </div>
              <div class="service-mobile-preview">
                ${MOCKUPS.renderServiceMockup(srv.visualType)}
              </div>
            </div>
          </article>
        `;
      })
      .join("");

    function updateDesktopPreview(srv) {
      if (!stageEl) return;
      stageEl.innerHTML = MOCKUPS.renderServiceMockup(srv.visualType);
      if (captionEl) captionEl.textContent = srv.visualLabel;
      if (noteEl) noteEl.textContent = srv.visualNote;
      if (ctaEl) {
        const msg = `Hola Jesús, vi tu página de soluciones digitales y me interesa conversar sobre: ${srv.title}.`;
        ctaEl.setAttribute("href", buildWhatsAppUrl("advisory", msg));
      }
    }

    updateDesktopPreview(DATA.services[0]);

    listEl.addEventListener("click", (e) => {
      const btn = e.target.closest(".service-trigger");
      if (!btn) return;
      const item = btn.closest(".service-item");
      const id = item.getAttribute("data-service-id");
      const srv = DATA.services.find((s) => s.id === id);
      if (!srv) return;

      activeId = id;
      listEl.querySelectorAll(".service-item").forEach((el) => {
        const isCurrent = el.getAttribute("data-service-id") === id;
        el.classList.toggle("is-active", isCurrent);
        const trigger = el.querySelector(".service-trigger");
        if (trigger) trigger.setAttribute("aria-expanded", String(isCurrent));
      });

      updateDesktopPreview(srv);
    });
  }

  /* --- Section 03: ¿Qué podemos resolver? Interactive Scenarios --- */
  function initScenariosExplorer() {
    const listEl = document.getElementById("scenario-list");
    const spotlightEl = document.getElementById("scenario-spotlight");
    if (!listEl) return;

    let activeId = DATA.scenarios[0].id;

    listEl.innerHTML = DATA.scenarios
      .map((sc) => {
        const isActive = sc.id === activeId;
        return `
          <button
            type="button"
            class="scenario-btn ${isActive ? "is-active" : ""}"
            data-scenario-id="${sc.id}"
            aria-pressed="${isActive}"
          >
            <span class="scenario-btn__num">${sc.num}</span>
            <span class="scenario-btn__text">
              ${sc.need}
              <span class="scenario-btn__mobile-answer">
                ${sc.solution}
              </span>
            </span>
            <span class="scenario-btn__arrow" aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M5 12h14M13 5l7 7-7 7"/>
              </svg>
            </span>
          </button>
        `;
      })
      .join("");

    function renderSpotlight(sc) {
      if (!spotlightEl) return;
      const checkSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6L9 17l-5-5"/></svg>`;
      const waMsg = `Hola Jesús, vi tu página de soluciones digitales y tengo esta necesidad: «${sc.need}» ¿Podemos conversar cómo resolverlo?`;

      spotlightEl.innerHTML = `
        <span class="pill pill--teal">${sc.category}</span>
        <h3 class="scenario-spotlight__quote">«${sc.need}»</h3>
        <div class="scenario-spotlight__solution">
          <div class="scenario-spotlight__label">Cómo lo resolvemos con tecnología</div>
          <p>${sc.solution}</p>
        </div>
        <div class="scenario-spotlight__deliverables">
          ${sc.points.map((pt) => `<div class="scenario-check">${checkSvg}<span>${pt}</span></div>`).join("")}
        </div>
        <div class="btn-group" style="margin-top:4px">
          <a class="btn btn--primary btn--sm" href="${buildWhatsAppUrl("advisory", waMsg)}" target="_blank" rel="noopener noreferrer">
            Conversar sobre esta solución
          </a>
        </div>
      `;
    }

    renderSpotlight(DATA.scenarios[0]);

    listEl.addEventListener("click", (e) => {
      const btn = e.target.closest(".scenario-btn");
      if (!btn) return;
      const id = btn.getAttribute("data-scenario-id");
      const sc = DATA.scenarios.find((s) => s.id === id);
      if (!sc) return;

      activeId = id;
      listEl.querySelectorAll(".scenario-btn").forEach((el) => {
        const isCurrent = el.getAttribute("data-scenario-id") === id;
        el.classList.toggle("is-active", isCurrent);
        el.setAttribute("aria-pressed", String(isCurrent));
      });
      renderSpotlight(sc);
    });
  }

  /* --- Section 04: Interactive Projects Showcase & Lightbox Gallery --- */
  function initProjectsShowcase() {
    const stackEl = document.getElementById("projects-stack");
    const lightbox = document.getElementById("project-lightbox");
    const lbTitle = document.getElementById("lb-title");
    const lbSubtitle = document.getElementById("lb-subtitle");
    const lbStage = document.getElementById("lb-stage");
    const lbTabs = document.getElementById("lb-tabs");
    const lbCaption = document.getElementById("lb-caption");
    const lbClose = document.getElementById("lb-close");

    if (!stackEl) return;

    const activeViews = {};
    DATA.projects.forEach((p) => {
      activeViews[p.id] = p.views[0].id;
    });

    stackEl.innerHTML = DATA.projects
      .map((project, idx) => {
        const reverseClass = idx % 2 === 1 ? "project-card--reverse" : "";
        const categoryTags = project.categories
          .map((cat) => `<span class="pill">${cat}</span>`)
          .join("");
        const statusBadge = project.status
          ? `<span class="pill pill--dev"><span class="pill__dot"></span>${project.status}</span>`
          : "";
        const tabsHtml =
          project.views.length > 1
            ? `<div class="project-view-tabs" role="tablist" aria-label="Vistas de ${project.name}">
                ${project.views
                  .map(
                    (v, vIdx) => `
                  <button
                    type="button"
                    role="tab"
                    class="project-view-tab ${vIdx === 0 ? "is-active" : ""}"
                    aria-selected="${vIdx === 0}"
                    data-project-id="${project.id}"
                    data-view-id="${v.id}"
                  >${v.label}</button>`
                  )
                  .join("")}
              </div>`
            : `<span class="pill pill--dev"><span class="pill__dot"></span>En desarrollo</span>`;

        const modulesHtml = project.modules
          .map((m) => `<span class="pill">${m}</span>`)
          .join("");

        const devBlock = project.devInvitation
          ? `<div class="project-dev-note">${project.devInvitation}</div>`
          : "";

        return `
          <article class="project-card ${reverseClass} reveal" data-project-card="${project.id}">
            <div class="project-visual">
              <div class="project-visual__topbar">
                ${tabsHtml}
                <button
                  type="button"
                  class="project-expand-btn"
                  data-open-lightbox="${project.id}"
                  aria-label="Ampliar vistas de ${project.name}"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/>
                  </svg>
                  <span>Ampliar vista</span>
                </button>
              </div>
              <div class="project-stage" id="stage-${project.id}">
                ${MOCKUPS.renderProjectView(project.views[0])}
              </div>
              <p class="hero-stage__label" id="caption-${project.id}">${project.views[0].caption}</p>
            </div>
            <div class="project-info">
              <span class="project-index">${project.index}</span>
              <div class="project-meta">
                ${categoryTags}
                ${statusBadge}
              </div>
              <h3 class="project-title">${project.name}</h3>
              <p class="project-desc">${project.description}</p>
              <div class="project-modules">
                <span class="project-modules__label">Vistas y enfoque</span>
                <div class="project-modules__list">${modulesHtml}</div>
              </div>
              ${devBlock}
              <div class="btn-group" style="margin-top:8px">
                <a class="btn btn--primary btn--sm" data-wa="${project.ctaType}" href="#">
                  ${project.ctaLabel}
                </a>
              </div>
            </div>
          </article>
        `;
      })
      .join("");

    hydrateWhatsAppLinks(stackEl);

    function switchProjectView(projectId, viewId) {
      const project = DATA.projects.find((p) => p.id === projectId);
      if (!project) return;
      const view = project.views.find((v) => v.id === viewId) || project.views[0];
      activeViews[projectId] = view.id;

      const stage = document.getElementById(`stage-${projectId}`);
      const caption = document.getElementById(`caption-${projectId}`);
      if (stage) stage.innerHTML = MOCKUPS.renderProjectView(view);
      if (caption) caption.textContent = view.caption;

      const card = stackEl.querySelector(`[data-project-card="${projectId}"]`);
      if (card) {
        card.querySelectorAll(".project-view-tab").forEach((tab) => {
          const isCurrent = tab.getAttribute("data-view-id") === view.id;
          tab.classList.toggle("is-active", isCurrent);
          tab.setAttribute("aria-selected", String(isCurrent));
        });
      }
    }

    function openLightbox(projectId) {
      const project = DATA.projects.find((p) => p.id === projectId);
      if (!project || !lightbox) return;

      function renderLbView(viewId) {
        const view = project.views.find((v) => v.id === viewId) || project.views[0];
        if (lbTitle) lbTitle.textContent = project.name;
        if (lbSubtitle) lbSubtitle.textContent = view.title;
        if (lbStage) lbStage.innerHTML = MOCKUPS.renderProjectView(view);
        if (lbCaption) lbCaption.textContent = view.caption;
        if (lbTabs) {
          lbTabs.innerHTML = project.views
            .map(
              (v) => `
              <button
                type="button"
                class="project-view-tab ${v.id === view.id ? "is-active" : ""}"
                data-lb-view="${v.id}"
              >${v.label}</button>`
            )
            .join("");
          lbTabs.querySelectorAll("[data-lb-view]").forEach((btn) => {
            btn.addEventListener("click", () => renderLbView(btn.getAttribute("data-lb-view")));
          });
        }
      }

      renderLbView(activeViews[projectId]);
      lightbox.classList.add("is-open");
      lightbox.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      if (lbClose) lbClose.focus();
    }

    function closeLightbox() {
      if (!lightbox) return;
      lightbox.classList.remove("is-open");
      lightbox.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
    }

    stackEl.addEventListener("click", (e) => {
      const tab = e.target.closest(".project-view-tab");
      if (tab) {
        switchProjectView(tab.getAttribute("data-project-id"), tab.getAttribute("data-view-id"));
        return;
      }
      const expand = e.target.closest("[data-open-lightbox]");
      if (expand) {
        openLightbox(expand.getAttribute("data-open-lightbox"));
      }
    });

    if (lbClose) lbClose.addEventListener("click", closeLightbox);
    if (lightbox) {
      lightbox.addEventListener("click", (e) => {
        if (e.target === lightbox) closeLightbox();
      });
    }
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && lightbox && lightbox.classList.contains("is-open")) {
        closeLightbox();
      }
    });
  }

  /* --- Scroll Reveal --- */
  function initScrollReveal() {
    const els = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -30px 0px" }
    );

    els.forEach((el) => observer.observe(el));
  }

  /* --- Boot --- */
  document.addEventListener("DOMContentLoaded", () => {
    const yearEl = document.getElementById("current-year");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    initNavigation();
    initHeroShowcase();
    initServicesExplorer();
    initScenariosExplorer();
    initProjectsShowcase();
    hydrateWhatsAppLinks(document);
    initScrollReveal();
  });
})();
