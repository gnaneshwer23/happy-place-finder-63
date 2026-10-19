/**
 * Learn / course — FUTURE. Terrain is a direction, not a syllabus.
 * No dates, prices, modules, or LMS until a cohort is actually open.
 */
export const learn = {
  status: "FUTURE" as const,
  statusLabel: "Not live yet",
  headline: "A course is coming. It is not an academy yet.",
  lead:
    "Terrain: science → healthcare tech → AI → product → project → entrepreneurship. Join the waitlist. No price, start date, or LMS until a cohort opens.",
  waitlistSubject: "Learn waitlist",
  loop: [
    { id: "learn", label: "Learn" },
    { id: "apply", label: "Apply" },
    { id: "build", label: "Build" },
    { id: "prove", label: "Prove" },
  ],
  terrain: [
    {
      title: "Science",
      body: "How biological systems actually work — the habit of naming the mechanism before the tool.",
    },
    {
      title: "Healthcare tech",
      body: "Regulated environments, clinical workflow, and why cloud chat APIs fail this class of problem.",
    },
    {
      title: "AI",
      body: "Models as accelerators. Humans stay on the hook for the call.",
    },
    {
      title: "Product",
      body: "Decide Then Build: name the decision, name the constraint, make one artefact.",
    },
    {
      title: "Project",
      body: "Delivery that survives contact with a real programme — maps, roles, next actions.",
    },
    {
      title: "Entrepreneurship",
      body: "Ventures with live URLs, not slideware. What to ship, what to wait on, what not to fake.",
    },
  ],
  teaching: {
    label: "FACT",
    line: "Teacher of Science, Ashford School, Feb 2021 – Jan 2025. Biology and chemistry, inquiry-based curriculum.",
    note: "Public LinkedIn also lists Herne Bay High School and Brompton Academy; no titles or dates were published for those two.",
  },
  /** Two live products you can learn with now. Not the full /projects list. Kickers from live-projects data. */
  practice: {
    heading: "Practice environments",
    kicker: "Learn in the products",
    line: "Two live products you can learn with now. They are not the forthcoming course.",
    items: [
      {
        title: "DeliverX",
        href: "https://deliverx.dev/",
        kicker: "Product · Operations",
      },
      {
        title: "SimulateCareer",
        href: "https://simulator-career.lovable.app/",
        kicker: "Learn to Take a Product from Idea to Impact",
      },
    ],
  },
} as const;
