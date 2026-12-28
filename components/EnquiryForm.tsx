"use client";
import { useState } from "react";
import Icon from "./Icon";
import { site, streams, whatsappLink } from "@/data/site";

/**
 * Admission enquiry. No backend: on submit it opens WhatsApp with the
 * details pre-filled, so nothing is stored on the website. Swap the submit
 * handler for an API route / CRM later if the institute wants leads saved.
 */
export default function EnquiryForm() {
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const name = String(f.get("name") ?? "").trim();
    const phone = String(f.get("phone") ?? "").replace(/\D/g, "");
    const course = String(f.get("course") ?? "");
    const city = String(f.get("city") ?? "").trim();

    if (name.length < 2) return setError("Please enter your full name.");
    if (!/^(91)?[6-9]\d{9}$/.test(phone)) return setError("Please enter a valid 10-digit mobile number.");
    if (!course) return setError("Please choose a programme.");
    setError(null);

    const msg = [
      `Hello AMIMT, I'd like admission details for ${site.session}.`,
      `Name: ${name}`,
      `Mobile: ${phone}`,
      `Programme: ${course}`,
      city && `City: ${city}`,
    ].filter(Boolean).join("\n");
    window.open(whatsappLink(msg), "_blank", "noopener,noreferrer");
    setSent(true);
  }

  const field =
    "peer w-full rounded-xl border border-paper/15 bg-white/[.06] px-4 pb-2 pt-6 text-[15px] text-paper placeholder-transparent outline-none transition-colors focus:border-gold-bright focus:bg-white/[.1]";
  const label =
    "pointer-events-none absolute left-4 top-2 text-[11px] font-bold uppercase tracking-wider text-gold-bright/90 transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-[14px] peer-placeholder-shown:font-medium peer-placeholder-shown:normal-case peer-placeholder-shown:tracking-normal peer-placeholder-shown:text-paper/55 peer-focus:top-2 peer-focus:text-[11px] peer-focus:font-bold peer-focus:uppercase peer-focus:tracking-wider peer-focus:text-gold-bright";

  return (
    <form id="enquiry" onSubmit={onSubmit} noValidate className="scroll-mt-28 space-y-3">
      <div className="relative">
        <input id="enq-name" name="name" autoComplete="name" placeholder="Full name" className={field} />
        <label htmlFor="enq-name" className={label}>Full name</label>
      </div>
      <div className="relative">
        <input id="enq-phone" name="phone" type="tel" inputMode="numeric" autoComplete="tel" placeholder="Mobile number" maxLength={14} className={field} />
        <label htmlFor="enq-phone" className={label}>Mobile number</label>
      </div>
      <div className="grid grid-cols-[1.4fr_1fr] gap-3">
        <div className="relative">
          <select id="enq-course" name="course" defaultValue="" className={`${field} appearance-none pr-9 [&>option]:text-ink`}>
            <option value="" disabled>Select</option>
            {streams.map((s) => (
              <optgroup key={s.id} label={s.label}>
                {s.programmes.map((p) => <option key={p.code} value={p.code}>{p.code}</option>)}
              </optgroup>
            ))}
          </select>
          <label htmlFor="enq-course" className="pointer-events-none absolute left-4 top-2 text-[11px] font-bold uppercase tracking-wider text-gold-bright/90">Programme</label>
          <Icon name="chevron" size={16} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-paper/60" />
        </div>
        <div className="relative">
          <input id="enq-city" name="city" autoComplete="address-level2" placeholder="City" className={field} />
          <label htmlFor="enq-city" className={label}>City</label>
        </div>
      </div>

      <p role="alert" aria-live="polite" className={`text-sm font-semibold text-gold-bright ${error ? "" : "sr-only"}`}>{error}</p>

      <button
        type="submit"
        className="group flex w-full items-center justify-center gap-2 rounded-xl bg-gold py-4 font-bold text-oxblood-night shadow-[inset_0_-3px_0_rgb(0_0_0/.15)] transition-all hover:bg-gold-bright active:translate-y-px"
      >
        {sent ? "WhatsApp opened — tap send to finish" : "Send enquiry via WhatsApp"}
        <Icon name="arrow" size={17} strokeWidth={2.4} className="transition-transform group-hover:translate-x-1" />
      </button>
      <p className="flex items-center justify-center gap-1.5 text-xs text-paper/55">
        <Icon name="shield" size={13} /> Your details go only to the AMIMT admissions team.
      </p>
    </form>
  );
}
