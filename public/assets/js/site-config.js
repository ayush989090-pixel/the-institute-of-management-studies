/**
 * TIMS INDIA — CENTRALIZED SITE CONFIGURATION
 * Verified production details, modern mega-menu navigation structure,
 * and verified official social channels only.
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

  navigation: [
    {
      label: "About",
      href: "/about-us/",
      mega: false,
      columns: [
        {
          heading: "The Institute",
          links: [
            { label: "About TIMS India", href: "/about-us/", desc: "Vision, mission, and leadership ethos" },
            { label: "Why Choose Us", href: "/why-us/", desc: "15+ years experience & 11+ accredited universities" },
            { label: "Why Distance Education", href: "/why-ddistance-education/", desc: "Comprehensive analysis & study flexibility" },
            { label: "Importance of Distance Education", href: "/the-importance-of-distance-education/", desc: "Accessibility & career value for learners" },
            { label: "GDCA & CHM College", href: "/gdca-chm/", desc: "Maharashtra Govt. Co-operation & Housing Diploma" },
          ],
        },
      ],
    },
    {
      label: "Programmes",
      href: "/courses-2/",
      mega: true,
      columns: [
        {
          heading: "Management & Executive",
          links: [
            { label: "BBA (All Specializations)", href: "/bba/", desc: "3 Years · 10+2 (50%) · UG Degree" },
            { label: "MBA (9 Specializations)", href: "/mba/", desc: "Aviation, Finance, HR, IT, IB, LSCM, Marketing, Ops, PM" },
            { label: "Executive MBA (E-MBA)", href: "/e-mba/", desc: "1 Year · For working professionals (3 yrs exp.)" },
          ],
        },
        {
          heading: "Healthcare & Science",
          links: [
            { label: "Healthcare Management (6 Tracks)", href: "/mba-hc-healthcare-management/", desc: "Hospital Mgmt, Admin, Public Health & Pharma" },
            { label: "M.Sc. (All Specializations)", href: "/msc-all/", desc: "2 Years · 10+2+B.Sc. (55%)" },
            { label: "M.Sc. Clinical Research", href: "/msc-cr/", desc: "2 Years · B.Sc. Life Science track" },
            { label: "Post Graduate Diploma (PGD)", href: "/pgd/", desc: "1 Year · Healthcare, Clinical Research & Management" },
          ],
        },
        {
          heading: "Schooling, Govt. Diploma & Allied",
          links: [
            { label: "Open Schooling (10th / 12th)", href: "/schooling-programmes/", desc: "Arts, Commerce & Science · Regular Classes" },
            { label: "GDCA & CHM College", href: "/gdca-chm/", desc: "G.D.C&A and Cooperative Housing Management" },
            { label: "B.Tech, Diploma, B.Ed., LLB & B.Com", href: "/courses-2/", desc: "Complete multi-stream degree catalogue" },
          ],
        },
      ],
      featured: {
        kicker: "Admissions Prospectus",
        title: "Need the Complete Programme Brochure?",
        desc: "Request the official TIMS India Information Brochure with course outlines and counselling support.",
        ctaLabel: "Request Brochure",
        ctaHref: "/brochure/",
      },
    },
    {
      label: "Student's Corner",
      href: "/eligibility-check/",
      mega: true,
      columns: [
        {
          heading: "Admissions & Academics",
          links: [
            { label: "Eligibility Check", href: "/eligibility-check/", desc: "8 required documents & online verification portals" },
            { label: "Academic Section", href: "/academic-section/", desc: "July & January session admission & exam calendar" },
            { label: "Generate APAAR / ABC ID", href: "/generate-your-apaar-abc-id/", desc: "Mandatory NEP 2020 student ID guide" },
            { label: "Information Brochure", href: "/brochure/", desc: "Official institutional prospectus enquiry" },
          ],
        },
        {
          heading: "Fees, Banking & Policies",
          links: [
            { label: "Bank Details (RTGS / NEFT)", href: "/bank-details/", desc: "Federal Bank & AU Small Finance Bank accounts" },
            { label: "Fee Payment Portal", href: "/checkout/", desc: "Modular online & bank transfer fee instructions" },
            {
              label: "Pay Online via Razorpay",
              href: "https://rzp.io/l/cust_FeesPayment",
              desc: "Official hosted Razorpay payment gateway",
              external: true,
              accent: true,
            },
            { label: "Terms & Conditions", href: "/terms-and-conditions/", desc: "Institutional policies & IT Act electronic record" },
          ],
        },
      ],
    },
    { label: "Placements", href: "/placements/" },
    { label: "FAQs", href: "/faqs/" },
    { label: "Contact", href: "/contact/" },
  ],

  footer: {
    featureLinks: [
      { label: "Home", href: "/" },
      { label: "About Us", href: "/about-us/" },
      { label: "Why Choose Us", href: "/why-us/" },
      { label: "News & Notices", href: "/blog/" },
      { label: "GDCA & CHM College", href: "/gdca-chm/" },
      { label: "Placements & Alumni", href: "/placements/" },
      { label: "Generate Your APAAR/ABC ID", href: "/generate-your-apaar-abc-id/" },
      { label: "FAQs", href: "/faqs/" },
      { label: "Terms and Conditions", href: "/terms-and-conditions/" },
      { label: "Contact Us", href: "/contact/" },
    ],
    popularCourses: [
      { label: "Open Schooling Programmes", href: "/schooling-programmes/" },
      { label: "BBA (All Specializations)", href: "/bba/" },
      { label: "MBA (9 Specializations)", href: "/mba/" },
      { label: "Executive – MBA", href: "/e-mba/" },
      { label: "Healthcare Management (6 Tracks)", href: "/mba-hc-healthcare-management/" },
      { label: "M.Sc. & Clinical Research", href: "/msc-all/" },
      { label: "Post Graduate Diploma", href: "/pgd/" },
      { label: "B.Tech, Diploma, B.Ed., LLB & B.Com", href: "/courses-2/" },
    ],
  },
};
