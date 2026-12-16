/**
 * TIMS INDIA — HOMEPAGE INTERACTIVE CONTROLLER (VANILLA JS)
 * Handles programme category filtering + keyboard tab navigation + keyword search,
 * accessible NHM dossier lightbox (using shared .is-locked body class),
 * subtle metric counter motion, and reduced-motion-safe scroll reveals.
 */
(function () {
  "use strict";

  function initProgrammeExplorer() {
    const filterButtons = Array.from(document.querySelectorAll("[data-programme-filter]"));
    const searchInput = document.getElementById("programme-search");
    const clearBtn = document.getElementById("programme-search-clear");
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
      if (clearBtn) {
        clearBtn.hidden = q.length === 0;
      }
      if (statusEl) {
        statusEl.textContent = `Showing ${visibleCount} academic programme pathway${visibleCount === 1 ? "" : "s"}`;
      }
    }

    function activateTab(button, moveFocus) {
      activeCategory = button.getAttribute("data-programme-filter") || "all";
      filterButtons.forEach((btn) => {
        const isActive = btn === button;
        btn.classList.toggle("is-active", isActive);
        btn.setAttribute("aria-selected", String(isActive));
        btn.setAttribute("tabindex", isActive ? "0" : "-1");
      });
      if (moveFocus) {
        button.focus();
      }
      applyFilter();
    }

    filterButtons.forEach((button, index) => {
      button.setAttribute("tabindex", button.classList.contains("is-active") ? "0" : "-1");

      button.addEventListener("click", () => {
        activateTab(button, false);
      });

      button.addEventListener("keydown", (e) => {
        let nextIndex = -1;
        if (e.key === "ArrowRight") nextIndex = (index + 1) % filterButtons.length;
        else if (e.key === "ArrowLeft") nextIndex = (index - 1 + filterButtons.length) % filterButtons.length;
        else if (e.key === "Home") nextIndex = 0;
        else if (e.key === "End") nextIndex = filterButtons.length - 1;

        if (nextIndex !== -1) {
          e.preventDefault();
          activateTab(filterButtons[nextIndex], true);
        }
      });
    });

    if (searchInput) {
      searchInput.addEventListener("input", () => {
        query = searchInput.value;
        applyFilter();
      });
    }

    if (clearBtn && searchInput) {
      clearBtn.addEventListener("click", () => {
        searchInput.value = "";
        query = "";
        applyFilter();
        searchInput.focus();
      });
    }
  }

  function initDossierModal() {
    const openBtn = document.getElementById("open-outcome-dossier");
    const modal = document.getElementById("outcome-dossier-modal");
    if (!openBtn || !modal) return;

    const dialog = modal.querySelector(".dossier-modal__dialog");
    const closeTriggers = modal.querySelectorAll("[data-modal-close]");

    function getFocusableElements() {
      if (!dialog) return [];
      return Array.from(
        dialog.querySelectorAll(
          'button:not([disabled]), a[href], input:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      );
    }

    function openModal() {
      modal.inert = false;
      modal.removeAttribute("inert");
      modal.classList.add("is-open");
      modal.setAttribute("aria-hidden", "false");
      document.documentElement.classList.add("is-locked");
      document.body.classList.add("is-locked");
      const closeBtn = modal.querySelector("[data-modal-close].mobile-drawer__close") || modal.querySelector(".mobile-drawer__close");
      if (closeBtn) closeBtn.focus();
    }

    function closeModal() {
      if (!modal.classList.contains("is-open")) return;
      modal.classList.remove("is-open");
      modal.setAttribute("aria-hidden", "true");
      modal.inert = true;
      document.documentElement.classList.remove("is-locked");
      document.body.classList.remove("is-locked");
      openBtn.focus();
    }

    openBtn.addEventListener("click", openModal);
    closeTriggers.forEach((el) => el.addEventListener("click", closeModal));

    document.addEventListener("keydown", (e) => {
      if (!modal.classList.contains("is-open")) return;

      if (e.key === "Escape") {
        closeModal();
        return;
      }

      if (e.key === "Tab") {
        const focusable = getFocusableElements();
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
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

          const duration = 620;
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
      { threshold: 0.3 }
    );

    counters.forEach((el) => observer.observe(el));
  }

  function initScrollReveals() {
    const revealEls = Array.from(document.querySelectorAll("[data-reveal], [data-reveal-stagger]"));
    if (!revealEls.length) return;

    const staggerGroups = Array.from(document.querySelectorAll("[data-reveal-stagger]"));
    staggerGroups.forEach((group) => {
      Array.from(group.children).forEach((child, idx) => {
        child.style.setProperty("--stagger-index", String(Math.min(idx, 7)));
      });
    });

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion || !("IntersectionObserver" in window)) {
      revealEls.forEach((el) => el.classList.add("is-revealed"));
      return;
    }

    document.documentElement.classList.add("has-reveal-motion");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-revealed");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.06, rootMargin: "0px 0px -24px 0px" }
    );

    function revealVisibleOrPassed() {
      const vh = window.innerHeight || 800;
      revealEls.forEach((el) => {
        if (el.classList.contains("is-revealed")) return;
        const rect = el.getBoundingClientRect();
        if (rect.top < vh * 0.96) {
          el.classList.add("is-revealed");
          observer.unobserve(el);
        }
      });
    }

    const vh = window.innerHeight || 800;
    revealEls.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < vh * 0.94) {
        el.classList.add("is-revealed");
      } else {
        observer.observe(el);
      }
    });

    let scrollPending = false;
    window.addEventListener(
      "scroll",
      () => {
        if (scrollPending) return;
        scrollPending = true;
        requestAnimationFrame(() => {
          scrollPending = false;
          revealVisibleOrPassed();
        });
      },
      { passive: true }
    );

    window.addEventListener("hashchange", () => {
      requestAnimationFrame(revealVisibleOrPassed);
    });
  }

  function initSubtleParallax() {
    const targets = Array.from(document.querySelectorAll("[data-parallax-bg]"));
    if (!targets.length) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const desktopMq = window.matchMedia("(min-width: 992px)");
    let ticking = false;

    function updateParallax() {
      ticking = false;
      if (!desktopMq.matches) {
        targets.forEach((el) => el.style.removeProperty("--parallax-y"));
        return;
      }
      const scrollY = window.scrollY || window.pageYOffset || 0;
      const offset = Math.max(0, Math.min(20, scrollY * 0.045));
      targets.forEach((el) => {
        el.style.setProperty("--parallax-y", `${offset.toFixed(1)}px`);
      });
    }

    function scheduleParallax() {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(updateParallax);
    }

    updateParallax();
    window.addEventListener("scroll", scheduleParallax, { passive: true });
    window.addEventListener("resize", scheduleParallax, { passive: true });
  }

  document.addEventListener("DOMContentLoaded", () => {
    initProgrammeExplorer();
    initDossierModal();
    initVerifiedCounters();
    initScrollReveals();
    initSubtleParallax();
  });
})();
