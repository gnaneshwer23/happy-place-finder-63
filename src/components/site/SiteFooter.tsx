import { Link } from "@tanstack/react-router";
import { site } from "@/data/site";

const columns = [
  {
    title: "Work",
    links: [
      { to: "/work", label: "Case studies" },
      { to: "/projects", label: "Live products" },
      { to: "/systems", label: "Systems" },
      { to: "/how-i-build", label: "How I build" },
      { to: "/lab", label: "Lab" },
    ],
  },
  {
    title: "Record",
    links: [
      { to: "/experience", label: "Experience" },
      { to: "/education", label: "Education" },
      { to: "/skills", label: "Skills" },
      { to: "/research", label: "Research" },
      { to: "/patent", label: "Patent" },
      { to: "/cv", label: "Web CV" },
    ],
  },
  {
    title: "Words",
    links: [
      { to: "/think", label: "Writing" },
      { to: "/frameworks", label: "Frameworks" },
      { to: "/now", label: "Now" },
      { to: "/about", label: "About" },
      { to: "/contact", label: "Contact" },
    ],
  },
] as const;

export default function SiteFooter() {
  return (
    <footer className="mt-28 border-t border-rule">
      <div className="wrap grid gap-12 py-16 md:grid-cols-[1.2fr_repeat(3,minmax(0,0.6fr))]">
        <div>
          <p className="font-heading text-lg tracking-[-0.03em]">{site.name}</p>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted-foreground">
            {site.role} · {site.location}. {site.credentials}.
          </p>
          <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm">
            <a className="underline-offset-4 hover:underline" href={`mailto:${site.email}`}>
              Email
            </a>
            <a className="underline-offset-4 hover:underline" href={site.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
            <a className="underline-offset-4 hover:underline" href={site.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
          </div>
        </div>

        {columns.map((col) => (
          <nav key={col.title}>
            <p className="eyebrow">{col.title}</p>
            <ul className="mt-4 space-y-2">
              {col.links.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="wrap flex flex-wrap items-center justify-between gap-3 border-t border-rule py-6 text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
        <span>© {new Date().getFullYear()} {site.name}</span>
        <span>Claims are sourced. Targets are labelled.</span>
      </div>
    </footer>
  );
}
