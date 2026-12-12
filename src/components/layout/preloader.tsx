"use client";
import { useEffect, useRef } from "react";
import { gsap } from "@/lib/motion";
import { Wordmark } from "@/components/ui";

/**
 * First-visit splash (home page only, once per browser session, never with reduced motion):
 * the wordmark, a hairline that fills with gold, then the screen lifts to reveal the opening scene.
 * The fill follows real loading (fonts and the opening image), with a minimum and a maximum time.
 * An inline <head> script decides whether it plays (data-intro="play") so nothing flashes;
 * a CSS fail-safe removes it after 6 s if JavaScript stalls.
 */
export function Preloader({ line }: { line: string }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const d = document.documentElement;
    const el = root.current;
    if (d.dataset.intro !== "play" || !el) return;
    el.style.animation = "none"; // JavaScript is running, so the CSS fail-safe is not needed

    const fill = el.querySelector<HTMLElement>("[data-fill]")!;
    const inner = el.querySelector<HTMLElement>("[data-inner]")!;
    const p = { v: 0 };
    const draw = () => { fill.style.transform = `scaleX(${p.v})`; };

    const hero = document.querySelector<HTMLImageElement>("[data-media] img");
    const ready = Promise.race([
      Promise.all([
        document.fonts?.ready ?? Promise.resolve(),
        hero ? (hero.complete ? hero.decode().catch(() => {}) : new Promise((r) => { hero.addEventListener("load", r, { once: true }); hero.addEventListener("error", r, { once: true }); })) : Promise.resolve(),
      ]),
      new Promise((r) => setTimeout(r, 2800)),
    ]);

    const finish = () => { try { sessionStorage.setItem("jv-intro", "1"); } catch {} d.dataset.intro = "done"; };

    const run = gsap.to(p, { v: 0.85, duration: 1.4, ease: "power1.inOut", onUpdate: draw });
    let tl: gsap.core.Timeline | null = null;
    let cancelled = false;
    Promise.all([ready, run.then()]).then(() => {
      if (cancelled) return;
      tl = gsap.timeline({ onComplete: finish })
        .to(p, { v: 1, duration: 0.45, ease: "power2.out", onUpdate: draw })
        .to(inner, { opacity: 0, y: -14, duration: 0.5, ease: "power2.in" }, "+=0.15")
        .to(el, { clipPath: "inset(0% 0% 100% 0%)", duration: 1.05, ease: "power3.inOut" }, "-=0.1")
        .add(() => { d.dataset.intro = "reveal"; window.dispatchEvent(new Event("jv:intro-reveal")); }, "-=0.85");
    });
    return () => { cancelled = true; run.kill(); tl?.kill(); };
  }, []);

  return (
    <div ref={root} className="preloader" aria-hidden="true">
      <div data-inner className="grid justify-items-center gap-7">
        <Wordmark className="text-[1.5rem] text-white" />
        <span className="block h-px w-[min(15rem,56vw)] overflow-hidden bg-white/20">
          <i data-fill className="block h-full w-full origin-left bg-amber" style={{ transform: "scaleX(0)" }} />
        </span>
        <p className="pl-[0.34em] text-step-m1 uppercase tracking-[0.34em] text-white/80">{line}</p>
      </div>
    </div>
  );
}

/** Inline <head> script: decide before first paint whether motion is on and whether the preloader plays. */
export const introScript = `(function(){var d=document.documentElement;try{var r=window.matchMedia('(prefers-reduced-motion: reduce)').matches||/[?&]motion=off/.test(location.search);d.classList.add(r?'reduced':'motion');d.dataset.intro=(!r&&location.pathname==='/'&&!sessionStorage.getItem('jv-intro'))?'play':'done';}catch(e){d.classList.add('motion');d.dataset.intro='done';}})();`;
