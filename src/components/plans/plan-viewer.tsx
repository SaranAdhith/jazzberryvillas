"use client";
import Image from "next/image";
import { useState } from "react";
import type { Img } from "@/lib/content";
import { Arrow } from "@/components/ui";
import { EnquireButton } from "@/components/enquiry/enquiry-provider";
import { ZoomButton } from "./zoom-dialog";

export type ViewerPlan = { floor: string; image: Img; text: string | null; rooms: { name: string; size: string | null }[]; zoomable: boolean };
export type ViewerType = { key: string; title: string; eyebrow?: string; summary: string | null; facts: { label: string; value: string }[]; points: string[]; plans: ViewerPlan[]; caveat: string };

/** Floor plans on a light panel: choose a villa type, then a floor. The room list repeats what the drawing shows, as text. */
export function PlanViewer({ types }: { types: ViewerType[] }) {
  const [t, setT] = useState(0);
  const [f, setF] = useState(0);
  const type = types[t];
  const plan = type.plans[Math.min(f, type.plans.length - 1)];
  const tall = plan.image.height > plan.image.width;

  return (
    <div className="paper">
      <div className="flex flex-wrap gap-2 border-b border-line p-3" role="group" aria-label="Villa type">
        {types.map((x, i) => (
          <button key={x.key} type="button" aria-pressed={i === t} onClick={() => { setT(i); setF(0); }}
            className="chip cursor-pointer whitespace-nowrap">
            {x.title}
          </button>
        ))}
      </div>

      <div className="grid gap-(--space-l) p-(--space-m) lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-(--space-xl) lg:p-(--space-l)">
        <div className="grid content-start gap-(--space-s)">
          {type.plans.length > 1 && (
            <div className="flex gap-2" role="group" aria-label="Floor">
              {type.plans.map((p, i) => (
                <button key={p.floor} type="button" aria-pressed={i === f} onClick={() => setF(i)}
                  className="chip cursor-pointer">
                  {p.floor}
                </button>
              ))}
            </div>
          )}
          <figure className="grid gap-3">
            <div className="plan-stage grid place-items-center p-3">
              <Image key={plan.image.src} src={plan.image.src} width={plan.image.width} height={plan.image.height} alt={plan.image.alt} quality={85}
                sizes="(min-width: 64rem) 50vw, 100vw" className={`h-auto ${tall ? "max-h-[46rem] w-auto" : "w-full"} ${plan.zoomable ? "" : "max-w-[18rem]"}`} />
            </div>
            <figcaption className="flex flex-wrap items-center justify-between gap-3">
              <span className="caveat">{type.caveat}</span>
              {plan.zoomable && <ZoomButton image={plan.image} title={`${type.title} · ${plan.floor}`} caveat={type.caveat}>Enlarge the plan</ZoomButton>}
            </figcaption>
          </figure>
        </div>

        <div className="grid content-start gap-(--space-m)" aria-live="polite">
          <div className="grid gap-2">
            {type.eyebrow && <p className="eyebrow">{type.eyebrow}</p>}
            <h3 className="display text-step-5">{type.title}</h3>
            <p className="label">{plan.floor}</p>
          </div>
          {type.summary && <p className="lede">{type.summary}</p>}
                    {type.facts.length > 0 && (
            <dl className="grid grid-cols-3 gap-(--space-s) border-y border-(--line) py-(--space-s)">
              {type.facts.map((x) => (
                <div key={x.label}><dt className="font-display text-step-4 leading-none">{x.value}</dt><dd className="label mt-1.5">{x.label}</dd></div>
              ))}
            </dl>
          )}
          {type.points.length > 0 && <ul role="list" className="flex flex-wrap gap-2">{type.points.map((p) => <li key={p} className="pill">{p}</li>)}</ul>}
          {plan.rooms.length > 0 && (
            <details className="group border-b border-line">
              <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 text-step-m1 font-semibold uppercase tracking-[0.14em]">
                Rooms on this floor <span aria-hidden="true" className="text-step-1 transition-transform group-open:rotate-45">+</span>
              </summary>
              <table className="mb-4 w-full text-step-m1">
                <caption className="sr-only">{type.title}, {plan.floor}: rooms and indicative dimensions as drawn on the plan</caption>
                <thead className="sr-only"><tr><th scope="col">Room</th><th scope="col">Indicative size</th></tr></thead>
                <tbody>
                  {plan.rooms.map((r) => (
                    <tr key={r.name} className="border-t border-(--line-soft)">
                      <th scope="row" className="py-2 pr-4 text-left font-normal">{r.name}</th>
                      <td className="py-2 text-right tabular-nums text-(--muted)">{r.size ?? "As drawn"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </details>
          )}
          <EnquireButton intent="visit" className="btn btn-primary justify-self-start">Ask about this villa <Arrow /></EnquireButton>
        </div>
      </div>
    </div>
  );
}
