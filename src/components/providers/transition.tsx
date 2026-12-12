"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { createContext, useCallback, useContext, useEffect, useRef, type ComponentProps, type ReactNode } from "react";
import { gsap, ScrollTrigger, prefersReducedMotion } from "@/lib/motion";
import { scrollToTop } from "./smooth-scroll";
import { ArchGlyph } from "@/components/icons";

const NavCtx = createContext<(href: string) => void>(() => {});
export const useNavigate = () => useContext(NavCtx);

/**
 * Page transitions: a grove-green curtain rises over the page, the route changes underneath,
 * then the curtain lifts away. Back/forward and modified clicks navigate normally.
 */
export function TransitionProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const curtain = useRef<HTMLDivElement>(null);
  const pending = useRef(false);
  const failsafe = useRef<number | undefined>(undefined);

  const reveal = useCallback(() => {
    const el = curtain.current;
    window.clearTimeout(failsafe.current);
    document.documentElement.dataset.curtain = "off";
    window.dispatchEvent(new Event("jv:intro-reveal"));
    if (!el) return;
    gsap.timeline()
      .to(el, { clipPath: "inset(0% 0% 100% 0%)", duration: 0.75, ease: "power3.inOut", delay: 0.05 })
      .set(el, { visibility: "hidden" });
  }, []);

  const navigate = useCallback(
    (href: string) => {
      const el = curtain.current;
      if (!el || prefersReducedMotion()) {
        router.push(href);
        return;
      }
      pending.current = true;
      document.documentElement.dataset.curtain = "on";
      router.prefetch(href);
      gsap.timeline()
        .set(el, { visibility: "visible", clipPath: "inset(100% 0% 0% 0%)" })
        .to(el, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.55, ease: "power3.inOut" })
        .add(() => {
          router.push(href);
          failsafe.current = window.setTimeout(() => { pending.current = false; reveal(); }, 4000);
        });
    },
    [router, reveal]
  );

  useEffect(() => {
    if (!pending.current) return;
    pending.current = false;
    scrollToTop();
    requestAnimationFrame(() => {
      ScrollTrigger.refresh();
      reveal();
    });
  }, [pathname, reveal]);

  return (
    <NavCtx.Provider value={navigate}>
      {children}
      <div
        ref={curtain}
        aria-hidden="true"
        className="fixed inset-0 z-[90] grid place-items-center bg-grove text-gold"
        style={{ visibility: "hidden", clipPath: "inset(100% 0% 0% 0%)" }}
      >
        <ArchGlyph className="h-10 w-8" />
      </div>
    </NavCtx.Provider>
  );
}

/** Internal link that plays the page transition. Falls back to a normal link for anchors, new tabs and same-page links. */
export function TLink({ href, onClick, ...rest }: ComponentProps<typeof Link> & { href: string }) {
  const navigate = useNavigate();
  const pathname = usePathname();
  return (
    <Link
      href={href}
      {...rest}
      onClick={(e) => {
        onClick?.(e);
        if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
        if (!href.startsWith("/")) return;
        const path = href.split(/[?#]/)[0];
        if (path === pathname) return;
        e.preventDefault();
        navigate(href);
      }}
    />
  );
}
