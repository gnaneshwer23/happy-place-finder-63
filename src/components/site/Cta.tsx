import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const ctaClass =
  "cta rounded-[var(--radius)] shadow-none h-11 min-h-11 text-[13px] font-medium";

type Variant = "solid" | "outline" | "gold";

const variants: Record<Variant, string> = {
  solid: "bg-foreground text-background hover:bg-foreground/90 hover:text-background",
  outline:
    "border border-foreground bg-transparent text-foreground hover:bg-foreground hover:text-background",
  gold: "bg-gold text-navy hover:bg-gold/90 hover:text-navy",
};

type InternalProps = {
  href?: never;
  to: "/work" | "/projects" | "/book" | "/learn" | "/contact" | "/think" | "/frameworks" | "/about" | "/books";
  children: ReactNode;
  variant?: Variant;
  className?: string;
};

type ExternalProps = {
  to?: never;
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
};

export default function Cta({
  children,
  variant = "solid",
  className,
  ...props
}: InternalProps | ExternalProps) {
  const classes = cn(ctaClass, variants[variant], className);

  if ("href" in props && props.href) {
    const external = /^https?:/i.test(props.href);
    return (
      <Button asChild className={classes}>
        <a href={props.href} {...(external ? { target: "_blank", rel: "noreferrer" } : {})}>
          {children}
        </a>
      </Button>
    );
  }

  return (
    <Button asChild className={classes}>
      <Link to={(props as InternalProps).to}>{children}</Link>
    </Button>
  );
}
