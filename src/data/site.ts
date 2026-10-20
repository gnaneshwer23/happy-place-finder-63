export const site = {
  name: "Dr Gnaneshwer Jadav",
  navName: "Gnaneshwer Jadav",
  brand: "DrJadav",
  shortName: "GJ",
  role: "Scientist · Builder · Product leader",
  hero: "I build, teach, and write at the intersection of Science, Healthcare, AI, Product & Entrepreneurship.",
  supporting: "I build intelligent products for complex problems.",
  tagline:
    "From immunology labs to regulated digital platforms — HealthTech, EdTech, and AI systems that have to work in the real world, with a human still on the hook.",
  location: "London",
  email: "gnaneshwer.jadav@gmail.com",
  /** Canonical production host (apex 308 → www on Vercel). */
  url: "https://www.gnaneshwerjadav.com",
  bookingUrl: "https://calendar.app.google/8YXHYKCohjWcWTHw7",
  github: "https://github.com/gnaneshwer23",
  linkedin: "https://www.linkedin.com/in/gnaneshwer-jadav/",
  newsletter: "https://www.linkedin.com/newsletters/build-better-with-ai-7498301036453945345/",
  newsletterTitle: "Build Better with AI",
  /** Family — not a live product. Canonical sentence lives on /about only. */
  family: {
    name: "Trayaksh Singh",
    label: "Trayaksh",
    href: "https://trayakshsinghjadav.com/",
  },
  credentials: "PhD · MBA · Patent holder",
  defaultTitle: "Dr Gnaneshwer Jadav — Science, Healthcare, AI & Product",
  defaultDescription:
    "Dr Gnaneshwer Jadav in London. Science, Healthcare, AI, Product and Entrepreneurship — built with humans still on the hook.",
} as const;

/** Absolute URL on the canonical production host (site.url). */
export function absoluteUrl(path = "/"): string {
  const base = site.url.replace(/\/$/, "");
  if (!path || path === "/") return `${base}/`;
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}

/** Person sameAs — professional profiles and newsletter only. Family sites stay off this list. */
export const personSameAs = [site.linkedin, site.github, site.newsletter] as const;

/** Career arc shown in brief on Home. Full dated timeline lives on About. */
export const journey = [
  {
    id: "scientist",
    label: "Scientist",
    detail: "Pharmacy, Siena biotech, Verona immunology.",
  },
  {
    id: "builder",
    label: "Builder",
    detail: "0→1 products that leave the notebook.",
  },
  {
    id: "product",
    label: "Product leader",
    detail: "Regulated HealthTech and EdTech.",
  },
  {
    id: "entrepreneur",
    label: "Entrepreneur",
    detail: "Ventures with live URLs, not slideware.",
  },
  {
    id: "educator",
    label: "Educator",
    detail: "Science teaching, plus a course that is not live yet.",
  },
] as const;

export const audiences = [
  {
    id: "healthtech",
    label: "HealthTech & pharma",
    line: "Clinical depth, FHIR / HL7, human-governed AI in regulated environments.",
  },
  {
    id: "founders",
    label: "Founders & operators",
    line: "0→1 platforms with programme discipline — discovery through delivery.",
  },
  {
    id: "leaders",
    label: "Product & tech leaders",
    line: "Decide, then build. AI as an accelerator. Humans stay in the loop.",
  },
  {
    id: "learners",
    label: "Serious learners",
    line: "A course is coming. Until then: writing, frameworks, and a waitlist — no fake academy.",
  },
] as const;

export const focusAreas = [
  {
    title: "HealthTech platforms",
    items: [
      "Regulated healthcare systems",
      "Clinical and operational workflows",
      "Interoperability (FHIR / HL7)",
      "AI-assisted decision support",
    ],
  },
  {
    title: "Research & life sciences",
    items: [
      "Research intelligence and workflow tools",
      "Clinical trials and observational data",
      "Responsible AI in scientific contexts",
    ],
  },
  {
    title: "EdTech & AI product",
    items: [
      "Simulation-based learning",
      "Career-readiness systems",
      "LLM-assisted, human-in-the-loop workflows",
    ],
  },
] as const;

/** Contact owns this — how to start, not a second “what I do”. */
export const contactPathways = [
  {
    label: "Product / programme",
    line: "Bring the decision and the constraint. 30 minutes on the calendar, or email first.",
    to: "/book" as const,
    hrefLabel: "Let’s Build",
  },
  {
    label: "Learn",
    line: "A course is not live. Join the waitlist rather than asking for a syllabus that does not exist yet.",
    to: "/learn" as const,
    hrefLabel: "Waitlist",
  },
  {
    label: "Writing",
    line: "Build Before You Scale is on Amazon UK. The other nine wait for a storefront URL. Named loops are on How I think; notes are on Writing.",
    to: "/books" as const,
    hrefLabel: "Books",
  },
] as const;
