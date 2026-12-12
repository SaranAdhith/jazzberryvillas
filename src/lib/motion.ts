"use client";
/**
 * Motion helpers shared by all animated components.
 * Rules (docs/PHASE-2-DESIGN-DIRECTION.md): slow expo-out entrances, scroll scenes tied to the scrollbar,
 * transform / opacity / clip-path only, and nothing at all with reduced motion.
 */
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

let registered = false;
export function registerGsap() {
  if (registered || typeof window === "undefined") return;
  gsap.registerPlugin(ScrollTrigger, useGSAP);
  gsap.defaults({ ease: "expo.out", duration: 1.2 });
  registered = true;
}
registerGsap();

export { gsap, ScrollTrigger, useGSAP };

/** True for OS reduced-motion, or when the page was opened with ?motion=off (set by the inline head script). */
export const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  (window.matchMedia("(prefers-reduced-motion: reduce)").matches || document.documentElement.classList.contains("reduced"));

export const isDesktop = () => typeof window !== "undefined" && window.matchMedia("(min-width: 64rem)").matches;

export const isFinePointer = () => typeof window !== "undefined" && window.matchMedia("(hover: hover) and (pointer: fine)").matches;

/** Run fn once the first-visit preloader has handed over (or immediately if there is none). */
export function whenIntroDone(fn: () => void): () => void {
  if (typeof document === "undefined") return () => {};
  const ds = document.documentElement.dataset;
  if (ds.intro !== "play" && ds.curtain !== "on") { fn(); return () => {}; }
  const handler = () => fn();
  window.addEventListener("jv:intro-reveal", handler, { once: true });
  return () => window.removeEventListener("jv:intro-reveal", handler);
}
