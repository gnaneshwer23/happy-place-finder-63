/**
 * Writing catalogue. Only paste a buyHref when a real storefront URL exists.
 * Do not invent Amazon, Gumroad, ISBN, or prices.
 * Titles 1–10 from the 2026 shelf. Book 10 stays untitled on purpose.
 */
export type BookEntry = {
  slug: string;
  title: string;
  subtitle: string;
  dek: string;
  forthcoming: boolean;
  buyHref?: string;
  buyLabel?: string;
};

/** Canonical Amazon UK product URL (ASIN B0HGG9NRTD). User-supplied; tracking stripped. */
export const featuredBuyHref = "https://www.amazon.co.uk/dp/B0HGG9NRTD";

export const catalogue: readonly BookEntry[] = [
  {
    slug: "build-before-you-scale",
    title: "Build Before You Scale",
    subtitle: "The AI-native early-stage startup playbook",
    dek: "The AI-native early-stage playbook, walked through real ventures — not hypotheticals.",
    forthcoming: false,
    buyHref: featuredBuyHref,
    buyLabel: "Buy on Amazon",
  },
  {
    slug: "decide-then-build",
    title: "Decide Then Build",
    subtitle: "Operating model for product work in the AI era",
    dek: "AI made execution cheap without making deciding easy. When building is cheap, the decision is everything.",
    forthcoming: false,
  },
  {
    slug: "deliver-value-lead-ai",
    title: "Deliver Value, and Lead in the Age of AI",
    subtitle: "A story-driven guide to modern project leadership",
    dek: "AI suggests. Humans decide. Delivery happens. Three story-projects at three career levels: Aksh Health, Fluent Institute, and DeliverX.",
    forthcoming: false,
  },
  {
    slug: "dharma-in-the-dark",
    title: "Dharma in the Dark",
    subtitle: "An ancient prophecy and the making of the modern world",
    dek: "Philosophical exploration of Kali Yuga and the modern world, using the author’s own Sanskrit interpretive renderings — not a product manual.",
    forthcoming: false,
  },
  {
    slug: "human-operating-system",
    title: "The Human Operating System",
    subtitle: "21 principles to think clearly, focus deeply, and compound",
    dek: "Personal operating-system and habits. Educational, not medical advice. Foreword dated South East London, 2025.",
    forthcoming: false,
  },
  {
    slug: "art-of-a-meaningful-life",
    title: "The Art of a Meaningful Life",
    subtitle: "21 principles for living with purpose, wisdom, and grace",
    dek: "Five parts: character, courage, self-mastery, compassion, and legacy. Composite stories, not a private memoir.",
    forthcoming: false,
  },
  {
    slug: "biology-of-opportunity",
    title: "The Biology of Opportunity",
    subtitle: "How gut, brain, environment and society shape potential",
    dek: "Human potential as biology, environment, and society. Educational, not medical advice — never personalised clinical guidance from this book.",
    forthcoming: false,
  },
  {
    slug: "the-complete-product",
    title: "The Complete Product",
    subtitle: "What nobody tells you about product management",
    dek: "A practical operating manual from a first PM role to product leadership. Case studies: Aksh Health, Fluent Institute, DeliverX.",
    forthcoming: false,
  },
  {
    slug: "the-shadow-who-got-lost",
    title: "The Shadow Who Got Lost at Night",
    subtitle: "Forthcoming children’s picture book",
    dek: "A 32-page picture book for ages 4–7, named in the skills inventory. Not in the Product Book 2026 Word archive.",
    forthcoming: true,
  },
  {
    slug: "book-10",
    title: "Book 10",
    subtitle: "Forthcoming — title to be announced",
    dek: "Tenth shelf slot. Untitled on purpose so a published title is not invented.",
    forthcoming: true,
  },
] as const;

export const featuredBook: BookEntry = catalogue[0] as BookEntry;
export const shelf: BookEntry[] = catalogue.slice(1);

export const books = {
  status: "COMING_SOON" as const,
  statusLabel: "Coming soon",
  publishedLabel: "Amazon UK",
  headline: "Ten titles. Build Before You Scale is on Amazon UK.",
  lead:
    "Product Book 2026 manuscripts and two forthcoming slots. Build Before You Scale has a published Amazon UK listing. The other nine stay without buy links until a URL is pasted in — never invented.",
  waitlistSubject: "Book waitlist",
  hero: {
    title: featuredBook.title,
    dek: featuredBook.dek,
    note: "Copyright 2026. Amazon UK listing, ASIN B0HGG9NRTD.",
  },
  buyLabel: "Buy links when published",
} as const;
