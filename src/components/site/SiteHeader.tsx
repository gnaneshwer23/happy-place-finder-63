import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { site } from "@/data/site";

const primary = [
  { to: "/work", label: "Work" },
  { to: "/think", label: "Writing" },
  { to: "/systems", label: "Systems" },
  { to: "/about", label: "About" },
  { to: "/cv", label: "CV" },
] as const;

export default function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-rule bg-background/85 backdrop-blur">
      <div className="wrap flex h-16 items-center justify-between gap-6">
        <Link to="/" className="group flex items-baseline gap-3">
          <span className="font-heading text-[15px] font-medium tracking-[-0.03em]">
            {site.navName}
          </span>
          <span className="hidden text-[11px] uppercase tracking-[0.18em] text-muted-foreground sm:inline">
            {site.credentials}
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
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
          <Link
            to="/book"
            className="text-[13px] tracking-[-0.01em] text-muted-foreground transition-colors hover:text-foreground"
            activeProps={{ className: "text-foreground" }}
          >
            Book
          </Link>
          <Link
            to="/contact"
            className="inline-flex h-9 items-center border border-foreground px-4 text-[12px] font-medium uppercase tracking-[0.12em] transition-colors hover:bg-foreground hover:text-background"
          >
            Contact
          </Link>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label="Toggle menu"
          className="md:hidden text-[12px] uppercase tracking-[0.16em]"
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {open ? (
        <nav className="border-t border-rule md:hidden">
          <div className="wrap grid gap-1 py-4">
            {[...primary, { to: "/book", label: "Book" } as const, { to: "/contact", label: "Contact" } as const].map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                className="py-2 font-heading text-lg tracking-[-0.03em]"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </nav>
      ) : null}
    </header>
  );
}
