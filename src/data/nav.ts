export const primaryNav = [
  { to: "/work", label: "Work" },
  { to: "/projects", label: "Live" },
  { to: "/frameworks", label: "Think" },
  { to: "/learn", label: "Learn" },
  { to: "/books", label: "Books" },
  { to: "/about", label: "About" },
] as const;

export const buildCta = { to: "/book", label: "Let’s Build" } as const;

export const footerPrimary = [
  { to: "/work", label: "Work" },
  { to: "/projects", label: "Live projects" },
  { to: "/frameworks", label: "Think" },
  { to: "/learn", label: "Learn" },
  { to: "/books", label: "Books" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

export const footerQuiet = [
  { to: "/think", label: "Notes" },
  { to: "/cv", label: "CV" },
  { to: "/experience", label: "Experience" },
  { to: "/research", label: "Research" },
  { to: "/now", label: "Now" },
] as const;
