"use client";
import { useRef, type ElementType, type ReactNode, type ComponentPropsWithoutRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/motion";

type Variant = "rise" | "blur" | "lines" | "arch" | "stagger" | "fade" | "clip";

type Props<T extends ElementType> = {
  as?: T;
  variant?: Variant;
  delay?: number;
  start?: string;
  children: ReactNode;
} & Omit<ComponentPropsWithoutRef<T>, "as" | "children">;

/**
 * Scroll-triggered entrance. Content is visible without JS and with reduced motion;
 * the animation is only applied on the client.
 *  rise    — fades up 28px
 *  blur    — fades up from a soft blur (Laterite's signature)
 *  lines   — each .line-mask > span rises out of its mask
 *  arch    — clips open upward in an arch, the image inside settles from 1.2x
 *  clip    — rectangular clip upward
 *  stagger — direct children rise one after another
 */
export function Reveal<T extends ElementType = "div">({ as, variant = "rise", delay = 0, start = "top 88%", children, ...rest }: Props<T>) {
  const Tag = (as ?? "div") as ElementType;
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el || prefersReducedMotion()) return;
      const st = { trigger: el, start, once: true };
      switch (variant) {
        case "lines":
          gsap.fromTo(el.querySelectorAll(".line-mask > span"), { yPercent: 110 }, { yPercent: 0, duration: 1.3, stagger: 0.1, delay, scrollTrigger: st });
          break;
        case "arch": {
          gsap.fromTo(el, { clipPath: "inset(100% 0% 0% 0% round 22px)" }, { clipPath: "inset(0% 0% 0% 0% round 22px)", duration: 1.6, delay, scrollTrigger: st, clearProps: "clipPath" });
          const img = el.querySelector("img");
          if (img) gsap.fromTo(img, { scale: 1.2 }, { scale: 1, duration: 2, delay, scrollTrigger: st, clearProps: "transform" });
          break;
        }
        case "clip": {
          gsap.fromTo(el, { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.4, delay, scrollTrigger: st, clearProps: "clipPath" });
          const img = el.querySelector("img");
          if (img) gsap.fromTo(img, { scale: 1.15 }, { scale: 1, duration: 1.8, delay, scrollTrigger: st, clearProps: "transform" });
          break;
        }
        case "stagger":
          gsap.fromTo(el.children, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 1, stagger: 0.08, delay, ease: "power3.out", scrollTrigger: st });
          break;
        case "blur":
          gsap.fromTo(el, { opacity: 0, y: 24, filter: "blur(8px)" }, { opacity: 1, y: 0, filter: "blur(0px)", duration: 1.2, delay, ease: "power3.out", scrollTrigger: st, clearProps: "filter" });
          break;
        case "fade":
          gsap.fromTo(el, { opacity: 0 }, { opacity: 1, duration: 1, delay, ease: "power2.out", scrollTrigger: st });
          break;
        default:
          gsap.fromTo(el, { opacity: 0, y: 28 }, { opacity: 1, y: 0, duration: 1.1, delay, ease: "power3.out", scrollTrigger: st });
      }
    },
    { scope: ref }
  );

  return (
    <Tag ref={ref} {...rest}>
      {children}
    </Tag>
  );
}

/** Subtle parallax on an image inside an overflow-hidden frame. */
export function Parallax({ children, amount = 6, className }: { children: ReactNode; amount?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const el = ref.current;
      if (!el || prefersReducedMotion()) return;
      const inner = el.firstElementChild as HTMLElement | null;
      if (!inner) return;
      gsap.set(inner, { scale: 1 + (amount * 2.2) / 100 });
      gsap.fromTo(inner, { yPercent: -amount }, { yPercent: amount, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
    },
    { scope: ref }
  );
  return <div ref={ref} className={`overflow-hidden ${className ?? ""}`}>{children}</div>;
}
