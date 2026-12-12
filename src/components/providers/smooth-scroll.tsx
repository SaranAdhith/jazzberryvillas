"use client";
import Lenis from "lenis";
import { useEffect, type ReactNode } from "react";
import { gsap, ScrollTrigger, isFinePointer, prefersReducedMotion } from "@/lib/motion";

declare global {
  interface Window { __lenis?: Lenis | null }
}

/** Smooth scrolling on desktop pointers only. Phones keep native scrolling (smoother, kinder to battery). */
export function SmoothScroll({ children }: { children: ReactNode }) {
  useEffect(() => {
    if (prefersReducedMotion() || !isFinePointer()) return;
    const lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 0.9, anchors: { offset: -80 } });
    window.__lenis = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => { gsap.ticker.remove(tick); lenis.destroy(); window.__lenis = null; };
  }, []);
  return <>{children}</>;
}

export function scrollToTop() {
  const l = window.__lenis;
  if (l) l.scrollTo(0, { immediate: true, force: true });
  window.scrollTo(0, 0);
}

export function lockScroll(on: boolean) {
  document.documentElement.style.overflow = on ? "hidden" : "";
  const l = window.__lenis;
  if (l) (on ? l.stop() : l.start());
}
