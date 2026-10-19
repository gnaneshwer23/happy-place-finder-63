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
  {
    title: "Nice to be Nice",
    href: "https://nicetobenice.lovable.app/",
    kicker: "Helping children in The Gambia learn, grow and thrive",
    status: "SHIPPED" as const,
    statusLabel: "Live",
    blurb:
      "A small UK charity based in Kent, working with St. Paul's Nursery & Primary School, Sanyang, The Gambia.",
    slug: undefined,
  },
  {
    title: "DeepChat",
    href: "https://deepchat-drj.lovable.app/",
    kicker: "Your AI Companion",
    status: "SHIPPED" as const,
    statusLabel: "Live",
    blurb:
      "DeepChat isn't just another chatbot. It's a trusted friend, mentor, coach, and confidant rolled into one.",
    slug: undefined,
  },
  {
    title: "Zuri Braids",
    href: "https://braids-canterbury.lovable.app/",
    kicker: "African Hair Braiding in Canterbury",
    status: "SHIPPED" as const,
    statusLabel: "Live",
    blurb:
      "Authentic African braiding by master stylists — from sleek knotless to regal Fulani. Booked in minutes, worn for months.",
    slug: undefined,
  },
  {
    title: "Delivery Intelligence",
    href: "https://chat-project-genius.lovable.app/",
    kicker: "Project delivery · Related to DeliverX",
    status: "SHIPPED" as const,
    statusLabel: "Private beta",
    blurb:
      "Chat once. Get a complete project system — scope, stakeholders, timelines, risks, tasks and dashboards.",
    slug: undefined,
  },
  {
    title: "Loopd",
    href: "https://loopd-ai.lovable.app/",
    kicker: "Your Health Journey Simplified",
    status: "SHIPPED" as const,
    statusLabel: "Live",
    blurb:
      "Digital health twin and preventive care — transform blood tests and medical reports into clear insights without the medical jargon.",
    slug: undefined,
  },
  {
    title: "StartupSathi",
    href: "https://startup-sathi.base44.app/",
    kicker: "Smart AI-powered guidance for Indian founders",
    status: "SHIPPED" as const,
    statusLabel: "Live",
    blurb:
      "Helps entrepreneurs in India navigate their startup journey — matching government and funding opportunities to each company's needs.",
    slug: undefined,
  },
  {
    title: "SignalForge",
    href: "https://signalforge-4gob.vercel.app/",
    kicker: "Pharma Intelligence Workbench",
    status: "SHIPPED" as const,
    statusLabel: "Live",
    blurb:
      "Evidence-grounded pharmaceutical competitive intelligence workbench for moderate-to-severe atopic dermatitis. Independent portfolio prototype.",
    slug: undefined,
  },
] as const;

export type LiveProject = (typeof liveProjects)[number];
