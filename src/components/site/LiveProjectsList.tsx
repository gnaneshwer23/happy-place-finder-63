import { Link } from "@tanstack/react-router";
import { Badge } from "@/components/ui/badge";
import { liveProjects } from "@/data/live-projects";

/** Full live-URL list. Render on /projects only. */
export default function LiveProjectsList() {
  return (
    <ol>
      {liveProjects.map((item, i) => (
        <li key={item.href} className="border-b border-rule py-10 md:py-12">
          <div className="grid gap-6 md:grid-cols-[4.5rem_minmax(0,1.15fr)_minmax(0,1.1fr)] md:gap-10">
            <p className="font-heading text-[13px] tracking-[0.14em] text-gold">
              {String(i + 1).padStart(2, "0")}
            </p>
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <h2 className="t-h2">{item.title}</h2>
                <Badge
                  variant="outline"
                  className="rounded-none border-gold/50 font-heading text-[10px] font-medium uppercase tracking-[0.14em] text-foreground"
                >
                  {item.statusLabel}
                </Badge>
              </div>
              <p className="mt-2 text-[12px] uppercase tracking-[0.14em] text-muted-foreground">{item.kicker}</p>
              <p className="mt-4 max-w-[48ch] text-[15px] leading-[1.7] text-muted-foreground">{item.blurb}</p>
            </div>
            <div className="flex flex-col justify-between gap-4">
              <a
                href={item.href}
                target="_blank"
                rel="noreferrer"
                className="break-all text-[15px] underline underline-offset-4"
              >
                {item.href}
              </a>
              {item.slug ? (
                <p>
                  <Link
                    to="/work/$slug"
                    params={{ slug: item.slug }}
                    className="text-[13px] text-muted-foreground underline-offset-4 hover:underline"
                  >
                    Case study
                  </Link>
                </p>
              ) : (
                <p className="text-[13px] text-muted-foreground">No case study — live site only.</p>
              )}
            </div>
          </div>
        </li>
      ))}
    </ol>
  );
}
