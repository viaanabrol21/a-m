"use client";
import { useState } from "react";
import Icon from "./Icon";
import { notices, events } from "@/data/site";

const tabs = [
  { id: "notices", label: "Notices", count: notices.length },
  { id: "events", label: "Events", count: events.length },
] as const;

export default function NoticeBoard() {
  const [tab, setTab] = useState<(typeof tabs)[number]["id"]>("notices");

  return (
    <div className="flex h-full flex-col rounded-[28px] border border-line bg-paper p-6 md:p-8">
      <div className="flex items-center justify-between gap-4">
        <h3 className="font-display text-2xl font-bold">Notice board</h3>
        <div role="tablist" aria-label="Notice board" className="flex rounded-full bg-ivory p-1">
          {tabs.map((t) => (
            <button
              key={t.id}
              role="tab"
              id={`nb-tab-${t.id}`}
              aria-selected={tab === t.id}
              aria-controls="nb-panel"
              onClick={() => setTab(t.id)}
              className={`rounded-full px-4 py-1.5 text-sm font-bold transition-all duration-300 ${tab === t.id ? "bg-oxblood text-paper shadow" : "text-ink-soft hover:text-oxblood"}`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <ul key={tab} id="nb-panel" role="tabpanel" aria-labelledby={`nb-tab-${tab}`} className="mt-6 flex-1 divide-y divide-line">
        {(tab === "notices" ? notices : events).map((n, i) => (
          <li key={n.title} style={{ animationDelay: `${i * 60}ms` }} className="animate-[rise_.6s_var(--ease-out-soft)_both]">
            <a href="#notices" className="group flex items-center gap-4 py-3.5">
              <span className="grid w-14 shrink-0 overflow-hidden rounded-xl border border-line text-center transition-colors group-hover:border-oxblood">
                <span className="bg-oxblood py-0.5 text-[10px] font-bold uppercase tracking-wider text-gold-bright">{n.month}</span>
                <span className="py-1 font-display text-xl font-bold leading-tight text-oxblood-deep">{n.day}</span>
              </span>
              <span className="min-w-0 flex-1">
                <span className="flex items-center gap-2">
                  {"tag" in n && <span className="text-[10.5px] font-extrabold uppercase tracking-[0.14em] text-gold-ink">{n.tag}</span>}
                  {"isNew" in n && n.isNew && <span className="rounded-full bg-oxblood px-2 py-px text-[9.5px] font-extrabold uppercase tracking-wider text-paper">New</span>}
                </span>
                <span className="mt-0.5 block text-[15px] font-semibold leading-snug transition-colors group-hover:text-oxblood">{n.title}</span>
                {"place" in n && (
                  <span className="mt-1 flex flex-wrap gap-x-3 text-xs text-ink-soft">
                    <span className="flex items-center gap-1"><Icon name="pin" size={12} />{n.place}</span>
                    <span className="flex items-center gap-1"><Icon name="clock" size={12} />{n.time}</span>
                  </span>
                )}
              </span>
              <Icon name="arrow" size={16} className="shrink-0 text-gold transition-transform group-hover:translate-x-1" />
            </a>
          </li>
        ))}
      </ul>

      <a href="#notices" className="group mt-4 inline-flex items-center gap-2 self-start text-sm font-bold text-oxblood">
        <span className="link-u">View all {tab}</span>
        <Icon name="arrow" size={16} className="transition-transform group-hover:translate-x-1" />
      </a>
    </div>
  );
}
