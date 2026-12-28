"use client";
import { asset } from "@/lib/asset";
import { useEffect, useRef, useState } from "react";

type Props = { src: string; alt: string; className?: string; tone?: string; eager?: boolean; caption?: boolean };

/**
 * Image with a designed fallback: if the photo can't load, a tinted pattern
 * with the caption shows instead, so the layout never looks broken.
 */
export default function Photo({ src, alt, className = "", tone = "from-oxblood to-gold", eager, caption = true }: Props) {
  const [failed, setFailed] = useState(false);
  const img = useRef<HTMLImageElement>(null);
  // Catch images that failed before React hydrated (onError would miss them).
  useEffect(() => {
    const el = img.current;
    if (el && el.complete && el.naturalWidth === 0) setFailed(true);
  }, []);
  return (
    <div className={`relative overflow-hidden bg-gradient-to-br ${tone} ${className}`}>
      <svg aria-hidden className="absolute inset-0 h-full w-full opacity-25" preserveAspectRatio="none">
        <defs>
          <pattern id="dots" width="18" height="18" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1.6" fill="#fff" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#dots)" />
      </svg>
      {failed ? (caption &&
        <span className="absolute inset-x-0 bottom-4 text-center font-display font-semibold text-lg italic text-white/90">{alt}</span>
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          ref={img}
          src={asset(src)}
          alt={alt}
          loading={eager ? "eager" : "lazy"}
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="absolute inset-0 h-full w-full object-cover text-transparent transition-transform duration-[1.2s] ease-[var(--ease-out-soft)] group-hover:scale-[1.06]"
        />
      )}
    </div>
  );
}
