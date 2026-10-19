import { Link } from "@tanstack/react-router";
import { site } from "@/data/site";
import { primaryNav, buildCta } from "@/data/nav";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-rule bg-background/88 backdrop-blur-md">
      <div className="wrap flex h-[4.25rem] items-center justify-between gap-4">
        <Link to="/" className="min-w-0 font-heading text-[15px] font-medium tracking-[-0.03em]">
          <span className="truncate">{site.navName}</span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex xl:gap-2">
          {primaryNav.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="relative inline-flex h-11 items-center px-2.5 text-[13px] tracking-[-0.01em] text-muted-foreground transition-colors hover:text-foreground after:absolute after:inset-x-2.5 after:bottom-2 after:h-px after:origin-left after:scale-x-0 after:bg-gold-ink after:transition-transform after:duration-200 hover:after:scale-x-100"
              activeProps={{ className: "text-foreground after:scale-x-100" }}
            >
              {item.label}
            </Link>
          ))}
          <Button
            asChild
            className="cta ml-2 h-11 rounded-[var(--radius)] bg-gold px-4 text-[12px] text-navy shadow-none hover:bg-gold/90 hover:text-navy"
          >
            <Link to={buildCta.to}>{buildCta.label}</Link>
          </Button>
        </nav>

        <Sheet>
          <SheetTrigger asChild>
            <Button
              variant="ghost"
              className="h-11 min-w-11 rounded-[var(--radius)] px-3 text-[12px] uppercase tracking-[0.16em] lg:hidden"
              aria-label="Open menu"
            >
              Menu
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-full max-w-xs rounded-none border-rule bg-background p-0">
            <SheetHeader className="border-b border-rule px-6 py-5 text-left">
              <SheetTitle className="font-heading text-base font-medium tracking-[-0.03em]">
                {site.navName}
              </SheetTitle>
            </SheetHeader>
            <nav className="flex flex-col px-6 py-4">
              {primaryNav.map((item) => (
                <SheetClose asChild key={item.to}>
                  <Link
                    to={item.to}
                    className="flex min-h-11 items-center border-b border-rule text-lg tracking-[-0.02em]"
                    activeProps={{ className: "text-foreground" }}
                  >
                    {item.label}
                  </Link>
                </SheetClose>
              ))}
              <SheetClose asChild>
                <Link
                  to="/contact"
                  className="flex min-h-11 items-center border-b border-rule text-lg tracking-[-0.02em] text-muted-foreground"
                >
                  Contact
                </Link>
              </SheetClose>
              <SheetClose asChild>
                <Link
                  to={buildCta.to}
                  className="mt-6 inline-flex h-11 min-h-11 items-center justify-center rounded-[var(--radius)] bg-gold px-4 text-[12px] font-medium uppercase tracking-[0.12em] text-navy"
                >
                  {buildCta.label}
                </Link>
              </SheetClose>
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
