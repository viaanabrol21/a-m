"use client";
import { asset } from "@/lib/asset";
import { useCallback, useEffect, useRef, useState } from "react";
import Logo, { Crest } from "./Logo";
import Icon from "./Icon";
import { mainNav, notices, site, tel, whatsappLink, downloads, type NavItem } from "@/data/site";

const NAV_H = 84; // keep in sync with --nav-h in globals.css

/* ---------------- Mega-menu panel ---------------- */
function MegaPanel({ item, open, onNavigate }: { item: NavItem; open: boolean; onNavigate: () => void }) {
  const f = item.featured;
  return (
    <div
      id={`mega-${item.label}`}
      role="region"
      aria-label={`${item.label} menu`}
      className={`absolute inset-x-0 top-full z-50 px-4 pt-3 transition-all duration-400 ease-[var(--ease-out-soft)] ${
        open ? "visible translate-y-0 opacity-100" : "pointer-events-none invisible -translate-y-3 opacity-0"
      }`}
    >
      <div className="mx-auto grid max-w-[1240px] overflow-hidden rounded-[26px] border border-paper/10 bg-paper text-ink shadow-[0_40px_90px_-30px_rgb(42_7_17/.6)] lg:grid-cols-[1fr_340px]">
        <div className="grid gap-8 p-8 sm:grid-cols-2">
          {item.groups!.map((g, gi) => (
            <div key={g.title} className={open ? "animate-[rise_.5s_var(--ease-out-soft)_both]" : ""} style={{ animationDelay: `${60 + gi * 70}ms` }}>
              <p className="mb-3 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-gold-ink">
                <span className="h-1.5 w-1.5 rotate-45 bg-gold" />
                {g.title}
              </p>
              <ul className="space-y-0.5">
                {g.links.map((l) => (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      onClick={onNavigate}
                      tabIndex={open ? 0 : -1}
                      className="group/l flex items-center gap-3.5 rounded-2xl p-2.5 transition-colors hover:bg-ivory"
                    >
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-line bg-paper text-oxblood transition-all duration-300 group-hover/l:-rotate-6 group-hover/l:border-oxblood group-hover/l:bg-oxblood group-hover/l:text-gold-bright">
                        <Icon name={l.icon ?? "arrow"} size={18} />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="flex items-center gap-2 text-[14.5px] font-semibold text-ink group-hover/l:text-oxblood">
                          {l.label}
                          {l.badge && <span className="rounded-full bg-gold px-2 py-px text-[9.5px] font-bold uppercase tracking-wider text-oxblood-night">{l.badge}</span>}
                        </span>
                        {l.desc && <span className="block truncate text-[12.5px] text-ink-soft">{l.desc}</span>}
                      </span>
                      <Icon name="arrow" size={15} className="-translate-x-2 text-gold opacity-0 transition-all group-hover/l:translate-x-0 group-hover/l:opacity-100" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Featured column */}
        {f?.kind === "image" && (
          <a href={f.href} onClick={onNavigate} tabIndex={open ? 0 : -1} className="group/f relative hidden min-h-[300px] overflow-hidden bg-oxblood-night text-paper lg:block">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={asset(f.img)} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-80 transition-transform duration-[1.2s] ease-[var(--ease-out-soft)] group-hover/f:scale-105" />
            <span className="absolute inset-0 bg-gradient-to-t from-oxblood-night via-oxblood-night/50 to-transparent" />
            <span className="absolute inset-x-0 bottom-0 p-7">
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-gold-bright">{f.eyebrow}</span>
              <span className="mt-2 block font-display text-[1.6rem] font-semibold leading-tight">{f.title}</span>
              <span className="mt-1.5 block text-sm text-paper/75">{f.text}</span>
              <span className="mt-4 inline-flex items-center gap-2 rounded-full bg-gold px-4 py-2 text-sm font-semibold text-oxblood-night transition-colors group-hover/f:bg-gold-bright">
                {f.cta} <Icon name="arrow" size={15} strokeWidth={2.2} className="transition-transform group-hover/f:translate-x-1" />
              </span>
            </span>
          </a>
        )}
        {f?.kind === "notices" && (
          <div className="hatch hidden flex-col bg-oxblood p-7 text-paper lg:flex">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-gold-bright">Latest notices</p>
            <ul className="mt-4 flex-1 divide-y divide-paper/10">
              {notices.slice(0, 3).map((n) => (
                <li key={n.title}>
                  <a href="#notices" onClick={onNavigate} tabIndex={open ? 0 : -1} className="flex gap-3 py-3 hover:text-gold-bright">
                    <span className="w-11 shrink-0 text-center leading-tight">
                      <span className="block font-display text-xl font-semibold text-gold-bright">{n.day}</span>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-paper/60">{n.month}</span>
                    </span>
                    <span className="text-sm font-medium leading-snug">{n.title}</span>
                  </a>
                </li>
              ))}
            </ul>
            <a href="#notices" onClick={onNavigate} tabIndex={open ? 0 : -1} className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-gold-bright">
              Notice board <Icon name="arrow" size={15} />
            </a>
          </div>
        )}
      </div>
    </div>
  );
}

/* ---------------- Header ---------------- */
export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [drawer, setDrawer] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [openAcc, setOpenAcc] = useState<string | null>(null);
  const [active, setActive] = useState<string | null>(null);
  const [hover, setHover] = useState<{ left: number; width: number } | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const progress = useRef<HTMLSpanElement>(null);
  const headerRef = useRef<HTMLElement>(null);

  // Scroll state + progress bar (rAF-throttled)
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const y = window.scrollY;
      setScrolled(y > 48);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (progress.current) progress.current.style.transform = `scaleX(${max > 0 ? Math.min(y / max, 1) : 0})`;
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); cancelAnimationFrame(raf); };
  }, []);

  // Scroll-spy: highlight the nav item for the section in view
  useEffect(() => {
    const map = new Map<string, string>();
    mainNav.forEach((n) => n.sections.forEach((id) => map.set(id, n.label)));
    const els = [...map.keys()].map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (visible) setActive(map.get(visible.target.id) ?? null);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    const onTop = () => { if (window.scrollY < 300) setActive(null); };
    window.addEventListener("scroll", onTop, { passive: true });
    return () => { io.disconnect(); window.removeEventListener("scroll", onTop); };
  }, []);

  // Escape closes menus; lock body scroll for the drawer
  useEffect(() => {
    document.body.style.overflow = drawer ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setDrawer(false);
      setOpenMenu(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [drawer]);

  // Click outside closes a mega menu opened by click/keyboard
  useEffect(() => {
    if (!openMenu) return;
    const onDown = (e: MouseEvent) => { if (!headerRef.current?.contains(e.target as Node)) setOpenMenu(null); };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [openMenu]);

  const enter = useCallback((label: string) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpenMenu(label);
  }, []);
  const leave = useCallback(() => {
    closeTimer.current = setTimeout(() => setOpenMenu(null), 160);
  }, []);
  const moveHover = (el: HTMLElement) => setHover({ left: el.offsetLeft, width: el.offsetWidth });

  return (
    <>
      {/* ---------- Utility bar ---------- */}
      <div className="relative z-[51] bg-oxblood-night text-[12.5px] text-paper/80">
        <div className="mx-auto flex max-w-[1320px] items-center justify-between gap-6 px-5 py-2">
          <p className="flex items-center gap-2">
            <Icon name="pin" size={14} className="text-gold-bright" />
            <span>{site.city}<span className="hidden sm:inline">, Punjab, India</span></span>
            <span className="mx-2 hidden h-3 w-px bg-paper/20 md:inline-block" />
            <span className="hidden md:inline"><Icon name="clock" size={14} className="mr-1.5 inline text-gold-bright" />{site.officeHours}</span>
          </p>
          <div className="flex items-center gap-5">
            <span className="hidden items-center gap-1 lg:flex">
              <Icon name="phone" size={14} className="mr-1 text-gold-bright" />
              {site.phones.map((p, i) => (
                <span key={p}>
                  <a href={tel(p)} className="link-u hover:text-paper">{p}</a>
                  {i < site.phones.length - 1 && ","}
                </span>
              ))}
            </span>
            <a href={`mailto:${site.email}`} className="hidden items-center gap-2 hover:text-paper xl:flex">
              <Icon name="mail" size={14} className="text-gold-bright" />
              <span className="link-u">{site.email}</span>
            </a>
            <a href={downloads[0].href} className="flex items-center gap-2 font-semibold text-gold-bright hover:text-paper">
              <Icon name="download" size={14} />
              <span className="link-u whitespace-nowrap"><span className="hidden sm:inline">Download </span>Admission Form</span>
            </a>
          </div>
        </div>
      </div>

      {/* ---------- Main bar: transparent over the hero, floating glass pill on scroll ---------- */}
      <header ref={headerRef} className="sticky top-0 z-50" style={{ height: NAV_H }}>
        <div
          className={`relative mx-auto flex items-center justify-between transition-all duration-500 ease-[var(--ease-out-soft)] ${
            scrolled
              ? "mt-2.5 h-[64px] max-w-[1240px] rounded-full border border-gold/25 bg-oxblood-night/80 px-3 shadow-[0_20px_50px_-15px_rgb(20_3_8/.7)] backdrop-blur-xl backdrop-saturate-150 max-[1260px]:mx-3 lg:pl-4 lg:pr-2"
              : "h-[84px] max-w-[1320px] border border-transparent px-5"
          }`}
        >
          {/* Brand */}
          <a href="#top" aria-label={`${site.name} — home`} className="flex shrink-0 items-center gap-3 text-paper">
            <Crest size={scrolled ? 40 : 52} className="transition-all duration-500" />
            <span className="leading-none">
              <span className={`block font-display font-bold tracking-tight transition-all duration-500 ${scrolled ? "text-[1.35rem]" : "text-[1.7rem]"}`}>A&amp;M</span>
              <span className={`mt-1 block text-[9.5px] font-semibold uppercase tracking-[0.18em] text-gold-bright transition-all duration-500 ${scrolled ? "hidden" : "max-sm:hidden"}`}>
                Institute of Mgmt. &amp; Tech.
              </span>
            </span>
          </a>

          {/* Desktop menu */}
          <nav aria-label="Main" className="hidden lg:block">
            <ul className="relative flex items-center" onMouseLeave={() => setHover(null)}>
              {/* sliding hover highlight */}
              <span
                aria-hidden
                className={`pointer-events-none absolute top-1/2 h-10 -translate-y-1/2 rounded-full bg-paper/10 ring-1 ring-paper/10 transition-all duration-300 ease-[var(--ease-out-soft)] ${hover ? "opacity-100" : "opacity-0"}`}
                style={{ left: hover?.left ?? 0, width: hover?.width ?? 0 }}
              />
              {mainNav.map((item) => {
                const has = !!item.groups;
                const isOpen = openMenu === item.label;
                const isActive = active === item.label;
                const cls = `relative z-10 flex items-center gap-1 whitespace-nowrap rounded-full px-3 py-2.5 text-[14px] font-medium transition-colors xl:px-4 xl:text-[14.5px] ${
                  isOpen || isActive ? "text-gold-bright" : "text-paper/90 hover:text-paper"
                }`;
                const dot = (
                  <span className={`absolute bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-gold-bright transition-all duration-300 ${isActive ? "scale-100 opacity-100" : "scale-0 opacity-0"}`} />
                );
                return (
                  <li
                    key={item.label}
                    onMouseEnter={(e) => { moveHover(e.currentTarget); if (has) enter(item.label); else setOpenMenu(null); }}
                    onMouseLeave={() => has && leave()}
                  >
                    {has ? (
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={`mega-${item.label}`}
                        onClick={() => setOpenMenu(isOpen ? null : item.label)}
                        onFocus={(e) => moveHover(e.currentTarget.parentElement as HTMLElement)}
                        className={cls}
                      >
                        {item.label}
                        <Icon name="chevron" size={14} strokeWidth={2.4} className={`transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} />
                        {dot}
                      </button>
                    ) : (
                      <a href={item.href} className={cls} onFocus={(e) => moveHover(e.currentTarget.parentElement as HTMLElement)}>
                        {item.label}
                        {dot}
                      </a>
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <a
              href={tel(site.phones[0])}
              aria-label={`Call ${site.phones[0]}`}
              className={`hidden h-11 w-11 place-items-center rounded-full border border-paper/20 text-paper transition-colors hover:border-gold-bright hover:text-gold-bright sm:grid ${scrolled ? "lg:hidden xl:grid" : ""}`}
            >
              <Icon name="phone" size={17} />
            </a>
            <a
              href="#enquiry"
              className="group relative inline-flex items-center gap-2 overflow-hidden whitespace-nowrap rounded-full bg-gold px-5 py-3 text-sm font-semibold text-oxblood-night shadow-[inset_0_-3px_0_rgb(0_0_0/.15)] transition-colors hover:bg-gold-bright"
            >
              <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/45 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
              <span className="relative">Apply<span className="hidden sm:inline"> Now</span></span>
              <Icon name="arrow" size={16} strokeWidth={2.4} className="relative transition-transform group-hover:translate-x-1" />
            </a>
            <button
              type="button"
              aria-label="Open menu"
              aria-expanded={drawer}
              aria-controls="mobile-menu"
              onClick={() => setDrawer(true)}
              className="grid h-11 w-11 place-items-center rounded-full border border-paper/25 text-paper lg:hidden"
            >
              <Icon name="menu" size={20} strokeWidth={2.2} />
            </button>
          </div>

          {/* Scroll progress (visible once floating) */}
          <span
            aria-hidden
            className={`pointer-events-none absolute bottom-0 left-6 right-6 h-[2px] overflow-hidden rounded-full transition-opacity duration-500 ${scrolled ? "opacity-100" : "opacity-0"}`}
          >
            <span ref={progress} className="block h-full origin-left bg-gradient-to-r from-gold via-gold-bright to-gold" style={{ transform: "scaleX(0)" }} />
          </span>

          {/* Mega panels */}
          <div className="hidden lg:block" onMouseEnter={() => openMenu && enter(openMenu)} onMouseLeave={leave}>
            {mainNav.filter((n) => n.groups).map((item) => (
              <MegaPanel key={item.label} item={item} open={openMenu === item.label} onNavigate={() => setOpenMenu(null)} />
            ))}
          </div>
        </div>
      </header>

      {/* Dim the page behind an open mega menu */}
      <div
        aria-hidden
        className={`fixed inset-0 z-40 bg-oxblood-night/35 backdrop-blur-[2px] transition-opacity duration-300 max-lg:hidden ${openMenu ? "opacity-100" : "pointer-events-none opacity-0"}`}
      />

      {/* ---------- Mobile drawer ---------- */}
      <div id="mobile-menu" className={`fixed inset-0 z-[80] lg:hidden ${drawer ? "pointer-events-auto" : "pointer-events-none"}`} aria-hidden={!drawer}>
        <div onClick={() => setDrawer(false)} className={`absolute inset-0 bg-oxblood-night/60 backdrop-blur-sm transition-opacity duration-300 ${drawer ? "opacity-100" : "opacity-0"}`} />
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className={`absolute right-0 top-0 flex h-full w-[88%] max-w-sm flex-col overflow-y-auto bg-paper transition-transform duration-500 ease-[var(--ease-out-soft)] ${drawer ? "translate-x-0" : "translate-x-full"}`}
        >
          <div className="flex items-center justify-between border-b border-line p-5">
            <Logo compact />
            <button type="button" aria-label="Close menu" onClick={() => setDrawer(false)} tabIndex={drawer ? 0 : -1} className="grid h-11 w-11 place-items-center rounded-full border border-line">
              <Icon name="close" size={18} strokeWidth={2.2} />
            </button>
          </div>
          <ul className="px-5 py-3">
            {mainNav.map((item) => {
              const acc = openAcc === item.label;
              return (
                <li key={item.label} className="border-b border-line">
                  {item.groups ? (
                    <>
                      <button
                        type="button"
                        aria-expanded={acc}
                        tabIndex={drawer ? 0 : -1}
                        onClick={() => setOpenAcc(acc ? null : item.label)}
                        className="flex w-full items-center justify-between py-4 text-left font-display text-xl font-semibold"
                      >
                        {item.label}
                        <Icon name="plus" size={18} className={`text-oxblood transition-transform duration-300 ${acc ? "rotate-45" : ""}`} />
                      </button>
                      <div className={`grid transition-[grid-template-rows] duration-400 ease-[var(--ease-out-soft)] ${acc ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                        <div className="overflow-hidden">
                          {item.groups.map((g) => (
                            <div key={g.title} className="pb-3">
                              <p className="pb-1 text-[10.5px] font-bold uppercase tracking-[0.18em] text-gold-ink">{g.title}</p>
                              {g.links.map((l) => (
                                <a key={l.label} href={l.href} onClick={() => setDrawer(false)} tabIndex={drawer && acc ? 0 : -1} className="flex items-center gap-3 py-2 text-[15px] text-ink-soft hover:text-oxblood">
                                  <Icon name={l.icon ?? "arrow"} size={16} className="text-oxblood" />
                                  {l.label}
                                  {l.badge && <span className="rounded-full bg-gold px-2 py-px text-[9.5px] font-bold uppercase text-oxblood-night">{l.badge}</span>}
                                </a>
                              ))}
                            </div>
                          ))}
                        </div>
                      </div>
                    </>
                  ) : (
                    <a href={item.href} onClick={() => setDrawer(false)} tabIndex={drawer ? 0 : -1} className="flex items-center justify-between py-4 font-display text-xl font-semibold">
                      {item.label}
                      <Icon name="arrow" size={18} className="text-oxblood" />
                    </a>
                  )}
                </li>
              );
            })}
          </ul>
          <div className="mt-auto grid grid-cols-2 gap-3 p-5">
            <a href={tel(site.phones[0])} tabIndex={drawer ? 0 : -1} className="rounded-full border-2 border-oxblood py-3 text-center font-semibold text-oxblood">Call us</a>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" tabIndex={drawer ? 0 : -1} className="rounded-full bg-sage py-3 text-center font-semibold text-white">WhatsApp</a>
          </div>
        </div>
      </div>
    </>
  );
}
