/**
 * TIMS INDIA — REUSABLE UNIVERSITY COMPONENT ENGINE
 * Renders institutional top utility strip, sticky masthead with the 6-item
 * navigation hierarchy, accessible Mega Menus, nested submenus, mobile drawer
 * with accordion transitions, institutional footer, and floating WhatsApp desk.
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

  /* Inline vector icon fallbacks for shared navigation and UI controls. */
  const FALLBACK_PATHS = {
    "chevron-down": '<path d="m6 9 6 6 6-6"/>',
    "external-link":
      '<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
    "arrow-right": '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
    "arrow-up-right": '<path d="M7 7h10v10"/><path d="M7 17 17 7"/>',
    "arrow-up": '<path d="m5 12 7-7 7 7"/><path d="M12 19V5"/>',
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
      '<path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z"/>',
    "whatsapp":
      '<path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/>',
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
    if (name === "whatsapp" || name === "instagram") {
      return `<svg${cls} width="${px}" height="${px}" viewBox="0 0 24 24" fill="currentColor" stroke="none" aria-hidden="true">${body}</svg>`;
    }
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
    const hoverOpenedItems = new WeakSet();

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
          hoverOpenedItems.delete(item);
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
        if (hoverOpenedItems.has(item) && item.classList.contains("is-open")) {
          hoverOpenedItems.delete(item);
          closeAllMenus(item, false);
          item.classList.add("is-open");
          trigger.setAttribute("aria-expanded", "true");
          return;
        }
        hoverOpenedItems.delete(item);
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
          const wasOpen = item.classList.contains("is-open");
          closeAllMenus(item, false);
          if (!wasOpen) {
            hoverOpenedItems.add(item);
          }
          item.classList.add("is-open");
          trigger.setAttribute("aria-expanded", "true");
        }
      });

      item.addEventListener("mouseleave", () => {
        if (window.matchMedia("(hover: hover) and (min-width: 992px)").matches) {
          cancelCloseTimer(item);
          const timer = setTimeout(() => {
            hoverOpenedItems.delete(item);
            item.classList.remove("is-open");
            trigger.setAttribute("aria-expanded", "false");
          }, 110);
          closeTimers.set(item, timer);
        }
      });

      item.addEventListener("focusout", (e) => {
        if (e.relatedTarget && !item.contains(e.relatedTarget)) {
          cancelCloseTimer(item);
          hoverOpenedItems.delete(item);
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

  /* ---------- 2. Institutional Footer (Restored Links + Back to Top + Copyright Bar) & Floating WhatsApp Desk ---------- */
  function renderFooterLinksGroup(heading, links) {
    const itemsHtml = links
      .map((link) => {
        const isExt = Boolean(link.external) || /^https?:\/\//i.test(link.href || "");
        const active = !isExt && isPathActive(link.href, link.href === "/");
        const activeAttrs = active ? ' class="site-footer__link is-active" aria-current="page"' : ' class="site-footer__link"';
        const extAttrs = isExt ? ' target="_blank" rel="noopener noreferrer"' : "";
        return `
          <li>
            <a href="${link.href}"${activeAttrs}${extAttrs}>
              <span>${link.label}</span>
              ${isExt ? icon("external-link", 12, "site-footer__ext") : ""}
            </a>
          </li>
        `;
      })
      .join("");

    return `
      <div class="site-footer__col">
        <h2 class="site-footer__heading">${heading}</h2>
        <ul class="site-footer__list">
          ${itemsHtml}
        </ul>
      </div>
    `;
  }

  function renderFooter() {
    const mount = document.querySelector('[data-component="site-footer"]');
    if (!mount) return;

    const featureLinks = Array.isArray(CONFIG.footer && CONFIG.footer.featureLinks)
      ? CONFIG.footer.featureLinks
      : [];
    const popularCourses = Array.isArray(CONFIG.footer && CONFIG.footer.popularCourses)
      ? CONFIG.footer.popularCourses
      : [];

    const instituteLinks = featureLinks.slice(0, 6);
    const remainingFeatureLinks = featureLinks.slice(6);
    const serviceLinks = [
      ...remainingFeatureLinks,
      { label: "Eligibility Check", href: "/eligibility-check/" },
      { label: "Academic Section", href: "/academic-section/" },
      { label: "Bank Details (RTGS / NEFT)", href: "/bank-details/" },
      { label: "Pay Online (Razorpay)", href: CONFIG.payments.razorpayPaymentLink, external: true },
    ];

    mount.innerHTML = `
      <footer class="site-footer" role="contentinfo">
        <div class="site-footer__main">
          <div class="container">
            <nav class="site-footer__grid" aria-label="Footer Navigation">
              ${renderFooterLinksGroup("Institute &amp; About", instituteLinks)}
              ${renderFooterLinksGroup("Academic Programmes", popularCourses)}
              ${renderFooterLinksGroup("Student Corner &amp; Services", serviceLinks)}
            </nav>
          </div>
        </div>

        <div class="site-footer__backtop" id="tims-back-to-top-wrap" hidden>
          <div class="container site-footer__backtop-inner">
            <button
              type="button"
              class="back-to-top-btn"
              id="tims-back-to-top"
              aria-label="Back to Top"
              hidden
            >
              ${icon("arrow-up", 15)}
              <span>Back to Top</span>
            </button>
          </div>
        </div>

        <div class="site-footer__bottom">
          <div class="container site-footer__inner">
            <p class="site-footer__copy">Copyright &copy; 2024 TIMS INDIA</p>
            <p class="site-footer__credits">
              Created &amp; Crafted By
              <a
                href="https://www.conzex.com/"
                target="_blank"
                rel="noopener noreferrer"
                class="site-footer__credit"
              >CONZEX GLOBAL</a>
            </p>
          </div>
        </div>
      </footer>

      <a
        href="${CONFIG.contact.whatsappHref}"
        target="_blank"
        rel="noopener noreferrer"
        class="whatsapp-fab"
        aria-label="Chat with TIMS India Admissions Desk on WhatsApp"
        title="Chat on WhatsApp Admissions Desk"
      >
        <span class="whatsapp-fab__icon" aria-hidden="true">${icon("whatsapp", 20)}</span>
        <span class="whatsapp-fab__label">WhatsApp</span>
      </a>
    `;

    initBackToTop();
  }

  function initBackToTop() {
    const wrap = document.getElementById("tims-back-to-top-wrap");
    const btn = document.getElementById("tims-back-to-top");
    if (!wrap || !btn) return;

    const SCROLL_THRESHOLD = 240;
    let ticking = false;

    function syncVisibility() {
      const scrolled = (window.scrollY || window.pageYOffset || 0) > SCROLL_THRESHOLD;
      wrap.hidden = !scrolled;
      btn.hidden = !scrolled;
      ticking = false;
    }

    syncVisibility();

    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          ticking = true;
          window.requestAnimationFrame(syncVisibility);
        }
      },
      { passive: true }
    );

    btn.addEventListener("click", () => {
      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({
        top: 0,
        behavior: reducedMotion ? "auto" : "smooth",
      });
    });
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

  /* ---------- 4. Interactive Seamless Marquee Controller ---------- */
  function initMarquees() {
    const marquees = Array.from(document.querySelectorAll(".tims-marquee"));
    if (!marquees.length) return;

    const reducedMotionMq = window.matchMedia("(prefers-reduced-motion: reduce)");
    let lastInputWasKeyboard = false;

    document.addEventListener(
      "keydown",
      (e) => {
        if (
          e.key === "Tab" ||
          e.key === "Enter" ||
          e.key === " " ||
          e.key.startsWith("Arrow")
        ) {
          lastInputWasKeyboard = true;
        }
      },
      true
    );

    document.addEventListener(
      "pointerdown",
      () => {
        lastInputWasKeyboard = false;
      },
      true
    );

    function parseDurationSeconds(el) {
      const raw = window.getComputedStyle(el).getPropertyValue("--marquee-duration").trim();
      if (!raw) return 42;
      if (raw.endsWith("ms")) {
        const ms = parseFloat(raw);
        return Number.isFinite(ms) && ms > 0 ? ms / 1000 : 42;
      }
      const sec = parseFloat(raw);
      return Number.isFinite(sec) && sec > 0 ? sec : 42;
    }

    function wrapOffset(value, period) {
      if (!period || period <= 0) return 0;
      let res = value % period;
      if (res > 0) res -= period;
      if (Object.is(res, -0)) res = 0;
      return res;
    }

    marquees.forEach((marquee) => {
      const viewport = marquee.querySelector(".tims-marquee__viewport");
      const track = marquee.querySelector(".tims-marquee__track");
      const firstGroup = track ? track.querySelector(".tims-marquee__group") : null;
      if (!viewport || !track || !firstGroup) return;

      const direction = marquee.classList.contains("tims-marquee--reverse") ? 1 : -1;

      let period = 0;
      let baseSpeed = 0;
      let currentSpeed = 0;
      let offset = 0;
      let inertiaVx = 0;

      let isHovered = false;
      let isFocusPaused = false;
      let isPointerDown = false;
      let isDragging = false;
      let activePointerId = null;
      let activePointerType = "mouse";
      let startX = 0;
      let startY = 0;
      let lastX = 0;
      let lastMoveTime = 0;
      let dragVelocity = 0;
      let gestureAxis = null;
      let dragStartScrollLeft = 0;
      let suppressNextClick = false;
      let suppressResetTimer = null;
      let resumeCooldownUntil = 0;
      let rafId = 0;
      let lastFrameTime = 0;

      function ensureCoverage() {
        if (reducedMotionMq.matches || period <= 0) return;
        const vpWidth = viewport.clientWidth || 0;
        if (!vpWidth) return;

        const existingClones = track.querySelectorAll('[data-marquee-extra-clone="true"]');
        const neededGroups = Math.max(2, Math.ceil(vpWidth / period) + 1);
        const currentGroups = track.children.length;

        if (currentGroups < neededGroups) {
          for (let i = currentGroups; i < neededGroups; i++) {
            const clone = firstGroup.cloneNode(true);
            clone.setAttribute("aria-hidden", "true");
            clone.setAttribute("data-marquee-clone", "true");
            clone.setAttribute("data-marquee-extra-clone", "true");
            clone.querySelectorAll("a, button, input, [tabindex]").forEach((el) => {
              el.setAttribute("tabindex", "-1");
            });
            track.appendChild(clone);
          }
        } else if (currentGroups > neededGroups && existingClones.length > 0) {
          const excess = Math.min(existingClones.length, currentGroups - neededGroups);
          for (let i = 0; i < excess; i++) {
            existingClones[existingClones.length - 1 - i].remove();
          }
        }
      }

      function measure() {
        if (reducedMotionMq.matches) {
          const canScroll = viewport.scrollWidth > viewport.clientWidth + 2;
          marquee.classList.remove("is-js-marquee");
          marquee.classList.toggle("is-interactive", canScroll);
          track.style.transform = "";
          period = 0;
          baseSpeed = 0;
          currentSpeed = 0;
          return;
        }

        const prevPeriod = period;
        const nextPeriod = firstGroup.getBoundingClientRect().width;
        const durationSec = parseDurationSeconds(marquee);

        if (nextPeriod > 0) {
          period = nextPeriod;
          baseSpeed = period / durationSec;

          if (prevPeriod > 0 && Math.abs(prevPeriod - period) > 0.5) {
            offset = (offset / prevPeriod) * period;
          } else if (prevPeriod === 0 && direction === 1 && offset === 0) {
            offset = -period * 0.5;
          }

          offset = wrapOffset(offset, period);
          if (currentSpeed === 0 && !isHovered && !isPointerDown && !isFocusPaused) {
            currentSpeed = baseSpeed;
          }
          ensureCoverage();
          track.style.transform = `translate3d(${offset.toFixed(3)}px, 0, 0)`;
        }

        marquee.classList.add("is-js-marquee", "is-interactive");
      }

      function applyTransform() {
        if (reducedMotionMq.matches || period <= 0) return;
        offset = wrapOffset(offset, period);
        track.style.transform = `translate3d(${offset.toFixed(3)}px, 0, 0)`;
      }

      function clearDraggingState() {
        isPointerDown = false;
        isDragging = false;
        activePointerId = null;
        gestureAxis = null;
        marquee.classList.remove("is-dragging");
        document.body.classList.remove("is-marquee-dragging");
      }

      function updateHoverFromCoords(clientX, clientY) {
        if (activePointerType === "touch") {
          isHovered = false;
          return;
        }
        const rect = marquee.getBoundingClientRect();
        isHovered =
          clientX >= rect.left &&
          clientX <= rect.right &&
          clientY >= rect.top &&
          clientY <= rect.bottom;
      }

      function syncLoopState() {
        measure();
        if (reducedMotionMq.matches) {
          if (rafId) {
            cancelAnimationFrame(rafId);
            rafId = 0;
          }
          return;
        }
        if (!rafId) {
          lastFrameTime = performance.now();
          rafId = window.requestAnimationFrame(tick);
        }
      }

      function tick(now) {
        if (reducedMotionMq.matches) {
          rafId = 0;
          return;
        }

        const rawDt = lastFrameTime ? now - lastFrameTime : 16.67;
        lastFrameTime = now;
        const dt = Math.min(Math.max(rawDt, 0), 64);

        if (document.hidden || period <= 0) {
          rafId = window.requestAnimationFrame(tick);
          return;
        }

        if (!isDragging && Math.abs(inertiaVx) > 0.01) {
          offset = wrapOffset(offset + inertiaVx * dt, period);
          inertiaVx *= Math.pow(0.92, dt / 16.67);
          if (Math.abs(inertiaVx) <= 0.01) {
            inertiaVx = 0;
          }
          track.style.transform = `translate3d(${offset.toFixed(3)}px, 0, 0)`;
        }

        const shouldPause =
          isHovered ||
          isPointerDown ||
          isFocusPaused ||
          Math.abs(inertiaVx) > 0.01 ||
          now < resumeCooldownUntil;

        const targetSpeed = shouldPause ? 0 : baseSpeed;

        if (isPointerDown || isHovered || isFocusPaused) {
          currentSpeed = 0;
        } else if (targetSpeed === 0) {
          const decel = 1 - Math.exp(-dt * 0.022);
          currentSpeed += (0 - currentSpeed) * decel;
          if (currentSpeed < 0.4) currentSpeed = 0;
        } else {
          const accel = 1 - Math.exp(-dt * 0.006);
          currentSpeed += (targetSpeed - currentSpeed) * accel;
          if (Math.abs(targetSpeed - currentSpeed) < 0.25) currentSpeed = targetSpeed;
        }

        if (currentSpeed > 0 && !isDragging) {
          offset = wrapOffset(offset + direction * currentSpeed * (dt / 1000), period);
          track.style.transform = `translate3d(${offset.toFixed(3)}px, 0, 0)`;
        }

        rafId = window.requestAnimationFrame(tick);
      }

      /* Prevent native HTML5 image/link ghost dragging */
      marquee.addEventListener("dragstart", (e) => {
        e.preventDefault();
      });

      /* Suppress synthetic click strictly after an actual drag gesture */
      marquee.addEventListener(
        "click",
        (e) => {
          if (suppressNextClick) {
            e.preventDefault();
            e.stopPropagation();
            suppressNextClick = false;
            if (suppressResetTimer) {
              clearTimeout(suppressResetTimer);
              suppressResetTimer = null;
            }
          }
        },
        true
      );

      /* Pause on Hover / Resume on Leave (mouse & pen only) */
      marquee.addEventListener("pointerenter", (e) => {
        if (e.pointerType === "touch") return;
        isHovered = true;
        currentSpeed = 0;
        inertiaVx = 0;
      });

      marquee.addEventListener("pointermove", (e) => {
        if (e.pointerType === "touch") return;
        if (!isHovered) {
          isHovered = true;
          currentSpeed = 0;
          inertiaVx = 0;
        }
      });

      marquee.addEventListener("pointerleave", (e) => {
        if (e.pointerType === "touch") return;
        isHovered = false;
      });

      /* Keyboard Focus Pause + Bring Focused Item Into View */
      marquee.addEventListener("focusin", (e) => {
        const target = e.target;
        const isKeyboard =
          lastInputWasKeyboard ||
          (target && typeof target.matches === "function" && target.matches(":focus-visible"));
        if (!isKeyboard) return;

        isFocusPaused = true;
        if (!reducedMotionMq.matches && period > 0 && target && marquee.contains(target)) {
          const vpRect = viewport.getBoundingClientRect();
          const itemRect = target.getBoundingClientRect();
          if (itemRect.left < vpRect.left + 12) {
            offset = wrapOffset(offset + (vpRect.left + 20 - itemRect.left), period);
            applyTransform();
          } else if (itemRect.right > vpRect.right - 12) {
            offset = wrapOffset(offset - (itemRect.right - (vpRect.right - 20)), period);
            applyTransform();
          }
        }
      });

      marquee.addEventListener("focusout", (e) => {
        if (!e.relatedTarget || !marquee.contains(e.relatedTarget)) {
          isFocusPaused = false;
        }
      });

      /* Trackpad / Mouse Horizontal Wheel Support (never blocks vertical page scroll) */
      viewport.addEventListener(
        "wheel",
        (e) => {
          if (reducedMotionMq.matches || period <= 0) return;
          if (Math.abs(e.deltaX) > Math.abs(e.deltaY) && Math.abs(e.deltaX) > 1) {
            e.preventDefault();
            inertiaVx = 0;
            currentSpeed = 0;
            offset = wrapOffset(offset - e.deltaX, period);
            applyTransform();
            resumeCooldownUntil = performance.now() + 650;
          }
        },
        { passive: false }
      );

      /* Pointer Down -> Mouse Drag OR Touch Horizontal Swipe */
      viewport.addEventListener("pointerdown", (e) => {
        if (e.pointerType === "mouse" && e.button !== 0) return;
        if (reducedMotionMq.matches && viewport.scrollWidth <= viewport.clientWidth + 2) return;

        suppressNextClick = false;
        if (suppressResetTimer) {
          clearTimeout(suppressResetTimer);
          suppressResetTimer = null;
        }

        activePointerId = e.pointerId;
        activePointerType = e.pointerType || "mouse";
        isPointerDown = true;
        isDragging = false;
        gestureAxis = null;
        startX = e.clientX;
        startY = e.clientY;
        lastX = e.clientX;
        lastMoveTime = performance.now();
        dragVelocity = 0;
        inertiaVx = 0;
        currentSpeed = 0;
        dragStartScrollLeft = viewport.scrollLeft;

        if (activePointerType === "touch") {
          isHovered = false;
        }
      });

      /* Keep horizontal touch swipes smooth on mobile while leaving vertical page scroll untouched */
      viewport.addEventListener(
        "touchmove",
        (e) => {
          if (isPointerDown && gestureAxis === "x" && e.cancelable) {
            e.preventDefault();
          }
        },
        { passive: false }
      );

      window.addEventListener("pointermove", (e) => {
        if (!isPointerDown || e.pointerId !== activePointerId) return;

        const now = performance.now();
        const totalDx = e.clientX - startX;
        const totalDy = e.clientY - startY;
        const dx = e.clientX - lastX;

        if (!gestureAxis) {
          if (Math.abs(totalDx) <= 6 && Math.abs(totalDy) <= 6) {
            return;
          }
          gestureAxis =
            activePointerType === "touch" && Math.abs(totalDy) > Math.abs(totalDx) ? "y" : "x";
        }

        if (gestureAxis === "y") {
          clearDraggingState();
          return;
        }

        if (!isDragging) {
          isDragging = true;
          marquee.classList.add("is-dragging");
          if (activePointerType !== "touch") {
            document.body.classList.add("is-marquee-dragging");
          }
        }

        if (reducedMotionMq.matches) {
          viewport.scrollLeft = dragStartScrollLeft - totalDx;
        } else if (period > 0) {
          const dtMove = Math.max(now - lastMoveTime, 6);
          const instVx = dx / dtMove;
          dragVelocity = dragVelocity * 0.65 + instVx * 0.35;
          offset = wrapOffset(offset + dx, period);
          applyTransform();
        }

        lastX = e.clientX;
        lastMoveTime = now;
      });

      function finishPointer(e, wasCancelled) {
        if (!isPointerDown || e.pointerId !== activePointerId) return;

        const wasDragging = isDragging;
        const pointerType = activePointerType;
        const target = e.target;

        clearDraggingState();

        if (wasDragging) {
          suppressNextClick = true;
          if (suppressResetTimer) clearTimeout(suppressResetTimer);
          suppressResetTimer = setTimeout(() => {
            suppressNextClick = false;
            suppressResetTimer = null;
          }, 120);

          if (!wasCancelled && !reducedMotionMq.matches && period > 0) {
            const sinceLastMove = performance.now() - lastMoveTime;
            if (sinceLastMove < 90 && Math.abs(dragVelocity) > 0.04) {
              inertiaVx = Math.max(-2.2, Math.min(2.2, dragVelocity));
            }
          }
          resumeCooldownUntil = performance.now() + 650;
        } else if (!wasCancelled && pointerType === "touch") {
          const isInteractiveLink =
            target && typeof target.closest === "function" && target.closest("a[href], button");
          if (!isInteractiveLink) {
            resumeCooldownUntil = performance.now() + 900;
          }
        }

        if (pointerType !== "touch") {
          updateHoverFromCoords(e.clientX, e.clientY);
        } else {
          isHovered = false;
        }
      }

      window.addEventListener("pointerup", (e) => finishPointer(e, false));
      window.addEventListener("pointercancel", (e) => finishPointer(e, true));

      /* Re-measure seamlessly across font loading, image decoding, and viewport resizes */
      if ("ResizeObserver" in window) {
        const ro = new ResizeObserver(() => {
          measure();
        });
        ro.observe(firstGroup);
        ro.observe(viewport);
      }

      window.addEventListener("resize", measure, { passive: true });
      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(measure).catch(() => {});
      }

      if (reducedMotionMq.addEventListener) {
        reducedMotionMq.addEventListener("change", syncLoopState);
      } else if (reducedMotionMq.addListener) {
        reducedMotionMq.addListener(syncLoopState);
      }

      document.addEventListener("visibilitychange", () => {
        if (!document.hidden) {
          lastFrameTime = performance.now();
        }
      });

      syncLoopState();
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    renderHeader();
    renderFooter();
    initAccordions();
    initTableScrollHints();
    initMarquees();
  });
})();
