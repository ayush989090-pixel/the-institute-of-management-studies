# TIMS India – Phase 1 Website Audit & Phase 2 Complete Page Inventory

**Source Audited:** `https://uat.sumitkumawat.com/`  
**Official Brand Assets Verified:**
- Logo: `https://timsindia.com/cdn/logo.webp` (`HTTP 200`, `image/webp`)
- Favicon: `https://timsindia.com/cdn/favicon.png` (`HTTP 200`, `image/png`)

**Platform Discovered:** WordPress + Elementor + ElementsKit + WPForms Lite + WooCommerce 9.9.5 + Brave Popup Builder + WhatsApp Sticky Button.  
**Total Discovered WordPress Pages:** **43 published pages** (all verified `HTTP 200` via `/wp-sitemap-posts-page-1.xml` and `/wp-json/wp/v2/pages`).  
**Total WordPress Blog Posts:** **0** (`/wp-json/wp/v2/posts` returns empty array).  
**Additional Auxiliary Sitemap Entries (5 non-page endpoints):** 1 WooCommerce test product (`/product/test/`), 1 uncategorized product category (`/product-category/uncategorized/`), and 3 unused `course_language` taxonomy archives (`/course_language/english/`, `/course_language/french/`, `/course_language/spanish/`).

---

## 1. Executive Audit Summary & Critical Findings

| Finding Area | Audit Observation | Redevelopment Action |
| :--- | :--- | :--- |
| **UAT Domain Contamination** | UAT database search-replace changed `timsindia.com` to `uat.sumitkumawat.com` in emails (`info@uat.sumitkumawat.com`, `admission@uat.sumitkumawat.com`) and footer link text. Contact page body still lists `www.timsindia.com`. | Restore production domain/emails (`info@timsindia.com`, `admission@timsindia.com`, `www.timsindia.com`) across header, footer, bank details, and contact page (confirm before final launch). |
| **Broken Homepage CTA** | Homepage `"Admission / Apply Now"` quick-card links to `href="#"`. | Map to `/contact/` or `/eligibility-check/` (never use dead `#` links). |
| **Payment & Razorpay Setup** | Header **Student's Corner → Pay Online** links externally to Razorpay Payment Page (`https://rzp.io/l/cust_FeesPayment`). Bank transfer details live on `/bank-details/` (Federal Bank & AU Small Finance Bank). WooCommerce `/cart/`, `/checkout/`, and `/product/test/` appear to be unused/incomplete test artifacts. | Preserve `/bank-details/` and the Razorpay `Pay Online` link/entry point cleanly with modular, integration-ready UI for future server-side Razorpay APIs (no fake payment flows, no frontend secret keys). Preserve `/cart/` and `/checkout/` URLs cleanly or redirect with documentation. |
| **Legacy Typos in Slugs & Titles** | Slugs `/why-ddistance-education/` (double `d`) and `/courses-2/`; titles `"Batchlors Of Business Administration"`, `"Placements Oher"`, `"GDCA-Admossion-Form-2024.pdf"`. | Preserve existing URLs (or provide documented redirects) while correcting visible typography/copy errors without altering institutional facts. |
| **Bilingual / Marathi Content** | `/about-gdca-chm/` is authored primarily in **Marathi (Devanagari script)** with an embedded table. | Ensure proper UTF-8 encoding and clean Devanagari font rendering (`Noto Sans Devanagari` fallback). |
| **Massive Single-Page Course Catalogue** | `/courses-2/` contains **44,118 characters** across 5 full degree/diploma sections (B.Tech/B.E., Diploma in Engineering, B.Ed., LLB, B.Com) with 24 headings. | Implement structured sticky in-page section navigation, scannable specification grids, and anchor links while preserving 100% of the text. |
| **External Google Forms & PDFs** | `/eligibility-check/` links to 4 external Google Forms (10th, 12th, Degree/UG, Masters/PG). `/placements/` hosts 7 placement/alumni PDFs + 33 recruiter logo images. `/gdca-chm/` hosts the GDCA Admission Form PDF. `/faqs/` links to 2 official UGC-DEB & SPPU eligibility circular PDFs. | Preserve every verified PDF link, recruiter logo, and Google Form link cleanly with accessible external/document affordances. |
| **Homepage Dynamic Counters & Ticker** | Elementor counter values extracted from `data-to-value`: **60+ Teachers**, **900+ Students**, **40+ Courses**, **3500+ Satisfied Clients**. Announcement banner (`brave_popup_9598`): *"Fees For All Courses has been increased by 15% W.E.F. 15th Feb 2025 \| 10th/12th Admissions for April/May, 25 Examination are now open."* | Preserve exact institutional figures and announcement bar cleanly without intrusive arrival popups. |
| **Empty / Draft Legacy Pages** | `/new-home/` (22 chars, 1 banner image), `/blog/` (0 posts), `/cart/` & `/checkout/` (empty WooCommerce pages). | Account for all 43 URLs in the site inventory; build clean empty-state/utility templates and flag `/new-home/` and `/product/test/` for stakeholder review on keep vs. redirect. |

---

## 2. Existing Information Architecture (Header & Footer)

### Top Utility & Primary Navigation Bar (Current Site)
- **Top Contact Strip:** `info@uat.sumitkumawat.com` | `(+91) 97664-74925` | Social links (Facebook, Twitter, Instagram `@tims.info`, LinkedIn, YouTube)
- **Main Menu Items:**
  1. **Home** (`/`)
  2. **About Us** (`/about-us/`)
     - **Why Us** (`/why-us/`)
     - **Why Distance Education** (`/why-ddistance-education/`)
     - **GDCA & CHM College** (`/gdca-chm/`)
  3. **Programmes** *(dropdown)*
     - **Schooling Programmes** (`/schooling-programmes/`)
     - **BBA** (`/bba/`)
     - **MBA** (`/mba/`)
     - **E-MBA** (`/e-mba/`)
     - **MSC** (`/msc-all/`)
     - **PG Diploma** (`/pgd/`)
     - **Healthcare Programmes** (`/mba-hc-healthcare-management/`)
  4. **Student's Corner** *(dropdown)*
     - **Eligibility Check** (`/eligibility-check/`)
     - **Academic Section** (`/academic-section/`)
     - **Bank Details** (`/bank-details/`)
     - **Pay Online** (`https://rzp.io/l/cust_FeesPayment` — external Razorpay payment page)
  5. **Placements** (`/placements/`)
  6. **COURSES** (`/courses-2/`)
  7. **FAQs** (`/faqs/`)

### Footer Architecture (Current Site)
- **Brand Column:** TIMS India logo + tagline: `'Learn To Lead Tomorrow'`
- **Feature Links:** Home (`/`), About Us (`/about-us/`), News (`/blog/`), Contact (`/contact/`), GDCA & CHM College (`/gdca-chm/`), Terms and Conditions (`/terms-and-conditions/`), FAQs (`/faqs/`), Open Schooling Programmes (`/schooling-programmes/`), Generate Your APAAR/ABC ID (`/generate-your-apaar-abc-id/`)
- **Popular Courses:** Open Schooling (`/schooling-programmes/`), BBA (`/bba/`), MBA (`/mba/`), Executive – MBA (`/e-mba/`), PG Diploma (`/pgd/`), Healthcare (`/mba-hc-healthcare-management/`)
- **Contact Us:** 1st Floor, Above Siddhivinayak Building, 88/8b, Atrey Society, Gujrat Colony, Kothrud, Pune-411038 | `+91 97664 74925` | `info@timsindia.com` | `www.timsindia.com`
- **Global Floating Utility:** WhatsApp quick-chat button (`https://wa.me/919766474925?text=Hi`)

---

## 3. Complete Sitemap & Page Inventory (All 43 Audited Pages)

### Category 1: Homepage & Institutional Overview (5 Pages)

| # | Page Title | Existing URL | Content & Sections | Media / Assets | Internal & External Links | Forms / Functionality | Layout Requirements |
| :-: | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | TIMS INDIA – The Institute Of Management Studies | `/` | Hero banner (`Welcome to the TIMS INDIA`), 3 quick-action cards (Admission, Placements, Brochure), About Us intro + institutional philosophy, 4-metric counter bar (`60+ Teachers`, `900+ Students`, `40+ Courses`, `3500+ Satisfied Clients`), announcement notice (`15% fee revision W.E.F. 15th Feb 2025 \| 10th/12th Admissions open`). | Hero banner (`20407834.jpg`), campus/feature image (`cfytrugh.jpeg`), 3 icon graphics (`diploma.png`, `education-1.png`, `knowledge.png`), TIMS logo. | `/contact/`, `/placements/`, `/brochure/`, `/about-us/`, `tel:+919766474925`, WhatsApp. *(Note: Admission card currently `#`)* | Animated metric counters, announcement banner, quick-call & WhatsApp links. | Full-width institutional hero, 3-column service cards, 2-column About split, 4-column tabular stat strip, programme overview showcase. |
| 2 | About Us | `/about-us/` | Page banner, `Welcome to The TIMS` narrative, `01 Why Choose Us?` (`Learn Today, Lead Tomorrow`), `02 Our Mission` (5 pillars), `03 Our Visions`. | 1 content image (`cfytrugh` / institutional photo) + WhatsApp icon. | Home breadcrumb (`/`), global nav/footer. | Static institutional profile. | Editorial 2-column intro + numbered 3-pillar Mission/Vision/Why Choose Us grid. |
| 3 | WHY US | `/why-us/` | Page banner, `Why Choose Us?` bulleted institutional strengths (15+ years industry knowledge, 11+ government-accredited universities, 200+ courses, UGC/AICTE/DEB/BCI/PCI/NCTE recognition, competitive fees, Regular/Distance/Online modes, study materials). | Global assets only. | Home breadcrumb (`/`). | Static value-proposition page. | Clean institutional highlights layout with structured recognition matrix. |
| 4 | THE IMPORTANCE OF DISTANCE EDUCATION | `/the-importance-of-distance-education/` | Page banner, long-form article (~2,990 chars) explaining importance of distance education (Flexibility & Convenience, Accessibility, Cost-effectiveness, Career advancement, etc.). | Global assets only. | Home breadcrumb (`/`). *(Orphaned from main nav; reachable via sitemap/direct URL)* | Long-form reading page. | Constrained editorial reading measure (65–75ch) + related institutional links sidebar. |
| 5 | WHY DISTANCE EDUCATION | `/why-ddistance-education/` | Page banner, comprehensive analysis (~7,897 chars) on distance/online learning benefits, structure, and career value. | Global assets only. | Linked from Header **About Us → Why Distance Education**. | Long-form article page. | Structured editorial article with table-of-contents jump rail and readable typography. |

---

### Category 2: Schooling, Undergraduate & General Courses (3 Pages)

| # | Page Title | Existing URL | Content & Sections | Media / Assets | Internal & External Links | Forms / Functionality | Layout Requirements |
| :-: | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 6 | Open Schooling Programmes | `/schooling-programmes/` | Page banner, sidebar programme list (`10th / X`, `12th / XII (Arts / Commerce / Science)`), Course Mode (`Regular Classes`), Fees (`₹90,000/- Per Year`), Registration Fees (`₹89,700/-`). | Global assets only. | Linked from Header Programmes & Footer. | Static course detail page. | Course template with key-facts specification strip (Mode, Annual Fee, Registration Fee) + Admission CTA. |
| 7 | Bachelors Of Business Administration *(legacy title: "Batchlors...")* | `/bba/` | Page banner, BBA overview (`All Specializations are available at TIMS INDIA`), Qualification (`10+2 with minimum 50%`), Duration (`3 Years`), Fees (`₹90,000/- Per Year`), Registration Fees (`₹89,700/-`), Specializations list (General, HR, Marketing, Finance, Logistics & Supply Chain, Aviation, etc.). | Global assets only. | Linked from Header Programmes & Footer. | Static course detail page. | Programme template with specs bar + clean multi-column specializations grid. |
| 8 | COURSES (Engineering, Diploma, B.Ed., LLB, B.Com) | `/courses-2/` | Massive 44,118-char multi-programme catalogue with 24 headings covering: **B.Tech / B.E.** (3-yr Lateral & 4-yr), **Diploma in Engineering** (Age limit, Prerequisites, Purpose, Opportunities), **B.Ed.**, **Bachelor of Legislative Law (LLB)**, and **Bachelor of Commerce (B.Com)**, each with `Call Us` / WhatsApp CTAs. | Global assets only. | Linked from Header **COURSES**, `tel:+919766474925`, WhatsApp API link. | Interactive in-page navigation needed for 5 major programmes. | Tabbed or sticky-sidebar multi-programme catalogue template with jump links and quick-call CTAs. |

---

### Category 3: MBA & Management Specializations (11 Pages)

All 10 MBA pages share a persistent **MBA Specializations Sidebar Navigation** linking all 9 specializations together.

| # | Page Title | Existing URL | Content & Sections | Media / Assets | Internal & External Links | Forms / Functionality | Layout Requirements |
| :-: | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 9 | Masters Of Business Administration (Overview) | `/mba/` | MBA programme overview (~1,632 chars) for working professionals & graduates, eligibility, duration, fees, and specialization directory. | Global assets only. | Cross-links to all 9 MBA specialization pages. | Sidebar specialization navigation. | Programme Overview + persistent MBA sidebar menu. |
| 10 | MBA – Aviation Management | `/mba-aviation/` | Full description (~2,316 chars), eligibility, duration, fee structure, curriculum scope, career paths in aviation. | Global assets only. | Cross-links to all 9 MBA specializations. | Sidebar specialization navigation. | Shared Course Detail Template + MBA Sidebar. |
| 11 | MBA – Finance Management | `/mba-finance/` | Full description (~1,037 chars), eligibility, duration, fees, financial management career scope. | Global assets only. | Cross-links to all 9 MBA specializations. | Sidebar specialization navigation. | Shared Course Detail Template + MBA Sidebar. |
| 12 | MBA – HR Management | `/mba-hrm/` | Full description (~1,385 chars), eligibility, duration, fees, human resource management scope. | Global assets only. | Cross-links to all 9 MBA specializations. | Sidebar specialization navigation. | Shared Course Detail Template + MBA Sidebar. |
| 13 | MBA – IT Management | `/mba-it/` | Full description (~1,762 chars), eligibility, duration, fees, IT & systems management scope. | Global assets only. | Cross-links to all 9 MBA specializations. | Sidebar specialization navigation. | Shared Course Detail Template + MBA Sidebar. |
| 14 | MBA – International Business Management | `/mba-ib/` | Full description (~738 chars), eligibility, duration, fees, international trade & business scope. | Global assets only. | Cross-links to all 9 MBA specializations. | Sidebar specialization navigation. | Shared Course Detail Template + MBA Sidebar. |
| 15 | MBA – Logistics & Supply Chain Management | `/mba-lscm/` | Full description (~1,411 chars), eligibility, duration, fees, supply chain & logistics scope. | Global assets only. | Cross-links to all 9 MBA specializations. | Sidebar specialization navigation. | Shared Course Detail Template + MBA Sidebar. |
| 16 | MBA – Marketing Management | `/mba-mm/` | Full description (~1,727 chars), eligibility, duration, fees, marketing strategy scope. | Global assets only. | Cross-links to all 9 MBA specializations. | Sidebar specialization navigation. | Shared Course Detail Template + MBA Sidebar. |
| 17 | MBA – Operation Management | `/mba-om/` | Full description (~1,141 chars), eligibility, duration, fees, operations & production scope. | Global assets only. | Cross-links to all 9 MBA specializations. | Sidebar specialization navigation. | Shared Course Detail Template + MBA Sidebar. |
| 18 | MBA – Project Management | `/mba-pm/` | Full description (~1,150 chars), eligibility, duration, fees, project lifecycle management scope. | Global assets only. | Cross-links to all 9 MBA specializations. | Sidebar specialization navigation. | Shared Course Detail Template + MBA Sidebar. |
| 19 | Executive – MBA (E-MBA) | `/e-mba/` | Executive MBA overview (~1,018 chars), Eligibility (Bachelor's 55% + 3 yrs work experience + Entrance Exam), Duration (`1 Year Only`), Fees (`₹1,68,000/- Per Year`), Registration (`₹89,700/-`), specializations list. | Global assets only. | Linked from Header Programmes & Footer. | Static course detail page. | Shared Course Detail Template with Executive Eligibility callout. |

---

### Category 4: Healthcare Management Programmes (6 Pages)

All 6 Healthcare MBA pages share a persistent **Healthcare Specializations Sidebar Navigation**.

| # | Page Title | Existing URL | Content & Sections | Media / Assets | Internal & External Links | Forms / Functionality | Layout Requirements |
| :-: | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 20 | Healthcare Programmes – HM (MBA – Healthcare Management) | `/mba-hc-healthcare-management/` | Primary Healthcare landing page (~1,525 chars), eligibility, fees, duration, healthcare industry scope. | Global assets only. | Cross-links to all 6 Healthcare specializations. | Sidebar specialization navigation. | Healthcare Programme Template + 6-item Sidebar. |
| 21 | MBA – Hospital Management (HM) | `/mba-hc-hospital-management/` | Hospital Management curriculum & scope (~1,233 chars), eligibility, fees, duration. | Global assets only. | Cross-links to all 6 Healthcare specializations. | Sidebar specialization navigation. | Healthcare Programme Template + 6-item Sidebar. |
| 22 | MBA – Hospital Administration | `/mba-hc-hospital-administration/` | Hospital Administration overview (~637 chars), eligibility, fees, duration. | Global assets only. | Cross-links to all 6 Healthcare specializations. | Sidebar specialization navigation. | Healthcare Programme Template + 6-item Sidebar. |
| 23 | MBA – Hospital & Healthcare Management | `/mba-hc-hospital-healthcare-management/` | Combined Hospital & Healthcare Management details (~669 chars), eligibility, fees, duration. | Global assets only. | Cross-links to all 6 Healthcare specializations. | Sidebar specialization navigation. | Healthcare Programme Template + 6-item Sidebar. |
| 24 | MBA – Public Health (PH) | `/mba-hc-public-health/` | Public Health programme details (~618 chars), eligibility, fees, duration. | Global assets only. | Cross-links to all 6 Healthcare specializations. | Sidebar specialization navigation. | Healthcare Programme Template + 6-item Sidebar. |
| 25 | MBA – Pharmaceutical Management | `/mba-hc-pharmaceutical-management/` | Pharmaceutical Management details (~644 chars), eligibility, fees, duration. | Global assets only. | Cross-links to all 6 Healthcare specializations. | Sidebar specialization navigation. | Healthcare Programme Template + 6-item Sidebar. |

---

### Category 5: Science (M.Sc.) & Post Graduate Diploma (3 Pages)

| # | Page Title | Existing URL | Content & Sections | Media / Assets | Internal & External Links | Forms / Functionality | Layout Requirements |
| :-: | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 26 | Masters of Science – All | `/msc-all/` | M.Sc. All Specializations, Qualification (`10+2+B.Sc With minimum 55%`), Duration (`2 Years`), Fees (`₹1,48,000/- Per Year`), Registration (`₹89,700/-`). | Global assets only. | Cross-links `/msc-all/` & `/msc-cr/`. | Sidebar M.Sc. toggle navigation. | Course Detail Template + 2-item M.Sc. Sidebar. |
| 27 | Masters of Science – (Clinical Research) | `/msc-cr/` | M.Sc. Clinical Research, Qualification (`10+2 + B.Sc (Life Science Sub)`), Duration (`2 Years`), Fees (`₹1,48,000/- Per Year`), Registration (`₹89,700/-`). | Global assets only. | Cross-links `/msc-all/` & `/msc-cr/`. | Sidebar M.Sc. toggle navigation. | Course Detail Template + 2-item M.Sc. Sidebar. |
| 28 | Post Graduate Diploma | `/pgd/` | PGD overview (`Clinical Research` & `Healthcare` relevant degree 50%, Graduation + Entrance Exam), Duration (`1 Year Only`), Fees (`₹48,000/- Per Year`), Registration (`₹27,700/-`), specializations list. | Global assets only. | Linked from Header Programmes & Footer. | Static course detail page. | Course Detail Template + Specializations Grid. |

---

### Category 6: GDCA & CHM College (2 Pages)

| # | Page Title | Existing URL | Content & Sections | Media / Assets | Internal & External Links | Forms / Functionality | Layout Requirements |
| :-: | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 29 | GDCA & CHM College | `/gdca-chm/` | Government Diploma in Co-operation and Accountancy (G.D.C&A) & Certificate in Cooperative Housing Management (CHM), Eligibility checklist (7 document requirements), Admission Process (5 steps), Name Change Criteria (male/female gazette/marriage certificate), Admission Form download button. | Maharashtra GDCA seal (`maha_gdcachm-150x150.png`) + `GDCA-Admossion-Form-2024.pdf`. | Links to `/about-gdca-chm/` and Admission Form PDF. | Direct PDF admission form download. | Structured institutional section with official seal, document checklist, numbered admission steps, and PDF CTA. |
| 30 | About – GDCA & CHM | `/about-gdca-chm/` | Detailed Marathi-language (Devanagari) prospectus (~1,991 chars): `सहकाराविषयी`, `या डिप्लोमाची वैशिष्ट्ये`, `डिप्लोमा बद्दल माहिती`, plus 1 structured course-details table. | None (text + table). | Linked from `/gdca-chm/`. | Responsive Marathi data table. | Clean Marathi editorial typography (`lang="mr"` sections) with responsive bordered table. |

---

### Category 7: Student's Corner, Admissions & Fee Payments (6 Pages)

| # | Page Title | Existing URL | Content & Sections | Media / Assets | Internal & External Links | Forms / Functionality | Layout Requirements |
| :-: | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 31 | Eligibility Check | `/eligibility-check/` | Requirements for original document verification, 8 numbered Required Documents, Online Verification Process links for 4 academic tiers (10th, 12th Arts/Commerce/Science, Degree/UG, Masters/PG). | 1 verification illustration/image (`WhatsApp-Image-2023-06-20-at-5.58.51-PM-300x300.jpeg`). | 4 external Google Forms (`forms.gle/Zui2dTFqtPVARBYW9`, `6hAFRd8iRPZGCscb6`, `kUC4rx5xfnoyoDLq8`, `JU3wxjJESU4iY9DY9`). | External Google Form submission portals per qualification tier. | Two-column layout: numbered document checklist + 4 clear action cards for online verification portals. |
| 32 | Academic Section | `/academic-section/` | Academic Session Schedule Table: **1st Session (July)** — Admission `December – July`, 1st Sem Exam `December`, 2nd Sem Exam `June`; **2nd Session (January)** — Admission `June – January`, 1st Sem Exam `June`, 2nd Sem Exam `December`. | Global assets only. | Linked from Header Student's Corner. | 1 structured HTML table. | Clean institutional academic calendar table with tabular alignment. |
| 33 | Bank Details | `/bank-details/` | `Details For RTGS/NEFT/Bank Transfer` + payment confirmation email instruction (`admission@timsindia.com` — transaction number, screenshot, date, student name, course, year) + Comparison Table for **Federal Bank (Kothrud Pune, A/C `15000200014283`, IFSC `FDRL0001500`)** and **AU Small Finance Bank (Kothrud Pune, A/C `2402251756268013`, IFSC `AUBL0002517`)**. | Global assets only. | Linked from Header Student's Corner; `mailto:` link; complementary to Razorpay `Pay Online`. | Copy-friendly account/IFSC details + modular Razorpay Online Payment section (integration-ready, no fake checkout). | Two-bank structured comparison table + tabular monospace account numbers + payment proof instructions + Razorpay Online Payment card. |
| 34 | Generate Your APAAR/ABC ID | `/generate-your-apaar-abc-id/` | NEP 2020 "One Nation, One Student ID" mandatory notice, Key Features (Unique Identification/DigiLocker, Academic Bank of Credit/NAD), 3-step generation guide, mandatory record update notice. | Global assets only. | External links to `https://www.abc.gov.in/` and `https://www.india.gov.in/spotlight/automated-permanent-academic-account-registry-apaar`. | Step-by-step student guidance + official government portal links. | Numbered step cards + highlighted mandatory compliance notice box. |
| 35 | Information Brochure | `/brochure/` | TIMS India overview + Brochure Request Form (First Name, Last Name, Email, Phone Number, Interested Course dropdown: `BBA, MBA, MSC, MBA, PG Diploma, Other` + Download Now button). | TIMS logo (`logo.webp`). | Linked from Homepage quick-card. | WPForms Lite brochure inquiry form (5 fields, client-side validation + modular submission handler). | Two-column split: institutional brochure overview + clean validated request form. |
| 36 | Placements | `/placements/` | 7 downloadable placement & alumni PDF records (`Placements MNC`, `Placements LSCM`, `Placements Healthcare`, `Placements Clinical Research`, `Placements Aviation`, `Other Placements`, `Student Alumni`) + 33 corporate recruiter logo gallery. | **33 recruiter logo images** (`.webp`) + **7 PDF documents** under `/wp-content/uploads/2022/09/`. | 7 PDF download links. | Filterable/organized PDF document shelf + responsive corporate logo grid. | Two-section layout: 7 Placement Report PDF download cards + clean 6-column corporate recruiter logo grid. |

---

### Category 8: Information, Legal, Contact & News (4 Pages)

| # | Page Title | Existing URL | Content & Sections | Media / Assets | Internal & External Links | Forms / Functionality | Layout Requirements |
| :-: | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 37 | Contact | `/contact/` | `Keep in Touch` Contact Form (First Name, Last Name, Email, Phone Number, Course Select: Open School, BBA, MBA, E-MBA, MSC, PG Diploma, Healthcare Programme, Comment/Message), Pune Address (`1st Floor, Above Siddhivinayak Building, 88/8b, Atrey Society, Gujrat Colony, Kothrud, Pune-411038`), emails, phone `+91 97664 74925`, `www.timsindia.com`, embedded Google Map. | Google Maps iframe (`Siddhivinayak Building, Kothrud, Pune`). | Linked from Footer & Homepage hero. | WPForms Contact Form (6 fields) + Google Maps embed. | Two-column layout (Validated Inquiry Form + Institutional Address/Hours Card) + full-width responsive Google Map below. |
| 38 | FAQs | `/faqs/` | Comprehensive FAQ repository (~13,201 chars) covering TIMS Pune overview, UGC/HRD/Govt. of India recognition, regular & distance mode equivalence, admission & documentation rules, and circular references. | 2 official regulatory PDF links (UGC-DEB Degree Equivalence PDF & SPPU Eligibility Circular No. 153 of 2024). | Linked from Header & Footer. | Accessible expandable FAQ accordion + live keyword search filter. | Clean accordion component with expand/collapse all and regulatory PDF callouts. |
| 39 | TERMS AND CONDITIONS | `/terms-and-conditions/` | Full legal electronic record under Information Technology Act, 2000 (~13,185 chars) covering website usage, fees, refund/cancellation policies, jurisdiction, and institutional terms. | Global assets only. | Linked from Footer. | Long-form legal document. | Clean legal document layout (65–75ch measure, numbered clauses, print-friendly formatting). |
| 40 | Blog (News) | `/blog/` | Linked as `News` in footer. Currently contains **0 published posts** (`It seems we can't find what you're looking for`) plus WordPress default search/sidebar widgets. | Global assets only. | Linked from Footer as `News`. | Site search input. | Clean institutional News & Announcements page displaying current verified institutional notices (e.g., 15% fee revision notice & 10th/12th Admissions notice) + clear empty-archive state for future articles. |

---

### Category 9: Legacy / Utility / WooCommerce Pages (3 Pages + 5 Auxiliary Endpoints)

| # | Page Title | Existing URL | Content & Sections | Audit Finding & Recommended Action |
| :-: | :--- | :--- | :--- | :--- |
| 41 | New home | `/new-home/` | Empty draft page (22 chars, 1 hero banner image `20407834-1024x500.jpg`). | Legacy WordPress draft left published in sitemap. **Recommendation:** Redirect `/new-home/` → `/` (documented in redirect map) or maintain minimal redirect stub. |
| 42 | cart | `/cart/` | Empty WooCommerce cart page (`Your cart is currently empty. Return to shop`). | Unused WooCommerce artifact; fee payments currently use Razorpay (`https://rzp.io/l/cust_FeesPayment`) and Bank Transfer (`/bank-details/`). **Recommendation:** Preserve route as modular Fee Payment / Cart placeholder pointing to Bank Details & Razorpay Online Payment. |
| 43 | checkout | `/checkout/` | Identical to `/cart/` (empty WooCommerce checkout redirecting/rendering cart empty state). | Unused WooCommerce artifact. **Recommendation:** Preserve route as modular Razorpay Checkout Integration-Ready shell (no fake payment processing) linking to Bank Details & official Razorpay payment page. |

**Non-Page WordPress Endpoints Found in Sitemaps (5):**
- `/product/test/` — WooCommerce sample test product (`test – TIMS INDIA`). Recommend removing/redirecting to `/courses-2/`.
- `/product-category/uncategorized/` — Empty WooCommerce category. Recommend redirecting to `/courses-2/`.
- `/course_language/english/`, `/course_language/french/`, `/course_language/spanish/` — Empty taxonomy archives from legacy LMS theme. Recommend redirecting to `/courses-2/`.

---

## 4. Documented URL & Redirect Strategy

- **Preserve all 40 active content URLs 1-to-1** (exact slug parity with `timsindia.com` / `uat.sumitkumawat.com`) so zero SEO equity or external bookmarks break.
- **Keep legacy slugs working with optional clean aliases:**
  - `/why-ddistance-education/` → Preserve exact URL; optionally alias `/why-distance-education/`.
  - `/courses-2/` → Preserve exact URL; optionally alias `/courses/`.
  - `/new-home/` → Documented redirect to `/`.
  - `/product/test/`, `/product-category/uncategorized/`, `/course_language/*` → Documented redirects to `/courses-2/`.
- **Dedicated `404.html` page** with TIMS India navigation, search/quick links to Programmes, Admissions, and Contact.

---

## 5. Next Phase Readiness (Phases 3–5)

With Phase 1 (Audit) and Phase 2 (Complete 43-Page Sitemap & Inventory) complete:
1. **Phase 3:** Build the pure HTML5 / CSS3 / Vanilla JS Design System & Reusable Component Architecture (`header`, `footer`, `breadcrumbs`, `page-banner`, `course-specs`, `sidebar-nav`, `tables`, `accordions`, `forms`, `cards`, `cta-band`, `razorpay-ready-payment-box`).
2. **Phase 4:** Design & implement the completely rebuilt **TIMS India Homepage**.
3. **Phase 5:** Stakeholder review & approval of the Homepage before expanding to all remaining 42 pages in Phases 6–9.
