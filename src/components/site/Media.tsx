import { useCallback, useState } from "react";
import type { WorkMedia } from "@/data/work";

/**
 * Responsive, cropped image frame with skeleton + blur-up placeholder and a
 * fade-in once the image has loaded.
 *
 * - `ratio` crops via aspect-ratio + object-fit, so mobile never downloads a
 *   tall desktop crop only to letterbox it.
 * - `sizes` tells the browser the real rendered width per breakpoint.
 * - `priority` marks the LCP candidate (eager + high fetch priority); every
 *   other image is lazy with async decoding.
 */
export default function Media({
  media,
  ratio = "16 / 10",
  sizes = "(max-width: 767px) 100vw, 40vw",
  priority = false,
  className = "",
}: {
  media: WorkMedia;
  ratio?: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
}) {
  const [loaded, setLoaded] = useState(false);

  // Cached images can finish loading before React attaches onLoad; the ref
  // callback catches `complete` so the skeleton never gets stuck.
  const imgRef = useCallback((node: HTMLImageElement | null) => {
    if (node?.complete && node.naturalWidth > 0) setLoaded(true);
  }, []);

  return (
    <span className={`media-frame block ${className}`.trim()} style={{ aspectRatio: ratio }}>
      <span aria-hidden className="media-skeleton" style={{ opacity: loaded ? 0 : 1 }} />
      {media.blur ? (
        <span
          aria-hidden
          className="media-blur"
          style={{ backgroundImage: `url(${media.blur})`, opacity: loaded ? 0 : 1 }}
        />
      ) : null}
      <img
        ref={imgRef}
        src={media.src}
        srcSet={media.srcSet}
        sizes={sizes}
        alt={media.alt}
        width={media.width}
        height={media.height}
        loading={priority ? "eager" : "lazy"}
        decoding={priority ? "sync" : "async"}
        fetchPriority={priority ? "high" : "auto"}
        onLoad={() => setLoaded(true)}
        className="media-img relative"
        style={{ opacity: loaded ? 1 : 0 }}
      />
    </span>
  );
}
