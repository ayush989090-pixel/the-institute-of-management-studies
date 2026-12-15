/**
 * TIMS INDIA — HOMEPAGE INTERACTIVE CONTROLLER (VANILLA JS)
 * Handles programme category filtering + keyword search, NHM dossier lightbox,
 * and subtle metric counter motion (respecting prefers-reduced-motion).
 */
(function () {
  "use strict";

  function initProgrammeExplorer() {
    const filterButtons = Array.from(document.querySelectorAll("[data-programme-filter]"));
    const searchInput = document.getElementById("programme-search");
    const cards = Array.from(document.querySelectorAll("[data-programme-category]"));
    const emptyState = document.getElementById("programmes-empty");
    const statusEl = document.getElementById("programmes-filter-status");
    if (!filterButtons.length || !cards.length) return;

    let activeCategory = "all";
    let query = "";

    function applyFilter() {
      let visibleCount = 0;
      const q = query.trim().toLowerCase();

      cards.forEach((card) => {
        const categories = (card.getAttribute("data-programme-category") || "").split(",");
        const searchable = (card.getAttribute("data-programme-keywords") || card.textContent || "").toLowerCase();
        const matchesCat = activeCategory === "all" || categories.includes(activeCategory);
        const matchesQuery = !q || searchable.includes(q);
        const show = matchesCat && matchesQuery;
        card.hidden = !show;
        if (show) visibleCount += 1;
      });

      if (emptyState) {
        emptyState.hidden = visibleCount > 0;
      }
      if (statusEl) {
        statusEl.textContent = `Showing ${visibleCount} academic programme pathway${visibleCount === 1 ? "" : "s"}`;
      }
    }

    filterButtons.forEach((button) => {
      button.addEventListener("click", () => {
        activeCategory = button.getAttribute("data-programme-filter") || "all";
        filterButtons.forEach((btn) => {
          const isActive = btn === button;
          btn.classList.toggle("is-active", isActive);
          btn.setAttribute("aria-selected", String(isActive));
        });
        applyFilter();
      });
    });

    if (searchInput) {
      searchInput.addEventListener("input", () => {
        query = searchInput.value;
        applyFilter();
      });
    }
  }

  function initDossierModal() {
    const openBtn = document.getElementById("open-outcome-dossier");
    const modal = document.getElementById("outcome-dossier-modal");
    if (!openBtn || !modal) return;

    const closeTriggers = modal.querySelectorAll("[data-modal-close]");

    function openModal() {
      modal.classList.add("is-open");
      modal.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      const closeBtn = modal.querySelector(".mobile-drawer__close");
      if (closeBtn) closeBtn.focus();
    }

    function closeModal() {
      if (!modal.classList.contains("is-open")) return;
      modal.classList.remove("is-open");
      modal.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
      openBtn.focus();
    }

    openBtn.addEventListener("click", openModal);
    closeTriggers.forEach((el) => el.addEventListener("click", closeModal));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeModal();
    });
  }

  function initVerifiedCounters() {
    const counters = Array.from(document.querySelectorAll("[data-counter-target]"));
    if (!counters.length) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          observer.unobserve(el);

          const target = Number(el.getAttribute("data-counter-target") || "0");
          const suffix = el.getAttribute("data-counter-suffix") || "";
          if (!target) return;

          const duration = 650;
          const start = performance.now();

          function tick(now) {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = Math.round(eased * target);
            el.textContent = current.toLocaleString("en-IN") + suffix;
            if (progress < 1) {
              requestAnimationFrame(tick);
            }
          }

          requestAnimationFrame(tick);
        });
      },
      { threshold: 0.35 }
    );

    counters.forEach((el) => observer.observe(el));
  }

  document.addEventListener("DOMContentLoaded", () => {
    initProgrammeExplorer();
    initDossierModal();
    initVerifiedCounters();
  });
})();
