import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { site } from "@/data/site";

const primary = [
  { to: "/work", label: "Work" },
  { to: "/think", label: "Writing" },
  { to: "/systems", label: "Systems" },
  { to: "/about", label: "About" },
  { to: "/cv", label: "CV" },
] as const;

const mobileNav = [...primary, { to: "/contact", label: "Contact" }] as const;

export default function SiteHeader() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (typeof document === "undefined") return;
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-rule bg-background/85 backdrop-blur">
      <div className="wrap grid h-16 grid-cols-[minmax(0,1fr)_auto] items-center gap-4">
        <Link to="/" onClick={() => setOpen(false)} className="flex min-w-0 items-baseline gap-3">
          <span className="truncate font-heading text-[15px] font-medium tracking-[-0.03em]">
            {site.navName}
          </span>
          <span className="hidden truncate text-[11px] uppercase tracking-[0.18em] text-muted-foreground lg:inline">
            {site.credentials}
          </span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex lg:gap-8">
          {primary.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="text-[13px] tracking-[-0.01em] text-muted-foreground transition-colors hover:text-foreground"
              activeProps={{ className: "text-foreground" }}
            >
              {item.label}
            </Link>
          ))}
          <a
            href={site.bookingUrl}
            target="_blank"
            rel="noreferrer"
            className="text-[13px] tracking-[-0.01em] underline decoration-rule underline-offset-[6px] transition-colors hover:decoration-foreground"
          >
            Book a call ↗
          </a>
          <Link
            to="/contact"
            className="inline-flex h-9 shrink-0 items-center border border-foreground px-4 text-[12px] font-medium uppercase tracking-[0.12em] transition-colors hover:bg-foreground hover:text-background"
          >
            Contact
          </Link>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label="Toggle menu"
          className="shrink-0 text-[12px] uppercase tracking-[0.16em] md:hidden"
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {open ? (
        <nav
          id="mobile-nav"
          className="absolute inset-x-0 top-full z-40 h-[calc(100dvh-4rem)] animate-fade-in overflow-y-auto border-t border-rule bg-background md:hidden"
        >
          <div className="wrap flex min-h-full flex-col justify-between py-8">
            <ul>
              {mobileNav.map((item, i) => (
                <li key={item.to} className="border-b border-rule">
                  <Link
                    to={item.to}
                    onClick={() => setOpen(false)}
                    style={{ animationDelay: `${i * 40}ms` }}
                    className="block animate-fade-in py-4 t-h3"
                    activeProps={{ className: "text-foreground" }}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li className="border-b border-rule">
                <a
                  href={site.bookingUrl}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => setOpen(false)}
                  className="block animate-fade-in py-4 t-h3"
                >
                  Book a call ↗
                </a>
              </li>
            </ul>

            <div className="mt-10 flex items-center justify-between text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
              <span>{site.location}</span>
              <span>{site.credentials}</span>
            </div>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
