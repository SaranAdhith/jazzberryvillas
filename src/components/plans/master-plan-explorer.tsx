"use client";
import Image from "next/image";
import { useState } from "react";
import type { Img, Plot } from "@/lib/content";
import { Arrow } from "@/components/ui";
import { EnquireButton } from "@/components/enquiry/enquiry-provider";
import { ZoomButton } from "./zoom-dialog";

/**
 * Where each plot number is printed on the brochure's master plan, as a percentage of the image (1280 x 1030).
 * These only place the buttons over the drawing; they are not survey positions.
 */
const AT: Record<string, [number, number]> = {
  "1": [78.2, 36.1], "2": [78.5, 45.0], "3": [76.8, 60.5], "4": [77.3, 74.4], "5": [68.4, 76.7], "6": [68.4, 67.1],
  "7": [68.8, 58.6], "8": [68.8, 44.1], "9": [68.8, 34.1], "10": [55.8, 31.8], "11": [55.5, 43.2], "12": [55.7, 58.5],
  "13": [55.6, 67.6], "14": [55.7, 76.8], "15": [47.7, 76.8], "16": [47.7, 67.7], "17": [47.7, 58.6], "18": [47.7, 43.2],
  "19": [47.7, 34.3], "20": [36.0, 34.3], "21": [35.7, 44.2], "22": [36.0, 58.5], "23": [35.9, 67.6], "24": [36.0, 76.7],
  "25": [27.9, 76.7], "26": [27.9, 67.6], "27": [27.9, 58.5], "28": [27.9, 44.2], "29": [27.9, 34.3], "30": [26.3, 22.2],
  "31": [16.2, 20.4], "32": [16.4, 34.3], "33": [17.9, 44.3], "34": [15.7, 56.6], "35": [15.7, 67.0], "36": [15.0, 76.6],
};

export function MasterPlanExplorer({ image, plots, caveat }: { image: Img; plots: Plot[]; caveat: string }) {
  const [sel, setSel] = useState<string | null>(null);
  const plot = plots.find((p) => p.plotNo === sel) ?? null;
  // Shown only when the client has supplied them. Today the brochure gives none, so the panel says so plainly.
  const details = plot
    ? [
        plot.status && { label: "Status", value: plot.status },
        plot.area && { label: "Area", value: `${plot.area} ${plot.areaUnit ?? ""}`.trim() },
        plot.facing && { label: "Facing", value: plot.facing },
        plot.type && { label: "Type", value: plot.type },
        plot.price && { label: "Price", value: plot.price },
      ].filter((x): x is { label: string; value: string } => !!x)
    : [];

  return (
    <div className="paper grid lg:grid-cols-[minmax(0,8fr)_minmax(0,4fr)]">
      <figure className="grid gap-3 p-(--space-s) lg:p-(--space-m)">
        <div className="plan-stage">
          <Image src={image.src} width={image.width} height={image.height} alt={image.alt} sizes="(min-width: 64rem) 62vw, 100vw" quality={85} priority className="h-auto w-full" />
          <span className="zone-pin" style={{ left: "37.5%", top: "12%" }}>Proposed amenity zone</span>
          <span className="zone-pin" style={{ left: "91.5%", top: "50.5%" }}>Entrance</span>
          <div role="group" aria-label="Plots. Choose a plot number">
            {plots.map((p) => AT[p.plotNo] && (
              <button key={p.plotNo} type="button" className="plot-dot" style={{ left: `${AT[p.plotNo][0]}%`, top: `${AT[p.plotNo][1]}%` }}
                aria-pressed={sel === p.plotNo} aria-label={`Plot ${p.plotNo}`} onClick={() => setSel(sel === p.plotNo ? null : p.plotNo)}>
                {p.plotNo}
              </button>
            ))}
          </div>
        </div>
        <figcaption className="flex flex-wrap items-center justify-between gap-3">
          <span className="caveat">{caveat}</span>
          <ZoomButton image={image} title="Master plan" caveat={caveat}>Enlarge the plan</ZoomButton>
        </figcaption>
      </figure>

      <div className="grid content-start gap-(--space-m) border-t border-(--line) p-(--space-m) lg:border-l lg:border-t-0 lg:p-(--space-l)">
        <div className="field">
          <label htmlFor="plot-pick">Choose a plot</label>
          <select id="plot-pick" value={sel ?? ""} onChange={(e) => setSel(e.target.value || null)} >
            <option value="">Select a plot</option>
            {plots.map((p) => <option key={p.plotNo} value={p.plotNo}>Plot {p.plotNo}</option>)}
          </select>
        </div>
        <div aria-live="polite" className="grid gap-(--space-m)">
          {plot ? (
            <>
              <div>
                <p className="label">Plot</p>
                <p className="font-display text-step-7 leading-none">{plot.plotNo}</p>
              </div>
              {details.length > 0 ? (
                <dl className="grid grid-cols-2 gap-(--space-s) border-y border-(--line) py-(--space-s)">
                  {details.map((x) => <div key={x.label}><dt className="label">{x.label}</dt><dd className="mt-1 font-display text-step-2 leading-tight">{x.value}</dd></div>)}
                </dl>
              ) : (
                <p className="body">Size, facing, availability and price for this plot are shared on request. Tell us which plot interests you and our team will call you with the details.</p>
              )}
              <EnquireButton intent="enquire" plot={plot.plotNo} className="btn btn-primary justify-self-start">Enquire about plot {plot.plotNo} <Arrow /></EnquireButton>
            </>
          ) : (
            <p className="body">Tap any plot number on the plan to ask about it. The plan shows {plots.length} residential plots.</p>
          )}
        </div>
      </div>
    </div>
  );
}
