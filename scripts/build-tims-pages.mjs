#!/usr/bin/env node
/**
 * TIMS INDIA — STATIC PAGE BUILDER (PHASE 6)
 * Generates all 41 remaining WordPress-audited HTML5 pages into /public/<slug>/index.html
 * using 12 content-appropriate institutional layouts with zero content loss.
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const PUBLIC_DIR = path.join(ROOT, "public");
const PAGES_DATA = JSON.parse(
  fs.readFileSync(path.join(ROOT, "audit/extracted-pages.json"), "utf8")
);
const MEDIA_MAP = JSON.parse(
  fs.readFileSync(path.join(ROOT, "audit/media-map.json"), "utf8")
);

const bySlug = Object.fromEntries(PAGES_DATA.map((p) => [p.slug, p]));

/* ==========================================================================
   1. SHARED CONSTANTS & SIDEBAR MENUS
   ========================================================================== */
const MBA_SIDEBAR = [
  { slug: "/mba/", label: "MBA Overview" },
  { slug: "/mba-aviation/", label: "MBA – Aviation Management" },
  { slug: "/mba-finance/", label: "MBA – Finance Management" },
  { slug: "/mba-hrm/", label: "MBA – HR Management" },
  { slug: "/mba-it/", label: "MBA – IT Management" },
  { slug: "/mba-ib/", label: "MBA – International Business" },
  { slug: "/mba-lscm/", label: "MBA – Logistics & Supply Chain" },
  { slug: "/mba-mm/", label: "MBA – Marketing Management" },
  { slug: "/mba-om/", label: "MBA – Operation Management" },
  { slug: "/mba-pm/", label: "MBA – Project Management" },
];

const HEALTHCARE_SIDEBAR = [
  { slug: "/mba-hc-healthcare-management/", label: "MBA – Healthcare Management" },
  { slug: "/mba-hc-hospital-management/", label: "MBA – Hospital Management" },
  { slug: "/mba-hc-hospital-administration/", label: "MBA – Hospital Administration" },
  {
    slug: "/mba-hc-hospital-healthcare-management/",
    label: "MBA – Hospital & Healthcare Mgmt.",
  },
  { slug: "/mba-hc-public-health/", label: "MBA – Public Health (PH)" },
  {
    slug: "/mba-hc-pharmaceutical-management/",
    label: "MBA – Pharmaceutical Management",
  },
];

const MSC_SIDEBAR = [
  { slug: "/msc-all/", label: "M.Sc. – All Specializations" },
  { slug: "/msc-cr/", label: "M.Sc. – Clinical Research" },
];

const PLACEMENT_PDFS = [
  {
    tag: "Sector Report · PDF",
    title: "Placements in MNC",
    href: "/assets/docs/Placements-in-MNC.pdf",
  },
  {
    tag: "Sector Report · PDF",
    title: "Placements in LSCM",
    href: "/assets/docs/Placements-in-LSCM.pdf",
  },
  {
    tag: "Sector Report · PDF",
    title: "Placements in Healthcare",
    href: "/assets/docs/Placements-in-Healthcare.pdf",
  },
  {
    tag: "Sector Report · PDF",
    title: "Placements in Clinical Research",
    href: "/assets/docs/Placements-in-Clinical-Research.pdf",
  },
  {
    tag: "Sector Report · PDF",
    title: "Placements in Aviation",
    href: "/assets/docs/Placements-in-Aviation.pdf",
  },
  {
    tag: "Sector Report · PDF",
    title: "Other Placements",
    href: "/assets/docs/Other-Placements.pdf",
  },
  {
    tag: "Alumni Directory · PDF",
    title: "Student Alumni",
    href: "/assets/docs/allumini.pdf",
  },
];

/* ==========================================================================
   2. HTML SANITIZATION & PARSING HELPERS
   ========================================================================== */
function decodeEntities(str = "") {
  return str
    .replace(/&#8211;/g, "–")
    .replace(/&#8212;/g, "—")
    .replace(/&#8216;/g, "‘")
    .replace(/&#8217;/g, "’")
    .replace(/&#8220;/g, "“")
    .replace(/&#8221;/g, "”")
    .replace(/&#038;/g, "&")
    .replace(/&#039;/g, "'")
    .replace(/&nbsp;/g, " ")
    .replace(/\u200b/g, "");
}

function escapeHtml(str = "") {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function normalizeProductionText(str = "") {
  return str
    .replace(/admission@uat\.sumitkumawat\.com/gi, "admission@timsindia.com")
    .replace(/info@uat\.sumitkumawat\.com/gi, "info@timsindia.com")
    .replace(/https?:\/\/uat\.sumitkumawat\.com\//gi, "/")
    .replace(/uat\.sumitkumawat\.com/gi, "www.timsindia.com")
    .replace(/http:\/\/tel:\+919766474925/gi, "tel:+919766474925")
    .replace(/http:\/\/tel:/gi, "tel:");
}

function cleanRichHtml(raw = "") {
  let h = decodeEntities(raw);
  // Remove embedded style/script/svg/form tags
  h = h
    .replace(/<style[\s\S]*?<\/style>/gi, "")
    .replace(/<script[\s\S]*?<\/script>/gi, "")
    .replace(/<!--[\s\S]*?-->/g, "");

  // Normalize URLs & production domains
  h = normalizeProductionText(h);

  // Rewrite external pdf/img links mapped locally
  for (const [orig, local] of Object.entries(MEDIA_MAP.pdfMap)) {
    h = h.split(orig).join(local);
  }
  for (const [orig, local] of Object.entries(MEDIA_MAP.imgMap)) {
    h = h.split(orig).join(local);
  }

  // Strip Elementor & WP attributes while preserving semantic tags and href/target/rel
  h = h
    .replace(/<\/?(span|font|section|div|figure|i)[^>]*>/gi, "")
    .replace(
      /<(h[1-6]|p|ul|ol|li|strong|b|em|i|table|thead|tbody|tr|th|td|blockquote|br)\b[^>]*>/gi,
      (_, tag) => (tag.toLowerCase() === "br" ? "<br />" : `<${tag.toLowerCase()}>`)
    )
    .replace(/<a\b([^>]*)>/gi, (_, attrs) => {
      const hrefMatch = attrs.match(/href\s*=\s*["']([^"']+)["']/i);
      if (!hrefMatch) return "";
      let href = normalizeProductionText(hrefMatch[1].trim());
      if (href === "#" || href.startsWith("javascript:")) return "";
      const isExternal = /^https?:\/\//i.test(href);
      return isExternal
        ? `<a href="${escapeHtml(href)}" target="_blank" rel="noopener noreferrer">`
        : `<a href="${escapeHtml(href)}">`;
    });

  // Remove any truncated trailing tag fragment & stray empty paragraphs
  h = h
    .replace(/<[a-z][^>]*$/i, "")
    .replace(/<b>/g, "<strong>")
    .replace(/<\/b>/g, "</strong>")
    .replace(/<p>\s*(?:&nbsp;|\s|<br\s*\/?>)*<\/p>/gi, "")
    .replace(/<li>\s*(?:&nbsp;|\s|<br\s*\/?>)*<\/li>/gi, "")
    .replace(/(<br\s*\/>\s*){3,}/gi, "<br /><br />")
    .replace(/\s+\n/g, "\n")
    .trim();

  // Promote h1 inside body snippets to h2 so page keeps single H1 in hero
  h = h.replace(/<h1(\b[^>]*)>/gi, "<h2>").replace(/<\/h1>/gi, "</h2>");

  return h;
}

function cutBeforeNextElementorNode(str, startIdx) {
  const rest = str.slice(startIdx);
  const m = rest.match(/<(?:div|section)\b[^>]*(?:data-element_type="(?:widget|column|section)"|class="elementor-(?:element|section|column))/i);
  return m ? rest.slice(0, m.index) : rest;
}

function extractIconBoxSpecs(html) {
  const specs = [];
  const regex =
    /<h[1-6][^>]*elementskit-info-box-title[^>]*>([\s\S]*?)<\/h[1-6]>[\s\S]*?<p>([\s\S]*?)<\/p>/gi;
  let m;
  while ((m = regex.exec(html)) !== null) {
    const label = decodeEntities(m[1].replace(/<[^>]+>/g, "")).trim();
    const value = decodeEntities(m[2].replace(/<[^>]+>/g, "")).trim();
    if (label && value) specs.push({ label, value });
  }
  return specs;
}

function extractTextEditors(html) {
  const results = [];
  const parts = html.split(/data-widget_type="text-editor\.default"/i).slice(1);
  for (const part of parts) {
    const startIdx = part.indexOf('class="elementor-widget-container"');
    if (startIdx === -1) continue;
    const afterOpen = part.indexOf(">", startIdx) + 1;
    const inner = cutBeforeNextElementorNode(part, afterOpen);
    const cleaned = cleanRichHtml(inner);
    if (cleaned && cleaned !== "~~~" && cleaned !== "<p>~~~</p>") {
      results.push(cleaned);
    }
  }
  return results;
}

function extractSimpleMenuItems(html) {
  const items = [];
  const menuMatch = html.match(/<ul[^>]*eael-simple-menu[^>]*>([\s\S]*?)<\/ul>/i);
  if (!menuMatch) return items;
  const regex = /<a[^>]*>([\s\S]*?)<\/a>/gi;
  let m;
  while ((m = regex.exec(menuMatch[1])) !== null) {
    const txt = decodeEntities(m[1].replace(/<[^>]+>/g, "")).trim();
    if (txt) items.push(txt);
  }
  return items;
}

function extractToggleItems(html) {
  const items = [];
  const parts = html.split(/class="elementor-toggle-item"/i).slice(1);
  for (const part of parts) {
    const qMatch = part.match(
      /class="elementor-toggle-title"[^>]*>([\s\S]*?)<\/a>/i
    );
    const title = qMatch
      ? decodeEntities(qMatch[1].replace(/<[^>]+>/g, "")).trim()
      : "";
    const contentStart = part.indexOf("elementor-tab-content");
    if (!title || contentStart === -1) continue;
    const gt = part.indexOf(">", contentStart) + 1;
    const bodyRaw = cutBeforeNextElementorNode(part, gt);
    const bodyHtml = cleanRichHtml(bodyRaw);
    items.push({ title, bodyHtml });
  }
  return items;
}

function extractElementskitHeadings(html) {
  const blocks = [];
  const parts = html.split(/data-widget_type="elementskit-heading\.default"/i).slice(1);
  for (const part of parts) {
    const startIdx = part.indexOf('class="elementor-widget-container"');
    if (startIdx === -1) continue;
    const gt = part.indexOf(">", startIdx) + 1;
    const chunk = cutBeforeNextElementorNode(part, gt);
    const titleMatch = chunk.match(
      /<h[1-6][^>]*elementskit-section-title[^>]*>([\s\S]*?)<\/h[1-6]>/i
    );
    const subMatch = chunk.match(
      /<h[1-6][^>]*elementskit-section-subtitle[^>]*>([\s\S]*?)<\/h[1-6]>/i
    );
    const descMatch = chunk.match(
      /<div[^>]*ekit-heading__description[^>]*>([\s\S]*?)<\/div>/i
    );
    blocks.push({
      title: titleMatch
        ? decodeEntities(titleMatch[1].replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ").trim()
        : "",
      subtitle: subMatch
        ? decodeEntities(subMatch[1].replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ").trim()
        : "",
      descHtml: descMatch ? cleanRichHtml(descMatch[1]) : "",
    });
  }
  return blocks;
}

/* ==========================================================================
   3. SHARED HTML SHELL & COMPONENTS
   ========================================================================== */
function renderBreadcrumbs(crumbs) {
  const items = crumbs
    .map((c, idx) => {
      const isLast = idx === crumbs.length - 1;
      if (isLast) {
        return `<li aria-current="page">${escapeHtml(c.label)}</li>`;
      }
      return `<li><a href="${c.href}">${escapeHtml(c.label)}</a></li><li aria-hidden="true">/</li>`;
    })
    .join("");
  return `<nav aria-label="Breadcrumb"><ol class="breadcrumbs">${items}</ol></nav>`;
}

function renderHero({ kicker, title, lead, crumbs, actionsHtml = "" }) {
  return `
      <header class="page-hero">
        <div class="container">
          ${renderBreadcrumbs(crumbs)}
          <div class="page-hero__top">
            <div>
              <span class="page-hero__kicker">${escapeHtml(kicker)}</span>
              <h1 class="page-hero__title">${escapeHtml(title)}</h1>
              ${lead ? `<p class="page-hero__lead">${escapeHtml(lead)}</p>` : ""}
            </div>
            ${actionsHtml ? `<div class="page-hero__actions">${actionsHtml}</div>` : ""}
          </div>
        </div>
      </header>`;
}

function renderSpecLedger(specs) {
  if (!specs.length) return "";
  const cells = specs
    .map((s) => {
      const isNumeric = /₹|year|10\+2|50%|55%/i.test(s.value);
      return `
        <div class="spec-ledger__cell">
          <span class="spec-ledger__label">${escapeHtml(s.label)}</span>
          <div class="spec-ledger__value${isNumeric ? " tabular-nums" : ""}">${escapeHtml(s.value)}</div>
        </div>`;
    })
    .join("");
  return `<section class="spec-ledger" aria-label="Programme Specifications">${cells}</section>`;
}

function renderBottomCta(title = "Ready to Enrol or Need Admissions Guidance?", sub = "Speak directly with our Pune Admissions Desk for eligibility verification, university details, and fee assistance.") {
  return `
      <section class="page-cta-strip" aria-label="Admissions Action">
        <div>
          <h2 class="page-cta-strip__title">${escapeHtml(title)}</h2>
          <p class="page-cta-strip__sub">${escapeHtml(sub)}</p>
        </div>
        <div class="page-cta-strip__actions">
          <a href="/eligibility-check/" class="btn btn--primary">Check Eligibility</a>
          <a href="/contact/" class="btn btn--outline">Contact Admissions</a>
          <a href="/checkout/" class="btn btn--secondary">Pay Fees Online</a>
        </div>
      </section>`;
}

function renderDocument({
  slug,
  title,
  description,
  lang = "en",
  mainHtml,
  includePayment = false,
  includePagesJs = false,
}) {
  const canonical = `https://www.timsindia.com${slug}`;
  const fullTitle = `${title} – TIMS India`;
  const scripts = [
    `<script src="/assets/js/site-config.js" defer></script>`,
    `<script src="/assets/js/components.js" defer></script>`,
  ];
  if (includePayment) {
    scripts.push(
      `<script src="/assets/js/payment/payment-config.js" defer></script>`,
      `<script src="/assets/js/payment/payment-api-client.js" defer></script>`,
      `<script src="/assets/js/payment/payment-status-view.js" defer></script>`,
      `<script src="/assets/js/payment/payment-ui.js" defer></script>`
    );
  }
  if (includePagesJs) {
    scripts.push(`<script src="/assets/js/pages.js" defer></script>`);
  }

  return `<!doctype html>
<html lang="${lang}">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${escapeHtml(fullTitle)}</title>
    <link rel="icon" type="image/png" href="https://timsindia.com/cdn/favicon.png" />
    <meta name="description" content="${escapeHtml(description)}" />
    <meta property="og:title" content="${escapeHtml(fullTitle)}" />
    <meta property="og:description" content="${escapeHtml(description)}" />
    <meta property="og:type" content="website" />
    <meta name="twitter:card" content="summary_large_image" />
    <link rel="canonical" href="${canonical}" />

    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&family=Noto+Sans+Devanagari:wght@400;500;600;700&family=Playfair+Display:wght@600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
      rel="stylesheet"
    />

    <link rel="stylesheet" href="/assets/css/design-system.css" />
    <link rel="stylesheet" href="/assets/css/components.css" />
    <link rel="stylesheet" href="/assets/css/pages.css" />
  </head>
  <body>
    <a class="skip-link" href="#main-content">Skip to main content</a>
    <div data-component="site-header"></div>

    <main id="main-content">
${mainHtml}
    </main>

    <div data-component="site-footer"></div>
    ${scripts.join("\n    ")}
  </body>
</html>
`;
}

function writePage(slug, html) {
  const cleanSlug = slug.replace(/^\/|\/$/g, "");
  const dir = path.join(PUBLIC_DIR, cleanSlug);
  fs.mkdirSync(dir, { recursive: true });
  const filePath = path.join(dir, "index.html");
  fs.writeFileSync(filePath, html, "utf8");
  return filePath;
}

/* ==========================================================================
   4. TEMPLATE RENDERERS (12 CONTENT-SPECIFIC ARCHITECTURES)
   ========================================================================== */

/* Template A: Sidebar Programme Layout (MBA 10 pages, Healthcare 6 pages, M.Sc. 2 pages) */
function buildSidebarProgramme(slug, { kicker, sidebarTitle, sidebarItems, parentCrumb, displayTitleOverride }) {
  const page = bySlug[slug];
  const rawTitle = displayTitleOverride || decodeEntities(page.title);
  const specs = extractIconBoxSpecs(page.html);
  const editors = extractTextEditors(page.html);
  const headingMatch = page.html.match(/elementor-heading-title[^>]*>([\s\S]*?)<\/h[1-6]>/i);
  const sectionTitle = headingMatch
    ? decodeEntities(headingMatch[1].replace(/<[^>]+>/g, "")).trim()
    : rawTitle;

  const sidebarHtml = sidebarItems
    .map(
      (item) =>
        `<li><a href="${item.slug}" class="programme-sidebar__link${
          item.slug === slug ? " is-active" : ""
        }"${item.slug === slug ? ' aria-current="page"' : ""}>${escapeHtml(item.label)}</a></li>`
    )
    .join("");

  const bodyHtml = editors.length
    ? editors.join("\n")
    : `<p>Explore verified eligibility, duration, annual tuition, and registration fees for <strong>${escapeHtml(
        rawTitle
      )}</strong> at TIMS India, Pune. Contact our admissions office for university syllabus details and batch dates.</p>`;

  const desc = `${rawTitle} at TIMS India, Pune. Check eligibility, duration, tuition fees, registration fees, and admissions details.`;

  const mainHtml = `
      ${renderHero({
        kicker,
        title: rawTitle,
        lead: `${kicker} offered through TIMS India, Pune with structured academic guidance and transparent fee details.`,
        crumbs: [
          { label: "Home", href: "/" },
          parentCrumb,
          { label: rawTitle, href: slug },
        ],
        actionsHtml: `
          <a href="/eligibility-check/" class="btn btn--primary btn--sm">Eligibility Check</a>
          <a href="/brochure/" class="btn btn--outline btn--sm">Request Brochure</a>
        `,
      })}
      <section class="section">
        <div class="container">
          <div class="programme-shell">
            <aside class="programme-sidebar" aria-label="${escapeHtml(sidebarTitle)}">
              <div class="programme-sidebar__heading">${escapeHtml(sidebarTitle)}</div>
              <ul class="programme-sidebar__list">${sidebarHtml}</ul>
              <div class="programme-sidebar__cta">
                <a href="/contact/" class="btn btn--primary btn--sm">Enquire for Admission</a>
                <a href="/checkout/" class="btn btn--outline btn--sm">Fee Payment Desk</a>
              </div>
            </aside>
            <div class="programme-main">
              ${renderSpecLedger(specs)}
              <article class="content-surface">
                <h2>${escapeHtml(sectionTitle)}</h2>
                ${bodyHtml}
              </article>
              ${renderBottomCta()}
            </div>
          </div>
        </div>
      </section>`;

  return renderDocument({ slug, title: rawTitle, description: desc, mainHtml });
}

/* Template B: Open Schooling Programmes (/schooling-programmes/) */
function buildSchoolingPage() {
  const slug = "/schooling-programmes/";
  const page = bySlug[slug];
  const specs = extractIconBoxSpecs(page.html);
  const tracks = extractSimpleMenuItems(page.html);

  const trackCardsHtml = tracks
    .map(
      (t, i) => `
      <article class="track-card">
        <div class="track-card__label">Track 0${i + 1}</div>
        <h2 class="track-card__title">${escapeHtml(t)}</h2>
      </article>`
    )
    .join("");

  const mainHtml = `
      ${renderHero({
        kicker: "Secondary & Senior Secondary Education",
        title: "Open Schooling Programmes",
        lead: "Complete 10th (X) and 12th (XII – Arts, Commerce & Science) through regular guidance and recognized open schooling admissions at TIMS India, Pune.",
        crumbs: [
          { label: "Home", href: "/" },
          { label: "Open Schooling Programmes", href: slug },
        ],
        actionsHtml: `
          <a href="/eligibility-check/" class="btn btn--primary btn--sm">Eligibility &amp; Verification</a>
          <a href="/contact/" class="btn btn--outline btn--sm">Contact Admissions</a>
        `,
      })}
      <section class="section">
        <div class="container">
          <div class="track-grid">${trackCardsHtml}</div>
          <div class="mb-section">${renderSpecLedger(specs)}</div>
          <article class="content-surface">
            <h2>Admissions &amp; Verification</h2>
            <p>Students applying for 10th (X) or 12th (XII – Arts, Commerce, or Science) Open Schooling Programmes can complete online document verification and review the required mark sheet and certificate checklist through our Student's Corner.</p>
            <div class="page-hero__actions">
              <a href="/eligibility-check/" class="btn btn--primary">Online Eligibility Verification</a>
              <a href="/academic-section/" class="btn btn--outline">View Academic Sessions</a>
              <a href="/bank-details/" class="btn btn--outline-subtle">Bank Transfer Details</a>
            </div>
          </article>
          ${renderBottomCta()}
        </div>
      </section>`;

  return renderDocument({
    slug,
    title: "Open Schooling Programmes",
    description:
      "10th (X) and 12th (XII – Arts, Commerce, Science) Open Schooling Programmes at TIMS India, Pune. View course mode, annual fees, and registration fees.",
    mainHtml,
  });
}

/* Template C: Standalone Multi-Specialization Programmes (/bba/, /e-mba/, /pgd/) */
function buildStandaloneMatrixProgramme(slug, { displayTitle, kicker, noticeText, matrixHeading }) {
  const page = bySlug[slug];
  const specs = extractIconBoxSpecs(page.html);
  const specializations = extractSimpleMenuItems(page.html);

  const matrixHtml = specializations
    .map((item) => `<li>${escapeHtml(item)}</li>`)
    .join("");

  const mainHtml = `
      ${renderHero({
        kicker,
        title: displayTitle,
        lead: `${displayTitle} offered at TIMS India, Pune with ${specializations.length} available specialization tracks.`,
        crumbs: [
          { label: "Home", href: "/" },
          { label: displayTitle, href: slug },
        ],
        actionsHtml: `
          <a href="/eligibility-check/" class="btn btn--primary btn--sm">Check Eligibility</a>
          <a href="/brochure/" class="btn btn--outline btn--sm">Download Brochure</a>
        `,
      })}
      <section class="section">
        <div class="container">
          ${
            noticeText
              ? `<div class="notice-callout"><span class="notice-callout__title">Eligibility &amp; Admission Criteria</span>${escapeHtml(noticeText)}</div>`
              : ""
          }
          <div class="mb-section">${renderSpecLedger(specs)}</div>
          <article class="content-surface">
            <h2>${escapeHtml(matrixHeading)} (${specializations.length})</h2>
            <p>All specializations listed below are available for admission counselling and academic registration through TIMS India, Pune:</p>
            <ul class="specializations-grid">${matrixHtml}</ul>
          </article>
          ${renderBottomCta()}
        </div>
      </section>`;

  return renderDocument({
    slug,
    title: displayTitle,
    description: `${displayTitle} at TIMS India, Pune. View eligibility, duration, tuition fees, registration fees, and all ${specializations.length} specializations.`,
    mainHtml,
  });
}

/* Template D: Multi-Stream Course Catalogue (/courses-2/) */
function buildCoursesCataloguePage() {
  const slug = "/courses-2/";
  const page = bySlug[slug];
  const streams = extractToggleItems(page.html);

  const streamIds = [
    { id: "b-tech", label: "B.Tech / B.E. Engineering" },
    { id: "diploma-engineering", label: "Diploma in Engineering" },
    { id: "b-ed", label: "Bachelor of Education (B.Ed.)" },
    { id: "llb", label: "Bachelor of Legislative Law (LLB)" },
    { id: "b-com", label: "Bachelor of Commerce (B.Com)" },
  ];

  const jumpNavHtml = streams
    .map((s, idx) => {
      const meta = streamIds[idx] || { id: `stream-${idx + 1}`, label: s.title };
      return `<li><a href="#${meta.id}" data-catalogue-link class="${
        idx === 0 ? "is-active" : ""
      }">${escapeHtml(meta.label)}</a></li>`;
    })
    .join("");

  const sectionsHtml = streams
    .map((s, idx) => {
      const meta = streamIds[idx] || { id: `stream-${idx + 1}`, label: s.title };
      return `
        <article id="${meta.id}" class="catalogue-section">
          <span class="page-hero__kicker">Stream 0${idx + 1}</span>
          <h2>${escapeHtml(s.title)}</h2>
          ${s.bodyHtml}
          <div class="catalogue-section__cta">
            <a href="tel:+919766474925" class="btn btn--primary btn--sm">Call +91 97664 74925</a>
            <a href="https://wa.me/919766474925?text=Hi" target="_blank" rel="noopener noreferrer" class="btn btn--outline btn--sm">WhatsApp Enquiry</a>
            <a href="/eligibility-check/" class="btn btn--outline-subtle btn--sm">Check Eligibility</a>
          </div>
        </article>`;
    })
    .join("");

  const mainHtml = `
      ${renderHero({
        kicker: "Comprehensive Academic Directory",
        title: "Engineering, Education, Law & Commerce Courses",
        lead: "Complete programme specifications, eligibility requirements, career pathways, and admission guidance for B.Tech / B.E., Diploma in Engineering, B.Ed., LLB, and B.Com.",
        crumbs: [
          { label: "Home", href: "/" },
          { label: "Courses Directory", href: slug },
        ],
        actionsHtml: `
          <a href="/contact/" class="btn btn--primary btn--sm">Enquire Now</a>
          <a href="/mba/" class="btn btn--outline btn--sm">View MBA Programmes</a>
        `,
      })}
      <section class="section">
        <div class="container">
          <div class="catalogue-shell">
            <aside class="programme-sidebar" aria-label="Course Streams Navigation">
              <div class="programme-sidebar__heading">Jump to Stream</div>
              <ul class="catalogue-nav-list">${jumpNavHtml}</ul>
              <div class="programme-sidebar__cta">
                <a href="/#programmes" class="btn btn--outline btn--sm">All TIMS Programmes</a>
                <a href="tel:+919766474925" class="btn btn--primary btn--sm">Call Admissions</a>
              </div>
            </aside>
            <div>
              ${sectionsHtml}
              ${renderBottomCta("Need Guidance Choosing the Right Stream?", "Call +91 97664 74925 or reach our Pune Admissions Desk for eligibility verification across UGC, AICTE, BCI, and NCTE recognized programmes.")}
            </div>
          </div>
        </div>
      </section>`;

  return renderDocument({
    slug,
    title: "Courses Directory – B.Tech, Diploma, B.Ed., LLB & B.Com",
    description:
      "Explore comprehensive programme details for B.Tech / B.E., Diploma in Engineering, B.Ed., LLB, and B.Com at TIMS India, Pune.",
    mainHtml,
    includePagesJs: true,
  });
}

/* Template E: About Us Institutional Monograph (/about-us/) */
function buildAboutUsPage() {
  const slug = "/about-us/";
  const mainHtml = `
      ${renderHero({
        kicker: "Welcome to The TIMS",
        title: "About Us",
        lead: "TIMS has been at the forefront in imparting value education with a global outlook—training students to respond to the needs of society and business enterprises at large.",
        crumbs: [
          { label: "Home", href: "/" },
          { label: "About Us", href: slug },
        ],
        actionsHtml: `
          <a href="/why-us/" class="btn btn--outline btn--sm">Why Choose TIMS</a>
          <a href="/contact/" class="btn btn--primary btn--sm">Contact Pune Office</a>
        `,
      })}
      <section class="section">
        <div class="container">
          <article class="content-surface">
            <div class="about-crest-wrap">
              <img src="/assets/media/cropped-fav-150x150.png" alt="TIMS India Emblem" width="56" height="56" />
              <div>
                <h2>The Institute of Management Studies (TIMS India)</h2>
              </div>
            </div>
            <p>TIMS has been at the forefront in imparting value education with a global outlook. At TIMS, the management study is not just confined to the curriculum but we train our students to respond to the needs of society and business enterprises at large.</p>
            <p>The students at TIMS consistently endeavour to achieve the unachievable and become solution thinkers. Over the years, we have altered our teaching methodology attempting to inculcate and keep up with the emerging trends.</p>
            <p>This has led the students of TIMS to emerge as world leaders and establish themselves successfully in the business world. Through thought leadership, innovative approaches, and a world-class faculty, we aim to make our students mindful and dynamic names of the corporate world.</p>
            <p>At TIMS, experience an extraordinary learning environment while keeping in pace with the industry.</p>
          </article>

          <section class="pillars-grid" aria-label="TIMS Institutional Pillars">
            <article class="pillar-card">
              <span class="pillar-card__num">01</span>
              <h2 class="pillar-card__title">Why Choose Us?</h2>
              <p>At TIMS we are focused on building successful management careers for individuals and make them dynamic leaders of the corporate world. TIMS is an exclusive Indian business school that aims at bridging the gap between academics and industry. Our world-class infrastructure with the most experienced professionals as faculty aims to impart the best administration training and develop critical thinking with professional ethics among the individuals. TIMS has definitely emerged as one of the best business schools in India and most preferred as well. Because with TIMS you, &lsquo;Learn Today, Lead Tomorrow&rsquo;.</p>
            </article>

            <article class="pillar-card">
              <span class="pillar-card__num">02</span>
              <h2 class="pillar-card__title">Our Mission</h2>
              <ul class="check-list">
                <li>To provide a learning environment while developing professional ethics among the students.</li>
                <li>To make individuals emerge as global leaders in the corporate world.</li>
                <li>To give individuals a global outlook and develop critical thinking ability.</li>
                <li>To make students create value for business enterprises and society at large.</li>
                <li>To offer creative and innovative programs to develop future managers, global leaders, and entrepreneurs.</li>
              </ul>
            </article>

            <article class="pillar-card">
              <span class="pillar-card__num">03</span>
              <h2 class="pillar-card__title">Our Vision</h2>
              <p>To be recognized as the management school that advocates innovative and responsible leaders to the business world, bridging the gap between today and tomorrow.</p>
            </article>
          </section>

          ${renderBottomCta()}
        </div>
      </section>`;

  return renderDocument({
    slug,
    title: "About Us",
    description:
      "Learn about The Institute of Management Studies (TIMS India), Pune—our institutional mission, vision, teaching approach, and industry-aligned management education.",
    mainHtml,
  });
}

/* Template F: Why Us (/why-us/) */
function buildWhyUsPage() {
  const slug = "/why-us/";
  const mainHtml = `
      ${renderHero({
        kicker: "Institutional Strengths",
        title: "Why Choose Us?",
        lead: "Discover how TIMS India connects working professionals and students with accredited universities, flexible learning modes, and dedicated academic support.",
        crumbs: [
          { label: "Home", href: "/" },
          { label: "About Us", href: "/about-us/" },
          { label: "Why Us", href: slug },
        ],
        actionsHtml: `
          <a href="/faqs/" class="btn btn--outline btn--sm">Read FAQs</a>
          <a href="/eligibility-check/" class="btn btn--primary btn--sm">Check Eligibility</a>
        `,
      })}
      <section class="section">
        <div class="container">
          <div class="article-shell">
            <article class="content-surface">
              <h2>Key Reasons Students Choose TIMS India</h2>
              <ul class="check-list">
                <li>Leveraging more than 15+ years of industry knowledge</li>
                <li>A network of 11+ government-accredited universities</li>
                <li>More than 200 comprehensive courses across partner universities</li>
                <li>Academic programs recognized by UGC, AICTE, DEB, BCI, PCI, and NCTE</li>
                <li>Courses offered at competitive fees</li>
                <li>Courses available through diverse learning modes, including Regular, Distance, and Online</li>
                <li>Comprehensive study materials provided in multiple formats: Books, E-Books, PPTs, PDFs, and Videos</li>
                <li>Examinations available in both online and written formats</li>
                <li>Flexible and accessible payment methods</li>
                <li>Demonstrated integrity and trustworthiness</li>
              </ul>

              <div class="notice-callout mt-section">
                <span class="notice-callout__title">Course Scope Note</span>
                While our homepage highlights 40+ primary flagship programmes offered directly through TIMS India, our broader network of 11+ government-accredited partner universities spans more than 200 individual course tracks and specializations.
              </div>
            </article>

            <aside class="article-rail" aria-label="Related Academic Pages">
              <div class="rail-card">
                <h3 class="rail-card__title">Explore Further</h3>
                <ul class="rail-card__list">
                  <li><a href="/about-us/">About TIMS India</a></li>
                  <li><a href="/the-importance-of-distance-education/">Importance of Distance Education</a></li>
                  <li><a href="/why-ddistance-education/">Why Distance Education?</a></li>
                  <li><a href="/placements/">Placements &amp; Alumni Reports</a></li>
                  <li><a href="/faqs/">Frequently Asked Questions</a></li>
                </ul>
              </div>
              <div class="rail-card">
                <h3 class="rail-card__title">Admissions Desk</h3>
                <p>Call <a href="tel:+919766474925" class="tabular-nums">+91 97664 74925</a> or email <a href="mailto:admission@timsindia.com">admission@timsindia.com</a> for university recognition and eligibility verification.</p>
              </div>
            </aside>
          </div>
          ${renderBottomCta()}
        </div>
      </section>`;

  return renderDocument({
    slug,
    title: "Why Choose Us",
    description:
      "Why Choose TIMS India: 15+ years of industry knowledge, 11+ government-accredited universities, UGC/AICTE/DEB/BCI/PCI/NCTE recognized programmes, and flexible study modes.",
    mainHtml,
  });
}

/* Template G: Editorial Distance Education Articles (/the-importance-of-distance-education/ & /why-ddistance-education/) */
function buildEditorialArticle(slug, { title, kicker, lead }) {
  const page = bySlug[slug];
  const editors = extractTextEditors(page.html);
  const toggleSections = extractToggleItems(page.html);

  const introHtml = editors.slice(0, 2).join("\n");
  const conclusionHtml = editors.slice(2).join("\n");

  const structuredSectionsHtml = toggleSections
    .map(
      (item, idx) => `
      <section class="mt-section">
        <h3>${idx + 1}. ${escapeHtml(item.title.replace(/:$/, ""))}</h3>
        ${item.bodyHtml}
      </section>`
    )
    .join("");

  const mainHtml = `
      ${renderHero({
        kicker,
        title,
        lead,
        crumbs: [
          { label: "Home", href: "/" },
          { label: "About Us", href: "/about-us/" },
          { label: title, href: slug },
        ],
      })}
      <section class="section">
        <div class="container">
          <div class="article-shell">
            <article class="content-surface">
              ${introHtml}
              ${structuredSectionsHtml}
              ${conclusionHtml ? `<div class="mt-section">${conclusionHtml}</div>` : ""}
            </article>
            <aside class="article-rail" aria-label="Academic Resources">
              <div class="rail-card">
                <h3 class="rail-card__title">Academic Guides</h3>
                <ul class="rail-card__list">
                  <li><a href="/the-importance-of-distance-education/">The Importance of Distance Education</a></li>
                  <li><a href="/why-ddistance-education/">Why Distance Education?</a></li>
                  <li><a href="/why-us/">Why Choose TIMS India</a></li>
                  <li><a href="/faqs/">UGC-DEB Equivalence &amp; FAQs</a></li>
                  <li><a href="/academic-section/">Academic Session Calendar</a></li>
                </ul>
              </div>
              <div class="rail-card">
                <h3 class="rail-card__title">Explore Programmes</h3>
                <ul class="rail-card__list">
                  <li><a href="/mba/">MBA Programmes</a></li>
                  <li><a href="/e-mba/">Executive MBA (1 Year)</a></li>
                  <li><a href="/mba-hc-healthcare-management/">Healthcare Management</a></li>
                  <li><a href="/courses-2/">B.Tech, Diploma, B.Ed., LLB &amp; B.Com</a></li>
                </ul>
              </div>
            </aside>
          </div>
          ${renderBottomCta()}
        </div>
      </section>`;

  return renderDocument({ slug, title, description: lead, mainHtml });
}

/* Template H1: GDCA & CHM College (/gdca-chm/) */
function buildGdcaChmPage() {
  const slug = "/gdca-chm/";
  const mainHtml = `
      ${renderHero({
        kicker: "Government Diploma & Certificate Programme",
        title: "GDCA & CHM College",
        lead: "Government Diploma in Co-operation and Accountancy (G.D.C&A) and Certificate in Cooperative Housing Management (CHM) admissions conducted through TIMS Pune.",
        crumbs: [
          { label: "Home", href: "/" },
          { label: "GDCA & CHM College", href: slug },
        ],
        actionsHtml: `
          <a href="/about-gdca-chm/" class="btn btn--outline btn--sm">About GDCA &amp; CHM (Marathi)</a>
          <a href="/assets/docs/GDCA-Admossion-Form-2024.pdf" target="_blank" rel="noopener noreferrer" class="btn btn--primary btn--sm">Download Admission Form (PDF)</a>
        `,
      })}
      <section class="section">
        <div class="container">
          <div class="gdca-header-box">
            <img
              src="/assets/media/maha_gdcachm-150x150.png"
              alt="Government of Maharashtra GDCA & CHM Emblem"
              class="gdca-header-box__seal"
              width="84"
              height="84"
            />
            <div>
              <h2>Government Diploma in Co-operation and Accountancy (G.D.C&amp;A) &amp; Certificate in Cooperative Housing Management (CHM)</h2>
              <p>Read the complete official Marathi prospectus and 6-paper examination structure on our <a href="/about-gdca-chm/"><strong>About GDCA &amp; CHM (मराठी माहिती)</strong></a> page, or download the official Admission Form below.</p>
              <div class="page-hero__actions">
                <a href="/assets/docs/GDCA-Admossion-Form-2024.pdf" target="_blank" rel="noopener noreferrer" class="btn btn--primary btn--sm">Admission Form (PDF)</a>
                <a href="/about-gdca-chm/" class="btn btn--outline btn--sm">About &gt; GDCA &amp; CHM</a>
              </div>
            </div>
          </div>

          <div class="gdca-grid">
            <article class="content-surface">
              <h2>Eligibility Check &mdash; G.D.C&amp;A / C.H.M</h2>
              <p>Documents required for G.D.C&amp;A / C.H.M registration:</p>
              <ul class="check-list">
                <li>10th Pass (Marksheet &amp; Certificate) &mdash; KB Size</li>
                <li>12th Pass (Marksheet &amp; Certificate) &mdash; KB Size</li>
                <li>Graduation Marks list with Provisional Passing Certificate (Xerox copy) &mdash; KB Size</li>
                <li>Photo ID (Aadhar / Voter ID / Passport) (Xerox copy) &mdash; KB Size</li>
                <li>4 Passport Size Photograph (Colour) &mdash; KB Size</li>
                <li>Signature on your Admission Form backside for registration &mdash; KB Size</li>
                <li>Date of Birth Proof (L.C. Xerox Copy) &mdash; Mother name required</li>
              </ul>
            </article>

            <article class="content-surface">
              <h2>Admission Process</h2>
              <ol class="step-list">
                <li>Collect admission form and brochure from TIMS PUNE.</li>
                <li>Submit a duly filled form to TIMS PUNE.</li>
                <li>Submit required documents as per criteria with self-attestation.</li>
                <li>GDC&amp;A and CHM course admission process will be proceeded by TIMS PUNE.</li>
                <li>The confirmation of the admission will be informed by Call and E-mail.</li>
              </ol>

              <h3 class="mt-section">Name Change Criteria</h3>
              <ul class="check-list">
                <li>Marriage Certificate or Name Change Gazette Copy issued by Govt. for female applicants.</li>
                <li>Name Change Gazette Copy issued by Govt. for male applicants.</li>
              </ul>
            </article>
          </div>

          ${renderBottomCta("Need Assistance with GDCA & CHM Admissions?", "Visit TIMS Pune at Kothrud or contact our admissions team at +91 97664 74925.")}
        </div>
      </section>`;

  return renderDocument({
    slug,
    title: "GDCA & CHM College",
    description:
      "Government Diploma in Co-operation and Accountancy (G.D.C&A) and Certificate in Cooperative Housing Management (CHM) eligibility checklist, admission process, and PDF form at TIMS Pune.",
    mainHtml,
  });
}

/* Template H2: About GDCA & CHM — Marathi Devanagari Prospectus (/about-gdca-chm/) */
function buildAboutGdcaChmMarathiPage() {
  const slug = "/about-gdca-chm/";
  const page = bySlug[slug];
  const headings = extractElementskitHeadings(page.html);
  const tableMatch = page.html.match(/<table[\s\S]*?<\/table>/i);
  const cleanTable = tableMatch
    ? cleanRichHtml(tableMatch[0]).replace("<table>", '<table class="tims-table">')
    : "";

  const quoteMatch = page.html.match(
    /elementor-heading-title[^>]*>([\s\S]*?)<\/h[1-6]>/i
  );
  const quoteText = quoteMatch
    ? decodeEntities(quoteMatch[1].replace(/<[^>]+>/g, "")).trim()
    : '"कॉमर्स oriented असा सहकार क्षेत्राचा हा डिप्लोमा कराच"';

  // headings: 0=intro, 1=सहकाराविषयी, 2=या डिप्लोमाची वैशिष्ट्ये/माहिती, 3=डिप्लोमाचे फायदे, 4=इन्स्टिट्यूटच्या सुविधा
  const b0 = headings[0] || {};
  const b1 = headings[1] || {};
  const b2 = headings[2] || {};
  const b3 = headings[3] || {};
  const b4 = headings[4] || {};

  const mainHtml = `
      ${renderHero({
        kicker: "महाराष्ट्र शासन मान्यताप्राप्त सहकार डिप्लोमा माहिती",
        title: "GDCA & CHM College – संपूर्ण माहिती",
        lead: "गव्हर्नमेंट डिप्लोमा इन को.ऑपरेशन अँण्ड अकौन्टन्सी (G.D.C&A) व को.ऑप हौसिंग सोसायटी मॅनेजमेंट (CHM)",
        crumbs: [
          { label: "Home", href: "/" },
          { label: "GDCA & CHM College", href: "/gdca-chm/" },
          { label: "About – GDCA & CHM", href: slug },
        ],
        actionsHtml: `
          <a href="/gdca-chm/" class="btn btn--outline btn--sm">Eligibility &amp; Process (English)</a>
          <a href="/assets/docs/GDCA-Admossion-Form-2024.pdf" target="_blank" rel="noopener noreferrer" class="btn btn--primary btn--sm">Admission Form (PDF)</a>
        `,
      })}
      <section class="section">
        <div class="container">
          <div class="article-shell">
            <article class="content-surface" lang="mr">
              ${b0.descHtml ? `<div class="notice-callout">${b0.descHtml}</div>` : ""}

              ${b1.title ? `<h2>${escapeHtml(b1.title)}</h2>` : ""}
              ${b1.descHtml || ""}

              ${b2.title ? `<h2>${escapeHtml(b2.title)}</h2>` : ""}
              ${b2.descHtml || ""}

              <h3>परीक्षा व विषयांची रचना (एकूण ६ पेपर)</h3>
              <div class="table-wrap mb-section">
                ${cleanTable}
              </div>

              ${b3.title ? `<h2>${escapeHtml(b3.title)}</h2>` : ""}
              ${b3.descHtml || ""}

              <div class="notice-callout notice-callout--warning mt-section">
                <strong>${escapeHtml(quoteText)}</strong>
              </div>

              ${b4.title ? `<h2>${escapeHtml(b4.title)}</h2>` : ""}
              ${b4.descHtml || ""}
            </article>

            <aside class="article-rail" aria-label="GDCA & CHM Quick Actions">
              <div class="rail-card">
                <h3 class="rail-card__title">GDCA &amp; CHM Resources</h3>
                <ul class="rail-card__list">
                  <li><a href="/gdca-chm/">Eligibility Checklist &amp; Admission Process</a></li>
                  <li><a href="/assets/docs/GDCA-Admossion-Form-2024.pdf" target="_blank" rel="noopener noreferrer">Download Admission Form (PDF)</a></li>
                  <li><a href="/bank-details/">Fee Payment &amp; Bank Details</a></li>
                  <li><a href="/contact/">Contact TIMS Pune Office</a></li>
                </ul>
              </div>
              <div class="rail-card">
                <h3 class="rail-card__title">TIMS Pune Helpline</h3>
                <p>प्रवेश मार्गदर्शनासाठी संपर्क: <a href="tel:+919766474925" class="tabular-nums">+91 97664 74925</a></p>
              </div>
            </aside>
          </div>
          ${renderBottomCta()}
        </div>
      </section>`;

  return renderDocument({
    slug,
    lang: "mr",
    title: "About – GDCA & CHM (मराठी माहिती)",
    description:
      "गव्हर्नमेंट डिप्लोमा इन को.ऑपरेशन अँण्ड अकौन्टन्सी (GDCA) व को.ऑप हौसिंग सोसायटी मॅनेजमेंट (CHM) सविस्तर माहिती, अभ्यासक्रम, फायदे आणि TIMS पुणे सुविधा.",
    mainHtml,
  });
}

/* Template I1: Eligibility Check (/eligibility-check/) */
function buildEligibilityCheckPage() {
  const slug = "/eligibility-check/";
  const mainHtml = `
      ${renderHero({
        kicker: "Student's Corner · Document Verification",
        title: "Requirements For Eligibility Check",
        lead: "The below documents need to be verified with the original. Select your academic level below to submit documents through the official online verification portal.",
        crumbs: [
          { label: "Home", href: "/" },
          { label: "Eligibility Check", href: slug },
        ],
        actionsHtml: `
          <a href="/academic-section/" class="btn btn--outline btn--sm">Academic Calendar</a>
          <a href="/contact/" class="btn btn--primary btn--sm">Admissions Helpdesk</a>
        `,
      })}
      <section class="section">
        <div class="container">
          <div class="verification-grid">
            <article class="content-surface">
              <h2>Documents Required</h2>
              <p>Keep original copies ready for verification alongside the following self-attested / scanned documents:</p>
              <ol class="step-list">
                <li>Class XII or Higher Secondary school leaving Certificate or its equivalent Mark sheet &amp; Pass certificate. (Photo Copy)</li>
                <li>Class X or Secondary School Certificate &amp; Pass certificate. (Photo Copy)</li>
                <li>Migration Certificate. (Original) if required</li>
                <li>Marksheet / Provisional / Degree Certificate (For PG course only)</li>
                <li>Valid Photo Address Proof / Govt. issued certificate (Address proof)</li>
                <li>Any photo ID proof.</li>
                <li>Domicile certificate / Certificate of Identification (COI)</li>
                <li>Declaration.</li>
              </ol>

              <h2 class="mt-section">Online Verification Process</h2>
              <p>Choose your applicable academic qualification below to proceed to the official Google Form verification portal:</p>
              <div class="portal-cards">
                <a href="https://forms.gle/Zui2dTFqtPVARBYW9" target="_blank" rel="noopener noreferrer" class="portal-card">
                  <span class="portal-card__tier">Portal 01 · Secondary</span>
                  <span class="portal-card__title">For 10th</span>
                  <span class="portal-card__cta">Open Verification Form &rarr;</span>
                </a>
                <a href="https://forms.gle/6hAFRd8iRPZGCscb6" target="_blank" rel="noopener noreferrer" class="portal-card">
                  <span class="portal-card__tier">Portal 02 · Higher Secondary</span>
                  <span class="portal-card__title">For 12th (Arts/Commerce/Science)</span>
                  <span class="portal-card__cta">Open Verification Form &rarr;</span>
                </a>
                <a href="https://forms.gle/kUC4rx5xfnoyoDLq8" target="_blank" rel="noopener noreferrer" class="portal-card">
                  <span class="portal-card__tier">Portal 03 · Undergraduate</span>
                  <span class="portal-card__title">For Degree / UG</span>
                  <span class="portal-card__cta">Open Verification Form &rarr;</span>
                </a>
                <a href="https://forms.gle/JU3wxjJESU4iY9DY9" target="_blank" rel="noopener noreferrer" class="portal-card">
                  <span class="portal-card__tier">Portal 04 · Postgraduate</span>
                  <span class="portal-card__title">For Masters / PG</span>
                  <span class="portal-card__cta">Open Verification Form &rarr;</span>
                </a>
              </div>
            </article>

            <div>
              <figure class="eligibility-figure mb-section">
                <img
                  src="/assets/media/WhatsApp-Image-2023-06-20-at-5.58.51-PM-300x300.jpeg"
                  alt="TIMS India Eligibility Check & Verification Reference"
                  width="300"
                  height="300"
                />
                <figcaption>TIMS India Student Verification Reference</figcaption>
              </figure>
              <div class="rail-card">
                <h3 class="rail-card__title">Next Steps After Verification</h3>
                <ul class="rail-card__list">
                  <li><a href="/generate-your-apaar-abc-id/">Generate Your Mandatory APAAR / ABC ID</a></li>
                  <li><a href="/academic-section/">Check July &amp; January Admission Sessions</a></li>
                  <li><a href="/bank-details/">View Official Bank Details (RTGS / NEFT)</a></li>
                  <li><a href="/checkout/">Pay Admission Fees via Razorpay</a></li>
                </ul>
              </div>
            </div>
          </div>
          ${renderBottomCta()}
        </div>
      </section>`;

  return renderDocument({
    slug,
    title: "Eligibility Check",
    description:
      "TIMS India Eligibility Check: 8 required admission documents and official online verification portals for 10th, 12th, UG, and PG applicants.",
    mainHtml,
  });
}

/* Template I2: Academic Section (/academic-section/) */
function buildAcademicSectionPage() {
  const slug = "/academic-section/";
  const mainHtml = `
      ${renderHero({
        kicker: "Student's Corner · Academic Calendar",
        title: "Academic Section",
        lead: "Annual bi-session admission schedule and semester examination timeline for July and January academic intakes at TIMS India.",
        crumbs: [
          { label: "Home", href: "/" },
          { label: "Academic Section", href: slug },
        ],
        actionsHtml: `
          <a href="/eligibility-check/" class="btn btn--primary btn--sm">Eligibility Check</a>
          <a href="/generate-your-apaar-abc-id/" class="btn btn--outline btn--sm">APAAR / ABC ID Guide</a>
        `,
      })}
      <section class="section">
        <div class="container">
          <article class="content-surface">
            <h2>Admission Intake &amp; Semester Examination Schedule</h2>
            <p>TIMS India facilitates university admissions across two primary academic sessions each year:</p>
            <div class="table-wrap">
              <table class="tims-table">
                <thead>
                  <tr>
                    <th scope="col">Session</th>
                    <th scope="col">Academic</th>
                    <th scope="col">Admission Start</th>
                    <th scope="col">1st Sem. Exam</th>
                    <th scope="col">2nd Sem. Exam</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>1st</strong></td>
                    <td>July</td>
                    <td>December &ndash; July</td>
                    <td>December</td>
                    <td>June</td>
                  </tr>
                  <tr>
                    <td><strong>2nd</strong></td>
                    <td>January</td>
                    <td>June &ndash; January</td>
                    <td>June</td>
                    <td>December</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </article>
          ${renderBottomCta()}
        </div>
      </section>`;

  return renderDocument({
    slug,
    title: "Academic Section",
    description:
      "TIMS India Academic Section schedule showing July and January academic sessions, admission start windows, and 1st & 2nd semester examination months.",
    mainHtml,
  });
}

/* Template I3: Generate Your APAAR / ABC ID (/generate-your-apaar-abc-id/) */
function buildApaarPage() {
  const slug = "/generate-your-apaar-abc-id/";
  const mainHtml = `
      ${renderHero({
        kicker: "Student's Corner · NEP 2020 Compliance",
        title: "Generate Your APAAR / ABC ID",
        lead: "All students are required to generate their APAAR/ABC ID (Automated Permanent Academic Account Registry / Academic Bank of Credit ID) as part of the “One Nation, One Student ID” initiative under the National Education Policy 2020.",
        crumbs: [
          { label: "Home", href: "/" },
          { label: "Generate Your APAAR/ABC ID", href: slug },
        ],
        actionsHtml: `
          <a href="https://www.abc.gov.in/" target="_blank" rel="noopener noreferrer" class="btn btn--primary btn--sm">Visit ABC Portal (abc.gov.in)</a>
          <a href="https://www.india.gov.in/spotlight/automated-permanent-academic-account-registry-apaar" target="_blank" rel="noopener noreferrer" class="btn btn--outline btn--sm">Official APAAR Spotlight</a>
        `,
      })}
      <section class="section">
        <div class="container">
          <div class="article-shell">
            <article class="content-surface">
              <h2>Key Features of APAAR / ABC ID</h2>
              <ul class="check-list">
                <li><strong>Unique Identification:</strong> Links to DigiLocker for secure storage of academic documents like exam results.</li>
                <li><strong>Academic Bank of Credit (ABC):</strong> Enables transfer and storage of academic credits through the National Academic Depository.</li>
              </ul>

              <h2 class="mt-section">Steps to Generate APAAR / ABC ID</h2>
              <ol class="step-list">
                <li>Visit the DigiLocker website or the Academic Bank of Credit website: <a href="https://www.abc.gov.in/" target="_blank" rel="noopener noreferrer"><strong>https://www.abc.gov.in/</strong></a></li>
                <li>Follow the video tutorial on the website for guidance.</li>
                <li>Link your APAAR ID with DigiLocker and upload your academic documents.</li>
              </ol>

              <div class="notice-callout notice-callout--warning mt-section">
                <span class="notice-callout__title">Important Mandatory Requirement</span>
                It is mandatory to update your ABC ID / APAAR ID in your student record through <a href="https://www.india.gov.in/spotlight/automated-permanent-academic-account-registry-apaar" target="_blank" rel="noopener noreferrer"><strong>india.gov.in APAAR Portal</strong></a>. For any assistance, refer to the tutorial on the ABC / APAAR website or contact the administrative office.
              </div>
            </article>

            <aside class="article-rail" aria-label="Official Government Portals">
              <div class="rail-card">
                <h3 class="rail-card__title">Official Portals</h3>
                <ul class="rail-card__list">
                  <li><a href="https://www.abc.gov.in/" target="_blank" rel="noopener noreferrer">Academic Bank of Credit (abc.gov.in) &rarr;</a></li>
                  <li><a href="https://www.india.gov.in/spotlight/automated-permanent-academic-account-registry-apaar" target="_blank" rel="noopener noreferrer">India.gov.in APAAR Initiative &rarr;</a></li>
                </ul>
              </div>
              <div class="rail-card">
                <h3 class="rail-card__title">Need Administrative Help?</h3>
                <p>Call <a href="tel:+919766474925" class="tabular-nums">+91 97664 74925</a> or email <a href="mailto:info@timsindia.com">info@timsindia.com</a> for student record assistance.</p>
              </div>
            </aside>
          </div>
          ${renderBottomCta()}
        </div>
      </section>`;

  return renderDocument({
    slug,
    title: "Generate Your APAAR/ABC ID",
    description:
      "Mandatory NEP 2020 guide to generating your APAAR / Academic Bank of Credit (ABC) ID via DigiLocker and abc.gov.in for TIMS India students.",
    mainHtml,
  });
}

/* Template I4: Information Brochure (/brochure/) */
function buildBrochurePage() {
  const slug = "/brochure/";
  const mainHtml = `
      ${renderHero({
        kicker: "Student's Corner · Prospectus Request",
        title: "Information Brochure",
        lead: "The Institute of Management Studies India (TIMS India) is always on the top of making leaders for tomorrow to serve the nation, region, and world.",
        crumbs: [
          { label: "Home", href: "/" },
          { label: "Information Brochure", href: slug },
        ],
      })}
      <section class="section">
        <div class="container">
          <div class="form-split">
            <article class="content-surface">
              <h2>Request the Official Information Brochure</h2>
              <p>Complete your details below to request the latest TIMS India programme brochure from our Pune Admissions Desk.</p>

              <form data-tims-form="brochure" novalidate>
                <div class="form-grid">
                  <div class="form-field">
                    <label for="brochure-first" class="form-label">First Name <span class="form-label__req">*</span></label>
                    <input id="brochure-first" name="first_name" type="text" class="form-input" autocomplete="given-name" required />
                  </div>
                  <div class="form-field">
                    <label for="brochure-last" class="form-label">Last Name</label>
                    <input id="brochure-last" name="last_name" type="text" class="form-input" autocomplete="family-name" />
                  </div>
                  <div class="form-field">
                    <label for="brochure-email" class="form-label">Email <span class="form-label__req">*</span></label>
                    <input id="brochure-email" name="email" type="email" class="form-input" autocomplete="email" required />
                  </div>
                  <div class="form-field">
                    <label for="brochure-phone" class="form-label">Phone Number <span class="form-label__req">*</span></label>
                    <input id="brochure-phone" name="phone" type="tel" class="form-input" autocomplete="tel" required />
                  </div>
                  <div class="form-field form-field--full">
                    <label for="brochure-course" class="form-label">Interested Course <span class="form-label__req">*</span></label>
                    <select id="brochure-course" name="course" class="form-select" required>
                      <option value="">Interested In...</option>
                      <option value="BBA">BBA</option>
                      <option value="MBA">MBA</option>
                      <option value="MSC">M.Sc.</option>
                      <option value="Executive MBA">Executive MBA</option>
                      <option value="PG Diploma">PG Diploma</option>
                      <option value="Healthcare Programme">Healthcare Programme</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                </div>
                <div class="mt-section">
                  <button type="submit" class="btn btn--primary">Download / Request Brochure</button>
                </div>
                <div data-form-status class="form-status" role="status" aria-live="polite"></div>
              </form>
            </article>

            <aside class="rail-card brochure-brand-card">
              <img
                src="https://timsindia.com/cdn/logo.webp"
                onerror="this.onerror=null;this.src='/assets/images/logo.webp';"
                alt="TIMS India Official Logo"
                class="brochure-brand-card__logo"
              />
              <h3>About the Information Brochure</h3>
              <p>The TIMS has recently become operational as offering the best quality higher education in the field of management, international business, IT management, and mass communication.</p>
              <ul class="rail-card__list">
                <li><a href="/mba/">Explore MBA Specializations</a></li>
                <li><a href="/mba-hc-healthcare-management/">Explore Healthcare Programmes</a></li>
                <li><a href="/courses-2/">View B.Tech, Diploma, B.Ed., LLB &amp; B.Com</a></li>
                <li><a href="/placements/">Download Sector Placement PDFs</a></li>
              </ul>
            </aside>
          </div>
        </div>
      </section>`;

  return renderDocument({
    slug,
    title: "Information Brochure",
    description:
      "Request the official TIMS India Information Brochure covering BBA, MBA, Executive MBA, M.Sc., PG Diploma, Healthcare Management, and more.",
    mainHtml,
    includePagesJs: true,
  });
}

/* Template J: Placements PDF Library & 33 Corporate Recruiter Wall (/placements/) */
function buildPlacementsPage() {
  const slug = "/placements/";
  const recruiterLogos = Object.values(MEDIA_MAP.imgMap).filter((p) =>
    p.startsWith("/assets/media/placements/")
  );

  const pdfCardsHtml = PLACEMENT_PDFS.map(
    (doc) => `
      <a href="${doc.href}" target="_blank" rel="noopener noreferrer" class="pdf-card">
        <div>
          <span class="pdf-card__tag">${escapeHtml(doc.tag)}</span>
          <h3 class="pdf-card__title">${escapeHtml(doc.title)}</h3>
        </div>
        <span class="pdf-card__cta">Open PDF Document &rarr;</span>
      </a>`
  ).join("");

  const logoTilesHtml = recruiterLogos
    .map(
      (src, i) => `
      <div class="recruiter-tile">
        <img src="${src}" alt="TIMS India Placement &amp; Alumni Organization ${i + 1}" loading="lazy" />
      </div>`
    )
    .join("");

  const mainHtml = `
      ${renderHero({
        kicker: "Career Outcomes & Alumni Records",
        title: "Placements",
        lead: "Download verified sector-wise student placement reports and alumni records across MNC, Logistics & Supply Chain, Healthcare, Clinical Research, Aviation, and allied industries.",
        crumbs: [
          { label: "Home", href: "/" },
          { label: "Placements", href: slug },
        ],
        actionsHtml: `
          <a href="/assets/docs/allumini.pdf" target="_blank" rel="noopener noreferrer" class="btn btn--primary btn--sm">Student Alumni PDF</a>
          <a href="/contact/" class="btn btn--outline btn--sm">Contact Placement Cell</a>
        `,
      })}
      <section class="section">
        <div class="container">
          <div class="section-header">
            <span class="section-kicker">Official Sector Reports (7 PDF Documents)</span>
            <h2>Placement &amp; Alumni Downloads</h2>
          </div>
          <div class="pdf-library-grid">${pdfCardsHtml}</div>

          <div class="section-header">
            <span class="section-kicker">Corporate &amp; Industry Footprint</span>
            <h2>Recruiters &amp; Alumni Organizations (${recruiterLogos.length})</h2>
            <p class="section-lead">Organizations represented across TIMS India student placements and alumni networks.</p>
          </div>
          <div class="recruiters-grid">${logoTilesHtml}</div>

          ${renderBottomCta()}
        </div>
      </section>`;

  return renderDocument({
    slug,
    title: "Placements",
    description:
      "TIMS India Placements: Download official PDF placement reports for MNC, LSCM, Healthcare, Clinical Research, Aviation, Other Placements, and Student Alumni.",
    mainHtml,
  });
}

/* Template K: Searchable FAQs & Official Regulatory Circulars (/faqs/) */
function buildFaqsPage() {
  const slug = "/faqs/";
  const page = bySlug[slug];
  const faqs = extractToggleItems(page.html);

  const faqItemsHtml = faqs
    .map((item, idx) => {
      const openByDefault = idx === 0;
      return `
        <article class="accordion-item${openByDefault ? " is-open" : ""}" data-faq-item>
          <button
            type="button"
            class="accordion-item__btn"
            aria-expanded="${openByDefault ? "true" : "false"}"
            aria-controls="faq-panel-${idx + 1}"
            id="faq-btn-${idx + 1}"
          >
            <span>${escapeHtml(item.title)}</span>
            <svg class="accordion-item__icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <polyline points="6 9 12 15 18 9"></polyline>
            </svg>
          </button>
          <div id="faq-panel-${idx + 1}" class="accordion-item__body" role="region" aria-labelledby="faq-btn-${idx + 1}">
            ${item.bodyHtml}
          </div>
        </article>`;
    })
    .join("");

  const mainHtml = `
      ${renderHero({
        kicker: "Admissions & Regulatory Information",
        title: "Frequently Asked Questions (FAQs)",
        lead: "Verified answers covering TIMS Pune's role, university accreditation, distance vs. regular degree equivalence, UGC-DEB recognition, and Savitribai Phule Pune University (SPPU) eligibility.",
        crumbs: [
          { label: "Home", href: "/" },
          { label: "FAQs", href: slug },
        ],
      })}
      <section class="section">
        <div class="container">
          <div class="faq-toolbar">
            <div class="faq-search">
              <label for="faq-search-input" class="sr-only">Search FAQs</label>
              <input
                id="faq-search-input"
                type="search"
                class="form-input"
                placeholder="Search questions (e.g., UGC, SPPU, distance, regular, accredited)..."
              />
            </div>
            <div class="faq-controls">
              <button type="button" id="faq-expand-all" class="btn btn--outline btn--sm">Expand All</button>
              <button type="button" id="faq-collapse-all" class="btn btn--outline-subtle btn--sm">Collapse All</button>
            </div>
          </div>

          <p id="faq-count" class="faq-count">Showing ${faqs.length} of ${faqs.length} questions</p>

          <div class="accordion-list">${faqItemsHtml}</div>
          <div id="faq-empty-state" class="faq-empty" hidden>
            No matching questions found. Try another keyword or contact our Pune Admissions Desk at <a href="tel:+919766474925">+91 97664 74925</a>.
          </div>

          <section class="mt-section" aria-label="Official Regulatory Circulars">
            <div class="section-header">
              <span class="section-kicker">Official Regulatory References</span>
              <h2>UGC-DEB &amp; University Circulars Cited Above</h2>
            </div>
            <div class="circular-links-grid">
              <a href="https://deb.ugc.ac.in/pdf/Equivalence%20of%20education%20degree.pdf" target="_blank" rel="noopener noreferrer" class="pdf-card">
                <div>
                  <span class="pdf-card__tag">UGC-DEB Official Notice · PDF</span>
                  <h3 class="pdf-card__title">Equivalence of Distance &amp; Online Education Degrees</h3>
                </div>
                <span class="pdf-card__cta">Open UGC-DEB Circular &rarr;</span>
              </a>
              <a href="http://sppudocs.unipune.ac.in/sites/circulars/Eligibility%20Circular/000-Eligibility%20circular%20no%20153%20of%202024_19072024.pdf" target="_blank" rel="noopener noreferrer" class="pdf-card">
                <div>
                  <span class="pdf-card__tag">Savitribai Phule Pune University · PDF</span>
                  <h3 class="pdf-card__title">SPPU Eligibility Circular No. 153 of 2024</h3>
                </div>
                <span class="pdf-card__cta">Open SPPU Circular &rarr;</span>
              </a>
            </div>
          </section>

          ${renderBottomCta()}
        </div>
      </section>`;

  return renderDocument({
    slug,
    title: "Frequently Asked Questions (FAQs)",
    description:
      "Official FAQs for TIMS India, Pune: accreditation, UGC-DEB distance education degree equivalence, SPPU eligibility, regular vs. distance courses, and admissions guidance.",
    mainHtml,
    includePagesJs: true,
  });
}

/* Template L1: Contact Us (/contact/) */
function buildContactPage() {
  const slug = "/contact/";
  const mainHtml = `
      ${renderHero({
        kicker: "Keep in Touch · Pune Admissions Office",
        title: "Contact Us",
        lead: "Connect with The Institute of Management Studies (TIMS India), Kothrud, Pune for programme counselling, eligibility verification, and fee assistance.",
        crumbs: [
          { label: "Home", href: "/" },
          { label: "Contact Us", href: slug },
        ],
        actionsHtml: `
          <a href="tel:+919766474925" class="btn btn--primary btn--sm">Call +91 97664 74925</a>
          <a href="https://wa.me/919766474925" target="_blank" rel="noopener noreferrer" class="btn btn--outline btn--sm">WhatsApp</a>
        `,
      })}
      <section class="section">
        <div class="container">
          <div class="form-split">
            <article class="content-surface">
              <h2>Send an Admissions Enquiry</h2>
              <p>Fill out the form below to prepare a direct enquiry for our Kothrud, Pune admissions team.</p>
              <form data-tims-form="contact" novalidate>
                <div class="form-grid">
                  <div class="form-field">
                    <label for="contact-first" class="form-label">First Name <span class="form-label__req">*</span></label>
                    <input id="contact-first" name="first_name" type="text" class="form-input" autocomplete="given-name" required />
                  </div>
                  <div class="form-field">
                    <label for="contact-last" class="form-label">Last Name</label>
                    <input id="contact-last" name="last_name" type="text" class="form-input" autocomplete="family-name" />
                  </div>
                  <div class="form-field">
                    <label for="contact-email" class="form-label">Email <span class="form-label__req">*</span></label>
                    <input id="contact-email" name="email" type="email" class="form-input" autocomplete="email" required />
                  </div>
                  <div class="form-field">
                    <label for="contact-phone" class="form-label">Phone Number <span class="form-label__req">*</span></label>
                    <input id="contact-phone" name="phone" type="tel" class="form-input" autocomplete="tel" required />
                  </div>
                  <div class="form-field form-field--full">
                    <label for="contact-course" class="form-label">Course</label>
                    <select id="contact-course" name="course" class="form-select">
                      <option value="">Select Course</option>
                      <option value="Open School">Open School</option>
                      <option value="BBA">BBA</option>
                      <option value="MBA">MBA</option>
                      <option value="E-MBA">E-MBA</option>
                      <option value="MSC">M.Sc.</option>
                      <option value="PG Diploma">PG Diploma</option>
                      <option value="Healthcare Programme">Healthcare Programme</option>
                      <option value="GDCA & CHM">GDCA &amp; CHM</option>
                      <option value="Engineering / Law / B.Ed. / B.Com">Engineering / Law / B.Ed. / B.Com</option>
                    </select>
                  </div>
                  <div class="form-field form-field--full">
                    <label for="contact-msg" class="form-label">Comment or Message</label>
                    <textarea id="contact-msg" name="message" class="form-textarea" placeholder="Share your educational background or programme question..."></textarea>
                  </div>
                </div>
                <div class="mt-section">
                  <button type="submit" class="btn btn--primary">Submit Enquiry</button>
                </div>
                <div data-form-status class="form-status" role="status" aria-live="polite"></div>
              </form>
            </article>

            <aside class="rail-card" aria-label="Official Address and Contact Information">
              <h2 class="rail-card__title">Address &amp; Official Contacts</h2>
              <ul class="contact-info-list">
                <li class="contact-info-list__item">
                  <span class="contact-info-list__label">Campus / Admissions Office</span>
                  <div class="contact-info-list__value">
                    1st Floor, Above Siddhivinayak Building, 88/8b, Atrey Society, Gujrat Colony, Kothrud, Pune-411038
                  </div>
                </li>
                <li class="contact-info-list__item">
                  <span class="contact-info-list__label">Phone &amp; WhatsApp</span>
                  <div class="contact-info-list__value">
                    <a href="tel:+919766474925" class="tabular-nums"><strong>+91 97664 74925</strong></a>
                  </div>
                </li>
                <li class="contact-info-list__item">
                  <span class="contact-info-list__label">Official Emails</span>
                  <div class="contact-info-list__value">
                    <div><a href="mailto:info@timsindia.com">info@timsindia.com</a></div>
                    <div><a href="mailto:admission@timsindia.com">admission@timsindia.com</a></div>
                  </div>
                </li>
                <li class="contact-info-list__item">
                  <span class="contact-info-list__label">Verified Official Channels</span>
                  <div class="contact-info-list__value">
                    <a href="https://www.instagram.com/tims.info/" target="_blank" rel="noopener noreferrer">Instagram (@tims.info)</a>
                    &middot;
                    <a href="https://wa.me/919766474925" target="_blank" rel="noopener noreferrer">WhatsApp Desk</a>
                  </div>
                </li>
              </ul>
            </aside>
          </div>

          <section class="map-frame-wrap" aria-label="TIMS Pune Office Location Map">
            <iframe
              class="map-frame"
              title="The Institute Of Management Studies, Siddhivinayak Building, Kothrud, Pune"
              src="https://maps.google.com/maps?q=The%20Institute%20Of%20Management%20Studies%2C%20Siddhivinayak%20Building%2C%2088%2F8b%2C%20near%20Shree%20Datta%20Mitra%20Mandal%20Trust%20Admission%20Office%2C%20Gujrat%20Colony%2C%20Kothrud%2C%20Pune%2C%20Maharashtra%20411038&amp;t=m&amp;z=14&amp;output=embed&amp;iwloc=near"
              loading="lazy"
              referrerpolicy="no-referrer-when-downgrade"
            ></iframe>
          </section>
        </div>
      </section>`;

  return renderDocument({
    slug,
    title: "Contact Us",
    description:
      "Contact TIMS India in Kothrud, Pune. Call +91 97664 74925, email info@timsindia.com or admission@timsindia.com, or submit an online admissions enquiry.",
    mainHtml,
    includePagesJs: true,
  });
}

/* Template L2: Terms and Conditions (/terms-and-conditions/) */
function buildTermsPage() {
  const slug = "/terms-and-conditions/";
  const page = bySlug[slug];
  const editors = extractTextEditors(page.html);

  const mainHtml = `
      ${renderHero({
        kicker: "Legal Notice · Information Technology Act, 2000",
        title: "Terms and Conditions",
        lead: "Official electronic record governing access to and use of the TIMS India website (www.timsindia.com) and associated student services.",
        crumbs: [
          { label: "Home", href: "/" },
          { label: "Terms and Conditions", href: slug },
        ],
      })}
      <section class="section">
        <div class="container">
          <div class="article-shell">
            <article class="content-surface">
              ${editors.join("\n")}
            </article>
            <aside class="article-rail" aria-label="Institutional Legal Contact">
              <div class="rail-card">
                <h3 class="rail-card__title">Institutional Publisher</h3>
                <p><strong>The Institute of Management Studies (TIMS India)</strong><br />1st Floor, Above Siddhivinayak Building, 88/8b, Atrey Society, Gujrat Colony, Kothrud, Pune-411038</p>
                <p><a href="mailto:info@timsindia.com">info@timsindia.com</a></p>
              </div>
              <div class="rail-card">
                <h3 class="rail-card__title">Related Student Policies</h3>
                <ul class="rail-card__list">
                  <li><a href="/bank-details/">Official Fee Payment &amp; Bank Details</a></li>
                  <li><a href="/eligibility-check/">Eligibility Verification Requirements</a></li>
                  <li><a href="/faqs/">Accreditation &amp; Degree Equivalence FAQs</a></li>
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </section>`;

  return renderDocument({
    slug,
    title: "Terms and Conditions",
    description:
      "Terms and Conditions and IT Act 2000 electronic record for The Institute of Management Studies (TIMS India), Pune.",
    mainHtml,
  });
}

/* Template L3: Blog / Institutional News & Notices (/blog/) */
function buildBlogPage() {
  const slug = "/blog/";
  const mainHtml = `
      ${renderHero({
        kicker: "Institutional News & Notices",
        title: "News, Circulars & Updates",
        lead: "Official notices, admissions circulars, and academic guides published by The Institute of Management Studies (TIMS India), Pune.",
        crumbs: [
          { label: "Home", href: "/" },
          { label: "News & Notices", href: slug },
        ],
      })}
      <section class="section">
        <div class="container">
          <div class="blog-notice-grid">
            <article class="notice-card">
              <div class="notice-card__meta">Archived Circular · Pending Current Session Confirmation</div>
              <h2 class="notice-card__title">Admissions Open Circular (February 2025 Intake Notice)</h2>
              <p>On the previous website, TIMS India published an admissions circular announcing: <strong>&ldquo;Admissions Open For February 2025.&rdquo;</strong></p>
              <p>This notice is preserved transparently for institutional continuity and is clearly flagged as <strong>pending client confirmation for the current admission session</strong>. Please verify active intake deadlines directly with our Pune Admissions Desk before submitting applications.</p>
              <div class="page-hero__actions mt-section">
                <a href="/academic-section/" class="btn btn--primary btn--sm">View July &amp; January Sessions</a>
                <a href="tel:+919766474925" class="btn btn--outline btn--sm">Confirm Current Intake</a>
              </div>
            </article>

            <aside class="rail-card">
              <h3 class="rail-card__title">Editorial Articles &amp; Academic Guides</h3>
              <p>No separate WordPress blog posts were published on the previous site. Read our verified long-form academic articles and institutional resources below:</p>
              <ul class="rail-card__list">
                <li><a href="/the-importance-of-distance-education/">The Importance of Distance Education &rarr;</a></li>
                <li><a href="/why-ddistance-education/">Why Distance Education? A Comprehensive Analysis &rarr;</a></li>
                <li><a href="/generate-your-apaar-abc-id/">NEP 2020: Generate Your APAAR / ABC ID &rarr;</a></li>
                <li><a href="/faqs/">UGC-DEB Equivalence &amp; SPPU Circular FAQs &rarr;</a></li>
                <li><a href="/placements/">Verified Placement &amp; Alumni PDF Reports &rarr;</a></li>
              </ul>
            </aside>
          </div>
          ${renderBottomCta()}
        </div>
      </section>`;

  return renderDocument({
    slug,
    title: "News & Notices",
    description:
      "Official notices, archived admission circulars, and academic guides from The Institute of Management Studies (TIMS India), Pune.",
    mainHtml,
  });
}

/* Template M1: Bank Details (/bank-details/) */
function buildBankDetailsPage() {
  const slug = "/bank-details/";
  const mainHtml = `
      ${renderHero({
        kicker: "Student's Corner · Official Accounts",
        title: "Details For RTGS / NEFT / Bank Transfer",
        lead: "Verified institutional bank accounts for fee remittance to The Institute of Management Studies, Kothrud, Pune, alongside our online Razorpay fee payment option.",
        crumbs: [
          { label: "Home", href: "/" },
          { label: "Bank Details", href: slug },
        ],
        actionsHtml: `
          <a href="https://rzp.io/l/cust_FeesPayment" target="_blank" rel="noopener noreferrer" class="btn btn--secondary btn--sm">Pay Online (Razorpay)</a>
          <a href="/checkout/" class="btn btn--outline btn--sm">Fee Payment Desk</a>
        `,
      })}
      <section class="section">
        <div class="container">
          <div class="notice-callout">
            <span class="notice-callout__title">Mandatory Post-Transfer Confirmation</span>
            Once the fee is transferred online on the below-mentioned account, kindly email us (<a href="mailto:admission@timsindia.com"><strong>admission@timsindia.com</strong></a>) the transaction number, a screenshot of the amount transferred, and the date on which the payment is done with the complete student&rsquo;s name, course, and year.
          </div>

          <article class="content-surface mb-section">
            <h2>Official RTGS / NEFT Bank Account Comparison</h2>
            <div class="table-wrap">
              <table class="tims-table">
                <thead>
                  <tr>
                    <th scope="col">Account Detail</th>
                    <th scope="col">Federal Bank Details</th>
                    <th scope="col">AU Bank Details</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>Account Holder Name</strong></td>
                    <td>THE INSTITUTE OF MANAGEMENT STUDIES</td>
                    <td>THE INSTITUTE OF MANAGEMENT STUDIES</td>
                  </tr>
                  <tr>
                    <td><strong>Bank Account No</strong></td>
                    <td class="tabular-nums"><strong>15000200014283</strong></td>
                    <td class="tabular-nums"><strong>2402251756268013</strong></td>
                  </tr>
                  <tr>
                    <td><strong>IFSC Code</strong></td>
                    <td class="tabular-nums"><strong>FDRL0001500</strong><br /><small>(it&rsquo;s 0 numeric and not O as the alphabet)</small></td>
                    <td class="tabular-nums"><strong>AUBL0002517</strong><br /><small>(it&rsquo;s 0 numeric and not O as the alphabet)</small></td>
                  </tr>
                  <tr>
                    <td><strong>Bank Name &amp; Address</strong></td>
                    <td>FEDERAL BANK / KOTHRUD PUNE</td>
                    <td>AU SMALL FINANCE BANK / KOTHRUD PUNE</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </article>

          <!-- Modular Payment Hub with 1-click Copy & Official Razorpay Portal -->
          <div data-component="payment-hub"></div>
        </div>
      </section>`;

  return renderDocument({
    slug,
    title: "Bank Details – RTGS / NEFT / Bank Transfer",
    description:
      "Official TIMS India Bank Details for RTGS, NEFT, and IMPS transfers (Federal Bank & AU Small Finance Bank, Kothrud Pune) and Razorpay online fee payment.",
    mainHtml,
    includePayment: true,
  });
}

/* Template M2: Modular Razorpay-Ready Fee Payment Pages (/checkout/ and /cart/) */
function buildPaymentDeskPage(slug, { title, kicker, lead }) {
  const mainHtml = `
      ${renderHero({
        kicker,
        title,
        lead,
        crumbs: [
          { label: "Home", href: "/" },
          { label: "Bank Details", href: "/bank-details/" },
          { label: title, href: slug },
        ],
        actionsHtml: `
          <a href="https://rzp.io/l/cust_FeesPayment" target="_blank" rel="noopener noreferrer" class="btn btn--secondary btn--sm">Launch Razorpay Portal</a>
          <a href="/bank-details/" class="btn btn--outline btn--sm">RTGS / NEFT Table</a>
        `,
      })}
      <section class="section">
        <div class="container">
          <div class="notice-callout mb-section">
            <span class="notice-callout__title">Security &amp; Official Payment Verification Notice</span>
            TIMS India processes online tuition and registration fees exclusively via the verified Razorpay hosted gateway (<a href="https://rzp.io/l/cust_FeesPayment" target="_blank" rel="noopener noreferrer"><strong>rzp.io/l/cust_FeesPayment</strong></a>) or direct RTGS/NEFT transfer to our official Kothrud, Pune bank accounts below. Payment confirmation is issued only after official verification by the TIMS Accounts Desk.
          </div>

          <div data-component="payment-hub"></div>

          ${renderBottomCta("Need Fee Breakup or Receipt Confirmation?", "Email your transaction screenshot, student name, course, and academic year to admission@timsindia.com or call +91 97664 74925.")}
        </div>
      </section>`;

  return renderDocument({
    slug,
    title,
    description: `${title} at TIMS India, Pune. Pay admission and tuition fees securely via Razorpay or direct RTGS/NEFT transfer to Federal Bank or AU Small Finance Bank.`,
    mainHtml,
    includePayment: true,
  });
}

/* ==========================================================================
   5. EXECUTE GENERATION FOR ALL 41 REMAINING PAGES
   ========================================================================== */
const generated = [];

function emit(slug, html) {
  const out = writePage(slug, html);
  generated.push({ slug, file: path.relative(ROOT, out), bytes: Buffer.byteLength(html, "utf8") });
}

// 1. Institutional & Editorial (4)
emit("/about-us/", buildAboutUsPage());
emit("/why-us/", buildWhyUsPage());
emit(
  "/the-importance-of-distance-education/",
  buildEditorialArticle("/the-importance-of-distance-education/", {
    title: "The Importance of Distance Education",
    kicker: "Academic Perspectives · Distance Learning",
    lead: "Distance education has become an essential aspect of modern learning, providing a flexible and accessible alternative to traditional in-person education.",
  })
);
emit(
  "/why-ddistance-education/",
  buildEditorialArticle("/why-ddistance-education/", {
    title: "Why Distance Education?",
    kicker: "Comprehensive Analysis · Modern Education",
    lead: "A comprehensive analysis of why distance education has emerged as a transformative approach for learners, working professionals, and educational institutions.",
  })
);

// 2. Schooling, UG & Multi-Stream Catalogue (3)
emit("/schooling-programmes/", buildSchoolingPage());
emit(
  "/bba/",
  buildStandaloneMatrixProgramme("/bba/", {
    displayTitle: "Bachelor of Business Administration (BBA)",
    kicker: "Undergraduate Management Degree",
    noticeText: "",
    matrixHeading: "Available BBA Specializations",
  })
);
emit("/courses-2/", buildCoursesCataloguePage());

// 3. MBA Overview + 9 Specializations + Executive MBA (11)
for (const item of MBA_SIDEBAR) {
  emit(
    item.slug,
    buildSidebarProgramme(item.slug, {
      kicker: "Postgraduate Management · MBA",
      sidebarTitle: "MBA Programmes",
      sidebarItems: MBA_SIDEBAR,
      parentCrumb:
        item.slug === "/mba/"
          ? { label: "Programmes", href: "/#programmes" }
          : { label: "MBA", href: "/mba/" },
      displayTitleOverride:
        item.slug === "/mba/" ? "Master of Business Administration (MBA)" : undefined,
    })
  );
}
emit(
  "/e-mba/",
  buildStandaloneMatrixProgramme("/e-mba/", {
    displayTitle: "Executive MBA (E-MBA)",
    kicker: "1-Year Accelerated Management Programme",
    noticeText:
      "Eligibility: Bachelor's degree with a minimum of 55% marks from a recognized university and 3 years of work experience mandatory in a relevant field.",
    matrixHeading: "Available Executive MBA Specializations",
  })
);

// 4. Healthcare Management Specializations (6)
for (const item of HEALTHCARE_SIDEBAR) {
  emit(
    item.slug,
    buildSidebarProgramme(item.slug, {
      kicker: "Healthcare & Hospital Management",
      sidebarTitle: "Healthcare Programmes",
      sidebarItems: HEALTHCARE_SIDEBAR,
      parentCrumb:
        item.slug === "/mba-hc-healthcare-management/"
          ? { label: "Programmes", href: "/#programmes" }
          : { label: "Healthcare Management", href: "/mba-hc-healthcare-management/" },
      displayTitleOverride:
        item.slug === "/mba-hc-healthcare-management/"
          ? "MBA – Healthcare Management"
          : undefined,
    })
  );
}

// 5. M.Sc. & Post Graduate Diploma (3)
for (const item of MSC_SIDEBAR) {
  emit(
    item.slug,
    buildSidebarProgramme(item.slug, {
      kicker: "Postgraduate Science · M.Sc.",
      sidebarTitle: "M.Sc. Programmes",
      sidebarItems: MSC_SIDEBAR,
      parentCrumb: { label: "Programmes", href: "/#programmes" },
      displayTitleOverride:
        item.slug === "/msc-all/"
          ? "Master of Science (M.Sc.) – All Specializations"
          : "Master of Science (M.Sc.) – Clinical Research",
    })
  );
}
emit(
  "/pgd/",
  buildStandaloneMatrixProgramme("/pgd/", {
    displayTitle: "Post Graduate Diploma (PGD)",
    kicker: "1-Year Specialized Diploma",
    noticeText:
      'For "Clinical Research" and "Healthcare Programmes", a relevant degree with a minimum of 50% marks from a recognized university is required.',
    matrixHeading: "Available Post Graduate Diploma Specializations",
  })
);

// 6. GDCA & CHM College + Marathi Prospectus (2)
emit("/gdca-chm/", buildGdcaChmPage());
emit("/about-gdca-chm/", buildAboutGdcaChmMarathiPage());

// 7. Student's Corner & Admissions (6)
emit("/eligibility-check/", buildEligibilityCheckPage());
emit("/academic-section/", buildAcademicSectionPage());
emit("/bank-details/", buildBankDetailsPage());
emit("/generate-your-apaar-abc-id/", buildApaarPage());
emit("/brochure/", buildBrochurePage());
emit("/placements/", buildPlacementsPage());

// 8. Information, Legal, Contact & News (4)
emit("/contact/", buildContactPage());
emit("/faqs/", buildFaqsPage());
emit("/terms-and-conditions/", buildTermsPage());
emit("/blog/", buildBlogPage());

// 9. Modular Payment Pages (2)
emit(
  "/checkout/",
  buildPaymentDeskPage("/checkout/", {
    title: "Online Fee Payment Desk",
    kicker: "Modular Razorpay & RTGS / NEFT Payment Portal",
    lead: "Settle your TIMS India admission or tuition fees securely using our official Razorpay link or verified Kothrud, Pune bank accounts.",
  })
);
emit(
  "/cart/",
  buildPaymentDeskPage("/cart/", {
    title: "Fee Payment Summary & Desk",
    kicker: "Student Fee Remittance · TIMS India",
    lead: "Review official TIMS India payment channels—Razorpay online fee portal and direct RTGS / NEFT bank transfer details—before completing your fee remittance.",
  })
);

console.log(`Successfully generated ${generated.length} pages into /public/<slug>/index.html.`);
for (const g of generated) {
  console.log(`  [OK] ${g.slug.padEnd(44)} -> ${g.file} (${g.bytes} bytes)`);
}
