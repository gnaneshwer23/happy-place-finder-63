/**
 * How I think — named loops that already exist in this repo.
 * Do not add Gumroad, metrics, or sequences that are not sourced here.
 * Learn → Apply → Build → Prove and the Science → … terrain live on /learn.
 */
export type FrameworkLink = {
  href: string;
  label: string;
};

export type FrameworkBeat = {
  label: string;
  text: string;
};

export type Framework = {
  slug: string;
  title: string;
  sequence: string;
  when: string;
  example: string;
  related: FrameworkLink;
  extra?: FrameworkLink;
  beats?: readonly FrameworkBeat[];
  download: string;
};

export const frameworksPage = {
  eyebrow: "How I think",
  title: "Operating artefacts, not slide theatre.",
  lead: "Four named loops from the HealthTech and EdTech work. When to use each, an example, and the case or book — not a second catalogue. Downloads wait for a real URL.",
} as const;

export const frameworks: readonly Framework[] = [
  {
    slug: "decide-then-build",
    title: "Decide Then Build",
    sequence: "Name the decision → Name the constraint → Build the smallest loop.",
    when: "When building is cheap and the failure mode is shipping the wrong thing, faster.",
    example:
      "The sequence used on HealthTech and EdTech work. Three moves, in order, before a line of product code. Not a pitch. A working loop.",
    related: { href: "/think/decide-then-build", label: "The note" },
    extra: { href: "/books#decide-then-build", label: "The book on the shelf" },
    beats: [
      {
        label: "Name the decision",
        text: "AI made execution cheap without making deciding easy. The failure mode moved upstream: shipping the wrong thing, faster.",
      },
      {
        label: "Name the constraint",
        text: "Clinical, regulatory, ethical, or a hiring manager’s bar. The constraint is the brief — not a backlog of features.",
      },
      {
        label: "Build the smallest loop",
        text: "One artefact that would change that decision. Specs without a prototype are theatre; prototypes without a decision are toys. Humans stay on the hook.",
      },
    ],
    download: "Coming soon as a SKU. No Gumroad, no PDF, until a URL exists.",
  },
  {
    slug: "start-in-the-constraint",
    title: "Start in the constraint",
    sequence: "The constraint is the brief — not a backlog of features.",
    when: "When the real brief is clinical safety, GDPR Article 9, CDSCO/MHRA process, or a hiring manager’s bar.",
    example:
      "Aksh Health: special-category health data stays on site. Ingestion (HL7 / FHIR), local inference, append-only audit. Cloud chat APIs are a non-starter for this class of problem.",
    related: { href: "/work/aksh-health", label: "Aksh Health" },
    download: "No download. The artefact is the case.",
  },
  {
    slug: "keep-a-human-on-the-hook",
    title: "Keep a human on the hook",
    sequence: "AI assists. It never replaces the reviewer.",
    when: "When you are building in CDSCO, MHRA, or NHS-adjacent environments.",
    example:
      "Vigil-MODI was framed that way: Modular Orchestrated Digital Intelligence — privacy-first anonymisation, document intelligence, regulation-as-code, FHIR-native architecture — with a person still accountable for the call.",
    related: { href: "/work/vigil-modi", label: "Vigil-MODI" },
    extra: { href: "/think/governance-enabled-the-build", label: "The note" },
    download: "No download. The artefact is the case.",
  },
  {
    slug: "practice-the-job",
    title: "Practice the job",
    sequence: "Practise the actual work. Certificates are a receipt, not the skill.",
    when: "When a career product still sells inventory: modules, badges, a PDF at the end.",
    example:
      "Elevare is being tested in public as a personalised accelerator — AI-guided workflows and role-specific simulations. Until there is a published outcome study, treat that as a product thesis, not a measured lift.",
    related: { href: "/work/elevare", label: "Elevare" },
    extra: { href: "/think/practice-not-certificates", label: "The note" },
    download: "No download. The artefact is the case.",
  },
] as const;
