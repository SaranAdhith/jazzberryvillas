"use client";
import Image from "next/image";
import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion, isDesktop } from "@/lib/motion";
import { TLink } from "@/components/providers/transition";
import { Arrow } from "@/components/icons";
import type { Img } from "@/lib/types";

export type RailItem = { name: string; place: string; cover: Img; coverFocus?: string };

/**
 * Featured projects. Desktop: the section pins and the row of arch cards slides sideways as you scroll,
 * each arch opening as it enters. Phones and tablets: a native swipeable row.
 */
export function AmenitiesRail({ items, title, eyebrow, link, note }: { items: RailItem[]; title: React.ReactNode; eyebrow: string; link: { href: string; label: string }; note?: string }) {
  const ref = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const section = ref.current;
      if (!section || prefersReducedMotion()) return;
      const track = section.querySelector<HTMLElement>("[data-track]")!;
      const cards = [...section.querySelectorAll<HTMLElement>("[data-card-media]")];
      gsap.fromTo(section.querySelectorAll(".line-mask > span"), { yPercent: 110 }, { yPercent: 0, duration: 1.3, scrollTrigger: { trigger: section, start: "top 75%", once: true } });

      if (!isDesktop()) {
        cards.forEach((c) => gsap.fromTo(c, { clipPath: "inset(100% 0% 0% 0% round 22px)" }, { clipPath: "inset(0% 0% 0% 0% round 22px)", duration: 1.4, scrollTrigger: { trigger: track, start: "top 85%", once: true } }));
        return;
      }
      section.classList.add("rail-pinned");
      const distance = () => Math.max(0, track.scrollWidth - window.innerWidth);
      const move = gsap.to(track, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: { trigger: section, start: "top top", end: () => `+=${distance()}`, pin: true, scrub: 0.8, invalidateOnRefresh: true },
      });
      cards.forEach((c) => {
        gsap.fromTo(c, { clipPath: "inset(100% 0% 0% 0% round 22px)" }, {
          clipPath: "inset(0% 0% 0% 0% round 22px)", duration: 1.4, ease: "expo.out",
          scrollTrigger: { trigger: c, containerAnimation: move, start: "left 95%", once: true },
        });
        const img = c.querySelector("img");
        if (img) gsap.fromTo(img, { scale: 1.2 }, { scale: 1, duration: 1.8, ease: "expo.out", scrollTrigger: { trigger: c, containerAnimation: move, start: "left 95%", once: true } });
      });
    },
    { scope: ref, revertOnUpdate: true }
  );
  useGSAP(() => () => ref.current?.classList.remove("rail-pinned"), { scope: ref });

  return (
    <section ref={ref} aria-labelledby="rail-title" className="relative overflow-hidden bg-sand text-ink">
      <div className="container-x flex flex-wrap items-end justify-between gap-6 pb-10 pt-[var(--space-section)] [.rail-pinned_&]:pt-[calc(var(--header-h)+1rem)]">
        <div className="grid gap-3">
          <p className="eyebrow">{eyebrow}</p>
          <h2 id="rail-title" className="display text-step-6"><span className="line-mask"><span>{title}</span></span></h2>
        </div>
        <TLink href={link.href} className="link-arrow">{link.label} <Arrow /></TLink>
      </div>
      <div
        data-track
        className="flex snap-x snap-mandatory gap-[var(--gutter)] overflow-x-auto px-[var(--page-margin)] pb-[var(--space-section)] [scrollbar-width:none] [.rail-pinned_&]:w-max [.rail-pinned_&]:overflow-visible [.rail-pinned_&]:pb-12 [&::-webkit-scrollbar]:hidden"
      >
        {items.map((p, i) => (
          <article key={p.name} className="group relative grid w-[78vw] shrink-0 snap-start content-start gap-2 md:w-[40vw] lg:w-[clamp(18rem,24vw,24rem)]">
            <div data-card-media className="arch relative mb-3 aspect-[3/4] bg-sand-2 [.rail-pinned_&]:aspect-auto [.rail-pinned_&]:h-[min(52svh,34rem)]">
              <Image src={p.cover.src} alt={p.cover.alt} fill sizes="(min-width: 1024px) 24vw, (min-width: 768px) 40vw, 78vw"
                className="object-cover transition-transform duration-[1200ms] ease-[var(--ease-out-expo)] group-hover:scale-[1.04]"
                style={{ objectPosition: p.coverFocus }} />
              <span className="absolute left-4 top-4 rounded-full border border-white/40 bg-white/20 px-3 py-1 text-step-m2 tabular-nums tracking-[0.12em] text-white backdrop-blur-sm">{String(i + 1).padStart(2, "0")}</span>
              {p.cover.label && <span className="tag">{p.cover.label}</span>}
            </div>
            <p className="eyebrow">{p.place}</p>
            <h3 className="display text-step-3">{p.name}</h3>
          </article>
        ))}
        <div className="grid w-[60vw] shrink-0 snap-start place-content-center md:w-[30vw] lg:w-[clamp(16rem,20vw,20rem)]">
          <TLink href={link.href} className="arch grid aspect-[3/4] w-full place-content-center gap-3 border border-line-strong p-8 text-center transition-colors hover:bg-white [.rail-pinned_&]:aspect-auto [.rail-pinned_&]:h-[min(52svh,34rem)]">
            <span className="display text-step-3">Life in the <em>community</em></span>
            <Arrow className="mx-auto h-6 w-6" />
          </TLink>
        </div>
      </div>
      {note && <p className="container-x pb-8 text-step-m2 text-muted [.rail-pinned_&]:absolute [.rail-pinned_&]:inset-x-0 [.rail-pinned_&]:bottom-0 [.rail-pinned_&]:pb-4">{note}</p>}
    </section>
  );
}
