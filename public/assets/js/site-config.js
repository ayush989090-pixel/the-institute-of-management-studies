/**
 * TIMS INDIA — CENTRALIZED SITE CONFIGURATION
 * Preserves exact original TIMS India navigation hierarchy, verified
 * production contact details, and verified official social channels only.
 */
window.TIMS_CONFIG = {
  brand: {
    shortName: "TIMS India",
    fullName: "The Institute of Management Studies",
    tagline: "Learn To Lead Tomorrow",
    logoUrl: "https://timsindia.com/cdn/logo.webp",
    logoFallbackUrl: "/assets/images/logo.webp",
    faviconUrl: "https://timsindia.com/cdn/favicon.png",
  },

  contact: {
    city: "Kothrud, Pune-411038",
    address:
      "1st Floor, Above Siddhivinayak Building, 88/8b, Atrey Society, Gujrat Colony, Kothrud, Pune-411038",
    phoneDisplay: "+91 97664 74925",
    phoneHref: "tel:+919766474925",
    emailGeneral: "info@timsindia.com",
    emailAdmission: "admission@timsindia.com",
    websiteDisplay: "www.timsindia.com",
    websiteHref: "https://www.timsindia.com/",
    whatsappHref: "https://wa.me/919766474925?text=Hi",
  },

  /**
   * Verified official social channels ONLY.
   * Generic platform homepages from the legacy site are intentionally omitted
   * until official institutional handles are provided.
   */
  socials: [
    {
      label: "Instagram (@tims.info)",
      href: "https://www.instagram.com/tims.info?igsh=MXA2OGlzZzZuOXh2Ng%3D%3D&utm_source=qr",
      icon: "instagram",
    },
    {
      label: "WhatsApp Admissions Desk",
      href: "https://wa.me/919766474925?text=Hi",
      icon: "whatsapp",
    },
  ],

  /**
   * Archived / Last Published Institutional Notice from source site.
   * Flagged transparently as pending current academic session confirmation.
   */
  publishedCircular: {
    statusLabel: "Published Circular · Pending Current Session Confirmation",
    feeNotice: "Fees For All Courses has been increased by 15% W.E.F. 15th Feb 2025.",
    examNotice: "10th/12th Admissions for April/May, 25 Examination are now open.",
    note: "Verify current session fee schedules and admission dates directly with the Pune Admissions Desk before remittance.",
  },

  payments: {
    razorpayPaymentLink: "https://rzp.io/l/cust_FeesPayment",
    bankDetailsPath: "/bank-details/",
    checkoutPath: "/checkout/",
    cartPath: "/cart/",
  },

  /**
   * Complete Original TIMS India Navigation Hierarchy:
   * 1. Home (/)
   * 2. About Us (/about-us/ -> Why Us, Why Distance Education)
   * 3. GDCA & CHM College (/gdca-chm/)
   * 4. Programmes (Mega Menu: Schooling, BBA, MBA, E-MBA, MSC, PG Diploma, Healthcare)
   * 5. Student's Corner (Mega Menu: Eligibility Check, Academic Section, Bank Details,
   *    Pay Online [Razorpay new tab], Placements -> nested Courses [/courses-2/])
   * 6. FAQs (/faqs/)
   */
  navigation: [
    {
      label: "Home",
      href: "/",
      exactOnly: true,
    },
    {
      label: "About Us",
      href: "/about-us/",
      mega: false,
      activePrefixes: [
        "/about-us/",
        "/why-us/",
        "/why-ddistance-education/",
        "/the-importance-of-distance-education/",
      ],
      columns: [
        {
          heading: "The Institute",
          links: [
            {
              label: "About Us",
              href: "/about-us/",
              desc: "Mission, vision & value education ethos",
            },
            {
              label: "Why Us",
              href: "/why-us/",
              desc: "15+ years industry knowledge & 11+ accredited universities",
            },
            {
              label: "Why Distance Education",
              href: "/why-ddistance-education/",
              desc: "Comprehensive analysis of flexible accredited learning",
            },
          ],
        },
      ],
    },
    {
      label: "GDCA & CHM College",
      href: "/gdca-chm/",
      activePrefixes: ["/gdca-chm/", "/about-gdca-chm/"],
    },
    {
      label: "Programmes",
      href: "/mba/",
      mega: true,
      activePrefixes: [
        "/schooling-programmes/",
        "/bba/",
        "/mba/",
        "/mba-",
        "/e-mba/",
        "/msc-",
        "/pgd/",
      ],
      columns: [
        {
          heading: "Schooling & Management",
          links: [
            {
              label: "Schooling Programmes",
              href: "/schooling-programmes/",
              desc: "10th (X) & 12th (XII – Arts / Commerce / Science)",
            },
            {
              label: "BBA",
              href: "/bba/",
              desc: "3 Years · 9 Management Specializations",
            },
            {
              label: "MBA",
              href: "/mba/",
              desc: "2 Years · 9 Industry Specializations",
              activePrefixes: [
                "/mba/",
                "/mba-aviation/",
                "/mba-finance/",
                "/mba-hrm/",
                "/mba-it/",
                "/mba-ib/",
                "/mba-lscm/",
                "/mba-mm/",
                "/mba-om/",
                "/mba-pm/",
              ],
            },
            {
              label: "E-MBA",
              href: "/e-mba/",
              desc: "1 Year Executive MBA · 28 Specializations",
            },
          ],
        },
        {
          heading: "Science, Diploma & Healthcare",
          links: [
            {
              label: "MSC",
              href: "/msc-all/",
              desc: "2 Years · All Specializations & Clinical Research",
              activePrefixes: ["/msc-all/", "/msc-cr/"],
            },
            {
              label: "PG Diploma",
              href: "/pgd/",
              desc: "1 Year · 20 Specialized Career Tracks",
            },
            {
              label: "Healthcare Programmes",
              href: "/mba-hc-healthcare-management/",
              desc: "6 Specialized MBA Healthcare & Hospital Tracks",
              activePrefixes: ["/mba-hc-"],
            },
          ],
        },
      ],
      featured: {
        kicker: "Admissions Prospectus",
        title: "Need the Information Brochure?",
        desc: "Request the official TIMS India programme brochure or check your document eligibility online.",
        ctaLabel: "Request Brochure",
        ctaHref: "/brochure/",
      },
    },
    {
      label: "Student's Corner",
      href: "/eligibility-check/",
      mega: true,
      activePrefixes: [
        "/eligibility-check/",
        "/academic-section/",
        "/bank-details/",
        "/placements/",
        "/courses-2/",
        "/brochure/",
        "/generate-your-apaar-abc-id/",
        "/checkout/",
        "/cart/",
      ],
      columns: [
        {
          heading: "Admissions & Academics",
          links: [
            {
              label: "Eligibility Check",
              href: "/eligibility-check/",
              desc: "8 required documents & online verification portals",
            },
            {
              label: "Academic Section",
              href: "/academic-section/",
              desc: "July & January session admission & exam calendar",
            },
          ],
        },
        {
          heading: "Fees, Banking & Career Outcomes",
          links: [
            {
              label: "Bank Details",
              href: "/bank-details/",
              desc: "Federal Bank & AU Small Finance Bank (RTGS / NEFT)",
            },
            {
              label: "Pay Online",
              href: "https://rzp.io/l/cust_FeesPayment",
              desc: "Official Razorpay fee payment portal (new tab)",
              external: true,
              accent: true,
            },
            {
              label: "Placements",
              href: "/placements/",
              desc: "7 sector placement PDFs & 33 corporate recruiters",
              children: [
                {
                  label: "Courses",
                  href: "/courses-2/",
                  desc: "B.Tech, Diploma, B.Ed., LLB & B.Com full catalogue",
                },
              ],
            },
          ],
        },
      ],
    },
    {
      label: "FAQs",
      href: "/faqs/",
      exactOnly: true,
    },
  ],

  footer: {
    featureLinks: [
      { label: "Home", href: "/" },
      { label: "About Us", href: "/about-us/" },
      { label: "Why Us", href: "/why-us/" },
      { label: "Why Distance Education", href: "/why-ddistance-education/" },
      { label: "Importance of Distance Education", href: "/the-importance-of-distance-education/" },
      { label: "GDCA & CHM College", href: "/gdca-chm/" },
      { label: "Placements & Alumni", href: "/placements/" },
      { label: "Generate Your APAAR/ABC ID", href: "/generate-your-apaar-abc-id/" },
      { label: "News & Notices", href: "/blog/" },
      { label: "FAQs", href: "/faqs/" },
      { label: "Terms and Conditions", href: "/terms-and-conditions/" },
      { label: "Contact Us", href: "/contact/" },
    ],
    popularCourses: [
      { label: "Schooling Programmes", href: "/schooling-programmes/" },
      { label: "BBA (All Specializations)", href: "/bba/" },
      { label: "MBA (9 Specializations)", href: "/mba/" },
      { label: "Executive – MBA", href: "/e-mba/" },
      { label: "Healthcare Programmes (6 Tracks)", href: "/mba-hc-healthcare-management/" },
      { label: "M.Sc. & Clinical Research", href: "/msc-all/" },
      { label: "Post Graduate Diploma", href: "/pgd/" },
      { label: "Courses (B.Tech, Diploma, B.Ed., LLB, B.Com)", href: "/courses-2/" },
    ],
  },
};
