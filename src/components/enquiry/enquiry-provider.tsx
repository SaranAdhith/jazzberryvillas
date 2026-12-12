"use client";
import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { EnquiryForm, type EnquiryOptions, type Intent } from "./enquiry-form";
import { Close } from "@/components/ui";
import { gsap, prefersReducedMotion } from "@/lib/motion";
import { lockScroll } from "@/components/providers/smooth-scroll";

type OpenArgs = { intent?: Intent; plot?: string };
const Ctx = createContext<{ open: (a?: OpenArgs) => void; options: EnquiryOptions } | null>(null);

export function useEnquiry() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useEnquiry must be used inside EnquiryProvider");
  return c;
}

const titles: Record<Intent, ReactNode> = {
  visit: <>Book a private <em>site visit</em></>,
  brochure: <>Request the <em>brochure</em></>,
  enquire: <>Enquire <em>today</em></>,
};

/** One enquiry dialog for the whole site: a side sheet on desktop, a bottom sheet on phones. */
export function EnquiryProvider({ options, children }: { options: EnquiryOptions; children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const [args, setArgs] = useState<OpenArgs>({});
  const [key, setKey] = useState(0);
  const pathname = usePathname();
  const mobile = () => window.matchMedia("(max-width: 47.99rem)").matches;

  const open = useCallback((a: OpenArgs = {}) => {
    opener.current = document.activeElement as HTMLElement;
    setArgs(a);
    setKey((k) => k + 1);
    const d = dialog.current;
    if (!d || d.open) return;
    d.showModal();
    lockScroll(true);
    if (!prefersReducedMotion() && panel.current) gsap.fromTo(panel.current, mobile() ? { yPercent: 100 } : { xPercent: 100 }, { yPercent: 0, xPercent: 0, duration: 0.7, ease: "expo.out" });
  }, []);

  const close = useCallback(() => {
    const d = dialog.current;
    if (!d?.open) return;
    const done = () => { d.close(); lockScroll(false); opener.current?.focus?.(); };
    if (prefersReducedMotion() || !panel.current) return done();
    gsap.to(panel.current, { ...(mobile() ? { yPercent: 100 } : { xPercent: 100 }), duration: 0.35, ease: "power2.in", onComplete: done });
  }, []);

  useEffect(() => { close(); }, [pathname, close]);

  const intent = args.intent ?? "enquire";
  return (
    <Ctx.Provider value={{ open, options }}>
      {children}
      <dialog ref={dialog} aria-labelledby="enquiry-title" className="sheet" data-lenis-prevent
        onCancel={(e) => { e.preventDefault(); close(); }} onClick={(e) => { if (e.target === dialog.current) close(); }}>
        <div ref={panel} className="bg-linen absolute inset-x-0 bottom-0 max-h-[92svh] overflow-y-auto border-t border-[var(--line)] px-[var(--page-margin)] pb-8 pt-6 md:inset-y-0 md:left-auto md:right-0 md:max-h-none md:w-[min(36rem,100%)] md:border-l md:border-t-0 md:px-10 md:py-10">
          <div className="mb-7 flex items-start justify-between gap-4">
            <div className="grid gap-3">
              <p className="eyebrow">Jazzberry Villas{args.plot ? ` · Plot ${args.plot}` : ""}</p>
              <h2 id="enquiry-title" className="display text-step-5">{titles[intent]}</h2>
            </div>
            <button type="button" onClick={close} className="grid h-12 w-12 flex-none cursor-pointer place-items-center rounded-full border border-line transition-colors hover:bg-ink hover:text-linen" aria-label="Close">
              <Close className="h-5 w-5" />
            </button>
          </div>
          <EnquiryForm key={key} options={options} intent={intent} plot={args.plot} idPrefix="dlg" onDone={close} />
        </div>
      </dialog>
    </Ctx.Provider>
  );
}

/** Button that opens the enquiry dialog. */
export function EnquireButton({ intent = "enquire", plot, className = "btn btn-primary", children }: { intent?: Intent; plot?: string; className?: string; children: ReactNode }) {
  const { open } = useEnquiry();
  return <button type="button" className={className} onClick={() => open({ intent, plot })} aria-haspopup="dialog">{children}</button>;
}
