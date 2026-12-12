"use client";
import Image from "next/image";
import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/motion";
import { TLink } from "@/components/providers/transition";
import { EnquireButton } from "@/components/enquiry/enquiry-provider";
import { Lines } from "@/components/ui-lines";
import { Reveal } from "@/components/motion/reveal";
import type { Img } from "@/lib/types";

export type StackItem = {
  name: string;
  place: string;
  tag: string;
  body: string;
  facts: string[];
  image: Img & { focus?: string };
  inset?: Img;
  href?: string;            // page to open; without one the button opens the enquiry form
  cta?: string;
  contain?: boolean;        // show the whole image (drawings) instead of cropping it
};

/**
 * "Stay a Little Longer": large cards that stack as you scroll. Each card sticks below the header;
 * as the next one slides over it, the one underneath settles back (scale 0.93, darker).
 * Phones and reduced motion get a plain list.
 */
export function StackCards({ id, eyebrow, title, lede, items, link }: {
  id: string; eyebrow: string; title: string[]; lede: string; items: StackItem[]; link?: { href: string; label: string };
}) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const root = ref.current;
      if (!root || prefersReducedMotion()) return;
      const mm = gsap.matchMedia();
      mm.add("(min-width: 64rem)", () => {
        const lis = Array.from(root.querySelectorAll<HTMLElement>("[data-stack]"));
        lis.forEach((li, i) => {
          const next = lis[i + 1];
          if (!next) return;
          const card = li.querySelector<HTMLElement>("[data-card]")!;
          gsap.fromTo(card, { scale: 1, filter: "brightness(1)" }, {
            scale: 0.93, filter: "brightness(0.74)", ease: "none",
            scrollTrigger: { trigger: next, start: "top bottom", end: () => `top ${parseFloat(getComputedStyle(next).top) || 108}px`, scrub: true, invalidateOnRefresh: true },
          });
        });
      });
      return () => mm.revert();
    },
    { scope: ref }
  );

  return (
    <section ref={ref} id={id} className="section bg-linen" aria-labelledby={`${id}-title`}>
      <div className="container-x">
        <div className="mb-[clamp(2.5rem,6vw,5rem)] grid items-end gap-6 lg:grid-cols-[1.2fr_1fr]">
          <div className="grid gap-4">
            <p className="eyebrow">{eyebrow}</p>
            <Reveal as="h2" variant="lines" id={`${id}-title`} className="display text-step-6">
              <Lines lines={[title[0], <em key="e">{title[1]}</em>]} />
            </Reveal>
          </div>
          <div className="grid gap-5 lg:justify-items-end lg:text-right">
            <p className="lede max-w-[44ch]">{lede}</p>
            {link && <TLink href={link.href} className="link-arrow">{link.label} <span aria-hidden="true">→</span></TLink>}
          </div>
        </div>

        <ol role="list" className="grid gap-[var(--gutter)] lg:gap-[8vh]">
          {items.map((it, i) => (
            <li key={it.name} data-stack className="lg:sticky lg:top-[calc(var(--header-h)+2.25rem)]">
              <article data-card className="grid origin-top overflow-hidden rounded-[28px] border border-line bg-white p-3 shadow-[0_30px_60px_-40px_rgb(26_29_23/0.35)] md:p-4 lg:h-[min(76svh,40rem)] lg:grid-cols-[1.3fr_1fr]">
                <div className="relative aspect-[4/3] overflow-hidden rounded-[20px] bg-sand lg:aspect-auto">
                  <Image src={it.image.src} alt={it.image.alt} fill sizes="(min-width: 1024px) 56vw, 92vw" className={it.contain ? "object-contain p-4" : "object-cover"} style={{ objectPosition: it.image.focus }} />
                  {it.image.label && <span className="tag">{it.image.label}</span>}
                </div>
                <div className="flex flex-col gap-6 p-[clamp(1.25rem,3vw,2.75rem)] lg:justify-between">
                  <div className="grid gap-5">
                    <p className="flex items-center gap-4 text-step-m1 tabular-nums tracking-[0.12em] text-muted">
                      <span>{String(i + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}</span>
                      <span aria-hidden="true" className="h-px flex-1 bg-line" />
                    </p>
                    <div className="grid gap-2">
                      <h3 className="font-display text-[clamp(2rem,3.1vw,2.75rem)] leading-[1.02] tracking-[-0.02em]">{it.name}</h3>
                      <p className="tagline text-[clamp(1.2rem,1.7vw,1.55rem)] leading-snug">{it.tag}</p>
                    </div>
                    <p className="text-muted">{it.body}</p>
                    {it.facts.length > 0 && (
                      <ul role="list" className="flex flex-wrap gap-2">
                        {it.facts.map((f) => <li key={f} className="rounded-full border border-line px-3 py-1 text-step-m1 text-muted">{f}</li>)}
                      </ul>
                    )}
                    <p className="text-step-m1 text-muted">{it.place}</p>
                  </div>
                  <div className="flex items-end justify-between gap-4">
                    {it.href ? (
                      <TLink href={it.href} className="btn btn-ghost">{it.cta ?? "Explore"}</TLink>
                    ) : (
                      <EnquireButton intent="enquire" className="btn btn-ghost">{it.cta ?? `Ask about ${it.name}`}</EnquireButton>
                    )}
                    {it.inset && (
                      <div className="relative hidden h-[4.5rem] w-24 shrink-0 overflow-hidden rounded-[12px] sm:block">
                        <Image src={it.inset.src} alt="" fill sizes="96px" className="object-cover" />
                      </div>
                    )}
                  </div>
                </div>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
