/**
 * TIMS INDIA — INNER PAGE INTERACTIVE UTILITIES (VANILLA JS)
 * Handles FAQ live search & expand/collapse all, validated Contact & Brochure
 * forms (honest guidance without fake backend claims), and stream filters.
 */
(function () {
  "use strict";

  /* 1. Searchable FAQ Accordion Controller */
  function initFaqModule() {
    const items = Array.from(document.querySelectorAll("[data-faq-item]"));
    if (!items.length) return;

    const searchInput = document.getElementById("faq-search-input");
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

    if (searchInput) {
      searchInput.addEventListener("input", () => {
        const q = searchInput.value.trim().toLowerCase();
        let shown = 0;
        items.forEach((item) => {
          const text = (item.textContent || "").toLowerCase();
          const match = !q || text.includes(q);
          item.hidden = !match;
          if (match) shown += 1;
        });
        if (emptyEl) emptyEl.hidden = shown > 0;
        if (countEl) countEl.textContent = `Showing ${shown} of ${items.length} questions`;
      });
    }
  }

  /* 2. Validated Institutional Forms (Contact & Brochure) */
  function initValidatedForms() {
    document.querySelectorAll("[data-tims-form]").forEach((form) => {
      const statusBox = form.querySelector("[data-form-status]");
      const formType = form.getAttribute("data-tims-form");

      form.addEventListener("submit", (e) => {
        e.preventDefault();
        if (!statusBox) return;

        const data = new FormData(form);
        const firstName = String(data.get("first_name") || "").trim();
        const lastName = String(data.get("last_name") || "").trim();
        const email = String(data.get("email") || "").trim();
        const phone = String(data.get("phone") || "").trim();
        const course = String(data.get("course") || "").trim();
        const message = String(data.get("message") || "").trim();

        const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
        const phoneDigits = phone.replace(/\D/g, "");

        if (!firstName || !emailValid || phoneDigits.length < 10) {
          statusBox.className = "form-status form-status--error is-visible";
          statusBox.innerHTML =
            "<strong>Please check required fields:</strong> Enter your name, a valid email address, and a 10-digit phone number.";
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
        statusBox.innerHTML = `
          <strong>Enquiry details validated for ${fullName}.</strong>
          Because this website runs as a fast static portal, send your prepared request directly to our Pune Admissions Desk using one click below:
          <div class="form-status__actions">
            <a href="${mailtoHref}" class="btn btn--primary btn--sm">Send via Email (admission@timsindia.com)</a>
            <a href="${waHref}" target="_blank" rel="noopener noreferrer" class="btn btn--outline btn--sm">Send via WhatsApp</a>
          </div>
        `;
      });
    });
  }

  /* 3. Course Catalogue Active Section Highlight */
  function initCatalogueJumpNav() {
    const links = Array.from(document.querySelectorAll("[data-catalogue-link]"));
    if (!links.length) return;
    links.forEach((link) => {
      link.addEventListener("click", () => {
        links.forEach((l) => l.classList.remove("is-active"));
        link.classList.add("is-active");
      });
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    initFaqModule();
    initValidatedForms();
    initCatalogueJumpNav();
  });
})();
