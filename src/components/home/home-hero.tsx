"use client";
import Image from "next/image";
import { useRef, useState } from "react";
import s from "./home-hero.module.css";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/motion";
import { Lines } from "@/components/ui-lines";
import { d } from "@/components/motion/hero-intro";
import type { Img } from "@/lib/types";

type Props = {
  kicker: string;
  title: string | string[];
  /** Where the words sit on the opening image. */
  layout?: "top" | "center";
  lede: string;
  image: Img & { focus?: string };
  landing: { before: string; accent: string; sub: string; cta: { href: string; label: string } };
};

/**
 * The opening scene (Cliff "opening"): pinned for two screens while the photo pushes in,
 * the headline lifts away and a centred statement fades up.
 */
export function HomeHero({ kicker, title, lede, image, landing, layout = "top" }: Props) {
  const ref = useRef<HTMLElement>(null);
  const [on, setOn] = useState(false);
  const [scene, setScene] = useState(false);

  useGSAP(
    () => {
      const root = ref.current;
      if (!root || prefersReducedMotion()) return;
      setScene(true);
      const img = root.querySelector<HTMLElement>("[data-media] img");
      const hero = root.querySelector<HTMLElement>("[data-hero-text]");
      const shade = root.querySelector<HTMLElement>("[data-shade]");
      const cue = root.querySelector<HTMLElement>("[data-cue]");
      requestAnimationFrame(() => {
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: root, start: "top top", end: "bottom bottom", scrub: 0.6, invalidateOnRefresh: true,
            onUpdate: (self) => setOn(self.progress > 0.38),
          },
        });
        tl.fromTo(img, { scale: 1.04 }, { scale: 1.2, duration: 1 }, 0)
          .fromTo(hero, { opacity: 1, y: 0 }, { opacity: 0, y: () => -window.innerHeight * 0.08, duration: 0.32 }, 0)
          .fromTo(cue, { opacity: 1 }, { opacity: 0, duration: 0.12 }, 0)
          .fromTo(shade, { opacity: 0 }, { opacity: 1, duration: 0.45 }, 0.25);
      });
    },
    { scope: ref }
  );

  return (
    <section ref={ref} className={`${s.opening} ${s.scene} ${s[layout]}`} aria-labelledby="home-title" data-header="dark">
      <div className={s.stage}>
        <div className={s.media} data-media>
          <Image src={image.src} alt={image.alt} fill preload quality={85} sizes="100vw" className="object-cover" style={{ objectPosition: image.focus }} />
        </div>
        <div className={s.shade} data-shade />
        {image.label && <p className={s.tag}>{image.label}</p>}
        <div className={s.hero} data-hero-text>
          <div className="container-x w-full">
            <p className={s.eyebrow}>
              <span data-hero="rise" style={d(0.1)}>{kicker}</span>
              <i className={s.rule} aria-hidden="true" />
            </p>
            <div className={s.row}>
              <h1 id="home-title" className={s.title} data-hero="lines" style={d(0.2)}>
                <Lines lines={Array.isArray(title) ? title : [title]} />
              </h1>
              <p className={s.lede} data-hero="lift" style={d(0.55)}>{lede}</p>
            </div>
          </div>
        </div>
        <p className={s.cue} data-cue aria-hidden="true"><span>Scroll</span><i /></p>
        <div className={`${s.landing} ${on ? s.on : ""}`}>
          <p className={s.landingTitle}>{landing.before} <span className={s.accent}>{landing.accent}</span></p>
          <p className={s.landingSub}>{landing.sub}</p>
          <a href={landing.cta.href} className={s.pill} tabIndex={scene && !on ? -1 : undefined}>{landing.cta.label}<span aria-hidden="true">→</span></a>
        </div>
      </div>
    </section>
  );
}
