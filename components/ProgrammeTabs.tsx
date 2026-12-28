"use client";
import { useState } from "react";
import Icon from "./Icon";
import { streams, whatsappLink } from "@/data/site";

export default function ProgrammeTabs() {
  const [active, setActive] = useState(streams[0].id);
  const stream = streams.find((s) => s.id === active)!;

  return (
    <div>
      <div role="tablist" aria-label="Departments" className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 pb-1">
        {streams.map((s) => {
          const on = s.id === active;
          return (
            <button
              key={s.id}
              role="tab"
              id={`tab-${s.id}`}
              aria-selected={on}
              aria-controls={`panel-${s.id}`}
              onClick={() => setActive(s.id)}
              className={`group flex shrink-0 items-center gap-2.5 rounded-full border py-2 pl-2 pr-5 text-sm font-bold transition-all duration-300 ${
                on ? "border-oxblood bg-oxblood text-paper shadow-[0_12px_24px_-12px_rgb(74_12_28/.8)]" : "border-line bg-paper text-ink-soft hover:border-gold hover:text-ink"
              }`}
            >
              <span className={`grid h-8 w-8 place-items-center rounded-full transition-colors ${on ? "bg-gold text-oxblood-night" : "bg-ivory text-oxblood"}`}>
                <Icon name={s.icon} size={16} />
              </span>
              {s.label}
              <span className={`rounded-full px-2 py-0.5 text-[11px] ${on ? "bg-paper/15" : "bg-ivory"}`}>{s.programmes.length}</span>
            </button>
          );
        })}
      </div>

      <div key={active} id={`panel-${active}`} role="tabpanel" aria-labelledby={`tab-${active}`} className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {stream.programmes.map((p, i) => (
          <article
            key={p.code}
            style={{ animationDelay: `${i * 80}ms` }}
            className="group relative flex animate-[rise_.7s_var(--ease-out-soft)_both] flex-col overflow-hidden rounded-[24px] border border-line bg-paper p-6 transition-all duration-500 ease-[var(--ease-out-soft)] hover:-translate-y-1.5 hover:border-gold hover:shadow-[0_30px_60px_-30px_rgb(42_7_17/.4)]"
          >
            <span className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-oxblood to-gold transition-transform duration-500 group-hover:scale-x-100" />
            <div className="flex items-start justify-between gap-3">
              <span className="font-display text-[1.9rem] font-bold leading-none text-oxblood">{p.code}</span>
              <span className="flex gap-1.5">
                {p.isNew && <span className="rounded-full bg-gold px-2.5 py-1 text-[10.5px] font-extrabold uppercase tracking-wider text-oxblood-night">New</span>}
                <span className="rounded-full border border-line px-2.5 py-1 text-[10.5px] font-extrabold uppercase tracking-wider text-ink-soft">{p.level}</span>
              </span>
            </div>
            <h3 className="mt-4 text-[15px] font-bold leading-snug">{p.name}</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">{p.blurb}</p>
            <dl className="mt-5 grid grid-cols-2 gap-3 border-t border-dashed border-line pt-4 text-sm">
              <div><dt className="text-xs text-ink-soft">Duration</dt><dd className="font-bold">{p.years} years</dd></div>
              <div><dt className="text-xs text-ink-soft">Intake</dt><dd className="font-bold">{p.seats ? `${p.seats} seats` : "Ask us"}</dd></div>
              <div className="col-span-2"><dt className="text-xs text-ink-soft">Eligibility</dt><dd className="font-semibold">{p.eligibility}</dd></div>
            </dl>
            <a
              href={whatsappLink(`Hello AMIMT, I'd like details about the ${p.code} programme.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-bold text-oxblood"
            >
              <span className="link-u">Course details</span>
              <Icon name="arrow" size={16} className="transition-transform duration-300 group-hover:translate-x-1.5" />
            </a>
          </article>
        ))}

        {/* Fill short rows with a counsellor card instead of empty space */}
        {stream.programmes.length < 4 && (
          <aside
            style={{ animationDelay: `${stream.programmes.length * 80}ms` }}
            className={`hatch relative flex animate-[rise_.7s_var(--ease-out-soft)_both] flex-col justify-between overflow-hidden rounded-[24px] bg-oxblood p-7 text-paper ${
              stream.programmes.length === 1 ? "lg:col-span-3" : stream.programmes.length === 2 ? "lg:col-span-2" : ""
            } ${stream.programmes.length % 2 === 1 ? "sm:col-span-1" : "sm:col-span-2"} lg:min-h-[340px]`}
          >
            <Icon name="cap" size={180} strokeWidth={0.6} className="pointer-events-none absolute -bottom-8 -right-6 text-gold/15" />
            <div className="relative">
              <p className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-gold-bright">Not sure yet?</p>
              <h3 className="mt-3 max-w-sm font-display text-[1.75rem] font-bold leading-tight">
                Talk to a counsellor about {stream.label.toLowerCase()} careers.
              </h3>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-paper/70">
                Get honest advice on eligibility, fees, scholarships and what each course leads to.
              </p>
            </div>
            <a
              href={whatsappLink(`Hello AMIMT, I need guidance choosing a ${stream.label} programme.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative mt-6 inline-flex items-center gap-2 self-start rounded-full bg-gold px-5 py-3 text-sm font-bold text-oxblood-night transition-all hover:-translate-y-0.5 hover:bg-gold-bright"
            >
              Get free guidance <Icon name="arrow" size={16} strokeWidth={2.4} className="transition-transform group-hover:translate-x-1" />
            </a>
          </aside>
        )}
      </div>
    </div>
  );
}
