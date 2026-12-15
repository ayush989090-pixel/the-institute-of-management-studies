/**
 * TIMS INDIA — REUSABLE UNIVERSITY COMPONENT ENGINE (VANILLA JS)
 * Renders institutional top utility strip, pure-white sticky masthead with
 * exact original navigation hierarchy, accessible Mega Menus, nested submenus,
 * nested mobile drawer accordions, institutional footer, and verified socials.
 */
(function () {
  "use strict";

  const CONFIG = window.TIMS_CONFIG;
  if (!CONFIG) return;

  function normalizePath(path) {
    if (!path || path === "/index.html") return "/";
    let clean = path.replace(/index\.html$/, "");
    if (!clean.startsWith("/")) clean = "/" + clean;
    if (clean.length > 1 && !clean.endsWith("/")) clean += "/";
    return clean;
  }

  const currentPath = normalizePath(window.location.pathname);

  function isPathActive(href, exactOnly) {
    if (!href || href.startsWith("http")) return false;
    const normalized = normalizePath(href);
    if (exactOnly || normalized === "/") {
      return currentPath === normalized;
    }
    return currentPath === normalized;
  }

  function matchesPrefixes(prefixes) {
    if (!Array.isArray(prefixes)) return false;
    return prefixes.some((prefix) => {
      if (prefix.endsWith("/")) {
        return currentPath === normalizePath(prefix);
      }
      return currentPath.startsWith(prefix);
    });
  }

  function isLinkOrChildActive(link) {
    if (isPathActive(link.href, link.exactOnly)) return true;
    if (matchesPrefixes(link.activePrefixes)) return true;
    if (Array.isArray(link.children)) {
      return link.children.some((child) => isLinkOrChildActive(child));
    }
    return false;
  }

  function isTopItemActive(item) {
    if (item.exactOnly) return isPathActive(item.href, true);
    if (isPathActive(item.href, false)) return true;
    if (matchesPrefixes(item.activePrefixes)) return true;
    if (Array.isArray(item.columns)) {
      return item.columns.some((col) =>
        (col.links || []).some((link) => isLinkOrChildActive(link))
      );
    }
    return false;
  }

  const ICONS = {
    chevronDown:
      '<svg class="masthead-nav__chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"></polyline></svg>',
    menu:
      '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>',
    close:
      '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>',
    external:
      '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>',
    arrowRight:
      '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>',
    instagram:
      '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>',
    whatsapp:
      '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>',
  };

  /* ---------- 1. Institutional Masthead + Original Hierarchy Mega Menus ---------- */
  function renderHeader() {
    const mount = document.querySelector('[data-component="site-header"]');
    if (!mount) return;

    const desktopItemsHtml = CONFIG.navigation
      .map((item, idx) => {
        const isActive = isTopItemActive(item);

        if (item.columns && item.columns.length > 0) {
          const colCount = item.columns.length + (item.featured ? 1 : 0);

          const colsHtml = item.columns
            .map((col) => {
              const linksHtml = col.links
                .map((link) => {
                  const linkActive = isPathActive(link.href) || matchesPrefixes(link.activePrefixes);
                  const activeCls = linkActive ? " is-active" : "";
                  const accentCls = link.accent ? " mega-link--accent" : "";
                  const extAttrs = link.external
                    ? ' target="_blank" rel="noopener noreferrer"'
                    : "";

                  const nestedHtml =
                    Array.isArray(link.children) && link.children.length > 0
                      ? `<ul class="mega-sublist">
                          ${link.children
                            .map((child) => {
                              const childActive = isPathActive(child.href) ? " is-active" : "";
                              return `
                                <li>
                                  <a class="mega-sublink${childActive}" href="${child.href}"${
                                childActive ? ' aria-current="page"' : ""
                              }>
                                    <span class="mega-sublink__title">${child.label}</span>
                                    ${
                                      child.desc
                                        ? `<span class="mega-sublink__desc">${child.desc}</span>`
                                        : ""
                                    }
                                  </a>
                                </li>
                              `;
                            })
                            .join("")}
                        </ul>`
                      : "";

                  return `
                    <li>
                      <a class="mega-link${activeCls}${accentCls}" href="${link.href}"${extAttrs}${
                    linkActive ? ' aria-current="page"' : ""
                  }>
                        <span class="mega-link__title">
                          <span>${link.label}</span>
                          ${link.external ? ICONS.external : ""}
                        </span>
                        ${link.desc ? `<span class="mega-link__desc">${link.desc}</span>` : ""}
                      </a>
                      ${nestedHtml}
                    </li>
                  `;
                })
                .join("");

              return `
                <div class="mega-col">
                  <div class="mega-col__heading">${col.heading}</div>
                  <ul class="mega-col__list">${linksHtml}</ul>
                </div>
              `;
            })
            .join("");

          const featuredHtml = item.featured
            ? `
              <div class="mega-featured">
                <div class="mega-featured__kicker">${item.featured.kicker}</div>
                <div class="mega-featured__title">${item.featured.title}</div>
                <p class="mega-featured__desc">${item.featured.desc}</p>
                <a class="mega-featured__cta" href="${item.featured.ctaHref}">
                  <span>${item.featured.ctaLabel}</span>
                  ${ICONS.arrowRight}
                </a>
              </div>
            `
            : "";

          const panelType = item.mega
            ? "mega-panel mega-panel--wide"
            : "mega-panel mega-panel--compact";

          return `
            <li class="masthead-nav__item${item.mega ? " masthead-nav__item--mega" : ""}" data-nav-menu>
              <button
                type="button"
                class="masthead-nav__trigger${isActive ? " is-active" : ""}"
                aria-expanded="false"
                aria-controls="mega-menu-${idx}"
              >
                <span>${item.label}</span>
                ${ICONS.chevronDown}
              </button>
              <div class="${panelType}" id="mega-menu-${idx}" data-cols="${colCount}">
                <div class="mega-panel__grid">
                  ${colsHtml}
                  ${featuredHtml}
                </div>
              </div>
            </li>
          `;
        }

        const activeCls = isActive ? " is-active" : "";
        return `
          <li class="masthead-nav__item">
            <a class="masthead-nav__link${activeCls}" href="${item.href}"${
          isActive ? ' aria-current="page"' : ""
        }>${item.label}</a>
          </li>
        `;
      })
      .join("");

    const mobileItemsHtml = CONFIG.navigation
      .map((item, idx) => {
        const isActive = isTopItemActive(item);

        if (item.columns && item.columns.length > 0) {
          const allLinks = item.columns.flatMap((col) => col.links || []);
          const subLinksHtml = allLinks
            .map((link, subIdx) => {
              const linkActive = isPathActive(link.href) || matchesPrefixes(link.activePrefixes);
              const activeCls = linkActive ? " is-active" : "";
              const extAttrs = link.external
                ? ' target="_blank" rel="noopener noreferrer"'
                : "";

              if (Array.isArray(link.children) && link.children.length > 0) {
                const nestedOpen = linkActive || link.children.some((c) => isPathActive(c.href));
                const nestedLinksHtml = link.children
                  .map((child) => {
                    const cActive = isPathActive(child.href) ? " is-active" : "";
                    return `<li><a class="mobile-nav__nestedlink${cActive}" href="${child.href}"${
                      cActive ? ' aria-current="page"' : ""
                    }>${child.label}</a></li>`;
                  })
                  .join("");

                return `
                  <li class="mobile-nav__subitem${nestedOpen ? " is-open" : ""}" data-mobile-nested>
                    <div class="mobile-nav__nested-row">
                      <a class="mobile-nav__sublink${activeCls}" href="${link.href}"${
                  linkActive ? ' aria-current="page"' : ""
                }>${link.label}</a>
                      <button
                        type="button"
                        class="mobile-nav__nested-toggle"
                        aria-expanded="${nestedOpen ? "true" : "false"}"
                        aria-controls="mobile-nested-${idx}-${subIdx}"
                        aria-label="Toggle ${link.label} submenu"
                      >
                        ${ICONS.chevronDown}
                      </button>
                    </div>
                    <ul class="mobile-nav__nestedlist" id="mobile-nested-${idx}-${subIdx}">
                      ${nestedLinksHtml}
                    </ul>
                  </li>
                `;
              }

              return `<li><a class="mobile-nav__sublink${activeCls}" href="${link.href}"${extAttrs}${
                linkActive ? ' aria-current="page"' : ""
              }>${link.label}${link.external ? " &nearr;" : ""}</a></li>`;
            })
            .join("");

          return `
            <li class="mobile-nav__item${isActive ? " is-open" : ""}" data-mobile-accordion>
              <button
                type="button"
                class="mobile-nav__trigger${isActive ? " is-active" : ""}"
                aria-expanded="${isActive ? "true" : "false"}"
                aria-controls="mobile-sub-${idx}"
              >
                <span>${item.label}</span>
                ${ICONS.chevronDown}
              </button>
              <ul class="mobile-nav__sublist" id="mobile-sub-${idx}">
                ${subLinksHtml}
              </ul>
            </li>
          `;
        }

        const activeCls = isActive ? " is-active" : "";
        return `
          <li class="mobile-nav__item">
            <a class="mobile-nav__link${activeCls}" href="${item.href}"${
          isActive ? ' aria-current="page"' : ""
        }>${item.label}</a>
          </li>
        `;
      })
      .join("");

    mount.innerHTML = `
      <div class="utility-strip" role="region" aria-label="Institutional Contact and Student Shortcuts">
        <div class="container utility-strip__inner">
          <div class="utility-strip__left">
            <span>${CONFIG.contact.city}</span>
            <span class="utility-strip__sep" aria-hidden="true">&middot;</span>
            <a href="${CONFIG.contact.phoneHref}" class="tabular-nums">${CONFIG.contact.phoneDisplay}</a>
            <span class="utility-strip__sep" aria-hidden="true">&middot;</span>
            <a href="mailto:${CONFIG.contact.emailGeneral}">${CONFIG.contact.emailGeneral}</a>
          </div>
          <div class="utility-strip__right">
            <a href="/generate-your-apaar-abc-id/">APAAR / ABC ID</a>
            <span class="utility-strip__sep" aria-hidden="true">&middot;</span>
            <a href="/contact/">Contact Us</a>
            <span class="utility-strip__sep" aria-hidden="true">&middot;</span>
            <a href="${CONFIG.payments.razorpayPaymentLink}" target="_blank" rel="noopener noreferrer" class="utility-strip__pay">
              Pay Online
            </a>
          </div>
        </div>
      </div>

      <header class="masthead" id="site-header">
        <div class="container masthead__inner">
          <a href="/" class="masthead-brand" aria-label="TIMS India – Home">
            <img
              src="${CONFIG.brand.logoUrl}"
              alt="TIMS India – The Institute of Management Studies"
              class="masthead-brand__logo"
              referrerpolicy="no-referrer"
              onerror="if(!this.dataset.triedFallback){this.dataset.triedFallback='1';this.src='${CONFIG.brand.logoFallbackUrl}';}else{this.classList.add('is-hidden');if(this.nextElementSibling)this.nextElementSibling.classList.add('is-visible');}"
            />
            <span class="masthead-brand__fallback">${CONFIG.brand.shortName}</span>
          </a>

          <nav class="masthead-nav" aria-label="Primary Navigation">
            <ul class="masthead-nav__list">
              ${desktopItemsHtml}
            </ul>
          </nav>

          <div class="masthead__cta">
            <a href="/contact/" class="btn btn--primary btn--sm">
              Contact Us
            </a>
          </div>

          <button
            type="button"
            class="mobile-toggle"
            id="mobile-menu-open"
            aria-label="Open navigation menu"
            aria-expanded="false"
            aria-controls="mobile-drawer"
          >
            ${ICONS.menu}
          </button>
        </div>
      </header>

      <div class="mobile-drawer" id="mobile-drawer" aria-hidden="true">
        <div class="mobile-drawer__backdrop" data-mobile-close></div>
        <div class="mobile-drawer__panel" role="dialog" aria-modal="true" aria-label="Mobile Navigation">
          <div class="mobile-drawer__head">
            <img
              src="${CONFIG.brand.logoUrl}"
              alt="TIMS India"
              class="mobile-drawer__logo"
              referrerpolicy="no-referrer"
              onerror="this.onerror=null; this.src='${CONFIG.brand.logoFallbackUrl}';"
            />
            <button type="button" class="mobile-drawer__close" data-mobile-close aria-label="Close navigation menu">
              ${ICONS.close}
            </button>
          </div>
          <nav class="mobile-nav" aria-label="Mobile Primary Navigation">
            <ul class="mobile-nav__list">
              ${mobileItemsHtml}
            </ul>
          </nav>
          <div class="mobile-drawer__foot">
            <a href="/contact/" class="btn btn--primary">Contact &amp; Admissions Enquiry</a>
            <a
              href="${CONFIG.payments.razorpayPaymentLink}"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn--secondary"
            >
              Pay Online (Razorpay)
            </a>
            <a href="${CONFIG.contact.phoneHref}" class="btn btn--outline">
              Call ${CONFIG.contact.phoneDisplay}
            </a>
          </div>
        </div>
      </div>
    `;

    wireHeaderInteractions();
  }

  function wireHeaderInteractions() {
    const menus = Array.from(document.querySelectorAll("[data-nav-menu]"));

    function closeAllMenus(except, restoreFocus) {
      menus.forEach((item) => {
        if (item !== except) {
          const wasOpen = item.classList.contains("is-open");
          item.classList.remove("is-open");
          const trigger = item.querySelector(".masthead-nav__trigger");
          if (trigger) {
            trigger.setAttribute("aria-expanded", "false");
            if (restoreFocus && wasOpen && item.contains(document.activeElement)) {
              trigger.focus();
            }
          }
        }
      });
    }

    menus.forEach((item) => {
      const trigger = item.querySelector(".masthead-nav__trigger");
      if (!trigger) return;

      trigger.addEventListener("click", (e) => {
        e.stopPropagation();
        const willOpen = !item.classList.contains("is-open");
        closeAllMenus(item, false);
        item.classList.toggle("is-open", willOpen);
        trigger.setAttribute("aria-expanded", String(willOpen));
      });

      trigger.addEventListener("keydown", (e) => {
        if (e.key === "ArrowDown") {
          e.preventDefault();
          closeAllMenus(item, false);
          item.classList.add("is-open");
          trigger.setAttribute("aria-expanded", "true");
          const firstLink = item.querySelector(".mega-panel a");
          if (firstLink) firstLink.focus();
        }
      });

      item.addEventListener("mouseenter", () => {
        if (window.matchMedia("(hover: hover) and (min-width: 1121px)").matches) {
          closeAllMenus(item, false);
          item.classList.add("is-open");
          trigger.setAttribute("aria-expanded", "true");
        }
      });

      item.addEventListener("mouseleave", () => {
        if (window.matchMedia("(hover: hover) and (min-width: 1121px)").matches) {
          item.classList.remove("is-open");
          trigger.setAttribute("aria-expanded", "false");
        }
      });

      item.addEventListener("focusout", (e) => {
        if (e.relatedTarget && !item.contains(e.relatedTarget)) {
          item.classList.remove("is-open");
          trigger.setAttribute("aria-expanded", "false");
        }
      });
    });

    const openBtn = document.getElementById("mobile-menu-open");
    const drawer = document.getElementById("mobile-drawer");
    const closeBtns = document.querySelectorAll("[data-mobile-close]");

    function openMobileDrawer() {
      if (!drawer || !openBtn) return;
      drawer.classList.add("is-open");
      drawer.setAttribute("aria-hidden", "false");
      openBtn.setAttribute("aria-expanded", "true");
      document.body.classList.add("is-locked");
      const closeBtn = drawer.querySelector(".mobile-drawer__close");
      if (closeBtn) closeBtn.focus();
    }

    function closeMobileDrawer() {
      if (!drawer || !openBtn) return;
      const wasOpen = drawer.classList.contains("is-open");
      drawer.classList.remove("is-open");
      drawer.setAttribute("aria-hidden", "true");
      openBtn.setAttribute("aria-expanded", "false");
      document.body.classList.remove("is-locked");
      if (wasOpen) openBtn.focus();
    }

    if (openBtn) openBtn.addEventListener("click", openMobileDrawer);
    closeBtns.forEach((btn) => btn.addEventListener("click", closeMobileDrawer));

    document.addEventListener("click", (e) => {
      if (!e.target.closest("[data-nav-menu]")) {
        closeAllMenus(null, false);
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeAllMenus(null, true);
        closeMobileDrawer();
      }
    });

    document.querySelectorAll("[data-mobile-accordion]").forEach((item) => {
      const trigger = item.querySelector(".mobile-nav__trigger");
      if (!trigger) return;
      trigger.addEventListener("click", () => {
        const isOpen = item.classList.toggle("is-open");
        trigger.setAttribute("aria-expanded", String(isOpen));
      });
    });

    document.querySelectorAll("[data-mobile-nested]").forEach((item) => {
      const toggle = item.querySelector(".mobile-nav__nested-toggle");
      if (!toggle) return;
      toggle.addEventListener("click", () => {
        const isOpen = item.classList.toggle("is-open");
        toggle.setAttribute("aria-expanded", String(isOpen));
      });
    });
  }

  /* ---------- 2. Institutional Footer & Verified Socials Only ---------- */
  function renderFooter() {
    const mount = document.querySelector('[data-component="site-footer"]');
    if (!mount) return;

    const featureLinksHtml = CONFIG.footer.featureLinks
      .map((l) => `<li><a href="${l.href}">${l.label}</a></li>`)
      .join("");

    const courseLinksHtml = CONFIG.footer.popularCourses
      .map((l) => `<li><a href="${l.href}">${l.label}</a></li>`)
      .join("");

    const socialLinksHtml = CONFIG.socials
      .map(
        (s) => `
        <a
          class="footer-social-link"
          href="${s.href}"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="${s.label}"
        >
          ${ICONS[s.icon] || ""}
          <span>${s.label}</span>
        </a>
      `
      )
      .join("");

    mount.innerHTML = `
      <footer class="site-footer">
        <div class="container site-footer__top">
          <div class="site-footer__identity">
            <a href="/" aria-label="TIMS India Home">
              <img
                src="${CONFIG.brand.logoUrl}"
                alt="TIMS India – The Institute of Management Studies"
                class="site-footer__logo"
                loading="lazy"
                referrerpolicy="no-referrer"
                onerror="this.onerror=null; this.src='${CONFIG.brand.logoFallbackUrl}';"
              />
            </a>
            <p class="site-footer__tagline">&lsquo;${CONFIG.brand.tagline}&rsquo;</p>
            <p class="site-footer__desc">
              The Institute of Management Studies (TIMS), Pune &mdash; Admission &amp; Counselling Center facilitating access to recognized undergraduate, postgraduate, healthcare, diploma, and open schooling programmes across accredited Indian universities.
            </p>
            <div class="site-footer__socials" aria-label="Verified TIMS India Channels">
              ${socialLinksHtml}
            </div>
          </div>

          <div>
            <h3 class="site-footer__heading">Institute &amp; Student Links</h3>
            <ul class="site-footer__links">
              ${featureLinksHtml}
            </ul>
          </div>

          <div>
            <h3 class="site-footer__heading">Academic Programmes</h3>
            <ul class="site-footer__links">
              ${courseLinksHtml}
            </ul>
          </div>

          <div>
            <h3 class="site-footer__heading">Pune Admission Office</h3>
            <ul class="site-footer__contact">
              <li>
                <strong>Campus Address</strong><br />
                ${CONFIG.contact.address}
              </li>
              <li>
                <strong>Admissions Helpline</strong><br />
                <a href="${CONFIG.contact.phoneHref}" class="tabular-nums">${CONFIG.contact.phoneDisplay}</a>
              </li>
              <li>
                <strong>Official Emails</strong><br />
                <a href="mailto:${CONFIG.contact.emailGeneral}">${CONFIG.contact.emailGeneral}</a><br />
                <a href="mailto:${CONFIG.contact.emailAdmission}">${CONFIG.contact.emailAdmission}</a>
              </li>
              <li>
                <strong>Official Portal</strong><br />
                <a href="${CONFIG.contact.websiteHref}" target="_blank" rel="noopener noreferrer">${CONFIG.contact.websiteDisplay}</a>
              </li>
            </ul>
          </div>
        </div>

        <div class="site-footer__bottom">
          <div class="container site-footer__bottom-inner">
            <div>&copy; ${new Date().getFullYear()} TIMS INDIA &mdash; The Institute of Management Studies, Pune.</div>
            <div class="site-footer__legal">
              <a href="/terms-and-conditions/">Terms &amp; Conditions</a>
              <span aria-hidden="true">&middot;</span>
              <a href="/bank-details/">Bank Details</a>
              <span aria-hidden="true">&middot;</span>
              <a href="/faqs/">FAQs</a>
              <span aria-hidden="true">&middot;</span>
              <a href="${CONFIG.payments.razorpayPaymentLink}" target="_blank" rel="noopener noreferrer">Pay Online</a>
            </div>
          </div>
        </div>
      </footer>

      <a
        href="${CONFIG.contact.whatsappHref}"
        target="_blank"
        rel="noopener noreferrer"
        class="whatsapp-fab"
        aria-label="WhatsApp Admissions Counselling"
      >
        ${ICONS.whatsapp}
        <span>Admissions Desk</span>
      </a>
    `;
  }

  /* ---------- 3. Shared Accordion Utilities ---------- */
  function initAccordions() {
    document.querySelectorAll("[data-accordion]").forEach((group) => {
      group.querySelectorAll(".accordion__trigger").forEach((trigger) => {
        trigger.addEventListener("click", () => {
          const item = trigger.closest(".accordion__item");
          if (!item) return;
          const isOpen = item.classList.toggle("is-open");
          trigger.setAttribute("aria-expanded", String(isOpen));
        });
      });
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    renderHeader();
    renderFooter();
    initAccordions();
  });
})();
