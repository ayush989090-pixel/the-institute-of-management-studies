# TIMS India — Content Update & Maintenance Guide

This website is built as a clean, static **HTML5, CSS3, and Vanilla JavaScript** multi-page site with no database, no custom admin panel, and no framework lock-in. All routine updates can be made directly in **VS Code** in minutes.

---

## Project Folder Map

| Path | What Lives Here |
|---|---|
| `index.html` | Homepage (Hero, About TIMS, Institutional Scale, Programme Explorer, Student's Corner, Payment Desk) |
| `public/<page-slug>/index.html` | Individual static HTML files for all 42 inner pages (e.g., `public/about-us/index.html`, `public/mba/index.html`, `public/bank-details/index.html`) |
| `public/404.html` | Branded 404 Not Found error page |
| `public/assets/css/` | Shared stylesheets: `design-system.css` (brand colors/tokens), `components.css` (header/mega menu/footer/payment hub), `home.css` (homepage), `pages.css` (inner pages) |
| `public/assets/js/site-config.js` | Centralized navigation menu, contact info, official emails, verified social channels, and institutional circulars |
| `public/assets/js/components.js` | Reusable header, mega menus, mobile drawer, and footer renderer |
| `public/assets/js/payment/` | Modular payment subsystem (`payment-config.js`, `payment-api-client.js`, `payment-status-view.js`, `payment-ui.js`) |
| `public/assets/images/` | Brand logo, favicon, homepage campus photography, and NHM outcome image |
| `public/assets/media/` | Institutional emblems, eligibility reference graphic, and 33 corporate recruiter logos (`placements/`) |
| `public/assets/docs/` | All downloadable PDFs (7 placement & alumni reports + GDCA admission form) |
| `public/_redirects` & `public/.htaccess` | Server-level 301 redirects and 404 error rules for static hosting |

---

## Step-by-Step Update Instructions

### 1. Update Page Headings
1. Open the target page in VS Code (`index.html` for the homepage, or `public/<slug>/index.html` for any inner page).
2. Edit the `<h1 class="page-hero__title">...</h1>` (or `<h1 id="hero-heading">...</h1>` on the homepage) and any `<h2>` / `<h3>` subheadings.
3. Also update the `<title>` and `<meta name="description">` inside `<head>` if the page title changed.

### 2. Update Paragraphs & Editorial Copy
1. Open the target page's HTML file (`public/<slug>/index.html`).
2. Locate the `<article class="content-surface">` section and edit the `<p>`, `<ul>`, or `<ol>` text directly.
3. For Marathi Devanagari text on `public/about-gdca-chm/index.html`, save the file in **UTF-8** encoding (VS Code default) so Devanagari characters remain crisp.

### 3. Update Course Details & Specializations
- **MBA Specializations (10 pages):** Edit `public/mba/index.html` or `public/mba-<track>/index.html`.
- **Healthcare Specializations (6 pages):** Edit `public/mba-hc-<track>/index.html`.
- **BBA, Executive MBA, PG Diploma:** Edit `public/bba/index.html`, `public/e-mba/index.html`, or `public/pgd/index.html` and add/edit `<li>` items inside `<ul class="specializations-grid">`.
- **M.Sc. & Open Schooling:** Edit `public/msc-all/index.html`, `public/msc-cr/index.html`, or `public/schooling-programmes/index.html`.
- **B.Tech, Diploma, B.Ed., LLB, B.Com:** Edit the respective `<article id="...">` section in `public/courses-2/index.html`.
- **Homepage Programme Explorer Cards:** Also update the matching `<article class="course-card">` summary inside `index.html` if you add a major new programme track.

### 4. Update Course Fees & Registration Fees
1. Open the programme's HTML file (e.g., `public/mba/index.html`, `public/bba/index.html`, `public/pgd/index.html`).
2. Locate `<section class="spec-ledger">` and edit the `<div class="spec-ledger__value">` cells for **Fees** and **Registration Fees**.
3. If the programme also appears on the homepage, update the matching `<dd>` fee value inside `<dl class="course-card__facts">` in `index.html`.

### 5. Replace or Add Images
1. Save the optimized image (`.webp` or `.jpg`, compressed under ~300 KB where possible) into:
   - `public/assets/images/` (homepage / brand photography)
   - `public/assets/media/` (inner page emblems or figures)
   - `public/assets/media/placements/` (recruiter logos)
2. Update the `<img src="/assets/..." alt="Descriptive alt text" />` path on the relevant page.
3. Keep `alt` text meaningful for accessibility and SEO.

### 6. Update PDFs & Brochures
1. Replace or add the PDF file inside `public/assets/docs/` (for example, `GDCA-Admossion-Form-2024.pdf` or `Placements-in-MNC.pdf`).
2. If you keep the exact same filename, every link updates automatically.
3. If you use a new filename (e.g., `GDCA-Admission-Form-2026.pdf`), update the `href="/assets/docs/..."` links in `public/gdca-chm/index.html`, `public/about-gdca-chm/index.html`, or `public/placements/index.html`.

### 7. Update Contact Information (Site-Wide)
1. Open **`public/assets/js/site-config.js`** and update the `contact` object (`address`, `phoneDisplay`, `phoneHref`, `emailGeneral`, `emailAdmission`, `whatsappHref`). This immediately updates the header utility bar, mobile drawer, footer, and WhatsApp button across **all 43 pages + 404**.
2. Also update the office contact card on `public/contact/index.html` and the mailto recipient inside `public/assets/js/pages.js` if `admission@timsindia.com` ever changes.

### 8. Update Bank Details & Razorpay Payment Link
1. Open **`public/assets/js/payment/payment-config.js`** and update:
   - `hostedGateway.paymentPageUrl` (currently `https://rzp.io/l/cust_FeesPayment`)
   - `confirmationEmail` (currently `admission@timsindia.com`)
   - `banks` array (Federal Bank & AU Small Finance Bank account holder, account numbers, IFSC codes)
   This automatically updates the interactive Payment Hub across `/`, `/bank-details/`, `/checkout/`, and `/cart/`.
2. Also update `payments.razorpayPaymentLink` in `public/assets/js/site-config.js` (header/footer links) and the static comparison table in `public/bank-details/index.html`.
3. **Security Rule:** Never paste Razorpay Secret Keys (`rzp_live_*` secrets or webhook secrets) into any file inside `public/` or frontend `.js` files.

### 9. Update Institutional Announcements / Circulars
1. The February 2025 notice is currently marked as *Pending Current Session Confirmation* in three places:
   - `public/assets/js/site-config.js` (`publishedCircular`)
   - `index.html` (Student's Corner notice card)
   - `public/blog/index.html` (News & Notices archive card)
2. Once the administration confirms new session dates or fee updates, edit those blocks with the confirmed notice text and date, and remove the "Pending Confirmation" label.

### 10. Update Navigation Links
1. Open **`public/assets/js/site-config.js`**.
2. Edit the `navigation` array (top-level links, dropdown columns, nested `children` such as `Placements -> Courses`, and `activePrefixes`) or `footer.featureLinks` / `footer.popularCourses`.
3. Because `public/assets/js/components.js` renders the header and footer dynamically from `site-config.js`, editing that single file updates navigation across **all 43 pages + 404** automatically.

---

## Testing Changes Locally & Redeploying

### Test Locally
```bash
npm install
npm run dev
```
1. Open `http://localhost:3000/` in your browser.
2. Navigate directly to every modified URL (e.g., `/about-us/`, `/mba/`, `/bank-details/`, `/placements/`) and press browser **Refresh (F5)** to confirm direct route access.
3. Resize the browser or use Chrome DevTools device view at **320px, 375px, 480px, 768px, 1024px, and 1440px** to check mobile drawer accordions, tables, and zero horizontal overflow.

### Build & Redeploy
```bash
npm run build
```
- The complete static production website is generated inside the **`dist/`** folder (`dist/index.html`, `dist/<slug>/index.html` for every page, `dist/assets/`, `dist/404.html`, `dist/_redirects`, and `dist/.htaccess`).
- **Apache / cPanel Hosting:** Upload the contents of `dist/` into `public_html/` (ensure `.htaccess` is included so 301 redirects and `/404.html` work).
- **Netlify / Cloudflare Pages / Static Host:** Deploy `dist/` directly (`_redirects` is picked up automatically).

---

## Optional Future Improvement: Git-Based CMS (Not Implemented Now)
If non-technical staff later need a browser UI to edit notices or course fees without using VS Code, a lightweight Git-based CMS such as **Decap CMS** or **Pages CMS** can be connected directly to this repository in the future—keeping the site 100% static with zero database or custom backend maintenance.
