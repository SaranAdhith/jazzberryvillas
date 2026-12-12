"use client";
import { useId, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Arrow, WhatsApp } from "@/components/ui";
import { waLink } from "@/lib/content";

export type Intent = "visit" | "brochure" | "enquire";
export type EnquiryOptions = {
  interests: string[];
  phone: { display: string; tel: string } | null;
  whatsappNumber: string | null;
  email: string;
};

type Errors = Partial<Record<"name" | "phone" | "email", string>>;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** "98765 43210" -> "+919876543210". Numbers typed with a + (families abroad) are kept as they are. */
export function normalisePhone(raw: string): string | null {
  const t = raw.trim();
  let d = t.replace(/\D/g, "");
  if (t.startsWith("+") || t.startsWith("00")) {
    if (t.startsWith("00")) d = d.slice(2);
    return /^[1-9]\d{7,14}$/.test(d) ? `+${d}` : null;
  }
  if (d.length === 12 && d.startsWith("91")) d = d.slice(2);
  if (d.length === 11 && d.startsWith("0")) d = d.slice(1);
  return /^[6-9]\d{9}$/.test(d) ? `+91${d}` : null;
}

const copy: Record<Intent, { button: string; thanks: string }> = {
  visit: { button: "Request a private site visit", thanks: "site visit request" },
  brochure: { button: "Request the brochure", thanks: "brochure request" },
  enquire: { button: "Send enquiry", thanks: "enquiry" },
};

export function EnquiryForm({ options, intent = "enquire", plot, idPrefix, onDone }: { options: EnquiryOptions; intent?: Intent; plot?: string; idPrefix?: string; onDone?: () => void }) {
  const uid = useId();
  const id = (n: string) => `${idPrefix ?? uid}-${n}`;
  const pathname = usePathname();
  const started = useRef(Date.now());
  const [errors, setErrors] = useState<Errors>({});
  const [state, setState] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  const [sentName, setSentName] = useState("");

  async function onSubmit(ev: FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const form = ev.currentTarget;
    const fd = new FormData(form);
    const get = (k: string) => String(fd.get(k) ?? "").trim();
    const phone = normalisePhone(get("phone"));
    const e: Errors = {};
    if (get("name").length < 2) e.name = "Please enter your name.";
    if (!phone) e.phone = "Please enter a 10-digit mobile number, or include your country code (for example +971…).";
    if (get("email") && !EMAIL_RE.test(get("email"))) e.email = "Please check the email address.";
    setErrors(e);
    if (Object.keys(e).length) { form.querySelector<HTMLElement>(`[name="${Object.keys(e)[0]}"]`)?.focus(); return; }

    setState("sending");
    const payload = {
      name: get("name"), phone, email: get("email") || undefined, intent,
      interest: get("interest") || undefined, plot: get("plot") || undefined, visitDate: get("visitDate") || undefined,
      message: get("message") || undefined, source: pathname, website: get("website"), elapsedMs: Date.now() - started.current,
    };
    try {
      const res = await fetch("/api/enquiry", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      if (!res.ok) throw new Error(String(res.status));
      setSentName(payload.name.split(" ")[0]);
      setState("sent");
    } catch { setState("failed"); }
  }

  if (state === "sent") {
    return (
      <div role="status" className="grid gap-4 py-6">
        <p className="display text-step-5">Thank you, <em>{sentName}</em>.</p>
        <p className="body">We have received your {copy[intent].thanks}{plot ? ` for plot ${plot}` : ""}. Our team will call you back.</p>
        {onDone && <button type="button" className="btn btn-ghost btn-sm justify-self-start" onClick={onDone}>Close</button>}
      </div>
    );
  }

  const err = (k: keyof Errors) => (errors[k] ? <p id={id(`${k}-err`)} className="error">{errors[k]}</p> : null);
  const today = new Date().toISOString().slice(0, 10);

  return (
    <form noValidate onSubmit={onSubmit} className="grid gap-5" aria-describedby={state === "failed" ? id("failed") : undefined}>
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="field">
          <label htmlFor={id("name")}>Full name <span aria-hidden="true">*</span></label>
          <input id={id("name")} name="name" autoComplete="name" required aria-invalid={!!errors.name} aria-describedby={errors.name ? id("name-err") : undefined} />
          {err("name")}
        </div>
        <div className="field">
          <label htmlFor={id("phone")}>Mobile number <span aria-hidden="true">*</span></label>
          <input id={id("phone")} name="phone" type="tel" inputMode="tel" autoComplete="tel" required aria-invalid={!!errors.phone} aria-describedby={errors.phone ? id("phone-err") : undefined} />
          {err("phone")}
        </div>
      </div>
      <div className="field">
        <label htmlFor={id("email")}>Email <span className="font-normal normal-case tracking-normal">(optional)</span></label>
        <input id={id("email")} name="email" type="email" autoComplete="email" aria-invalid={!!errors.email} aria-describedby={errors.email ? id("email-err") : undefined} />
        {err("email")}
      </div>
      <fieldset className="field">
        <legend className="mb-2 text-step-m1 font-medium text-muted">I am interested in</legend>
        <div className="choice">
          {options.interests.map((t, i) => (
            <label key={t}><input type="radio" name="interest" value={t} defaultChecked={plot ? t === "Residential Plots" : i === options.interests.length - 1} />{t}</label>
          ))}
        </div>
      </fieldset>
      {plot && (
        <div className="field">
          <label htmlFor={id("plot")}>Plot number</label>
          <input id={id("plot")} name="plot" defaultValue={plot} inputMode="numeric" maxLength={3} />
        </div>
      )}
      {intent === "visit" && (
        <div className="field">
          <label htmlFor={id("date")}>Preferred date <span className="font-normal normal-case tracking-normal">(optional)</span></label>
          <input id={id("date")} name="visitDate" type="date" min={today} />
        </div>
      )}
      <div className="field">
        <label htmlFor={id("message")}>Message <span className="font-normal normal-case tracking-normal">(optional)</span></label>
        <textarea id={id("message")} name="message" maxLength={1000} />
      </div>
      {/* Honeypot: hidden from people, tempting to bots */}
      <div aria-hidden="true" className="absolute left-[-9999px] h-px w-px overflow-hidden">
        <label htmlFor={id("website")}>Website</label>
        <input id={id("website")} name="website" tabIndex={-1} autoComplete="off" />
      </div>

      {state === "failed" && (
        <div id={id("failed")} role="alert" className="grid gap-3 rounded-[12px] border border-line p-4 text-step-m1">
          <p><strong>Sorry, that did not go through.</strong> Please try again, or reach us directly:</p>
          <div className="flex flex-wrap gap-2">
            {options.phone && <a className="btn btn-ghost btn-sm" href={`tel:${options.phone.tel}`}>Call {options.phone.display}</a>}
            {options.whatsappNumber && <a className="btn btn-ghost btn-sm" href={waLink(options.whatsappNumber, "Hello Jazzberry Villas, I would like to know more.")} target="_blank" rel="noopener noreferrer"><WhatsApp className="h-5 w-5" /> WhatsApp</a>}
            <a className="btn btn-ghost btn-sm normal-case tracking-normal" href={`mailto:${options.email}`}>{options.email}</a>
          </div>
        </div>
      )}

      <div className="grid gap-3">
        <button type="submit" className="btn btn-primary btn-block" disabled={state === "sending"}>{state === "sending" ? "Sending…" : copy[intent].button} <Arrow /></button>
        <p className="caveat">
          By submitting, you agree to be contacted by call, SMS, WhatsApp or email about your enquiry. See our <Link className="text-link" href="/privacy">privacy notice</Link>.
        </p>
      </div>
    </form>
  );
}
