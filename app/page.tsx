import { asset } from "@/lib/asset";
import Header from "@/components/Header";
import Photo from "@/components/Photo";
import Counter from "@/components/Counter";
import Logo, { Crest } from "@/components/Logo";
import Icon from "@/components/Icon";
import EnquiryForm from "@/components/EnquiryForm";
import LeadershipTabs from "@/components/LeadershipTabs";
import NoticeBoard from "@/components/NoticeBoard";
import ProgrammeTabs from "@/components/ProgrammeTabs";
import RevealObserver from "@/components/RevealObserver";
import {
  site, photos, stats, about, vision, mission, whyChoose, healthCareers, notices, events, downloads,
  campusLife, quickLinks, gallery, admissionSteps, documents, mainNav, streams, tel, whatsappLink,
  press, recruiters, jobFair,
} from "@/data/site";

/* ---------- small building blocks ---------- */

const d = (ms: number) => ({ ["--d" as string]: `${ms}ms` });

function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <p className={`flex items-center gap-3 text-[11.5px] font-extrabold uppercase tracking-[0.24em] ${light ? "text-gold-bright" : "text-gold-ink"}`}>
      <span className="h-2 w-2 rotate-45 bg-gold" />
      {children}
    </p>
  );
}

function SectionTitle({ eyebrow, children, light = false, className = "" }: { eyebrow: string; children: React.ReactNode; light?: boolean; className?: string }) {
  return (
    <div className={className}>
      <Eyebrow light={light}>{eyebrow}</Eyebrow>
      <h2 className={`reveal mt-5 font-display text-[clamp(2rem,3.7vw,3.2rem)] font-semibold leading-[1.1] tracking-[-0.02em] ${light ? "text-paper" : "text-ink"}`}>
        {children}
      </h2>
    </div>
  );
}

const em = "italic text-oxblood";

export default function Home() {
  const healthProgramme = streams.find((s) => s.id === "health")?.programmes[0];
  const nextEvent = events[0];

  return (
    <>
      <RevealObserver />
      <div id="top" />
      <Header />

      <main id="main">
        {/* ================= HERO ================= */}
        <section className="relative isolate -mt-[var(--nav-h)] overflow-hidden bg-oxblood-night pt-[var(--nav-h)] text-paper">
          <div className="absolute inset-0 -z-10">
            <Photo {...photos.hero} eager caption={false} tone="from-oxblood-deep to-oxblood-night" className="kenburns absolute inset-0 h-full w-full" />
            <div className="absolute inset-0 bg-[linear-gradient(100deg,rgb(42_7_17/.96)_0%,rgb(42_7_17/.86)_38%,rgb(74_12_28/.55)_65%,rgb(42_7_17/.35)_100%)]" />
            <div className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-oxblood-night to-transparent" />
            <div className="hatch absolute inset-0" />
          </div>

          <div className="mx-auto grid max-w-[1320px] items-center gap-12 px-5 pb-10 pt-14 lg:grid-cols-[1.25fr_1fr] lg:gap-16 lg:pb-14 lg:pt-20 xl:grid-cols-[1.35fr_1fr]">
            <div>
              <p className="rise mb-6 flex items-center gap-3 text-[12px] font-semibold uppercase tracking-[0.22em] text-gold-bright" style={d(0)}>
                <span className="h-px w-10 bg-gold-bright/70" />
                {site.name}, {site.city}
              </p>
              <p className="rise inline-flex items-center gap-2.5 rounded-full border border-gold/40 bg-white/[.06] py-1.5 pl-2 pr-4 text-[12.5px] font-semibold backdrop-blur" style={d(0)}>
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold-bright opacity-70" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-gold-bright" />
                </span>
                Admissions open for session <b className="text-gold-bright">{site.session}</b>
              </p>

              <h1 className="rise mt-7 font-display text-[clamp(2.7rem,5.6vw,5rem)] font-semibold leading-[1.04] tracking-[-0.025em]" style={d(100)}>
                Pathankot&apos;s home for{" "}
                <span className="relative inline-block italic text-gold-bright">
                  future-ready
                  <svg viewBox="0 0 300 16" preserveAspectRatio="none" className="absolute -bottom-2 left-0 h-3 w-full" aria-hidden>
                    <path d="M3 11 C 80 3, 190 3, 297 9" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" opacity=".7" />
                  </svg>
                </span>{" "}
                professionals.
              </h1>

              <p className="rise mt-7 max-w-xl text-[17px] leading-relaxed text-paper/80" style={d(200)}>
                Degrees in management, computing, commerce, hospitality and allied health —
                approved by AICTE, affiliated to IKGPTU, and taught by mentors who know every student by name.
              </p>

              <div className="rise mt-9 flex flex-wrap items-center gap-3" style={d(300)}>
                <a href="#programmes" className="group inline-flex items-center gap-2 rounded-full bg-gold px-7 py-4 font-bold text-oxblood-night shadow-[inset_0_-3px_0_rgb(0_0_0/.15)] transition-all hover:-translate-y-0.5 hover:bg-gold-bright">
                  Explore programmes
                  <Icon name="arrow" size={18} strokeWidth={2.4} className="transition-transform group-hover:translate-x-1" />
                </a>
                <a href="#gallery" className="group inline-flex items-center gap-3 rounded-full border border-paper/30 py-2 pl-2 pr-6 font-bold transition-colors hover:border-gold-bright hover:text-gold-bright">
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-paper text-oxblood transition-transform group-hover:scale-110">
                    <Icon name="sparkle" size={16} />
                  </span>
                  See campus life
                </a>
              </div>

              <ul className="rise mt-10 flex flex-wrap gap-x-7 gap-y-3 text-sm font-semibold text-paper/85" style={d(400)}>
                {["AICTE Approved", "IKGPTU Affiliated", "Placement Cell", "Hostel & Transport"].map((t) => (
                  <li key={t} className="flex items-center gap-2">
                    <span className="grid h-5 w-5 place-items-center rounded-full bg-gold/20 text-gold-bright"><Icon name="check" size={12} strokeWidth={3} /></span>
                    {t}
                  </li>
                ))}
              </ul>
            </div>

            {/* Enquiry card */}
            <div className="rise relative" style={d(250)}>
              <div className="absolute -inset-px rounded-[30px] bg-gradient-to-b from-gold/60 via-gold/10 to-transparent" aria-hidden />
              <div className="relative rounded-[30px] bg-oxblood-night/75 p-6 shadow-[0_40px_80px_-30px_rgb(0_0_0/.7)] backdrop-blur-xl md:p-8">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-gold-bright">Admissions {site.session}</p>
                    <h2 className="mt-2 font-display text-[1.9rem] font-bold leading-tight">Start your journey</h2>
                    <p className="mt-1.5 text-sm text-paper/65">Our counsellors will reach out with course, fee and scholarship details.</p>
                  </div>
                  <span className="spin-slow hidden h-16 w-16 shrink-0 sm:block" aria-hidden>
                    <svg viewBox="0 0 100 100" className="h-full w-full">
                      <defs><path id="seal" d="M50 50 m-38 0 a38 38 0 1 1 76 0 a38 38 0 1 1 -76 0" /></defs>
                      <text fontSize="11" fontWeight="700" letterSpacing="3" fill="#e6be6a"><textPath href="#seal">APPLY NOW · {site.session} ·</textPath></text>
                      <circle cx="50" cy="50" r="5" fill="#e6be6a" />
                    </svg>
                  </span>
                </div>
                <div className="my-6 h-px bg-gradient-to-r from-gold/50 to-transparent" />
                <EnquiryForm />
              </div>
            </div>
          </div>

          {/* Stats strip */}
          <div className="mx-auto max-w-[1320px] px-5 pb-10">
            <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-[22px] border border-paper/10 bg-paper/10 md:grid-cols-4">
              {stats.map((s, i) => (
                <div key={s.label} className="rise flex flex-col-reverse bg-oxblood-night/70 px-6 py-6 backdrop-blur" style={d(450 + i * 80)}>
                  <dt className="mt-1 text-[13px] font-semibold text-paper/65">{s.label}</dt>
                  <dd className="font-display text-[clamp(2rem,3.4vw,2.9rem)] font-semibold leading-none text-gold-bright">
                    <Counter to={s.value} suffix={s.suffix} plain={s.plain} />
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* ================= TICKER ================= */}
        <section aria-label="Latest updates" className="relative z-10 border-b border-line bg-paper">
          <div className="mx-auto flex max-w-[1320px] items-stretch">
            <p className="flex shrink-0 items-center gap-2 bg-oxblood px-5 py-3.5 text-xs font-extrabold uppercase tracking-[0.2em] text-gold-bright [clip-path:polygon(0_0,100%_0,calc(100%-14px)_100%,0_100%)] pr-8">
              <Icon name="sparkle" size={14} /> Latest
            </p>
            <div className="marquee flex-1 overflow-hidden">
              <div className="marquee-track py-3.5">
                {[0, 1].map((k) => (
                  <ul key={k} className="flex shrink-0 items-center" aria-hidden={k === 1}>
                    {notices.map((n) => (
                      <li key={n.title + k} className="flex items-center gap-3 px-6 text-sm font-semibold">
                        <span className="text-gold">◆</span>
                        <a href="#notices" tabIndex={k === 1 ? -1 : 0} className="link-u hover:text-oxblood">{n.title}</a>
                        <span className="text-xs font-bold text-ink-soft">{n.day} {n.month}</span>
                      </li>
                    ))}
                  </ul>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ================= APPROVALS STRIP ================= */}
        <section aria-label="Approvals and affiliation" className="border-b border-line bg-paper">
          <ul className="mx-auto grid max-w-[1320px] grid-cols-2 divide-line px-5 lg:grid-cols-4 lg:divide-x">
            <li className="flex items-center gap-4 py-6 lg:pr-6">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={asset("/brand/aicte.png")} alt="AICTE logo" width={52} height={52} className="h-13 w-13 shrink-0 object-contain" />
              <span className="leading-tight"><span className="block text-[11px] font-extrabold uppercase tracking-[0.16em] text-gold-ink">Approved by</span><span className="font-display text-lg font-bold">AICTE, New Delhi</span></span>
            </li>
            <li className="flex items-center gap-4 py-6 lg:px-6">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={asset("/brand/ikgptu.png")} alt="IKGPTU logo" width={52} height={52} className="h-13 w-13 shrink-0 object-contain" />
              <span className="leading-tight"><span className="block text-[11px] font-extrabold uppercase tracking-[0.16em] text-gold-ink">Affiliated to</span><span className="font-display text-lg font-bold">IKGPTU, Kapurthala</span></span>
            </li>
            <li className="flex items-center gap-4 border-t border-line py-6 lg:border-t-0 lg:px-6">
              <Crest size={46} />
              <span className="leading-tight"><span className="block text-[11px] font-extrabold uppercase tracking-[0.16em] text-gold-ink">Estd. {site.established}</span><span className="font-display text-lg font-bold italic">&hellip;{site.motto}</span></span>
            </li>
            <li className="flex items-center gap-4 border-t border-line py-6 lg:border-t-0 lg:pl-6">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-oxblood text-gold-bright"><Icon name="briefcase" size={22} /></span>
              <span className="leading-tight"><span className="block text-[11px] font-extrabold uppercase tracking-[0.16em] text-gold-ink">{jobFair.editions} editions</span><span className="font-display text-lg font-bold">Annual job fair</span></span>
            </li>
          </ul>
        </section>

        {/* ================= ABOUT ================= */}
        <section id="about" className="relative overflow-hidden py-24 lg:py-32">
          <div className="lattice pointer-events-none absolute inset-y-0 right-0 w-1/3 opacity-70 [mask-image:linear-gradient(90deg,transparent,#000)]" />
          <div className="relative mx-auto grid max-w-[1320px] items-center gap-16 px-5 lg:grid-cols-2">
            {/* Image composition */}
            <div className="reveal relative mx-auto w-full max-w-[560px] pb-16 pr-10 sm:pr-16">
              <div className="arch relative aspect-[4/5] overflow-hidden shadow-[0_50px_90px_-40px_rgb(42_7_17/.6)]">
                <Photo {...photos.aboutMain} className="absolute inset-0 h-full w-full" />
              </div>
              <div className="absolute bottom-0 right-0 w-[52%] overflow-hidden rounded-[22px] border-[6px] border-ivory shadow-xl">
                <div className="relative aspect-square">
                  <Photo {...photos.aboutSmall} tone="from-sage to-gold" className="absolute inset-0 h-full w-full" />
                </div>
              </div>
              <div className="absolute left-[-6px] top-10 rounded-2xl bg-oxblood px-5 py-4 text-paper shadow-[0_20px_40px_-15px_rgb(74_12_28/.8)] sm:left-[-24px]">
                <p className="font-display text-4xl font-semibold leading-none text-gold-bright">{new Date().getFullYear() - site.established}+</p>
                <p className="mt-1 text-xs font-bold uppercase tracking-wider text-paper/80">Years of excellence</p>
              </div>
            </div>

            <div>
              <SectionTitle eyebrow={`About ${site.shortName}`}>
                Value-based education, <span className={em}>rooted in Pathankot</span> since {site.established}.
              </SectionTitle>
              <p className="reveal mt-7 text-lg font-semibold leading-relaxed text-ink">{about.lead}</p>
              {about.body.map((p, i) => (
                <p key={i} className="reveal mt-4 leading-relaxed text-ink-soft" style={d(80 * (i + 1))}>{p}</p>
              ))}
              <ul className="reveal mt-8 grid gap-3 sm:grid-cols-2">
                {about.highlights.map((h) => (
                  <li key={h} className="flex items-center gap-3 rounded-xl border border-line bg-paper px-4 py-3 text-[14.5px] font-semibold">
                    <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-oxblood text-gold-bright"><Icon name="check" size={14} strokeWidth={3} /></span>
                    {h}
                  </li>
                ))}
              </ul>
              <div className="reveal mt-9 flex flex-wrap items-center gap-6">
                <a href="#leadership" className="group inline-flex items-center gap-2 rounded-full bg-oxblood px-7 py-3.5 font-bold text-paper transition-all hover:-translate-y-0.5 hover:bg-oxblood-deep">
                  Know more about us <Icon name="arrow" size={17} className="transition-transform group-hover:translate-x-1" />
                </a>
                <a href={tel(site.phones[0])} className="flex items-center gap-3 font-bold">
                  <span className="grid h-11 w-11 place-items-center rounded-full border border-line text-oxblood"><Icon name="phone" size={18} /></span>
                  <span className="leading-tight"><span className="block text-xs font-semibold text-ink-soft">Talk to us</span>{site.phones[0]}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Vision & Mission */}
          <div id="vision" className="relative mx-auto mt-24 grid max-w-[1320px] gap-5 px-5 lg:grid-cols-[1fr_1.15fr]">
            <div className="reveal hatch relative overflow-hidden rounded-[28px] bg-oxblood p-8 text-paper md:p-10">
              <Icon name="sparkle" size={160} strokeWidth={0.6} className="absolute -right-8 -top-8 text-gold/20" />
              <Eyebrow light>Our vision</Eyebrow>
              <p className="relative mt-5 font-display text-[clamp(1.35rem,2.2vw,1.8rem)] font-bold leading-snug">&ldquo;{vision}&rdquo;</p>
            </div>
            <div className="reveal rounded-[28px] border border-line bg-paper p-8 md:p-10" style={d(100)}>
              <Eyebrow>Our mission</Eyebrow>
              <ol className="mt-6 grid gap-5 sm:grid-cols-2">
                {mission.map((m, i) => (
                  <li key={m} className="flex gap-4">
                    <span className="font-display text-3xl font-bold leading-none text-gold">{String(i + 1).padStart(2, "0")}</span>
                    <span className="text-[15px] leading-relaxed text-ink-soft">{m}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* ================= LEADERSHIP ================= */}
        <section id="leadership" className="relative border-y border-line bg-paper py-24 lg:py-32">
          <div className="lattice pointer-events-none absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_at_top_left,#000,transparent_60%)]" />
          <div className="relative mx-auto max-w-[1320px] px-5">
            <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
              <SectionTitle eyebrow="From the leadership">
                Guided by people who <span className={em}>believe in you.</span>
              </SectionTitle>
              <p className="reveal max-w-md text-ink-soft">
                Messages from the Chairman, Vice-Chairman and Director of {site.shortName} on what the institute stands for and where it is headed.
              </p>
            </div>
            <div className="reveal"><LeadershipTabs /></div>
          </div>
        </section>

        {/* ================= HEALTHCARE SPOTLIGHT ================= */}
        {healthProgramme && (
          <section aria-labelledby="spotlight-title" className="px-5 pt-24 lg:pt-32">
            <div className="reveal relative mx-auto max-w-[1320px] overflow-hidden rounded-[32px] bg-oxblood-night text-paper">
              <div className="absolute inset-y-0 right-0 w-full md:w-[55%]">
                <Photo {...photos.healthcare} caption={false} tone="from-sage to-oxblood" className="absolute inset-0 h-full w-full" />
                <div className="absolute inset-0 bg-gradient-to-r from-oxblood-night via-oxblood-night/80 to-oxblood-night/10 md:via-oxblood-night/40" />
              </div>
              <div className="relative grid gap-10 p-8 md:p-14 lg:grid-cols-[1.2fr_1fr]">
                <div>
                  <p className="inline-flex items-center gap-2 rounded-full bg-gold px-3 py-1 text-[11px] font-extrabold uppercase tracking-[0.2em] text-oxblood-night">
                    <Icon name="sparkle" size={12} /> New programme · {site.session}
                  </p>
                  <h2 id="spotlight-title" className="mt-6 font-display text-[clamp(2rem,4vw,3.4rem)] font-semibold leading-[1.05]">
                    B.Sc Anaesthesia &amp; <span className="italic text-gold-bright">Operation Theatre</span> Technology
                  </h2>
                  <p className="mt-5 max-w-lg text-paper/75">
                    {healthProgramme.blurb} A {healthProgramme.years}-year degree for one of India&apos;s fastest-growing career fields.
                  </p>
                  <div className="mt-8 flex flex-wrap gap-3">
                    <a href="#enquiry" className="group inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3.5 font-bold text-oxblood-night transition-all hover:-translate-y-0.5 hover:bg-gold-bright">
                      Apply now <Icon name="arrow" size={17} strokeWidth={2.4} className="transition-transform group-hover:translate-x-1" />
                    </a>
                    <a href={whatsappLink(`Hello AMIMT, I'd like details about ${healthProgramme.code}.`)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-paper/30 px-6 py-3.5 font-bold transition-colors hover:border-gold-bright hover:text-gold-bright">
                      Ask a counsellor
                    </a>
                  </div>
                  <p className="mt-6 flex items-center gap-2 text-sm text-paper/70">
                    <Icon name="cap" size={16} className="text-gold-bright" /> Eligibility: {healthProgramme.eligibility}
                  </p>
                </div>
                <div className="self-end">
                  <p className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-gold-bright">Career pathways</p>
                  <ul className="mt-4 grid gap-2">
                    {healthCareers.map((c, i) => (
                      <li key={c.label} style={d(i * 70)} className="reveal flex items-center gap-3 rounded-xl border border-paper/10 bg-white/[.06] px-4 py-3 backdrop-blur-md">
                        <span className="grid h-9 w-9 place-items-center rounded-lg bg-gold/15 text-gold-bright"><Icon name={c.icon} size={18} /></span>
                        <span className="font-semibold">{c.label}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* ================= PROGRAMMES ================= */}
        <section id="programmes" className="py-24 lg:py-32">
          <div className="mx-auto max-w-[1320px] px-5">
            <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
              <SectionTitle eyebrow="Programmes offered">
                Find the degree that <span className={em}>fits your goals.</span>
              </SectionTitle>
              <p className="reveal max-w-md text-ink-soft">
                Undergraduate and postgraduate programmes across {streams.length} departments, affiliated to {site.affiliation}.
              </p>
            </div>
            <div className="reveal"><ProgrammeTabs /></div>
          </div>
        </section>

        {/* ================= NOTICES, EVENTS, DOWNLOADS ================= */}
        <section id="notices" className="border-y border-line bg-paper/60 py-24 lg:py-28">
          <div className="mx-auto max-w-[1320px] px-5">
            <SectionTitle eyebrow="Stay updated" className="mb-12">
              Notices, events &amp; <span className={em}>downloads.</span>
            </SectionTitle>
            <div className="grid gap-5 lg:grid-cols-[1.35fr_1fr]">
              <div className="reveal"><NoticeBoard /></div>

              <div className="grid gap-5">
                {/* Featured event */}
                <article className="reveal hatch relative overflow-hidden rounded-[28px] bg-oxblood p-7 text-paper" style={d(80)}>
                  <p className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-gold-bright">Next on campus</p>
                  <div className="mt-5 flex items-center gap-5">
                    <div className="grid h-20 w-20 shrink-0 place-items-center rounded-2xl bg-gold text-center text-oxblood-night">
                      <span>
                        <span className="block font-display text-3xl font-bold leading-none">{nextEvent.day}</span>
                        <span className="text-xs font-extrabold uppercase tracking-wider">{nextEvent.month}</span>
                      </span>
                    </div>
                    <div>
                      <h3 className="font-display text-2xl font-bold leading-tight">{nextEvent.title}</h3>
                      <p className="mt-2 flex flex-wrap gap-x-4 text-sm text-paper/70">
                        <span className="flex items-center gap-1.5"><Icon name="pin" size={14} />{nextEvent.place}</span>
                        <span className="flex items-center gap-1.5"><Icon name="clock" size={14} />{nextEvent.time}</span>
                      </p>
                    </div>
                  </div>
                  <ul className="mt-6 divide-y divide-paper/10 border-t border-paper/10">
                    {events.slice(1, 3).map((e) => (
                      <li key={e.title} className="flex items-center gap-4 py-3 text-sm">
                        <span className="w-14 shrink-0 font-bold text-gold-bright">{e.day} {e.month}</span>
                        <span className="flex-1 font-semibold">{e.title}</span>
                        <span className="hidden text-paper/55 sm:inline">{e.time}</span>
                      </li>
                    ))}
                  </ul>
                </article>

                {/* Downloads */}
                <div className="reveal rounded-[28px] border border-line bg-paper p-7" style={d(160)}>
                  <h3 className="font-display text-2xl font-bold">Download centre</h3>
                  <ul className="mt-5 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                    {downloads.map((f) => (
                      <li key={f.label}>
                        <a href={f.href} className="group flex items-center gap-3 rounded-xl border border-line px-4 py-3 transition-all hover:border-oxblood hover:bg-ivory">
                          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-ivory text-oxblood transition-colors group-hover:bg-oxblood group-hover:text-gold-bright">
                            <Icon name="file" size={18} />
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="block text-sm font-bold leading-tight">{f.label}</span>
                            <span className="text-xs text-ink-soft">{f.meta}</span>
                          </span>
                          <Icon name="download" size={17} className="text-gold transition-transform group-hover:translate-y-0.5" />
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= WHY AMIMT ================= */}
        <section className="relative overflow-hidden bg-oxblood-night py-24 text-paper lg:py-32">
          <div className="hatch absolute inset-0" />
          <div className="pointer-events-none absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full bg-oxblood blur-[120px]" />
          <div className="relative mx-auto max-w-[1320px] px-5">
            <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr]">
              <div className="lg:sticky lg:top-28 lg:self-start">
                <SectionTitle eyebrow={`Why ${site.shortName}`} light>
                  Six reasons families <span className="italic text-gold-bright">choose us.</span>
                </SectionTitle>
                <p className="reveal mt-6 max-w-sm text-paper/70">
                  A university degree, a caring campus and real career preparation — without leaving Pathankot.
                </p>
                <a href="#admissions" className="reveal group mt-8 inline-flex items-center gap-2 rounded-full border border-gold/50 px-6 py-3 font-bold text-gold-bright transition-colors hover:bg-gold hover:text-oxblood-night">
                  See how to apply <Icon name="arrow" size={17} className="transition-transform group-hover:translate-x-1" />
                </a>
              </div>
              <ul className="grid gap-px overflow-hidden rounded-[28px] border border-paper/10 bg-paper/10 sm:grid-cols-2">
                {whyChoose.map((w, i) => (
                  <li key={w.title} style={d((i % 2) * 90)} className="reveal group relative bg-oxblood-night p-8 transition-colors duration-500 hover:bg-oxblood/60">
                    <span className="absolute right-6 top-6 font-display font-semibold text-sm text-paper/25">{String(i + 1).padStart(2, "0")}</span>
                    <span className="grid h-14 w-14 place-items-center rounded-2xl border border-gold/30 text-gold-bright transition-all duration-500 group-hover:rotate-[-6deg] group-hover:bg-gold group-hover:text-oxblood-night">
                      <Icon name={w.icon} size={26} strokeWidth={1.5} />
                    </span>
                    <h3 className="mt-6 font-display text-[1.4rem] font-bold">{w.title}</h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-paper/65">{w.text}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* ================= PLACEMENTS ================= */}
        <section id="placements" className="overflow-hidden border-b border-line bg-paper py-24 lg:py-32">
          <div className="mx-auto max-w-[1320px] px-5">
            <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:items-end">
              <SectionTitle eyebrow="Training & placements">
                Where careers <span className={em}>take off.</span>
              </SectionTitle>
              <p className="reveal max-w-lg text-ink-soft lg:justify-self-end">
                Our Training &amp; Placement Cell prepares students with aptitude, interview and soft-skills training — and
                every year the A&amp;M Group hosts <b className="text-ink">{jobFair.name}</b>, a mega job fair that is {jobFair.note.toLowerCase()}.
              </p>
            </div>

            <dl className="mt-12 grid gap-4 sm:grid-cols-3">
              {[
                { k: `${jobFair.editions}`, v: "Job fairs organised by the A&M Group (as of 2021)" },
                { k: "30+", v: "Companies at each of the 2019 and 2021 fairs" },
                { k: "Free", v: "Open to all candidates — no registration fee" },
              ].map((x, i) => (
                <div key={x.v} style={d(i * 90)} className="reveal flex items-center gap-5 rounded-[22px] border border-line bg-ivory/60 p-6">
                  <dt className="num font-display text-5xl font-bold leading-none text-oxblood">{x.k}</dt>
                  <dd className="text-sm font-semibold leading-snug text-ink-soft">{x.v}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Recruiter marquee — two rows, opposite directions */}
          <div className="mt-14 space-y-4" aria-label="Companies that have taken part in A&M job fairs">
            {[recruiters.slice(0, 13), recruiters.slice(13)].map((row, r) => (
              <div key={r} className="marquee overflow-hidden">
                <div className={`marquee-track gap-4 pr-4 ${r === 1 ? "[animation-direction:reverse]" : ""}`}>
                  {[0, 1].map((k) => (
                    <ul key={k} className="flex shrink-0 gap-4" aria-hidden={k === 1}>
                      {row.map((c) => (
                        <li key={c + k} className="flex h-16 shrink-0 items-center rounded-2xl border border-line bg-paper px-7 font-display text-[1.4rem] font-bold text-ink/75 transition-colors hover:border-gold hover:text-oxblood">
                          {c}
                        </li>
                      ))}
                    </ul>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <p className="mx-auto mt-6 max-w-[1320px] px-5 text-xs text-ink-soft">
            Companies listed as participants on A&amp;M Group job fair posters, 2016–2021.
          </p>
        </section>

        {/* ================= CAMPUS ================= */}
        <section id="campus" className="py-24 lg:py-32">
          <div className="mx-auto max-w-[1320px] px-5">
            <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
              <SectionTitle eyebrow="Campus & facilities">
                More than classrooms — <span className={em}>a place to grow.</span>
              </SectionTitle>
              <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" className="reveal group inline-flex items-center gap-2 rounded-full border border-ink/20 px-6 py-3 font-bold transition-colors hover:border-oxblood hover:text-oxblood">
                Plan a campus visit <Icon name="arrow" size={17} className="transition-transform group-hover:translate-x-1" />
              </a>
            </div>
            <div className="grid auto-rows-[220px] grid-cols-1 gap-4 sm:grid-cols-2 md:auto-rows-[240px] md:grid-cols-4 md:gap-5">
              {campusLife.map((c, i) => {
                const span = ["sm:col-span-2 md:row-span-2", "", "", "", "sm:col-span-2 md:col-span-1"][i];
                return (
                  <figure key={c.key} style={d(i * 80)} className={`reveal group relative overflow-hidden rounded-[24px] ${span}`}>
                    <Photo {...photos[c.key]} caption={false} className="absolute inset-0 h-full w-full" />
                    <div className="absolute inset-0 bg-gradient-to-t from-oxblood-night/90 via-oxblood-night/15 to-transparent" />
                    <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 text-paper">
                      <span>
                        <span className="block font-display text-2xl font-bold">{c.title}</span>
                        <span className="mt-1 block text-sm text-paper/80">{c.text}</span>
                      </span>
                      <span className="grid h-10 w-10 shrink-0 translate-y-2 place-items-center rounded-full bg-gold text-oxblood-night opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                        <Icon name="arrow" size={17} strokeWidth={2.2} />
                      </span>
                    </figcaption>
                  </figure>
                );
              })}
            </div>
          </div>
        </section>

        {/* ================= QUICK LINKS ================= */}
        <section id="quick-links" className="px-5">
          <div className="reveal relative mx-auto max-w-[1320px] overflow-hidden rounded-[32px] bg-oxblood p-8 text-paper md:p-12">
            <div className="hatch absolute inset-0" />
            <div className="relative grid gap-10 lg:grid-cols-[280px_1fr] lg:items-center">
              <div>
                <Eyebrow light>Quick links</Eyebrow>
                <h2 className="mt-4 font-display text-3xl font-bold leading-tight md:text-4xl">Everything students need, one click away.</h2>
              </div>
              <ul className="grid grid-cols-3 gap-2.5 sm:grid-cols-4 lg:grid-cols-6">
                {quickLinks.map((q) => (
                  <li key={q.label}>
                    <a href={q.href} className="group flex h-full flex-col items-center gap-3 rounded-2xl border border-paper/10 bg-white/[.05] px-2 py-5 text-center transition-all duration-300 hover:-translate-y-1 hover:border-gold hover:bg-paper hover:text-oxblood">
                      <span className="text-gold-bright transition-colors group-hover:text-oxblood"><Icon name={q.icon} size={26} strokeWidth={1.5} /></span>
                      <span className="text-[12.5px] font-bold leading-tight">{q.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* ================= GALLERY ================= */}
        <section id="gallery" className="py-24 lg:py-32">
          <div className="mx-auto max-w-[1320px] px-5">
            <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
              <SectionTitle eyebrow="Gallery">
                Life at <span className={em}>{site.shortName}.</span>
              </SectionTitle>
              <a href="#gallery" className="reveal group inline-flex items-center gap-2 font-bold text-oxblood">
                <span className="link-u">View full gallery</span> <Icon name="arrow" size={17} className="transition-transform group-hover:translate-x-1" />
              </a>
            </div>
            <div className="grid auto-rows-[200px] grid-cols-2 gap-4 md:auto-rows-[230px] md:grid-cols-4">
              {gallery.map((g, i) => (
                <figure key={g.src} style={d(i * 70)} className={`reveal group relative overflow-hidden rounded-[22px] ${g.span} ${i === 0 ? "col-span-2" : ""}`}>
                  <Photo src={g.src} alt={g.alt} className="absolute inset-0 h-full w-full" />
                  <div className="absolute inset-0 bg-oxblood-night/0 transition-colors duration-500 group-hover:bg-oxblood-night/40" />
                  <figcaption className="absolute bottom-4 left-4 translate-y-3 rounded-full bg-paper/95 px-4 py-1.5 text-xs font-bold text-oxblood opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                    {g.alt}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* ================= IN THE NEWS ================= */}
        <section id="press" className="relative overflow-hidden border-t border-line bg-ivory py-24 lg:py-28">
          <div className="lattice pointer-events-none absolute inset-0 opacity-40" />
          <div className="relative mx-auto max-w-[1320px] px-5">
            <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
              <SectionTitle eyebrow="In the news">
                Making <span className={em}>headlines</span> in Punjab.
              </SectionTitle>
              <p className="reveal max-w-sm text-ink-soft">Results, placements and sports — what the local press has been saying about our students.</p>
            </div>
            <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {press.map((n, i) => (
                <li key={n.src} style={d(i * 90)} className={`reveal ${i % 2 ? "lg:mt-10" : ""}`}>
                  <a
                    href={asset(n.src)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`group block rounded-[6px] bg-paper p-3 pb-5 shadow-[0_24px_50px_-28px_rgb(42_7_17/.55)] ring-1 ring-line transition-all duration-500 ease-[var(--ease-out-soft)] hover:-translate-y-2 hover:rotate-0 ${["-rotate-[1.4deg]", "rotate-[1.2deg]", "-rotate-[0.8deg]", "rotate-[1.6deg]"][i]}`}
                  >
                    <span className="relative block aspect-[4/3.4] overflow-hidden rounded-[3px] bg-ivory">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={asset(n.src)} alt={`Newspaper clipping: ${n.title}`} loading="lazy" className="absolute inset-0 h-full w-full object-cover object-top sepia-[.15] transition-transform duration-700 group-hover:scale-105" />
                      <span className="absolute bottom-3 right-3 grid h-9 w-9 place-items-center rounded-full bg-paper/95 text-oxblood opacity-0 shadow transition-opacity group-hover:opacity-100"><Icon name="expand" size={16} /></span>
                    </span>
                    <span className="mt-4 block px-1 font-display text-[1.3rem] font-bold leading-snug">{n.title}</span>
                    <span className="mt-2 flex items-center gap-2 px-1 text-xs font-semibold uppercase tracking-wider text-ink-soft">
                      <span className="rounded-full bg-oxblood px-2.5 py-0.5 text-[10px] font-extrabold text-gold-bright">{n.tag}</span>
                      {n.paper}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ================= ADMISSIONS ================= */}
        <section id="admissions" className="border-t border-line bg-paper py-24 lg:py-32">
          <div className="mx-auto grid max-w-[1320px] gap-14 px-5 lg:grid-cols-[1.2fr_1fr]">
            <div>
              <SectionTitle eyebrow={`Admissions ${site.session}`}>
                Four simple steps to <span className={em}>your seat.</span>
              </SectionTitle>
              <ol className="mt-12 grid gap-4 sm:grid-cols-2">
                {admissionSteps.map((s, i) => (
                  <li key={s.title} style={d(i * 90)} className="reveal group relative rounded-[22px] border border-line bg-ivory/60 p-6 transition-all duration-500 hover:border-gold hover:bg-paper">
                    <span className="font-display text-5xl font-semibold leading-none text-gold/70 transition-colors group-hover:text-oxblood">{String(i + 1).padStart(2, "0")}</span>
                    <h3 className="mt-4 text-lg font-extrabold">{s.title}</h3>
                    <p className="mt-1.5 text-[15px] leading-relaxed text-ink-soft">{s.text}</p>
                  </li>
                ))}
              </ol>
            </div>

            <aside className="reveal relative self-start overflow-hidden rounded-[30px] bg-oxblood-night p-8 text-paper shadow-[0_40px_80px_-40px_rgb(42_7_17/.9)] md:p-10" style={d(120)}>
              <div className="hatch absolute inset-0" />
              <div className="relative">
                <p className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-gold-bright">Documents checklist</p>
                <ul className="mt-5 grid gap-3">
                  {documents.map((doc) => (
                    <li key={doc} className="flex items-center gap-3 text-[15px]">
                      <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full border border-gold/50 text-gold-bright"><Icon name="check" size={12} strokeWidth={3} /></span>
                      {doc}
                    </li>
                  ))}
                </ul>
                <div className="my-8 h-px bg-paper/15" />
                <h3 className="font-display text-2xl font-bold leading-snug">Questions? Our counsellors are a call away.</h3>
                <div className="mt-6 grid gap-3">
                  <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="group flex items-center justify-between rounded-2xl bg-sage px-5 py-4 font-bold transition-transform hover:-translate-y-0.5">
                    <span className="flex items-center gap-3"><Icon name="whatsapp" size={20} /> Chat on WhatsApp</span>
                    <Icon name="arrow" size={17} className="transition-transform group-hover:translate-x-1" />
                  </a>
                  <a href={tel(site.phones[0])} className="group flex items-center justify-between rounded-2xl bg-paper px-5 py-4 font-bold text-oxblood-night transition-transform hover:-translate-y-0.5">
                    <span className="flex items-center gap-3"><Icon name="phone" size={19} /> {site.phones[0]}</span>
                    <Icon name="arrow" size={17} className="transition-transform group-hover:translate-x-1" />
                  </a>
                </div>
              </div>
            </aside>
          </div>
        </section>

        {/* ================= CONTACT ================= */}
        <section id="contact" className="relative bg-ivory py-24 lg:py-28">
          <div className="mx-auto grid max-w-[1320px] gap-5 px-5 lg:grid-cols-[1fr_1.4fr]">
            <div className="reveal rounded-[28px] border border-line bg-paper p-8 md:p-10">
              <SectionTitle eyebrow="Visit us">Come see the campus <span className={em}>for yourself.</span></SectionTitle>
              <ul className="mt-8 space-y-6">
                <li className="flex gap-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-oxblood text-gold-bright"><Icon name="pin" size={19} /></span>
                  <span><span className="block text-xs font-bold uppercase tracking-wider text-ink-soft">Address</span><address className="mt-1 not-italic font-semibold leading-relaxed">{site.address}</address></span>
                </li>
                <li className="flex gap-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-oxblood text-gold-bright"><Icon name="phone" size={19} /></span>
                  <span><span className="block text-xs font-bold uppercase tracking-wider text-ink-soft">Phone</span>
                    {site.phones.map((p) => <a key={p} href={tel(p)} className="link-u mr-4 mt-1 inline-block font-semibold">{p}</a>)}
                  </span>
                </li>
                <li className="flex gap-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-oxblood text-gold-bright"><Icon name="mail" size={19} /></span>
                  <span><span className="block text-xs font-bold uppercase tracking-wider text-ink-soft">Email</span><a href={`mailto:${site.email}`} className="link-u mt-1 inline-block break-all font-semibold">{site.email}</a></span>
                </li>
                <li className="flex gap-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-oxblood text-gold-bright"><Icon name="clock" size={19} /></span>
                  <span><span className="block text-xs font-bold uppercase tracking-wider text-ink-soft">Office hours</span><span className="mt-1 block font-semibold">{site.officeHours}</span></span>
                </li>
              </ul>
              <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" className="group mt-9 inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3.5 font-bold text-oxblood-night transition-all hover:-translate-y-0.5 hover:bg-gold-bright">
                Get directions <Icon name="arrow" size={17} strokeWidth={2.4} className="transition-transform group-hover:translate-x-1" />
              </a>
            </div>
            <div className="reveal relative min-h-[380px] overflow-hidden rounded-[28px] border border-line bg-paper" style={d(100)}>
              <iframe
                title={`Map showing ${site.name}`}
                src={site.mapsEmbed}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 h-full w-full grayscale-[35%] sepia-[15%]"
              />
            </div>
          </div>
        </section>
      </main>

      {/* ================= FOOTER ================= */}
      <footer className="relative overflow-hidden bg-oxblood-night text-paper">
        <div className="hatch absolute inset-0" />
        <div className="relative mx-auto max-w-[1320px] px-5">
          {/* CTA band */}
          <div className="flex flex-col items-start justify-between gap-6 border-b border-paper/10 py-12 md:flex-row md:items-center">
            <h2 className="max-w-2xl font-display text-[clamp(1.8rem,3.4vw,2.8rem)] font-bold leading-tight">
              Your next chapter starts <span className="italic text-gold-bright">in Pathankot.</span>
            </h2>
            <a href="#enquiry" className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-gold px-7 py-4 font-bold text-oxblood-night transition-all hover:-translate-y-0.5 hover:bg-gold-bright">
              Apply for {site.session} <Icon name="arrow" size={18} strokeWidth={2.4} className="transition-transform group-hover:translate-x-1" />
            </a>
          </div>

          <div className="grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.3fr]">
            <div>
              <Logo light />
              <p className="mt-5 font-display text-xl italic text-gold-bright">&hellip;{site.motto}</p>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-paper/65">
                {site.name}, {site.city}. {site.approval} and affiliated to {site.affiliation}.
              </p>
              <ul className="mt-6 flex gap-2.5">
                {(["facebook", "instagram", "youtube", "linkedin"] as const).map((s) => (
                  <li key={s}>
                    <a href={site.social[s]} aria-label={s} className="grid h-10 w-10 place-items-center rounded-full border border-paper/15 text-paper/80 transition-colors hover:border-gold hover:bg-gold hover:text-oxblood-night">
                      <Icon name={s} size={18} />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-gold-bright">Explore</p>
              <ul className="mt-5 space-y-3 text-sm">
                {mainNav.filter((n) => n.label !== "Home").map((n) => (
                  <li key={n.label}><a href={n.href} className="link-u text-paper/75 hover:text-paper">{n.label}</a></li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-gold-bright">Important links</p>
              <ul className="mt-5 space-y-3 text-sm">
                {["Admission Form", "Fee Structure", "Scholarships", "Anti-Ragging Cell", "Grievance Redressal", "NAAC / IQAC", "Mandatory Disclosure"].map((l) => (
                  <li key={l}><a href="#quick-links" className="link-u text-paper/75 hover:text-paper">{l}</a></li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-gold-bright">Get in touch</p>
              <address className="mt-5 text-sm not-italic leading-relaxed text-paper/75">{site.address}</address>
              <ul className="mt-4 space-y-2 text-sm">
                {site.phones.map((p) => <li key={p}><a href={tel(p)} className="link-u font-semibold">{p}</a></li>)}
                <li><a href={`mailto:${site.email}`} className="link-u break-all text-paper/75">{site.email}</a></li>
              </ul>
            </div>
          </div>
        </div>
        <div className="relative border-t border-paper/10">
          <div className="mx-auto flex max-w-[1320px] flex-wrap items-center justify-between gap-3 px-5 py-6 text-xs text-paper/50">
            <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
            <p>{site.city} · Punjab · India</p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp */}
      <a
        href={whatsappLink()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with admissions on WhatsApp"
        className="fixed bottom-5 right-5 z-40 grid h-14 w-14 place-items-center rounded-full bg-[#25d366] text-white shadow-[0_12px_30px_-8px_rgba(37,211,102,.7)] transition-transform duration-300 hover:-translate-y-1 hover:scale-105"
      >
        <span className="absolute inset-0 animate-ping rounded-full bg-[#25d366] opacity-25" />
        <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" aria-hidden className="relative">
          <path d="M12 2a10 10 0 00-8.6 15.1L2 22l5-1.3A10 10 0 1012 2zm0 18.2a8.2 8.2 0 01-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1112 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 01-3.3-2.9c-.3-.4.3-.4.7-1.4a.5.5 0 000-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 00-.7.3 3 3 0 00-.9 2.2 5.1 5.1 0 001.1 2.7 11.7 11.7 0 004.5 4c1.7.7 2.3.8 3.2.7a2.7 2.7 0 001.8-1.3 2.2 2.2 0 00.2-1.3c-.1-.1-.3-.2-.5-.3z" />
        </svg>
      </a>
    </>
  );
}
