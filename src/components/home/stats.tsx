"use client";
import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/motion";

type Stat = { value: number; suffix: string; label: string };

/** Real figures from content/stats.json, counted up once when they come into view. */
export function Stats({ items }: { items: Stat[] }) {
  const ref = useRef<HTMLDListElement>(null);
  useGSAP(
    () => {
      const el = ref.current;
      if (!el || prefersReducedMotion()) return;
      el.querySelectorAll<HTMLElement>("[data-count]").forEach((n, i) => {
        const to = Number(n.dataset.count);
        const o = { v: 0 };
        n.textContent = "0";
        gsap.to(o, {
          v: to, duration: 2, delay: i * 0.12, ease: "power3.out",
          onUpdate: () => { n.textContent = Math.round(o.v).toLocaleString("en-IN"); },
          scrollTrigger: { trigger: el, start: "top 80%", once: true },
        });
      });
      gsap.fromTo(el.querySelectorAll("[data-rule]"), { scaleX: 0 }, { scaleX: 1, duration: 1.4, stagger: 0.12, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 80%", once: true } });
    },
    { scope: ref }
  );
  return (
    <dl ref={ref} className="grid grid-cols-2 gap-x-[var(--gutter)] gap-y-10 lg:grid-cols-4">
      {items.map((s) => (
        <div key={s.label} className="grid content-start gap-3">
          <dt className="eyebrow order-2">{s.label}</dt>
          <dd className="display order-1 grid gap-3 text-step-7 tabular-nums">
            <span data-rule aria-hidden="true" className="block h-px origin-left bg-line-strong" />
            <span className="sr-only">{s.value.toLocaleString("en-IN")}{s.suffix}</span>
            <span aria-hidden="true">
              <span data-count={s.value}>{s.value.toLocaleString("en-IN")}</span>
              {s.suffix && <span className="text-laterite">{s.suffix}</span>}
            </span>
          </dd>
        </div>
      ))}
    </dl>
  );
}
