import { useEffect, useRef, useState, type CSSProperties, type ElementType, type ReactNode } from "react";

/**
 * Scroll-reveal wrapper. Renders visible-by-default markup on the server and
 * only applies the hidden/animated state after hydration, so SSR content and
 * no-JS visitors are never left with an invisible page.
 *
 * Motion is skipped entirely when the visitor prefers reduced motion — both in
 * CSS (see styles.css) and here, so no transition is ever armed.
 */
export default function Reveal({
  children,
  as: Tag = "div",
  index,
  delay,
  step = 55,
  className = "",
}: {
  children: ReactNode;
  as?: ElementType;
  /** Position in a list — used to compute a staggered delay. */
  index?: number;
  /** Explicit delay in ms; overrides the index-based stagger. */
  delay?: number;
  /** Stagger step in ms between consecutive items. */
  step?: number;
  className?: string;
}) {
  const ref = useRef<HTMLElement | null>(null);
  const [armed, setArmed] = useState(false);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const reduced =
      typeof window !== "undefined" &&
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduced || typeof IntersectionObserver === "undefined") {
      setShown(true);
      return;
    }

    setArmed(true);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setShown(true);
            observer.disconnect();
          }
        }
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.08 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const state = !armed || shown ? "reveal-in" : "";
  // Cap the stagger so long lists never leave the last rows waiting.
  const computed = delay ?? (index != null ? Math.min(index, 6) * step : 0);
  const style = computed ? ({ "--reveal-delay": `${computed}ms` } as CSSProperties) : undefined;

  return (
    <Tag ref={ref} style={style} className={`reveal ${state} ${className}`.trim()}>
      {children}
    </Tag>
  );
}
