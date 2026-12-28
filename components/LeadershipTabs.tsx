"use client";
import { asset } from "@/lib/asset";
import { useState } from "react";
import Icon from "./Icon";
import { leaders } from "@/data/site";

/** Portrait, or a designed monogram placeholder until the photo is supplied. */
function Portrait({ photo, initials, name }: { photo?: string; initials: string; name: string }) {
  if (photo) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={asset(photo)} alt={name} className="absolute inset-0 h-full w-full object-cover" />;
  }
  return (
    <div className="absolute inset-0 bg-gradient-to-b from-oxblood to-oxblood-night" aria-hidden>
      <div className="hatch absolute inset-0" />
      <svg viewBox="0 0 200 260" className="absolute inset-x-0 bottom-0 w-full text-paper/[.07]" fill="currentColor">
        <circle cx="100" cy="98" r="44" />
        <path d="M18 260c4-58 40-92 82-92s78 34 82 92z" />
      </svg>
      <span className="absolute inset-x-0 top-[34%] -translate-y-1/2 text-center font-display text-6xl font-semibold tracking-tight text-gold-bright/90">
        {initials}
      </span>
      <span className="absolute inset-x-0 bottom-5 text-center text-[10px] font-bold uppercase tracking-[0.25em] text-paper/45">Photo coming soon</span>
    </div>
  );
}

export default function LeadershipTabs() {
  const [active, setActive] = useState(leaders[0].id);
  const l = leaders.find((x) => x.id === active)!;

  return (
    <div className="grid gap-8 lg:grid-cols-[300px_1fr] lg:gap-12">
      {/* Tab list */}
      <div role="tablist" aria-label="Leadership messages" aria-orientation="vertical" className="no-scrollbar -mx-5 flex gap-3 overflow-x-auto px-5 lg:mx-0 lg:flex-col lg:px-0">
        {leaders.map((x, i) => {
          const on = x.id === active;
          return (
            <button
              key={x.id}
              role="tab"
              id={`lead-tab-${x.id}`}
              aria-selected={on}
              aria-controls="lead-panel"
              onClick={() => setActive(x.id)}
              onKeyDown={(e) => {
                const d = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : e.key === "ArrowUp" || e.key === "ArrowLeft" ? -1 : 0;
                if (!d) return;
                e.preventDefault();
                const next = leaders[(i + d + leaders.length) % leaders.length];
                setActive(next.id);
                document.getElementById(`lead-tab-${next.id}`)?.focus();
              }}
              tabIndex={on ? 0 : -1}
              className={`group relative flex min-w-[240px] items-center gap-4 rounded-2xl border p-4 text-left transition-all duration-500 ease-[var(--ease-out-soft)] lg:min-w-0 ${
                on ? "border-oxblood bg-oxblood text-paper shadow-[0_20px_40px_-20px_rgb(74_12_28/.7)]" : "border-line bg-paper hover:border-gold"
              }`}
            >
              {x.photo ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={asset(x.photo)} alt="" className={`h-12 w-12 shrink-0 rounded-full object-cover object-top ring-2 transition-all ${on ? "ring-gold" : "ring-line"}`} />
              ) : (
                <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-full font-display text-lg font-bold transition-colors ${on ? "bg-gold text-oxblood-night" : "bg-ivory text-oxblood"}`}>
                  {x.initials}
                </span>
              )}
              <span className="min-w-0">
                <span className={`block text-[11px] font-bold uppercase tracking-[0.18em] ${on ? "text-gold-bright" : "text-gold-ink"}`}>{x.role}</span>
                <span className="mt-0.5 block font-display font-bold text-[1.05rem] leading-snug">{x.name}</span>
              </span>
              <Icon name="arrow" size={16} className={`ml-auto shrink-0 transition-all ${on ? "translate-x-0 opacity-100" : "-translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-60"}`} />
            </button>
          );
        })}
      </div>

      {/* Panel */}
      <article
        key={l.id}
        id="lead-panel"
        role="tabpanel"
        aria-labelledby={`lead-tab-${l.id}`}
        className="relative grid animate-[rise_.7s_var(--ease-out-soft)_both] gap-8 overflow-hidden rounded-[28px] border border-line bg-paper p-6 shadow-[0_40px_80px_-50px_rgb(42_7_17/.45)] md:grid-cols-[240px_1fr] md:p-10"
      >
        <Icon name="quote" size={200} strokeWidth={0.6} className="pointer-events-none absolute -bottom-12 -right-4 text-gold/10" />

        <div className="relative mx-auto w-full max-w-[240px] self-start">
          <div className="arch relative aspect-[4/5] overflow-hidden ring-1 ring-gold/40 ring-offset-[6px] ring-offset-paper">
            <Portrait photo={l.photo} initials={l.initials} name={l.name} />
          </div>
          <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-gold px-4 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.18em] text-oxblood-night shadow-lg">
            {l.role}
          </div>
        </div>

        <div className="relative">
          <p className="font-display text-[clamp(1.4rem,2.4vw,2rem)] font-bold italic leading-snug text-oxblood-deep">
            &ldquo;{l.pull}&rdquo;
          </p>
          <div className="rule-diamond my-6 max-w-[220px]"><span className="h-2 w-2 rotate-45 bg-gold" /></div>
          <div className="space-y-4 text-[15.5px] leading-relaxed text-ink-soft">
            {l.message.map((m, i) => <p key={i} className={i === 0 ? "dropcap" : ""}>{m}</p>)}
          </div>
          <div className="mt-8 flex flex-wrap items-end justify-between gap-4 border-t border-dashed border-line pt-6">
            <div>
              <p className="font-display font-bold text-2xl italic text-oxblood">{l.name}</p>
              {l.credentials && <p className="mt-1 text-sm font-semibold text-ink-soft">{l.credentials}</p>}
            </div>
            <a href="#leadership" className="group inline-flex items-center gap-2 text-sm font-bold text-oxblood">
              <span className="link-u">Read full message</span>
              <Icon name="arrow" size={16} className="transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </div>
      </article>
    </div>
  );
}
