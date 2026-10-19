import { Link } from "@tanstack/react-router";
import { site } from "@/data/site";
import { footerPrimary, footerQuiet } from "@/data/nav";
import { Separator } from "@/components/ui/separator";

export default function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-rule">
      <div className="wrap grid gap-10 py-14 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
        <div>
          <div className="gold-rule mb-6" />
          <p className="font-heading text-lg tracking-[-0.03em]">{site.name}</p>
          <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted-foreground">
            {site.location} · {site.credentials}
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
            <a className="underline-offset-4 hover:underline" href={site.newsletter} target="_blank" rel="noreferrer">
              Newsletter
            </a>
          </div>
        </div>

        <div>
          <p className="eyebrow">Navigate</p>
          <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm">
            {footerPrimary.map((link) => (
              <li key={link.to}>
                <Link to={link.to} className="text-muted-foreground transition-colors hover:text-foreground">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <Separator className="my-5 bg-rule" />
          <p className="eyebrow">Record</p>
          <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm">
            {footerQuiet.map((link) => (
              <li key={link.to}>
                <Link to={link.to} className="text-muted-foreground transition-colors hover:text-foreground">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="wrap flex flex-wrap items-center justify-between gap-3 border-t border-rule py-6 text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
        <span>
          © {new Date().getFullYear()} {site.name}
        </span>
        <a
          className="underline-offset-4 hover:underline"
          href={site.family.href}
          target="_blank"
          rel="noreferrer"
        >
          Family · {site.family.label}
        </a>
        <span>Claims are sourced. Targets are labelled.</span>
      </div>
    </footer>
  );
}
