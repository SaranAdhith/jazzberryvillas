"use client";
import Image from "next/image";
import { useRef, useState } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/motion";
import { TLink } from "@/components/providers/transition";
import { Lines } from "@/components/ui-lines";
import { Reveal } from "@/components/motion/reveal";
import type { Img } from "@/lib/types";

type Card = { label: string; tag: string; words: string[]; image: Img; focus?: string };

/**
 * "More Than a Getaway": an olive section whose cards travel sideways while the section is pinned,
 * with a timeline underneath whose dot follows along. Here the stops are the generations
 * the Wellness Assured brochure is written for, instead of times of day.
 * Phones and reduced motion: a swipeable row (native horizontal scroll with snap points).
 */
export function GenerationsTrack({ eyebrow, title, lede, cards, cta }: {
  eyebrow: string; title: string[]; lede: string; cards: Card[]; cta: { href: string; label: string };
}) {
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  useGSAP(
    () => {
      const root = ref.current;
      if (!root || prefersReducedMotion()) return;
      const mm = gsap.matchMedia();
      mm.add("(min-width: 48rem)", () => {
        root.classList.add("gen-pinned");
        const rail = root.querySelector<HTMLElement>("[data-rail]")!;
        const dot = root.querySelector<HTMLElement>("[data-dot]")!;
        const fill = root.querySelector<HTMLElement>("[data-fill]")!;
        const n = cards.length;
        const distance = () => Math.max(0, rail.scrollWidth - rail.clientWidth);
        let last = -1;
        gsap.set(rail, { overflow: "visible" });
        const inner = rail.firstElementChild as HTMLElement;
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: root, start: "top top", end: () => "+=" + (distance() + window.innerHeight * 0.4),
            pin: true, scrub: 0.7, invalidateOnRefresh: true,
            snap: { snapTo: 1 / (n - 1), duration: { min: 0.2, max: 0.6 }, delay: 0.08, ease: "power1.inOut" },
            onUpdate: (self) => {
              const i = Math.round(self.progress * (n - 1));
              if (i !== last) { last = i; setActive(i); }
            },
          },
        });
        tl.fromTo(inner, { x: 0 }, { x: () => -distance(), ease: "none" }, 0)
          .fromTo(dot, { left: "0%" }, { left: "100%", ease: "none" }, 0)
          .fromTo(fill, { scaleX: 0 }, { scaleX: 1, ease: "none" }, 0);
        return () => { root.classList.remove("gen-pinned"); gsap.set(rail, { clearProps: "overflow" }); };
      });
      return () => mm.revert();
    },
    { scope: ref }
  );

  return (
    <section ref={ref} className="on-dark relative overflow-hidden bg-grove text-on-dark" aria-labelledby="gen-title" data-header="dark">
      <div className="flex flex-col pb-[clamp(2.5rem,6vh,4.5rem)] pt-[calc(var(--header-h)+clamp(2rem,5vh,4rem))] [.gen-pinned_&]:h-[100svh] [.gen-pinned_&]:min-h-[40rem]">
        <div className="container-x grid items-end gap-6 lg:grid-cols-[1.2fr_1fr]">
          <div className="grid gap-4">
            <p className="eyebrow">{eyebrow}</p>
            <Reveal as="h2" variant="lines" id="gen-title" className="display text-step-6 text-white">
              <Lines lines={[title[0], <em key="e">{title[1]}</em>]} />
            </Reveal>
          </div>
          <div className="grid gap-5 lg:justify-items-end lg:text-right">
            <p className="lede max-w-[44ch]">{lede}</p>
            <TLink href={cta.href} className="btn btn-ghost-light">{cta.label}</TLink>
          </div>
        </div>

        <div data-rail tabIndex={0} role="region" aria-label={`${title.join(" ")}: ${cards.length} cards, scroll sideways`} className="mt-[clamp(2rem,5vh,3.5rem)] flex-1 snap-x snap-mandatory overflow-x-auto px-[var(--page-margin)] [scrollbar-width:none] [.gen-pinned_&]:min-h-0 [.gen-pinned_&]:snap-none [&::-webkit-scrollbar]:hidden">
          <ol role="list" className="flex h-full w-max gap-[clamp(1rem,2vw,2rem)]">
            {cards.map((c, i) => (
              <li key={c.label} className="w-[86vw] shrink-0 snap-center md:w-[min(78vw,64rem)] [.gen-pinned_&]:h-full">
                <article className="grid h-full overflow-hidden rounded-[22px] border border-white/15 bg-white/[0.05] md:grid-cols-[1.1fr_1fr]">
                  <div className="relative aspect-[4/3] md:aspect-auto">
                    <Image src={c.image.src} alt={c.image.alt} fill sizes="(min-width: 768px) 40vw, 86vw" className="object-cover" style={{ objectPosition: c.focus }} />
                    {c.image.label && <span className="tag">{c.image.label}</span>}
                  </div>
                  <div className="flex flex-col justify-center gap-4 p-[clamp(1.4rem,3vw,2.75rem)]">
                    <h3 className="font-display text-[clamp(2.6rem,5vw,4.6rem)] leading-[0.95] tracking-[-0.02em] text-white">{c.label}</h3>
                    <p className="eyebrow !text-on-dark-muted">{String(i + 1).padStart(2, "0")} / {String(cards.length).padStart(2, "0")}</p>
                    <p className="font-display text-[clamp(1.15rem,1.6vw,1.45rem)] italic leading-snug text-amber">{c.tag}</p>
                    <ul role="list" className="flex flex-wrap gap-2 pt-1">
                      {c.words.map((w) => <li key={w} className="rounded-full border border-white/25 px-3 py-1 text-step-m2 tracking-[0.06em] text-on-dark">{w}</li>)}
                    </ul>
                  </div>
                </article>
              </li>
            ))}
          </ol>
        </div>

        {/* Timeline */}
        <div className="container-x mt-[clamp(1.5rem,4vh,2.5rem)] hidden [.gen-pinned_&]:block" aria-hidden="true">
          <div className="relative mx-[6%]">
            <span className="block h-px bg-white/25" />
            <span data-fill className="absolute inset-x-0 top-0 block h-px origin-left bg-amber" />
            <span data-dot className="absolute top-0 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber shadow-[0_0_0_6px_rgb(255_212_105/0.18)]" />
            <ol className="relative mt-5 flex justify-between">
              {cards.map((c, i) => (
                <li key={c.label} className={`w-0 whitespace-nowrap text-center text-step-m1 transition-colors duration-500 [&>span]:inline-block [&>span]:-translate-x-1/2 ${i === active ? "text-white" : "text-on-dark-muted"}`}>
                  <span>{c.label}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
