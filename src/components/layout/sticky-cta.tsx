"use client";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useEnquiry } from "@/components/enquiry/enquiry-provider";
import { WhatsApp } from "@/components/icons";
import { waLink } from "@/lib/content";

/** Phones: a bottom bar. Larger screens: a round WhatsApp button (only once the client supplies a number). Both appear after the first screen. */
export function StickyCta() {
  const pathname = usePathname();
  const { open, options } = useEnquiry();
  const [show, setShow] = useState(false);
  const wa = options.whatsappNumber ? waLink(options.whatsappNumber, "Hello Jazzberry Villas, I would like to know more.") : null;

  useEffect(() => {
    const on = () => setShow(window.scrollY > window.innerHeight * 0.9);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, [pathname]);

  if (pathname === "/enquire") return null;
  return (
    <nav aria-label="Quick contact">
      <div inert={!show}
        className={`sticky-cta fixed inset-x-0 bottom-0 z-30 grid gap-px bg-line pb-[env(safe-area-inset-bottom)] transition-transform duration-500 ease-[var(--ease-out-expo)] md:hidden ${wa ? "grid-cols-[1fr_auto]" : ""} ${show ? "translate-y-0" : "translate-y-[110%]"}`}>
        <button type="button" onClick={() => open({ intent: "visit" })} className="flex min-h-14 cursor-pointer items-center justify-center bg-laterite px-5 text-step-m1 font-bold uppercase tracking-[0.14em] text-[#FBFAF7]">
          Book a site visit
        </button>
        {wa && <a href={wa} target="_blank" rel="noopener noreferrer" className="flex min-h-14 items-center justify-center gap-2 bg-linen px-5 text-step-m1 font-bold uppercase tracking-[0.14em]"><WhatsApp className="h-5 w-5" /> WhatsApp</a>}
      </div>
      {wa && (
        <a href={wa} target="_blank" rel="noopener noreferrer" aria-label="Chat with Jazzberry Villas on WhatsApp" inert={!show}
          className={`fixed bottom-8 right-[var(--page-margin)] z-30 hidden h-14 w-14 place-items-center rounded-full border border-line-strong bg-linen shadow-[0_10px_30px_rgb(31_26_21/0.18)] transition-all duration-500 ease-[var(--ease-out-expo)] hover:bg-sand md:grid ${show ? "scale-100 opacity-100" : "pointer-events-none scale-50 opacity-0"}`}>
          <WhatsApp className="h-6 w-6" />
        </a>
      )}
    </nav>
  );
}
