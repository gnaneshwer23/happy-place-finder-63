/**
 * Public live sites. Canonical full list lives on /projects only.
 * Kickers and blurbs from the live site or existing work copy. Do not invent metrics.
 */
export const liveProjects = [
  {
    title: "Fluent Institute",
    href: "https://fluent.institute/",
    kicker: "EdTech · Learning",
    status: "SHIPPED" as const,
    statusLabel: "Live",
    blurb: "Simulation-based learning. Practice the job; skip the certificate theatre.",
    slug: "fluent-institute",
  },
  {
    title: "Immune Super Intelligence",
    href: "https://www.immune-super-intelligence.co.uk/",
    kicker: "Where Immunology Meets Advanced AI",
    status: "SHIPPED" as const,
    statusLabel: "Educational beta",
    blurb:
      "Understand the immune system as a connected, investigable system. Curated knowledge graph — not clinical decision support.",
    slug: undefined,
  },
  {
    title: "Aksh Health",
    href: "https://www.akshhealth.com/",
    kicker: "HealthTech · Clinical workflow",
    status: "IN_DEVELOPMENT" as const,
    statusLabel: "In development",
    blurb:
      "On-premise AI between hospital data systems and clinicians. Special-category health data stays on site.",
    slug: "aksh-health",
  },
  {
    title: "DeliverX",
    href: "https://deliverx.dev/",
    kicker: "Product · Operations",
    status: "SHIPPED" as const,
    statusLabel: "Live",
    blurb: "Delivery intelligence so status is not theatre. Maps, roles, next actions.",
    slug: "deliverx",
  },
  {
    title: "SimulateCareer",
    href: "https://simulator-career.lovable.app/",
    kicker: "Learn to Take a Product from Idea to Impact",
    status: "SHIPPED" as const,
    statusLabel: "Live",
    blurb: "Become the Product Manager who can turn ideas into products, businesses and outcomes.",
    slug: undefined,
  },
  {
    title: "Rana Manor B&B",
    href: "https://rana-manor.base44.app/",
    kicker: "Mountain View Homestay in Almora, Uttarakhand",
    status: "SHIPPED" as const,
    statusLabel: "Live",
    blurb:
      "Private en-suite rooms, beautiful mountain views and the warmth of a home in the heart of Kumaon.",
    slug: undefined,
  },
  {
    title: "Cricket Intelligence",
    href: "https://cricket-intelligence-psi.vercel.app/",
    kicker: "Every match has a story. Find the evidence.",
    status: "SHIPPED" as const,
    statusLabel: "Live",
    blurb:
      "Explore cricket history, understand match situations and investigate the numbers behind every result.",
    slug: undefined,
  },
  {
    title: "Vigil-MODI",
    href: "https://modi-pharmacovigilance.vercel.app/",
    kicker: "Pharmacovigilance Intelligence Platform — India",
    status: "SHIPPED" as const,
    statusLabel: "Live",
    blurb:
      "AI-assisted regulatory operating system for CDSCO and India’s digital health ecosystem (NDHM/ABDM).",
    slug: "vigil-modi",
  },
] as const;

export type LiveProject = (typeof liveProjects)[number];
