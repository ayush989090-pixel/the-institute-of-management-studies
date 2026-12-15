import { useMemo, useState } from 'react';
import {
  Search,
  ExternalLink,
  X,
  FileText,
  Layers,
  AlertTriangle,
  CheckCircle2,
  ChevronRight,
  Globe,
  CreditCard,
  MapPin,
  Phone,
  Mail,
} from 'lucide-react';
import {
  AUDITED_PAGES,
  AUDIT_FINDINGS,
  AUXILIARY_ENDPOINTS,
  HEADER_NAVIGATION,
  REDEVELOPMENT_PHASES,
  SITE_METADATA,
  type AuditedPage,
  type PageCategory,
} from './data/auditInventory';

type ActiveView = 'inventory' | 'findings' | 'architecture';

const CATEGORIES: ('All Categories' | PageCategory)[] = [
  'All Categories',
  'Homepage & Institutional',
  'Schooling & UG Courses',
  'MBA Specializations',
  'Healthcare Programmes',
  'M.Sc. & PG Diploma',
  'GDCA & CHM College',
  'Student Corner & Admissions',
  'Information & Contact',
  'Legacy & Utility',
];

export default function App() {
  const [activeView, setActiveView] = useState<ActiveView>('inventory');
  const [selectedCategory, setSelectedCategory] = useState<'All Categories' | PageCategory>('All Categories');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPage, setSelectedPage] = useState<AuditedPage | null>(AUDITED_PAGES[0]);
  const [logoError, setLogoError] = useState(false);

  const filteredPages = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return AUDITED_PAGES.filter((page) => {
      const matchesCategory =
        selectedCategory === 'All Categories' || page.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!q) return true;
      return (
        page.title.toLowerCase().includes(q) ||
        page.slug.toLowerCase().includes(q) ||
        page.category.toLowerCase().includes(q) ||
        page.sections.some((s) => s.toLowerCase().includes(q)) ||
        (page.auditNotes && page.auditNotes.toLowerCase().includes(q))
      );
    });
  }, [selectedCategory, searchQuery]);

  const categoryCounts = useMemo(() => {
    const map: Record<string, number> = { 'All Categories': AUDITED_PAGES.length };
    for (const p of AUDITED_PAGES) {
      map[p.category] = (map[p.category] || 0) + 1;
    }
    return map;
  }, []);

  const formatNumber = (n: number) => n.toLocaleString('en-IN');

  return (
    <div className="min-h-screen flex flex-col bg-[var(--background)] text-[var(--text)]">
      {/* Top Bar Contract: 3 clean single-line zones */}
      <header className="sticky top-0 z-30 bg-[var(--primary)] text-white border-b border-white/10">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Brand Mark */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              setActiveView('inventory');
            }}
            className="flex items-center gap-3 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-white rounded"
          >
            {!logoError ? (
              <img
                src={SITE_METADATA.logoUrl}
                alt="TIMS India Logo"
                referrerPolicy="no-referrer"
                onError={() => setLogoError(true)}
                className="h-9 w-auto bg-white px-2 py-1 rounded-[4px] object-contain"
              />
            ) : (
              <span className="font-display text-lg font-bold tracking-tight text-white">
                TIMS India
              </span>
            )}
          </a>

          {/* Zone 2: Concise single-line navigation */}
          <nav
            aria-label="Audit documentation sections"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-white/85"
          >
            <button
              type="button"
              onClick={() => setActiveView('inventory')}
              className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeView === 'inventory'
                  ? 'border-white text-white'
                  : 'border-transparent hover:text-white hover:border-white/40'
              }`}
            >
              Page Inventory
            </button>
            <button
              type="button"
              onClick={() => setActiveView('findings')}
              className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeView === 'findings'
                  ? 'border-white text-white'
                  : 'border-transparent hover:text-white hover:border-white/40'
              }`}
            >
              Audit Findings
            </button>
            <button
              type="button"
              onClick={() => setActiveView('architecture')}
              className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeView === 'architecture'
                  ? 'border-white text-white'
                  : 'border-transparent hover:text-white hover:border-white/40'
              }`}
            >
              Sitemap & Phases
            </button>
            <a
              href={SITE_METADATA.sourceAuditUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="py-1 border-b-2 border-transparent hover:text-white hover:border-white/40 transition-colors whitespace-nowrap shrink-0 inline-flex items-center gap-1.5"
            >
              Live Source
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </nav>

          {/* Zone 3: Single Primary Action */}
          <div className="shrink-0">
            <a
              href="#roadmap"
              onClick={(e) => {
                e.preventDefault();
                setActiveView('architecture');
              }}
              className="inline-flex items-center justify-center px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-[var(--secondary)] hover:bg-[var(--secondary-hover)] rounded-[6px] transition-colors whitespace-nowrap shrink-0"
            >
              Phase 1 & 2 Complete
            </a>
          </div>
        </div>

        {/* Mobile View Switcher */}
        <div className="md:hidden border-t border-white/10 bg-[var(--primary-hover)] px-4 py-2 flex items-center gap-2 overflow-x-auto">
          {([
            ['inventory', 'Page Inventory (43)'],
            ['findings', 'Audit Findings (7)'],
            ['architecture', 'Sitemap & Phases'],
          ] as const).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setActiveView(id)}
              className={`px-3 py-1.5 text-xs font-medium rounded-[4px] whitespace-nowrap shrink-0 transition-colors ${
                activeView === id
                  ? 'bg-white text-[var(--primary)]'
                  : 'text-white/80 hover:text-white'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </header>

      {/* Main Content */}
      <main id="top" className="flex-1 max-w-[1320px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        {/* Institutional Audit Hero Header */}
        <section className="pb-8 border-b border-[var(--border)]">
          <p className="text-xs font-medium text-[var(--secondary)] tracking-wide">
            Phase 1: Existing Website Audit · Phase 2: Complete Sitemap & Page Inventory
          </p>
          <div className="mt-2 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <div className="max-w-3xl">
              <h1 className="font-display text-3xl sm:text-4xl font-bold text-[var(--heading)] leading-tight">
                TIMS India Website Audit & Complete 43-Page Inventory
              </h1>
              <p className="mt-3 text-base text-[var(--text)] leading-relaxed">
                Exhaustive structural crawl of{' '}
                <a
                  href={SITE_METADATA.sourceAuditUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--primary)] font-medium underline underline-offset-4 hover:text-[var(--primary-hover)]"
                >
                  uat.sumitkumawat.com
                </a>{' '}
                establishing every live page, URL slug, academic programme, PDF document, form, payment entry point, and content issue prior to Phase 3–4 Design System & Homepage implementation.
              </p>
            </div>
            <div className="text-sm text-[var(--muted)] shrink-0">
              <div>Source CMS: WordPress + Elementor + WPForms</div>
              <div>Official Brand Palette: #00205A Navy · #980200 Red</div>
            </div>
          </div>

          {/* 4-Column Tabular KPI Strip (full width below hero split) */}
          <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="tims-card p-5">
              <div className="text-xs font-medium text-[var(--muted)]">Published Pages Audited</div>
              <div className="mt-1.5 text-3xl font-bold text-[var(--primary)] font-mono-tabular">
                {SITE_METADATA.totals.pagesAudited}
              </div>
              <div className="mt-1 text-xs text-[var(--muted)]">
                40 active · 3 legacy/utility · 5 auxiliary
              </div>
            </div>
            <div className="tims-card p-5">
              <div className="text-xs font-medium text-[var(--muted)]">Verified HTTP 200 Coverage</div>
              <div className="mt-1.5 text-3xl font-bold text-[var(--success)] font-mono-tabular">
                100%
              </div>
              <div className="mt-1 text-xs text-[var(--muted)]">
                0 inaccessible pages · 0 WP blog posts
              </div>
            </div>
            <div className="tims-card p-5">
              <div className="text-xs font-medium text-[var(--muted)]">Media & Documents</div>
              <div className="mt-1.5 text-3xl font-bold text-[var(--heading)] font-mono-tabular">
                {SITE_METADATA.totals.uniqueImages} / {SITE_METADATA.totals.pdfDocuments}
              </div>
              <div className="mt-1 text-xs text-[var(--muted)]">
                45 unique images · 10 PDF documents
              </div>
            </div>
            <div className="tims-card p-5">
              <div className="text-xs font-medium text-[var(--muted)]">Forms, Tables & Payments</div>
              <div className="mt-1.5 text-3xl font-bold text-[var(--secondary)] font-mono-tabular">
                {SITE_METADATA.totals.formsCount + SITE_METADATA.totals.googleFormsCount}
              </div>
              <div className="mt-1 text-xs text-[var(--muted)]">
                2 WPForms · 4 Google Forms · Razorpay link
              </div>
            </div>
          </div>
        </section>

        {/* VIEW 1: COMPLETE 43-PAGE INVENTORY */}
        {activeView === 'inventory' && (
          <section className="mt-8 space-y-6">
            {/* Search & Category Filter Bar */}
            <div className="flex flex-col gap-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="relative flex-1 max-w-md">
                  <Search
                    className="w-4 h-4 text-[var(--muted)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Filter by page title, URL slug, section, or audit note..."
                    aria-label="Filter audited pages"
                    className="w-full pl-10 pr-4 py-2.5 text-sm bg-[var(--white)] border border-[var(--border)] rounded-[6px] text-[var(--heading)] placeholder:text-[var(--muted)] focus:outline-none focus:border-[var(--primary)]"
                  />
                </div>
                <div className="text-sm text-[var(--muted)] font-mono-tabular">
                  Showing {filteredPages.length} of {AUDITED_PAGES.length} pages
                </div>
              </div>

              {/* Interactive Category Filter Buttons */}
              <div
                role="tablist"
                aria-label="Filter pages by category"
                className="flex flex-wrap gap-1.5 p-1.5 bg-[var(--surface)] rounded-[6px] border border-[var(--border)]"
              >
                {CATEGORIES.map((category) => {
                  const active = selectedCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setSelectedCategory(category)}
                      className={`px-3 py-1.5 text-xs font-medium rounded-[4px] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        active
                          ? 'bg-[var(--primary)] text-white'
                          : 'text-[var(--text)] hover:bg-[var(--white)] hover:text-[var(--heading)]'
                      }`}
                    >
                      {category} ({categoryCounts[category] || 0})
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Split Master-Detail Inventory Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Left: Master Page Table */}
              <div className="lg:col-span-7 xl:col-span-8 tims-card overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-[var(--surface)] border-b border-[var(--border)] text-xs font-semibold text-[var(--heading)]">
                        <th className="py-3 px-4 w-12 font-mono-tabular">#</th>
                        <th className="py-3 px-4">Page Title & Existing URL</th>
                        <th className="py-3 px-4 hidden sm:table-cell">Category</th>
                        <th className="py-3 px-4 text-right font-mono-tabular hidden md:table-cell">Chars</th>
                        <th className="py-3 px-4">Audit Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[var(--border)] text-sm">
                      {filteredPages.map((page) => {
                        const isSelected = selectedPage?.id === page.id;
                        return (
                          <tr
                            key={page.id}
                            onClick={() => setSelectedPage(page)}
                            className={`cursor-pointer transition-colors ${
                              isSelected
                                ? 'bg-[var(--primary-light)]'
                                : 'hover:bg-[var(--surface)]/70'
                            }`}
                          >
                            <td className="py-3.5 px-4 text-xs text-[var(--muted)] font-mono-tabular align-top">
                              {String(page.id).padStart(2, '0')}
                            </td>
                            <td className="py-3.5 px-4 align-top">
                              <div className="font-semibold text-[var(--heading)] leading-snug flex items-center gap-1.5">
                                <span>{page.title}</span>
                                <ChevronRight className="w-3.5 h-3.5 text-[var(--muted)] shrink-0" aria-hidden="true" />
                              </div>
                              <div className="mt-0.5 text-xs font-mono-tabular text-[var(--primary)]">
                                {page.slug}
                              </div>
                            </td>
                            <td className="py-3.5 px-4 text-xs text-[var(--muted)] align-top hidden sm:table-cell">
                              {page.category}
                            </td>
                            <td className="py-3.5 px-4 text-xs text-[var(--muted)] text-right font-mono-tabular align-top hidden md:table-cell">
                              {formatNumber(page.textLength)}
                            </td>
                            <td className="py-3.5 px-4 text-xs font-medium align-top whitespace-nowrap">
                              {page.status === 'Active Content' && (
                                <span className="text-[var(--success)]">Active</span>
                              )}
                              {page.status === 'Action Required' && (
                                <span className="text-[var(--warning)]">Action Required</span>
                              )}
                              {page.status === 'Legacy / Redirect Candidate' && (
                                <span className="text-[var(--danger)]">Legacy / Redirect</span>
                              )}
                            </td>
                          </tr>
                        );
                      })}
                      {filteredPages.length === 0 && (
                        <tr>
                          <td colSpan={5} className="py-10 px-4 text-center text-sm text-[var(--muted)]">
                            No pages match your current filter. Clear the search box or select All Categories.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Right: Sticky Page Specification Inspector */}
              <aside className="lg:col-span-5 xl:col-span-4 lg:sticky lg:top-20">
                {selectedPage ? (
                  <div className="tims-card p-6 space-y-5">
                    <div className="flex items-start justify-between gap-3 pb-4 border-b border-[var(--border)]">
                      <div>
                        <div className="text-xs text-[var(--muted)]">
                          Page #{String(selectedPage.id).padStart(2, '0')} · {selectedPage.category}
                        </div>
                        <h2 className="mt-1 font-display text-xl font-bold text-[var(--heading)] leading-snug">
                          {selectedPage.title}
                        </h2>
                        <a
                          href={selectedPage.existingUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-1.5 inline-flex items-center gap-1 text-xs font-mono-tabular text-[var(--primary)] hover:underline break-all"
                        >
                          {selectedPage.existingUrl}
                          <ExternalLink className="w-3 h-3 shrink-0" aria-hidden="true" />
                        </a>
                      </div>
                      <button
                        type="button"
                        onClick={() => setSelectedPage(null)}
                        aria-label="Close inspector"
                        className="p-1.5 text-[var(--muted)] hover:text-[var(--heading)] rounded-[4px] hover:bg-[var(--surface)] cursor-pointer"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>

                    <dl className="space-y-4 text-sm">
                      <div>
                        <dt className="text-xs font-semibold text-[var(--heading)]">
                          1. Content & Audited Sections
                        </dt>
                        <dd className="mt-1.5">
                          <ul className="space-y-1.5 text-[var(--text)] list-disc pl-4">
                            {selectedPage.sections.map((sec, idx) => (
                              <li key={idx} className="leading-snug">{sec}</li>
                            ))}
                          </ul>
                        </dd>
                      </div>

                      <div className="pt-3 border-t border-[var(--border)]">
                        <dt className="text-xs font-semibold text-[var(--heading)]">
                          2. Media & Documents
                        </dt>
                        <dd className="mt-1 text-[var(--text)]">
                          {selectedPage.media.join(' · ')}
                        </dd>
                      </div>

                      <div className="pt-3 border-t border-[var(--border)]">
                        <dt className="text-xs font-semibold text-[var(--heading)]">
                          3. Internal & External Links
                        </dt>
                        <dd className="mt-1 text-[var(--text)] break-words">
                          {selectedPage.links.join(' · ')}
                        </dd>
                      </div>

                      <div className="pt-3 border-t border-[var(--border)]">
                        <dt className="text-xs font-semibold text-[var(--heading)]">
                          4. Forms & Existing Functionality
                        </dt>
                        <dd className="mt-1 text-[var(--text)]">
                          {selectedPage.formsAndFunctionality}
                        </dd>
                      </div>

                      <div className="pt-3 border-t border-[var(--border)]">
                        <dt className="text-xs font-semibold text-[var(--heading)]">
                          5. Special Layout Requirements
                        </dt>
                        <dd className="mt-1 text-[var(--text)]">
                          {selectedPage.layoutRequirements}
                        </dd>
                      </div>

                      {selectedPage.auditNotes && (
                        <div className="p-3.5 rounded-[6px] bg-[var(--secondary-light)] border border-[var(--secondary)]/20">
                          <dt className="text-xs font-semibold text-[var(--secondary)]">
                            Audit Action Note
                          </dt>
                          <dd className="mt-1 text-xs text-[var(--heading)] leading-relaxed">
                            {selectedPage.auditNotes}
                          </dd>
                        </div>
                      )}
                    </dl>
                  </div>
                ) : (
                  <div className="tims-card p-6 text-sm text-[var(--muted)]">
                    Select any page from the inventory table to inspect its audited sections, media assets, links, forms, and layout requirements.
                  </div>
                )}
              </aside>
            </div>

            {/* Auxiliary Non-Page Endpoints Table */}
            <div className="tims-card p-6">
              <h2 className="font-display text-xl font-bold text-[var(--heading)]">
                Additional Non-Page WordPress Endpoints Discovered (5)
              </h2>
              <p className="mt-1 text-sm text-[var(--muted)]">
                Found in secondary WordPress XML sitemaps (WooCommerce product & legacy LMS course language taxonomies). Accounted for in the URL redirect plan.
              </p>
              <div className="mt-4 overflow-x-auto">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="bg-[var(--surface)] border-b border-[var(--border)] text-xs font-semibold text-[var(--heading)]">
                      <th className="py-2.5 px-4">Endpoint URL</th>
                      <th className="py-2.5 px-4">WP Type</th>
                      <th className="py-2.5 px-4">Audit Observation</th>
                      <th className="py-2.5 px-4">Recommended Handling</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--border)]">
                    {AUXILIARY_ENDPOINTS.map((ep) => (
                      <tr key={ep.url}>
                        <td className="py-3 px-4 font-mono-tabular text-xs text-[var(--primary)]">{ep.url}</td>
                        <td className="py-3 px-4 text-xs text-[var(--muted)]">{ep.type}</td>
                        <td className="py-3 px-4 text-[var(--text)]">{ep.finding}</td>
                        <td className="py-3 px-4 text-[var(--heading)] font-medium">{ep.recommendation}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        )}

        {/* VIEW 2: AUDIT FINDINGS & VERIFIED SOURCE FACTS */}
        {activeView === 'findings' && (
          <section className="mt-8 space-y-8">
            {/* Verified Institutional Source Truth */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="tims-card p-6 space-y-3">
                <div className="flex items-center gap-2 text-[var(--primary)] font-semibold text-sm">
                  <MapPin className="w-4 h-4" aria-hidden="true" />
                  <span>Verified Campus Contact Details</span>
                </div>
                <p className="text-sm text-[var(--text)] leading-relaxed">
                  {SITE_METADATA.address}
                </p>
                <div className="pt-2 space-y-1.5 text-sm border-t border-[var(--border)]">
                  <div className="flex items-center gap-2">
                    <Phone className="w-3.5 h-3.5 text-[var(--muted)]" aria-hidden="true" />
                    <span className="font-mono-tabular text-[var(--heading)]">{SITE_METADATA.phone}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Mail className="w-3.5 h-3.5 text-[var(--muted)]" aria-hidden="true" />
                    <span className="text-[var(--text)]">
                      Production: info@timsindia.com · admission@timsindia.com
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Globe className="w-3.5 h-3.5 text-[var(--muted)]" aria-hidden="true" />
                    <span className="text-[var(--text)]">www.timsindia.com (UAT: uat.sumitkumawat.com)</span>
                  </div>
                </div>
              </div>

              <div className="tims-card p-6 space-y-3">
                <div className="flex items-center gap-2 text-[var(--primary)] font-semibold text-sm">
                  <FileText className="w-4 h-4" aria-hidden="true" />
                  <span>Audited Homepage Figures & Notice</span>
                </div>
                <div className="grid grid-cols-2 gap-3 pt-1">
                  {SITE_METADATA.counters.map((c) => (
                    <div key={c.label} className="p-3 bg-[var(--surface)] rounded-[6px]">
                      <div className="text-lg font-bold text-[var(--primary)] font-mono-tabular">
                        {c.value}
                      </div>
                      <div className="text-xs text-[var(--muted)]">{c.label}</div>
                    </div>
                  ))}
                </div>
                <p className="text-xs text-[var(--secondary)] pt-2 border-t border-[var(--border)] leading-relaxed">
                  Active Notice: {SITE_METADATA.announcementBanner}
                </p>
              </div>

              <div className="tims-card p-6 space-y-3">
                <div className="flex items-center gap-2 text-[var(--secondary)] font-semibold text-sm">
                  <CreditCard className="w-4 h-4" aria-hidden="true" />
                  <span>Payment & Razorpay Audit</span>
                </div>
                <ul className="text-sm text-[var(--text)] space-y-2 list-disc pl-4">
                  <li>
                    Existing <strong>Pay Online</strong> header link:{' '}
                    <span className="font-mono-tabular text-xs text-[var(--primary)]">
                      rzp.io/l/cust_FeesPayment
                    </span>
                  </li>
                  <li>
                    Existing RTGS/NEFT page (<span className="font-mono-tabular text-xs">/bank-details/</span>): Federal Bank & AU Small Finance Bank (Kothrud, Pune).
                  </li>
                  <li>
                    Future Phase: Modular UI ready for server-side Razorpay order creation & signature verification. Zero fake checkout or frontend keys.
                  </li>
                </ul>
              </div>
            </div>

            {/* 7 Key Audit Findings */}
            <div className="tims-card overflow-hidden">
              <div className="p-6 border-b border-[var(--border)]">
                <h2 className="font-display text-2xl font-bold text-[var(--heading)]">
                  Technical, Content & UX Audit Findings ({AUDIT_FINDINGS.length})
                </h2>
                <p className="mt-1 text-sm text-[var(--muted)]">
                  Issues identified directly on the existing WordPress site that will be resolved cleanly during Phases 3–8.
                </p>
              </div>
              <div className="divide-y divide-[var(--border)]">
                {AUDIT_FINDINGS.map((finding) => (
                  <div key={finding.id} className="p-6 grid grid-cols-1 lg:grid-cols-12 gap-4">
                    <div className="lg:col-span-3">
                      <div className="flex items-center gap-2 text-xs font-mono-tabular">
                        <span className="font-semibold text-[var(--heading)]">{finding.id}</span>
                        <span aria-hidden="true">·</span>
                        <span
                          className={
                            finding.severity === 'High'
                              ? 'text-[var(--danger)] font-semibold'
                              : finding.severity === 'Medium'
                              ? 'text-[var(--warning)] font-semibold'
                              : 'text-[var(--info)] font-semibold'
                          }
                        >
                          {finding.severity} Priority
                        </span>
                      </div>
                      <h3 className="mt-1 text-base font-semibold text-[var(--heading)]">
                        {finding.area}
                      </h3>
                    </div>
                    <div className="lg:col-span-5 text-sm text-[var(--text)] leading-relaxed">
                      <div className="text-xs font-semibold text-[var(--muted)] mb-1">
                        Existing Site Observation
                      </div>
                      {finding.observation}
                    </div>
                    <div className="lg:col-span-4 text-sm text-[var(--heading)] leading-relaxed">
                      <div className="text-xs font-semibold text-[var(--primary)] mb-1">
                        Redevelopment Resolution
                      </div>
                      {finding.recommendation}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* VIEW 3: SITEMAP ARCHITECTURE & 9-PHASE WORKFLOW */}
        {activeView === 'architecture' && (
          <section id="roadmap" className="mt-8 space-y-8">
            {/* Existing Header Navigation Tree */}
            <div className="tims-card p-6">
              <div className="flex items-center gap-2 text-[var(--primary)] font-semibold text-sm">
                <Layers className="w-4 h-4" aria-hidden="true" />
                <span>Audited Header & Dropdown Navigation Map</span>
              </div>
              <h2 className="mt-1 font-display text-2xl font-bold text-[var(--heading)]">
                Information Architecture to Preserve & Refine
              </h2>
              <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {HEADER_NAVIGATION.map((item) => (
                  <div
                    key={item.label}
                    className="p-4 rounded-[6px] bg-[var(--background)] border border-[var(--border)]"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-semibold text-[var(--heading)] text-sm">
                        {item.label}
                      </span>
                      <span className="text-xs font-mono-tabular text-[var(--muted)]">
                        {item.href !== '#' ? item.href : 'Dropdown'}
                      </span>
                    </div>
                    {item.children ? (
                      <ul className="mt-3 space-y-1.5 text-xs text-[var(--text)] border-t border-[var(--border)] pt-3">
                        {item.children.map((child) => (
                          <li key={child.label} className="flex items-center justify-between gap-2">
                            <span>{child.label}</span>
                            <span className="font-mono-tabular text-[var(--primary)] shrink-0">
                              {child.external ? 'External' : child.href}
                            </span>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="mt-3 pt-3 border-t border-[var(--border)] text-xs text-[var(--muted)]">
                        Direct top-level institutional link.
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* 9-Phase Redevelopment Roadmap */}
            <div className="tims-card p-6">
              <h2 className="font-display text-2xl font-bold text-[var(--heading)]">
                9-Phase Strict Execution Sequence
              </h2>
              <p className="mt-1 text-sm text-[var(--muted)]">
                Phases 1 and 2 are complete and documented in <span className="font-mono-tabular text-xs">/docs/WEBSITE_AUDIT_AND_INVENTORY.md</span>. Confirm to proceed to Phase 3 & Phase 4 (Design System + Homepage UI/UX) followed by Phase 5 review.
              </p>

              <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
                {REDEVELOPMENT_PHASES.map((step) => (
                  <div
                    key={step.phase}
                    className={`p-5 rounded-[6px] border ${
                      step.state === 'Completed'
                        ? 'bg-[var(--primary-light)]/60 border-[var(--primary)]/25'
                        : step.state === 'Next'
                        ? 'bg-[var(--secondary-light)]/70 border-[var(--secondary)]/30'
                        : 'bg-[var(--white)] border-[var(--border)]'
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs font-mono-tabular">
                      <span className="font-semibold text-[var(--primary)]">{step.phase}</span>
                      <span
                        className={
                          step.state === 'Completed'
                            ? 'text-[var(--success)] font-semibold inline-flex items-center gap-1'
                            : step.state === 'Next'
                            ? 'text-[var(--secondary)] font-semibold inline-flex items-center gap-1'
                            : 'text-[var(--muted)]'
                        }
                      >
                        {step.state === 'Completed' && <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />}
                        {step.state === 'Next' && <AlertTriangle className="w-3.5 h-3.5" aria-hidden="true" />}
                        {step.state}
                      </span>
                    </div>
                    <h3 className="mt-2 text-base font-semibold text-[var(--heading)]">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 text-xs text-[var(--text)] leading-relaxed">
                      {step.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}
      </main>

      {/* Clean Institutional Footer */}
      <footer className="mt-12 bg-[var(--white)] border-t border-[var(--border)]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[var(--muted)]">
          <div>
            <span className="font-semibold text-[var(--heading)]">TIMS India</span> · The Institute of Management Studies, Kothrud, Pune-411038
          </div>
          <div>
            Phase 1 & 2 Audit Documentation · Full report saved at <span className="font-mono-tabular text-[var(--primary)]">/docs/WEBSITE_AUDIT_AND_INVENTORY.md</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
