import { asset } from "@/lib/asset";
import { site } from "@/data/site";

/**
 * The institute's crest, cut from the banner on amimt.org.in
 * (public/brand/crest.png, ~146 × 157 px). Ask the institute for the
 * original high-resolution / vector logo and drop it in the same path.
 */
export function Crest({ size = 60, className = "" }: { size?: number; className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={asset("/brand/crest.png")}
      alt=""
      width={size}
      height={Math.round(size * 157 / 146)}
      className={`shrink-0 drop-shadow-[0_4px_10px_rgb(42_7_17/.25)] ${className}`}
    />
  );
}

/**
 * Wordmark follows the institute's existing identity — a large "A&M"
 * beside the full name in capitals — set in the site's serif.
 */
export default function Logo({ light = false, compact = false }: { light?: boolean; compact?: boolean }) {
  const ink = light ? "text-paper" : "text-oxblood-deep";
  const sub = light ? "text-gold-bright" : "text-gold-ink";

  if (compact) {
    return (
      <span className="flex items-center gap-2.5">
        <Crest size={38} />
        <span className="leading-none">
          <span className={`block font-display text-[1.35rem] font-bold tracking-tight ${ink}`}>A&amp;M Institute</span>
          <span className={`mt-1 block text-[9.5px] font-bold uppercase tracking-[0.2em] ${sub}`}>{site.city} · Estd. {site.established}</span>
        </span>
      </span>
    );
  }

  return (
    <span className="flex items-center gap-3 sm:gap-4">
      <Crest size={62} className="max-sm:h-auto max-sm:w-12" />
      <span className="flex items-center gap-3 sm:gap-4">
        <span className={`font-display text-[clamp(2.3rem,4.4vw,3.4rem)] font-bold leading-none tracking-[-0.02em] ${ink}`}>A&amp;M</span>
        <span className={`h-10 w-px ${light ? "bg-paper/25" : "bg-gold/50"} max-sm:hidden`} />
        <span className="leading-[1.15]">
          <span className={`block font-display text-[clamp(0.82rem,1.25vw,1.12rem)] font-bold uppercase tracking-[0.06em] ${ink}`}>
            Institute of Management
            <br />&amp; Technology, {site.city}
          </span>
          <span className={`mt-1.5 hidden font-display text-[0.95rem] italic sm:block ${sub}`}>
            &hellip;{site.motto}
          </span>
        </span>
      </span>
    </span>
  );
}
