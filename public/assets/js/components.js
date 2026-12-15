/**
 * TIMS INDIA — REUSABLE UNIVERSITY COMPONENT ENGINE (PHASE 3 REDESIGN)
 * Renders institutional top utility strip, translucent-on-scroll sticky masthead
 * with exact original 6-item navigation hierarchy, accessible glassmorphic Mega Menus,
 * nested submenus, smooth mobile drawer with animated icon + focus trap + accordion
 * transitions, institutional footer, and floating WhatsApp Admissions Desk.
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

  /* Lucide-compatible fallback paths so inner pages that do not yet load icons.js
     render identical 1.75px minimal SVG geometry without broken icons. */
  const FALLBACK_PATHS = {
    "chevron-down": '<path d="m6 9 6 6 6-6"/>',
    "external-link":
      '<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
    "arrow-right": '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
    "arrow-up-right": '<path d="M7 7h10v10"/><path d="M7 17 17 7"/>',
    "x": '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    "map-pin":
      '<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>',
    "phone":
      '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>',
    "mail":
      '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
    "globe":
      '<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>',
    "instagram":
      '<rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>',
    "whatsapp":
      '<path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>',
    "credit-card":
      '<rect width="20" height="14" x="2" y="5" rx="2"/><line x1="2" x2="22" y1="10" y2="10"/>',
    "book-open":
      '<path d="M12 7v14"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/>',
  };

  function icon(name, size, extraClass) {
    if (window.TIMS_ICONS && typeof window.TIMS_ICONS.render === "function") {
      const rendered = window.TIMS_ICONS.render(name, {
        size: size || 16,
        strokeWidth: 1.75,
        className: extraClass || "",
      });
      if (rendered) return rendered;
    }
    const body = FALLBACK_PATHS[name];
    if (!body) return "";
    const px = Number(size) || 16;
    const cls = extraClass ? ` class="tims-icon ${extraClass}"` : ' class="tims-icon"';
    return `<svg${cls} width="${px}" height="${px}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
  }

  /* ---------- 1. Institutional Masthead + Original 6-Item Hierarchy ---------- */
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
                                    <span class="mega-sublink__title">
                                      <span>${child.label}</span>
                                      ${icon("arrow-right", 13, "mega-link__arrow")}
                                    </span>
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
                          ${link.external ? icon("external-link", 13, "mega-link__ext") : icon("arrow-right", 13, "mega-link__arrow")}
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
                <div class="mega-featured__top">
                  <span class="mega-featured__kicker">${item.featured.kicker}</span>
                  <span class="mega-featured__icon">${icon("book-open", 16)}</span>
                </div>
                <div class="mega-featured__title">${item.featured.title}</div>
                <p class="mega-featured__desc">${item.featured.desc}</p>
                <a class="mega-featured__cta" href="${item.featured.ctaHref}">
                  <span>${item.featured.ctaLabel}</span>
                  ${icon("arrow-right", 14, "mega-featured__arrow")}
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
                ${icon("chevron-down", 14, "masthead-nav__chevron")}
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
              const accentCls = link.accent ? " mobile-nav__sublink--accent" : "";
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
                        ${icon("chevron-down", 15, "masthead-nav__chevron")}
                      </button>
                    </div>
                    <div class="mobile-nav__collapse" id="mobile-nested-${idx}-${subIdx}">
                      <ul class="mobile-nav__nestedlist">
                        ${nestedLinksHtml}
                      </ul>
                    </div>
                  </li>
                `;
              }

              return `
                <li>
                  <a class="mobile-nav__sublink${activeCls}${accentCls}" href="${link.href}"${extAttrs}${
                linkActive ? ' aria-current="page"' : ""
              }>
                    <span>${link.label}</span>
                    ${link.external ? icon("external-link", 13) : ""}
                  </a>
                </li>
              `;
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
                ${icon("chevron-down", 16, "masthead-nav__chevron")}
              </button>
              <div class="mobile-nav__collapse" id="mobile-sub-${idx}">
                <ul class="mobile-nav__sublist">
                  ${subLinksHtml}
                </ul>
              </div>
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
            <span class="utility-strip__item">
              ${icon("map-pin", 13)}
              <span>${CONFIG.contact.city}</span>
            </span>
            <span class="utility-strip__sep" aria-hidden="true">&middot;</span>
            <a href="${CONFIG.contact.phoneHref}" class="utility-strip__item tabular-nums">
              ${icon("phone", 13)}
              <span>${CONFIG.contact.phoneDisplay}</span>
            </a>
            <span class="utility-strip__sep" aria-hidden="true">&middot;</span>
            <a href="mailto:${CONFIG.contact.emailGeneral}" class="utility-strip__item">
              ${icon("mail", 13)}
              <span>${CONFIG.contact.emailGeneral}</span>
            </a>
          </div>
          <div class="utility-strip__right">
            <a href="/generate-your-apaar-abc-id/"${isPathActive("/generate-your-apaar-abc-id/") ? ' class="is-active" aria-current="page"' : ""}>APAAR / ABC ID</a>
            <span class="utility-strip__sep" aria-hidden="true">&middot;</span>
            <a href="/contact/"${isPathActive("/contact/") ? ' class="is-active" aria-current="page"' : ""}>Contact Us</a>
            <span class="utility-strip__sep" aria-hidden="true">&middot;</span>
            <a href="${CONFIG.payments.razorpayPaymentLink}" target="_blank" rel="noopener noreferrer" class="utility-strip__pay">
              <span>Pay Online</span>
              ${icon("external-link", 12)}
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
            <a href="/contact/" class="btn btn--primary btn--sm${isPathActive("/contact/") ? " is-active" : ""}"${isPathActive("/contact/") ? ' aria-current="page"' : ""}>
              <span>Contact Us</span>
              ${icon("arrow-right", 14)}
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
            <span class="mobile-toggle__bars" aria-hidden="true">
              <span class="mobile-toggle__bar"></span>
              <span class="mobile-toggle__bar"></span>
              <span class="mobile-toggle__bar"></span>
            </span>
          </button>
        </div>
      </header>

      <div class="mobile-drawer" id="mobile-drawer" aria-hidden="true" inert>
        <div class="mobile-drawer__backdrop" data-mobile-close></div>
        <div class="mobile-drawer__panel" role="dialog" aria-modal="true" aria-label="Mobile Navigation">
          <div class="mobile-drawer__head">
            <a href="/" class="mobile-drawer__brand" aria-label="TIMS India Home">
              <img
                src="${CONFIG.brand.logoUrl}"
                alt="TIMS India"
                class="mobile-drawer__logo"
                referrerpolicy="no-referrer"
                onerror="this.onerror=null; this.src='${CONFIG.brand.logoFallbackUrl}';"
              />
            </a>
            <button type="button" class="mobile-drawer__close" data-mobile-close aria-label="Close navigation menu">
              ${icon("x", 18)}
            </button>
          </div>
          <nav class="mobile-nav" aria-label="Mobile Primary Navigation">
            <ul class="mobile-nav__list">
              ${mobileItemsHtml}
            </ul>
          </nav>
          <div class="mobile-drawer__foot">
            <a href="/contact/" class="btn btn--primary">
              <span>Contact &amp; Admissions Enquiry</span>
              ${icon("arrow-right", 15)}
            </a>
            <a
              href="${CONFIG.payments.razorpayPaymentLink}"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn--secondary"
            >
              <span>Pay Online (Razorpay)</span>
              ${icon("external-link", 14)}
            </a>
            <a href="${CONFIG.contact.phoneHref}" class="btn btn--outline">
              ${icon("phone", 15)}
              <span class="tabular-nums">Call ${CONFIG.contact.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>
    `;

    wireHeaderInteractions();
  }

  function wireHeaderInteractions() {
    const masthead = document.getElementById("site-header");
    const menus = Array.from(document.querySelectorAll("[data-nav-menu]"));
    const closeTimers = new WeakMap();

    /* Sticky Header Scroll State (rAF-throttled, zero layout shift) */
    if (masthead) {
      let ticking = false;
      const syncScrollState = () => {
        masthead.classList.toggle("is-scrolled", window.scrollY > 12);
        ticking = false;
      };
      syncScrollState();
      window.addEventListener(
        "scroll",
        () => {
          if (!ticking) {
            ticking = true;
            window.requestAnimationFrame(syncScrollState);
          }
        },
        { passive: true }
      );
    }

    function cancelCloseTimer(item) {
      const t = closeTimers.get(item);
      if (t) {
        clearTimeout(t);
        closeTimers.delete(item);
      }
    }

    function closeAllMenus(except, restoreFocus) {
      menus.forEach((item) => {
        if (item !== except) {
          cancelCloseTimer(item);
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
      const panel = item.querySelector(".mega-panel");
      if (!trigger) return;

      trigger.addEventListener("click", (e) => {
        e.stopPropagation();
        cancelCloseTimer(item);
        const willOpen = !item.classList.contains("is-open");
        closeAllMenus(item, false);
        item.classList.toggle("is-open", willOpen);
        trigger.setAttribute("aria-expanded", String(willOpen));
      });

      trigger.addEventListener("keydown", (e) => {
        if (e.key === "ArrowDown" || e.key === "Enter" || e.key === " ") {
          if (e.key === "ArrowDown") {
            e.preventDefault();
            cancelCloseTimer(item);
            closeAllMenus(item, false);
            item.classList.add("is-open");
            trigger.setAttribute("aria-expanded", "true");
            const firstLink = item.querySelector(".mega-panel a");
            if (firstLink) firstLink.focus();
          }
        }
      });

      if (panel) {
        panel.addEventListener("keydown", (e) => {
          if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
          const links = Array.from(panel.querySelectorAll("a[href]"));
          const idx = links.indexOf(document.activeElement);
          if (idx === -1) return;
          e.preventDefault();
          const nextIdx =
            e.key === "ArrowDown"
              ? (idx + 1) % links.length
              : (idx - 1 + links.length) % links.length;
          links[nextIdx].focus();
        });
      }

      item.addEventListener("mouseenter", () => {
        if (window.matchMedia("(hover: hover) and (min-width: 992px)").matches) {
          cancelCloseTimer(item);
          closeAllMenus(item, false);
          item.classList.add("is-open");
          trigger.setAttribute("aria-expanded", "true");
        }
      });

      item.addEventListener("mouseleave", () => {
        if (window.matchMedia("(hover: hover) and (min-width: 992px)").matches) {
          cancelCloseTimer(item);
          const timer = setTimeout(() => {
            item.classList.remove("is-open");
            trigger.setAttribute("aria-expanded", "false");
          }, 110);
          closeTimers.set(item, timer);
        }
      });

      item.addEventListener("focusout", (e) => {
        if (e.relatedTarget && !item.contains(e.relatedTarget)) {
          cancelCloseTimer(item);
          item.classList.remove("is-open");
          trigger.setAttribute("aria-expanded", "false");
        }
      });
    });

    /* Mobile Drawer with Focus Trap, Scroll Lock & Close-on-Navigate */
    const openBtn = document.getElementById("mobile-menu-open");
    const drawer = document.getElementById("mobile-drawer");
    const panel = drawer ? drawer.querySelector(".mobile-drawer__panel") : null;
    const closeBtns = document.querySelectorAll("[data-mobile-close]");

    function getDrawerFocusable() {
      if (!panel) return [];
      return Array.from(
        panel.querySelectorAll(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      ).filter((el) => el.offsetParent !== null);
    }

    function openMobileDrawer() {
      if (!drawer || !openBtn) return;
      drawer.inert = false;
      drawer.removeAttribute("inert");
      drawer.classList.add("is-open");
      drawer.setAttribute("aria-hidden", "false");
      openBtn.classList.add("is-open");
      openBtn.setAttribute("aria-expanded", "true");
      openBtn.setAttribute("aria-label", "Close navigation menu");
      document.documentElement.classList.add("is-locked");
      document.body.classList.add("is-locked");
      const closeBtn = drawer.querySelector(".mobile-drawer__close");
      if (closeBtn) {
        window.requestAnimationFrame(() => closeBtn.focus());
      }
    }

    function closeMobileDrawer(restoreFocus) {
      if (!drawer || !openBtn) return;
      const wasOpen = drawer.classList.contains("is-open");
      if (!wasOpen) return;
      drawer.classList.remove("is-open");
      drawer.setAttribute("aria-hidden", "true");
      drawer.inert = true;
      openBtn.classList.remove("is-open");
      openBtn.setAttribute("aria-expanded", "false");
      openBtn.setAttribute("aria-label", "Open navigation menu");
      document.documentElement.classList.remove("is-locked");
      document.body.classList.remove("is-locked");
      if (restoreFocus !== false) openBtn.focus();
    }

    if (openBtn) {
      openBtn.addEventListener("click", () => {
        if (drawer && drawer.classList.contains("is-open")) {
          closeMobileDrawer(true);
        } else {
          openMobileDrawer();
        }
      });
    }

    closeBtns.forEach((btn) => btn.addEventListener("click", () => closeMobileDrawer(true)));

    if (drawer) {
      drawer.querySelectorAll("a[href]").forEach((link) => {
        link.addEventListener("click", () => closeMobileDrawer(false));
      });
    }

    document.addEventListener("click", (e) => {
      if (!e.target.closest("[data-nav-menu]")) {
        closeAllMenus(null, false);
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeAllMenus(null, true);
        closeMobileDrawer(true);
        return;
      }

      if (e.key === "Tab" && drawer && drawer.classList.contains("is-open")) {
        const focusable = getDrawerFocusable();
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

    /* Close mobile drawer if viewport expands past tablet breakpoint */
    const desktopMq = window.matchMedia("(min-width: 992px)");
    if (desktopMq.addEventListener) {
      desktopMq.addEventListener("change", (e) => {
        if (e.matches) closeMobileDrawer(false);
      });
    }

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
      .map((l) => {
        const active = isPathActive(l.href, l.href === "/");
        return `<li><a href="${l.href}"${active ? ' class="is-active" aria-current="page"' : ""}>${l.label}</a></li>`;
      })
      .join("");

    const courseLinksHtml = CONFIG.footer.popularCourses
      .map((l) => {
        const active = isPathActive(l.href, false);
        return `<li><a href="${l.href}"${active ? ' class="is-active" aria-current="page"' : ""}>${l.label}</a></li>`;
      })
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
          ${icon(s.icon, 16)}
          <span>${s.label}</span>
        </a>
      `
      )
      .join("");

    mount.innerHTML = `
      <footer class="site-footer">
        <div class="container site-footer__top">
          <div class="site-footer__identity">
            <a href="/" class="site-footer__brand" aria-label="TIMS India Home">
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

          <div class="site-footer__col">
            <h3 class="site-footer__heading">Institute &amp; Student Links</h3>
            <ul class="site-footer__links">
              ${featureLinksHtml}
            </ul>
          </div>

          <div class="site-footer__col">
            <h3 class="site-footer__heading">Academic Programmes</h3>
            <ul class="site-footer__links">
              ${courseLinksHtml}
            </ul>
          </div>

          <div class="site-footer__col">
            <h3 class="site-footer__heading">Pune Admission Office</h3>
            <ul class="site-footer__contact">
              <li class="site-footer__contact-item">
                <span class="site-footer__contact-icon">${icon("map-pin", 15)}</span>
                <div>
                  <strong>Campus Address</strong><br />
                  ${CONFIG.contact.address}
                </div>
              </li>
              <li class="site-footer__contact-item">
                <span class="site-footer__contact-icon">${icon("phone", 15)}</span>
                <div>
                  <strong>Admissions Helpline</strong><br />
                  <a href="${CONFIG.contact.phoneHref}" class="tabular-nums">${CONFIG.contact.phoneDisplay}</a>
                </div>
              </li>
              <li class="site-footer__contact-item">
                <span class="site-footer__contact-icon">${icon("mail", 15)}</span>
                <div>
                  <strong>Official Emails</strong><br />
                  <a href="mailto:${CONFIG.contact.emailGeneral}">${CONFIG.contact.emailGeneral}</a><br />
                  <a href="mailto:${CONFIG.contact.emailAdmission}">${CONFIG.contact.emailAdmission}</a>
                </div>
              </li>
              <li class="site-footer__contact-item">
                <span class="site-footer__contact-icon">${icon("globe", 15)}</span>
                <div>
                  <strong>Official Portal</strong><br />
                  <a href="${CONFIG.contact.websiteHref}" target="_blank" rel="noopener noreferrer">${CONFIG.contact.websiteDisplay}</a>
                </div>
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
        ${icon("whatsapp", 18)}
        <span>Admissions Desk</span>
      </a>
    `;
  }

  /* ---------- 3. Shared Accordion & Responsive Table Scroll Hint ---------- */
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

  function initTableScrollHints() {
    const wraps = Array.from(document.querySelectorAll(".table-wrap"));
    if (!wraps.length) return;

    function ensureHint(wrap) {
      if (wrap.nextElementSibling && wrap.nextElementSibling.classList.contains("table-scroll-note")) {
        return;
      }
      const note = document.createElement("div");
      note.className = "table-scroll-note";
      note.setAttribute("aria-hidden", "true");
      note.textContent = "Swipe horizontally to view all columns \u2192";
      wrap.insertAdjacentElement("afterend", note);
    }

    function updateWrap(wrap) {
      const canScroll = wrap.scrollWidth > wrap.clientWidth + 2;
      const atEnd = wrap.scrollLeft + wrap.clientWidth >= wrap.scrollWidth - 2;
      wrap.classList.toggle("is-scrollable", canScroll);
      wrap.classList.toggle("is-scrolled-end", !canScroll || atEnd);
      if (canScroll) ensureHint(wrap);
    }

    wraps.forEach((wrap) => {
      updateWrap(wrap);
      wrap.addEventListener("scroll", () => updateWrap(wrap), { passive: true });
    });

    window.addEventListener("resize", () => wraps.forEach(updateWrap), { passive: true });
  }

  document.addEventListener("DOMContentLoaded", () => {
    renderHeader();
    renderFooter();
    initAccordions();
    initTableScrollHints();
  });
})();
