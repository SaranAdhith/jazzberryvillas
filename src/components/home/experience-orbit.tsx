"use client";
import Image from "next/image";
import { useRef, useState } from "react";
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion } from "@/lib/motion";
import { TLink } from "@/components/providers/transition";
import { Lines } from "@/components/ui-lines";
import { Reveal } from "@/components/motion/reveal";
import type { Img } from "@/lib/types";

type Card = { title: string; body: string; image: Img; focus?: string };

const STEP = 21;        // degrees between neighbouring cards on the arc
const FADE_FROM = 40;   // cards start to fade beyond this angle
const FADE_TO = 52;

/**
 * "The Cliff Experience" orbit: the cards sit on a large arc and the arc turns as you scroll.
 * The centre card is upright and sharp; cards further round tilt with the arc, shrink, blur and dim.
 * Without motion the cards are a plain grid.
 */
export function ExperienceOrbit({ eyebrow, title, lede, cards, cta, note }: {
  eyebrow: string; title: string[]; lede: string; cards: Card[]; cta: { href: string; label: string }; note?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  useGSAP(
    () => {
      const root = ref.current;
      if (!root || prefersReducedMotion()) return;
      const track = root.querySelector<HTMLElement>("[data-track]")!;
      const els = Array.from(root.querySelectorAll<HTMLElement>("[data-card]"));
      const n = els.length;
      let last = -1;

      const place = (p: number) => {
        const w = els[0].offsetWidth;
        const R = w * 2.9;
        els.forEach((el, i) => {
          const th = (i - p) * STEP;
          const a = Math.abs(th);
          const rad = (th * Math.PI) / 180;
          const x = R * Math.sin(rad);
          const y = R * (1 - Math.cos(rad));
          const scale = Math.max(0.6, 1 - a * 0.0095);
          const k = Math.min(1, a / STEP);
          const blur = Math.min(5, a * 0.238);
          const opacity = a <= FADE_FROM ? 1 : Math.max(0, 1 - (a - FADE_FROM) / (FADE_TO - FADE_FROM));
          el.style.transform = `translate(-50%, 0) translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) rotate(${th.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
          el.style.filter = a < 0.5 ? "none" : `blur(${blur.toFixed(2)}px) saturate(${(1 - 0.4 * k).toFixed(2)}) brightness(${(1 - 0.12 * k).toFixed(2)})`;
          el.style.opacity = String(opacity);
          el.style.zIndex = String(100 - Math.round(a));
          el.style.visibility = opacity === 0 ? "hidden" : "visible";
        });
        const idx = Math.max(0, Math.min(n - 1, Math.round(p)));
        if (idx !== last) { last = idx; setActive(idx); }
      };

      place(0);
      const st = ScrollTrigger.create({
        trigger: root,
        start: "top top",
        end: () => "+=" + window.innerHeight * (window.innerWidth < 768 ? 0.32 : 0.55) * (n - 1),
        pin: root.querySelector<HTMLElement>("[data-pin]"),
        scrub: 0.7,
        snap: { snapTo: 1 / (n - 1), duration: { min: 0.2, max: 0.6 }, delay: 0.08, ease: "power1.inOut" },
        invalidateOnRefresh: true,
        onUpdate: (self) => place(self.progress * (n - 1)),
        onRefresh: (self) => place(self.progress * (n - 1)),
      });
      gsap.fromTo(track, { opacity: 0, y: 60 }, { opacity: 1, y: 0, duration: 1.4, ease: "expo.out", scrollTrigger: { trigger: root, start: "top 70%", once: true } });
      return () => st.kill();
    },
    { scope: ref }
  );

  return (
    <section ref={ref} className="orbit relative bg-linen" aria-labelledby="exp-title">
      <div data-pin style={{ ["--cw" as string]: "min(max(clamp(260px, 32.6vw, 469px), min(84vw, 340px)), calc((100svh - 30rem) * 1.336))" }} className="relative flex flex-col overflow-hidden pb-[clamp(3rem,6vw,5rem)] pt-[calc(var(--header-h)+clamp(2.5rem,6vh,4.5rem))] [.motion_&]:h-[100svh] [.motion_&]:min-h-[38rem] [.motion_&]:justify-center [.motion_&]:pb-6 [.motion_&]:pt-[calc(var(--header-h)+1rem)]">
        <div className="container-x grid justify-items-center gap-4 text-center">
          <p className="eyebrow">{eyebrow}</p>
          <Reveal as="h2" variant="lines" id="exp-title" className="display text-[clamp(2.4rem,1.6rem+3vw,4.1rem)]">
            <Lines lines={[title[0], <em key="e">{title[1]}</em>]} />
          </Reveal>
          <p className="lede max-w-[52ch]">{lede}</p>
          {note && <p className="text-step-m2 text-muted">{note}</p>}
        </div>

        {/* The arc */}
        <div data-track className="relative mt-[clamp(1.5rem,4vh,3rem)] [.motion_&]:mt-[clamp(1rem,3vh,2rem)] [.motion_&]:h-[calc(var(--cw)*0.7484+1.25rem)] [.motion_&]:shrink-0 [.motion_&]:[perspective:1800px]">
          {/* Faint guide circle through the card centres (radius = 2.9 x card width) */}
          <span aria-hidden="true" className="pointer-events-none absolute left-1/2 top-[calc(var(--cw)*0.3742)] hidden aspect-square w-[calc(var(--cw)*5.8)] -translate-x-1/2 rounded-full border border-dashed border-line [.motion_&]:block" />
          <ul role="list" className="container-x grid gap-[var(--gutter)] sm:grid-cols-2 lg:grid-cols-4 [.motion_&]:block [.motion_&]:h-full [.motion_&]:max-w-none [.motion_&]:p-0">
            {cards.map((c, i) => (
              <li
                key={c.title}
                data-card
                className="relative aspect-[469/351] overflow-hidden rounded-[22px] bg-grove-deep text-white shadow-[0_20px_44px_-28px_rgb(26_29_23/0.4)] [.motion_&]:absolute [.motion_&]:left-1/2 [.motion_&]:top-0 [.motion_&]:w-[var(--cw)] [.motion_&]:min-w-[220px] [.motion_&]:origin-[50%_50%] [.motion_&]:will-change-transform"
              >
                <Image src={c.image.src} alt={c.image.alt} fill sizes="(min-width: 1024px) 470px, (min-width: 640px) 46vw, 92vw" className="object-cover" style={{ objectPosition: c.focus }} />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(14_20_16/0.1)_0%,rgb(14_20_16/0.15)_40%,rgb(14_20_16/0.82)_100%)]" />
                <div className="absolute inset-0 flex flex-col justify-between p-[clamp(1.1rem,1.8vw,1.6rem)]">
                  <div className="flex items-start justify-between gap-2">
                    <span className="rounded-full border border-white/35 bg-white/15 px-3 py-1 text-step-m2 font-medium tabular-nums tracking-[0.12em] backdrop-blur-sm">{String(i + 1).padStart(2, "0")}</span>
                    {c.image.label && <span className="tag !static">{c.image.label}</span>}
                  </div>
                  <div className="grid gap-2">
                    <h3 className="font-display text-[clamp(1.5rem,2.4vw,2.15rem)] leading-[1.05]">{c.title}</h3>
                    <p className="max-w-[38ch] text-step-m1 leading-relaxed text-white/85">{c.body}</p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="container-x relative z-[101] mt-8 grid justify-items-center gap-4 [.motion_&]:mt-0">
          <ol aria-hidden="true" className="hidden items-center gap-2 [.motion_&]:flex">
            {cards.map((c, i) => (
              <li key={c.title} className={`h-1.5 rounded-full transition-all duration-500 ${i === active ? "w-6 bg-laterite" : "w-1.5 bg-line-strong"}`} />
            ))}
          </ol>
          <TLink href={cta.href} className="btn btn-ghost">{cta.label}</TLink>
        </div>
      </div>
    </section>
  );
}
