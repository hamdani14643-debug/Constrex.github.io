/* ============================================================
   CONSTREX (PVT.) LTD — Company record
   Only contact details supplied by the client are stated as fact.
   Everything unverifiable is an explicitly labelled placeholder.
   ============================================================ */

export const company = {
  legalName: "CONSTREX (Pvt.) Ltd",
  brand: "CONSTREX",
  tagline: "Architecture. Engineering. Construction.",
  proposition:
    "A design-led construction house delivering architecture, structural engineering, gray structure and turnkey interiors for Pakistan's most considered residences, workplaces and institutions.",
  established: "—", // Placeholder: confirm year of incorporation
  registration: "Registered with the Securities and Exchange Commission of Pakistan — reg. no. [placeholder]",
  phone: "+92 315 5577838",
  phoneDial: "+923155577838",
  whatsapp: "923155577838",
  email: "info@constrex.com.pk",
  emailNote: "Placeholder — replace with the official email address.",
  address: {
    line1: "Main Boulevard",
    line2: "Gulberg Greens",
    city: "Islamabad",
    country: "Pakistan",
  },
  addressFull: "Main Boulevard, Gulberg Greens, Islamabad, Pakistan",
  hours: "Monday – Saturday, 09:00 – 19:00 (PKT)",
  geo: { lat: 33.6844, lng: 73.0479 }, // Approximate — Gulberg Greens, Islamabad
  social: {
    linkedin: "https://www.linkedin.com/company/constrex",
    instagram: "https://www.instagram.com/constrex",
    facebook: "https://www.facebook.com/constrex",
  },
  socialNote: "Social handles are placeholders pending official account confirmation.",
  siteUrl: "https://constrex.com.pk",
} as const;

export const nav = [
  {
    label: "Studio",
    children: [
      { label: "About CONSTREX", href: "/about", desc: "Who we are and how we are built" },
      { label: "Company Profile", href: "/about/profile", desc: "Credentials, governance, capability statement" },
      { label: "Leadership & Team", href: "/about/team", desc: "The people accountable for your project" },
      { label: "Construction Process", href: "/process", desc: "Nine stages, from feasibility to handover" },
    ],
  },
  {
    label: "Capabilities",
    href: "/services",
    children: [
      { label: "Architecture", href: "/services/architecture", desc: "Concept to municipality-approved drawings" },
      { label: "Gray Structure", href: "/services/gray-structure", desc: "Foundations, frames, slabs — built once" },
      { label: "Turnkey Construction", href: "/services/turnkey", desc: "Single contract, single accountability" },
      { label: "Interior Design", href: "/services/interior-design", desc: "Bespoke interiors, detailed to the millimetre" },
      { label: "Exterior & Facade", href: "/services/exterior-design", desc: "Envelope, cladding, facade engineering" },
      { label: "MEP Engineering", href: "/services/mep", desc: "Mechanical, electrical and plumbing systems" },
      { label: "Landscape Design", href: "/services/landscape", desc: "Grounds, water, planting, outdoor rooms" },
      { label: "Smart Homes", href: "/services/smart-homes", desc: "Automation, climate, security, AV" },
      { label: "Luxury Furnishing", href: "/services/luxury-furnishing", desc: "Furniture, joinery, art and styling" },
      { label: "All capabilities", href: "/services", desc: "Full index of twenty-two disciplines" },
    ],
  },
  {
    label: "Sectors",
    children: [
      { label: "Residential", href: "/sectors/residential", desc: "Villas, farmhouses, private estates" },
      { label: "Commercial", href: "/sectors/commercial", desc: "Offices, retail, hospitality, mixed-use" },
      { label: "Industrial", href: "/sectors/industrial", desc: "Warehousing, manufacturing, logistics" },
      { label: "Infrastructure", href: "/sectors/infrastructure", desc: "Roads, utilities, society development" },
      { label: "Consultancy", href: "/services/construction-consultancy", desc: "Independent technical advice" },
      { label: "Project Management", href: "/services/project-management", desc: "Owner's representative services" },
    ],
  },
  {
    label: "Work",
    children: [
      { label: "Selected Projects", href: "/projects", desc: "Illustrative project profiles" },
      { label: "Gallery", href: "/gallery", desc: "Materials, detail and craft" },
      { label: "Knowledge Centre", href: "/knowledge", desc: "Guides, standards, technical notes" },
      { label: "Journal", href: "/blog", desc: "Writing on building in Pakistan" },
    ],
  },
  {
    label: "Tools",
    children: [
      { label: "AI Cost Estimator", href: "/tools/estimator", desc: "Indicative budget in ninety seconds" },
      { label: "BOQ Preparation", href: "/boq", desc: "Measured, rate-analysed, auditable" },
      { label: "Cost Estimation", href: "/cost-estimation", desc: "Preliminary and detailed estimates" },
      { label: "Construction Calculators", href: "/tools/calculators", desc: "Materials, timeline, covered area" },
    ],
  },
  {
    label: "Portals",
    children: [
      { label: "Client Portal", href: "/portal", desc: "Live project dashboard and reports" },
      { label: "Careers", href: "/careers", desc: "Build your career with us" },
      { label: "Vendor Registration", href: "/vendors", desc: "Supply chain onboarding" },
      { label: "Tender Portal", href: "/tender", desc: "Open enquiries and prequalification" },
      { label: "Admin & CRM", href: "/admin", desc: "Lead and pipeline management" },
    ],
  },
] as const;

export const footerNav = [
  {
    title: "Capabilities",
    links: [
      { label: "Architecture", href: "/services/architecture" },
      { label: "Gray Structure", href: "/services/gray-structure" },
      { label: "Turnkey Construction", href: "/services/turnkey" },
      { label: "Interior Design", href: "/services/interior-design" },
      { label: "MEP Engineering", href: "/services/mep" },
      { label: "Landscape Design", href: "/services/landscape" },
    ],
  },
  {
    title: "Sectors",
    links: [
      { label: "Residential", href: "/sectors/residential" },
      { label: "Commercial", href: "/sectors/commercial" },
      { label: "Industrial", href: "/sectors/industrial" },
      { label: "Infrastructure", href: "/sectors/infrastructure" },
      { label: "Consultancy", href: "/services/construction-consultancy" },
      { label: "Project Management", href: "/services/project-management" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Selected Projects", href: "/projects" },
      { label: "AI Cost Estimator", href: "/tools/estimator" },
      { label: "BOQ Preparation", href: "/boq" },
      { label: "Knowledge Centre", href: "/knowledge" },
      { label: "Journal", href: "/blog" },
      { label: "Search", href: "/search" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Company Profile", href: "/about/profile" },
      { label: "Leadership", href: "/about/team" },
      { label: "Careers", href: "/careers" },
      { label: "Vendors", href: "/vendors" },
      { label: "Contact", href: "/contact" },
    ],
  },
] as const;

export const legalNav = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Engagement", href: "/terms" },
  { label: "Site Map", href: "/site-map" },
] as const;
