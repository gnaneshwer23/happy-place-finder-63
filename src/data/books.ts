/**
 * Writing catalogue. Manuscripts exist; storefronts do not.
 * Do not invent Amazon, Gumroad, ISBN, or prices.
 */
export const books = {
  status: "COMING_SOON" as const,
  statusLabel: "Coming soon",
  headline: "The books go live when a URL is published.",
  lead:
    "Product Book 2026 manuscripts exist. Buy links stay empty until a real storefront is pasted in — never invented.",
  waitlistSubject: "Book waitlist",
  hero: {
    title: "Build Before You Scale",
    dek: "The AI-native early-stage playbook, walked through real ventures — not hypotheticals.",
    note: "Working title from the 2026 catalogue. Copyright 2026. No Amazon or Gumroad URL yet.",
  },
  shelfNote:
    "Further titles sit in manuscript. Two are forthcoming and unnamed here on purpose. This page is a shelf, not a shop.",
} as const;
