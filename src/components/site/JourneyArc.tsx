import { journey } from "@/data/site";

/** Five-beat career arc as a systems diagram — brief labels only. */
export default function JourneyArc() {
  return (
    <ol className="grid gap-0 sm:grid-cols-5">
      {journey.map((beat, i) => (
        <li
          key={beat.id}
          className="relative border-t border-rule py-7 sm:border-t-0 sm:border-l sm:px-5 sm:py-0 first:sm:border-l-0 first:sm:pl-0"
        >
          <span className="absolute left-0 top-7 hidden h-px w-5 -translate-x-full bg-gold sm:block sm:first:hidden" aria-hidden />
          <p className="font-heading text-[11px] uppercase tracking-[0.18em] text-gold">
            {String(i + 1).padStart(2, "0")}
          </p>
          <h3 className="mt-2 font-heading text-lg font-medium tracking-[-0.03em]">{beat.label}</h3>
          <p className="mt-2 max-w-[22ch] text-[14px] leading-[1.6] text-muted-foreground">{beat.detail}</p>
        </li>
      ))}
    </ol>
  );
}
