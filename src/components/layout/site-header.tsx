"use client";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { TLink } from "@/components/providers/transition";
import { useEnquiry } from "@/components/enquiry/enquiry-provider";
import { lockScroll } from "@/components/providers/smooth-scroll";
import { gsap, prefersReducedMotion } from "@/lib/motion";
import { Phone, WhatsApp } from "@/components/icons";
import { Wordmark } from "@/components/ui";
import { waLink } from "@/lib/content";

type Item = { href: string; label: string };

/**
 * Header in the same pattern as the Cholan Properties site: the wordmark on the left and a frosted-glass pill
 * on the right. On the home page the pill starts closed (just the menu toggle) and opens out into the full link
 * row once you scroll past the opening scene. Over light sections the pill turns white with dark text.
 * On phones the toggle opens a bottom sheet instead.
 */
export function SiteHeader({ nav, place }: { nav: Item[]; place: string }) {
  const pathname = usePathname();
  const { open, options } = useEnquiry();
  const home = pathname === "/";
  const [wide, setWide] = useState(!home);
  const [solid, setSolid] = useState(!home);
  const [scrolled, setScrolled] = useState(false);
  const [sheet, setSheet] = useState(false);
  const [phoneView, setPhoneView] = useState(false);
  const items = useRef<HTMLDivElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const first = useRef(true);

  const isPhone = () => window.matchMedia("(max-width: 47.99rem)").matches;

  const animate = useCallback((to: boolean, smooth: boolean) => {
    const el = items.current;
    if (!el) return;
    if (isPhone()) { gsap.set(el, { clearProps: "width" }); return; }
    const from = el.style.width;
    el.style.width = "auto";
    const w = el.scrollWidth;
    el.style.width = from;
    const dur = smooth && !prefersReducedMotion() ? 0.75 : 0;
    gsap.to(el, { width: to ? w : 0, duration: dur, ease: "power3.inOut", onComplete: () => { if (to) el.style.width = "auto"; } });
    gsap.to(el.children, { opacity: to ? 1 : 0, y: to ? 0 : 5, duration: smooth ? 0.45 : 0, ease: "power2.out", stagger: to ? 0.045 : 0, delay: to && smooth ? 0.18 : 0 });
  }, []);

  useEffect(() => {
    let side: boolean | null = null;
    const threshold = () => (home && !prefersReducedMotion() ? window.innerHeight * 2 : home ? window.innerHeight * 0.8 : -1);
    const check = () => {
      const past = window.scrollY > threshold();
      if (past !== side) { side = past; setWide(past); }
      const y = 40;
      let dark = false;
      document.querySelectorAll<HTMLElement>("[data-header='dark']").forEach((s) => {
        const r = s.getBoundingClientRect();
        if (r.top <= y && r.bottom > y) dark = true;
      });
      setSolid(!dark);
      setScrolled(window.scrollY > 24);
    };
    let raf = 0;
    const onScroll = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(check); };
    check();
    const t = window.setTimeout(check, 400);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); window.clearTimeout(t); cancelAnimationFrame(raf); };
  }, [home, pathname]);

  useEffect(() => { animate(wide, !first.current); first.current = false; }, [wide, animate]);
  useEffect(() => {
    const onResize = () => animate(wide, false);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [wide, animate]);

  useEffect(() => { setSheet(false); }, [pathname]);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 47.99rem)");
    const on = () => setPhoneView(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  useEffect(() => {
    const el = sheetRef.current;
    if (!el) return;
    lockScroll(sheet);
    if (sheet) {
      if (!prefersReducedMotion()) {
        gsap.fromTo(el, { yPercent: 105 }, { yPercent: 0, duration: 0.6, ease: "expo.out" });
        gsap.fromTo(el.querySelectorAll("[data-sheet-item]"), { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.5, stagger: 0.04, delay: 0.15, ease: "power2.out" });
      }
      requestAnimationFrame(() => el.querySelector<HTMLElement>("a")?.focus());
    }
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape" && sheet) { setSheet(false); toggleRef.current?.focus(); } };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [sheet]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(href + "/"));
  const onToggle = () => (isPhone() ? setSheet((s) => !s) : setWide((w) => !w));
  const book = () => { setSheet(false); open({ intent: "visit" }); };
  const expanded = phoneView ? sheet : wide;

  return (
    <>
      <header
        className={[
          "pointer-events-none fixed inset-x-0 top-0 z-50 flex items-center justify-between gap-8 px-[var(--page-margin)] py-[clamp(0.9rem,2.4vh,1.5rem)]",
          "before:pointer-events-none before:absolute before:inset-0 before:-z-10 before:bg-[linear-gradient(rgb(14_20_16/0.42),rgb(14_20_16/0))] before:transition-opacity before:duration-500",
          solid ? "before:opacity-0" : "before:opacity-100",
          scrolled ? (solid ? "max-md:border-b max-md:border-line max-md:bg-linen/85 max-md:backdrop-blur-md" : "max-md:bg-grove-deep/55 max-md:backdrop-blur-md") : "",
          "transition-[background-color] duration-500",
        ].join(" ")}
      >
        <TLink href="/" className={`pointer-events-auto relative flex min-h-12 items-center transition-colors duration-500 ${solid ? "text-ink" : "text-white"}`}>
          <Wordmark className="text-[0.95rem] md:text-[1.05rem]" /><span className="sr-only">, home</span>
        </TLink>

        <nav
          aria-label="Primary"
          className={[
            "pointer-events-auto flex items-center rounded-[18px] border p-[0.4rem] backdrop-blur-[16px] backdrop-saturate-[1.4] transition-[background-color,border-color] duration-500",
            solid ? "border-line bg-white/80" : "border-white/35 bg-white/[0.17]",
          ].join(" ")}
        >
          <div ref={items} className="hidden items-center gap-[clamp(1rem,2.2vw,2.2rem)] overflow-hidden whitespace-nowrap md:flex" style={{ width: wide ? "auto" : 0 }} inert={!wide}>
            <ul className="flex items-center gap-[clamp(1rem,2.2vw,2.2rem)] pl-[1.1rem]" role="list">
              {nav.map((n) => (
                <li key={n.href}>
                  <TLink href={n.href} aria-current={isActive(n.href) ? "page" : undefined}
                    className={`group relative inline-flex min-h-11 items-center text-[clamp(0.9rem,0.86rem+0.18vw,1.1rem)] transition-colors duration-500 ${solid ? "text-ink" : "text-white"}`}>
                    {n.label}
                    <span className={`absolute inset-x-0 bottom-2 h-px origin-left bg-current transition-transform duration-500 ease-[var(--ease-out-expo)] ${isActive(n.href) ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"}`} />
                  </TLink>
                </li>
              ))}
            </ul>
            <button type="button" onClick={book} aria-haspopup="dialog"
              className="rounded-[10px] bg-amber px-[1.6em] py-[0.95em] font-ui text-step-m1 font-semibold tracking-[0.01em] text-laterite transition-[background-color,transform] duration-300 hover:-translate-y-px hover:bg-[#FFC93C]">
              Book a visit
            </button>
          </div>
          <button ref={toggleRef} type="button" onClick={onToggle} aria-expanded={expanded} aria-controls={phoneView ? "nav-sheet" : undefined}
            className={`flex h-11 flex-col justify-center gap-[6px] overflow-hidden rounded-[12px] transition-[width,opacity,padding] duration-500 ease-[var(--ease-out-expo)] ${wide ? "w-11 px-3 md:pointer-events-none md:w-0 md:px-0 md:opacity-0" : "w-11 px-3"}`}>
            <span className="sr-only">{expanded ? "Close menu" : "Open menu"}</span>
            <span aria-hidden="true" className={`block h-[1.5px] rounded transition-[transform,background-color] duration-500 ${solid ? "bg-ink" : "bg-white"} ${sheet ? "translate-y-[3.75px] rotate-45" : ""}`} />
            <span aria-hidden="true" className={`block h-[1.5px] self-end rounded transition-[transform,width,background-color] duration-500 ${solid ? "bg-ink" : "bg-white"} ${sheet ? "w-full -translate-y-[3.75px] -rotate-45" : "w-[68%]"}`} />
          </button>
        </nav>
      </header>

      <div className={`fixed inset-0 z-40 bg-grove-deep/50 transition-opacity duration-500 md:hidden ${sheet ? "opacity-100" : "pointer-events-none opacity-0"}`} onClick={() => setSheet(false)} aria-hidden="true" />
      <div ref={sheetRef} id="nav-sheet" inert={!sheet} data-lenis-prevent
        className={`on-dark fixed inset-x-3 bottom-3 z-[45] max-h-[85svh] overflow-y-auto rounded-[22px] border border-white/15 bg-grove-deep/95 p-6 text-on-dark backdrop-blur-xl md:hidden ${sheet ? "visible" : "invisible translate-y-[105%]"}`}>
        <nav aria-label="Menu">
          <ul className="grid" role="list">
            {nav.map((n) => (
              <li key={n.href} data-sheet-item className="border-b border-white/10">
                <TLink href={n.href} className="flex min-h-12 items-center justify-between py-1 text-step-1" aria-current={isActive(n.href) ? "page" : undefined}>
                  {n.label}
                  {isActive(n.href) && <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-amber" />}
                </TLink>
              </li>
            ))}
          </ul>
          <div className="mt-5 grid gap-3" data-sheet-item>
            <button type="button" onClick={book} className="min-h-12 rounded-[10px] bg-amber font-ui font-semibold text-laterite">Book a visit</button>
            {(options.phone || options.whatsappNumber) && (
              <div className="flex gap-2">
                {options.phone && <a className="btn btn-ghost-light btn-sm flex-1" href={`tel:${options.phone.tel}`}><Phone className="h-4 w-4" />Call</a>}
                {options.whatsappNumber && <a className="btn btn-ghost-light btn-sm flex-1" href={waLink(options.whatsappNumber, "Hello Jazzberry Villas, I would like to know more.")} target="_blank" rel="noopener noreferrer"><WhatsApp className="h-4 w-4" />WhatsApp</a>}
              </div>
            )}
            <p className="text-step-m1 text-on-dark-muted">{place}</p>
          </div>
        </nav>
      </div>
    </>
  );
}
