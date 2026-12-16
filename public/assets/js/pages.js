/**
 * TIMS INDIA — INNER PAGE INTERACTIVE UTILITIES
 * Handles FAQ live search & expand/collapse all, validated Contact & Brochure
 * forms, scroll-aware course catalogue jump navigation, and scroll reveals.
 */
(function () {
  "use strict";

  /* 1. Searchable FAQ Accordion Controller */
  function initFaqModule() {
    const items = Array.from(document.querySelectorAll("[data-faq-item]"));
    if (!items.length) return;

    const searchInput = document.getElementById("faq-search-input");
    const clearBtn = document.getElementById("faq-search-clear");
    const expandAllBtn = document.getElementById("faq-expand-all");
    const collapseAllBtn = document.getElementById("faq-collapse-all");
    const emptyEl = document.getElementById("faq-empty-state");
    const countEl = document.getElementById("faq-count");

    items.forEach((item) => {
      const btn = item.querySelector(".accordion-item__btn");
      if (!btn) return;
      btn.addEventListener("click", () => {
        const isOpen = item.classList.toggle("is-open");
        btn.setAttribute("aria-expanded", String(isOpen));
      });
    });

    if (expandAllBtn) {
      expandAllBtn.addEventListener("click", () => {
        items.forEach((item) => {
          if (!item.hidden) {
            item.classList.add("is-open");
            const btn = item.querySelector(".accordion-item__btn");
            if (btn) btn.setAttribute("aria-expanded", "true");
          }
        });
      });
    }

    if (collapseAllBtn) {
      collapseAllBtn.addEventListener("click", () => {
        items.forEach((item) => {
          item.classList.remove("is-open");
          const btn = item.querySelector(".accordion-item__btn");
          if (btn) btn.setAttribute("aria-expanded", "false");
        });
      });
    }

    function applyFaqFilter() {
      if (!searchInput) return;
      const q = searchInput.value.trim().toLowerCase();
      let shown = 0;
      items.forEach((item) => {
        const text = (item.textContent || "").toLowerCase();
        const match = !q || text.includes(q);
        item.hidden = !match;
        if (match) shown += 1;
      });
      if (emptyEl) emptyEl.hidden = shown > 0;
      if (clearBtn) clearBtn.hidden = q.length === 0;
      if (countEl) countEl.textContent = `Showing ${shown} of ${items.length} questions`;
    }

    if (searchInput) {
      searchInput.addEventListener("input", applyFaqFilter);
    }

    if (clearBtn && searchInput) {
      clearBtn.addEventListener("click", () => {
        searchInput.value = "";
        applyFaqFilter();
        searchInput.focus();
      });
    }
  }

  /* 2. Validated Institutional Forms (Contact & Brochure) */
  function initValidatedForms() {
    document.querySelectorAll("[data-tims-form]").forEach((form) => {
      const statusBox = form.querySelector("[data-form-status]");
      const formType = form.getAttribute("data-tims-form");

      function setFieldValidity(input, isValid) {
        if (!input) return;
        input.classList.toggle("is-invalid", !isValid);
        if (isValid) {
          input.removeAttribute("aria-invalid");
        } else {
          input.setAttribute("aria-invalid", "true");
        }
      }

      form.querySelectorAll("input, select, textarea").forEach((field) => {
        field.addEventListener("input", () => {
          if (field.classList.contains("is-invalid")) {
            setFieldValidity(field, true);
          }
        });
      });

      form.addEventListener("submit", (e) => {
        e.preventDefault();
        if (!statusBox) return;

        const firstNameInput = form.querySelector('[name="first_name"]');
        const emailInput = form.querySelector('[name="email"]');
        const phoneInput = form.querySelector('[name="phone"]');

        const data = new FormData(form);
        const firstName = String(data.get("first_name") || "").trim();
        const lastName = String(data.get("last_name") || "").trim();
        const email = String(data.get("email") || "").trim();
        const phone = String(data.get("phone") || "").trim();
        const course = String(data.get("course") || "").trim();
        const message = String(data.get("message") || "").trim();

        const firstNameValid = firstName.length > 0;
        const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
        const phoneValid = phone.replace(/\D/g, "").length >= 10;

        setFieldValidity(firstNameInput, firstNameValid);
        setFieldValidity(emailInput, emailValid);
        setFieldValidity(phoneInput, phoneValid);

        if (!firstNameValid || !emailValid || !phoneValid) {
          statusBox.className = "form-status form-status--error is-visible";
          statusBox.setAttribute("role", "alert");
          statusBox.replaceChildren();

          const errLead = document.createElement("strong");
          errLead.textContent = "Please check required fields:";
          statusBox.append(
            errLead,
            document.createTextNode(
              " Enter your name, a valid email address, and a 10-digit phone number."
            )
          );

          const firstInvalid = [firstNameInput, emailInput, phoneInput].find(
            (el) => el && el.classList.contains("is-invalid")
          );
          if (firstInvalid) firstInvalid.focus();
          return;
        }

        const fullName = [firstName, lastName].filter(Boolean).join(" ");
        const subject =
          formType === "brochure"
            ? `Information Brochure Request — ${course || "General"} (${fullName})`
            : `Admissions Enquiry — ${course || "General"} (${fullName})`;
        const bodyLines = [
          `Name: ${fullName}`,
          `Email: ${email}`,
          `Phone: ${phone}`,
          course ? `Interested Course: ${course}` : "",
          message ? `Message: ${message}` : "",
        ].filter(Boolean);

        const mailtoHref = `mailto:admission@timsindia.com?subject=${encodeURIComponent(
          subject
        )}&body=${encodeURIComponent(bodyLines.join("\n"))}`;

        const waText = encodeURIComponent(
          `Hello TIMS India, I am ${fullName} (${phone}). ${
            formType === "brochure"
              ? "Please share the Information Brochure"
              : "I would like admissions guidance"
          }${course ? ` for ${course}` : ""}.`
        );
        const waHref = `https://wa.me/919766474925?text=${waText}`;

        statusBox.className = "form-status form-status--success is-visible";
        statusBox.setAttribute("role", "status");
        statusBox.replaceChildren();

        const leadStrong = document.createElement("strong");
        leadStrong.textContent = `Enquiry details validated for ${fullName}.`;

        const descText = document.createTextNode(
          " Because this website runs as a fast static portal, send your prepared request directly to our Pune Admissions Desk using one click below:"
        );

        const actionsWrap = document.createElement("div");
        actionsWrap.className = "form-status__actions";

        const mailLink = document.createElement("a");
        mailLink.className = "btn btn--primary btn--sm";
        mailLink.href = mailtoHref;
        mailLink.textContent = "Send via Email (admission@timsindia.com)";

        const waLink = document.createElement("a");
        waLink.className = "btn btn--whatsapp btn--sm";
        waLink.href = waHref;
        waLink.target = "_blank";
        waLink.rel = "noopener noreferrer";
        if (window.TIMS_ICONS && typeof window.TIMS_ICONS.render === "function") {
          const iconWrap = document.createElement("span");
          iconWrap.setAttribute("aria-hidden", "true");
          iconWrap.innerHTML = window.TIMS_ICONS.render("whatsapp", { size: 15 });
          waLink.appendChild(iconWrap);
        }
        const waLabel = document.createElement("span");
        waLabel.textContent = "Send via WhatsApp";
        waLink.appendChild(waLabel);

        actionsWrap.append(mailLink, waLink);
        statusBox.append(leadStrong, descText, actionsWrap);
      });
    });
  }

  /* 3. Course Catalogue Active Section Highlight (Click + Scroll-Spy) */
  function initCatalogueJumpNav() {
    const links = Array.from(document.querySelectorAll("[data-catalogue-link]"));
    if (!links.length) return;

    function setActive(targetLink) {
      links.forEach((l) => l.classList.toggle("is-active", l === targetLink));
    }

    links.forEach((link) => {
      link.addEventListener("click", () => setActive(link));
    });

    if ("IntersectionObserver" in window) {
      const pairs = links
        .map((link) => {
          const href = link.getAttribute("href") || "";
          if (!href.startsWith("#")) return null;
          const section = document.getElementById(href.slice(1));
          return section ? { link, section } : null;
        })
        .filter(Boolean);

      if (pairs.length) {
        const observer = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (!entry.isIntersecting) return;
              const match = pairs.find((p) => p.section === entry.target);
              if (match) setActive(match.link);
            });
          },
          { rootMargin: "-20% 0px -65% 0px", threshold: 0 }
        );
        pairs.forEach((p) => observer.observe(p.section));
      }
    }
  }

  /* 4. Mobile Programme Switcher — Keep Active Specialization Centered in Horizontal Rail */
  function initMobileProgrammeNav() {
    const active = document.querySelector(".programme-mobile-nav__link.is-active");
    if (!active || typeof active.scrollIntoView !== "function") return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (window.matchMedia("(max-width: 991px)").matches) {
      active.scrollIntoView({
        behavior: reducedMotion ? "auto" : "smooth",
        block: "nearest",
        inline: "center",
      });
    }
  }

  /* 5. Subtle Reduced-Motion-Safe Scroll Reveals & Staggered Grid Entrances */
  function initInnerReveals() {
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
      { threshold: 0.05, rootMargin: "0px 0px -20px 0px" }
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

  /* 6. Desktop-Only Gentle Photographic Hero Parallax */
  function initInnerParallax() {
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
      const offset = Math.max(0, Math.min(18, scrollY * 0.04));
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
    initFaqModule();
    initValidatedForms();
    initCatalogueJumpNav();
    initMobileProgrammeNav();
    initInnerReveals();
    initInnerParallax();
  });
})();
