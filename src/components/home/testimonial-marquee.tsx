"use client";
import { useRef, useState } from "react";
import { lockScroll } from "@/components/providers/smooth-scroll";
import { Lines } from "@/components/ui-lines";
import { Reveal } from "@/components/motion/reveal";

export type Review = { name: string; location: string | null; quote: string; rating?: number | null; placeholder?: boolean };

/**
 * One review card, sized and spaced like the reference's ".voice" card. Every card has the same height:
 * the stars row is always reserved, the quote is held to exactly four lines, and the name row is two lines.
 * A longer review is cut at four lines and opens in full in a small dialog, so the card never grows.
 */
function Card({ r }: { r: Review }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const long = r.quote.length > 150;
  const close = () => { dialog.current?.close(); lockScroll(false); };
  return (
    <figure className={`flex h-full w-[clamp(16rem,23vw,21rem)] shrink-0 flex-col rounded-[16px] border bg-white p-[clamp(1.1rem,1.8vw,1.5rem)] text-left ${r.placeholder ? "border-dashed border-line-strong" : "border-line"}`}>
      <p className="h-[1.4em] text-[clamp(0.78rem,0.76rem+0.1vw,0.84rem)] tracking-[0.18em] text-bronze" aria-label={r.rating ? `${r.rating} out of 5` : undefined}>
        {r.rating ? "★".repeat(r.rating) : null}
      </p>
      <blockquote className="mt-3 h-[6.4em] leading-[1.6] text-ink">
        <p className="line-clamp-4">{r.quote}</p>
      </blockquote>
      <figcaption className="mt-[1.1rem] flex h-[2.6rem] items-center gap-[0.7rem]">
        <span aria-hidden="true" className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-line bg-sand text-step-m1 text-laterite">{r.name.charAt(0)}</span>
        <span className="min-w-0 leading-snug">
          <span className="block truncate text-step-0 text-ink">{r.name}</span>
          {r.location && <span className="block truncate text-step-m1 text-muted">{r.location}</span>}
        </span>
        {r.placeholder && <span className="ml-auto shrink-0 rounded-full bg-sand px-2 py-0.5 text-step-m2 text-muted">Sample</span>}
        {long && !r.placeholder && (
          <button type="button" aria-haspopup="dialog" onClick={() => { dialog.current?.showModal(); lockScroll(true); }}
            className="-my-2 ml-auto inline-flex min-h-11 shrink-0 items-center text-step-m1 text-laterite underline underline-offset-4">
            Read more<span className="sr-only">: full review from {r.name}</span>
          </button>
        )}
      </figcaption>
      {long && !r.placeholder && (
        <dialog ref={dialog} aria-label={`Review from ${r.name}`} onCancel={(e) => { e.preventDefault(); close(); }}
          onClick={(e) => { if (e.target === e.currentTarget) close(); }}
          className="m-auto w-[min(92vw,36rem)] rounded-[22px] bg-white p-0 text-ink shadow-2xl backdrop:bg-grove-deep/50">
          <div className="grid gap-5 p-[clamp(1.5rem,4vw,2.5rem)]">
            {r.rating ? <p className="text-step-m1 tracking-[0.18em] text-bronze" aria-label={`${r.rating} out of 5`}>{"★".repeat(r.rating)}</p> : null}
            <blockquote className="font-display text-step-2 leading-snug"><p>{r.quote}</p></blockquote>
            <p className="text-step-m1 text-muted">{r.name}{r.location ? `, ${r.location}` : ""}</p>
            <button type="button" onClick={close} className="btn btn-ghost justify-self-start">Close</button>
          </div>
        </dialog>
      )}
    </figure>
  );
}

/**
 * Testimonials, built like the reference: a badge with an amber dot, a serif title, then two rows of cards
 * drifting in opposite directions (56 s and 64 s per loop) inside a mask that fades both edges.
 * Hovering anywhere on the rows pauses both; the Pause button does the same for keyboard and touch (WCAG 2.2.2).
 * With fewer than four reviews the cards sit still in one centred row: a moving row of one card would look odd.
 */
export function TestimonialMarquee({ badge, title, lede, reviews }: { badge: string; title: string[]; lede: string; reviews: Review[] }) {
  const [paused, setPaused] = useState(false);
  const marquee = reviews.length >= 4;
  const half = Math.ceil(reviews.length / 2);
  const rows = [reviews.slice(0, half), reviews.slice(half)];

  return (
    <section className="section bg-linen" aria-labelledby="reviews-title">
      <div className="container-x">
        <div className="grid justify-items-center text-center">
          <span className="badge before:h-[0.45rem] before:w-[0.45rem] before:rounded-full before:bg-amber before:content-['']">{badge}</span>
          <Reveal as="h2" variant="lines" id="reviews-title" className="display mt-[clamp(1rem,2.4vh,1.5rem)] text-[clamp(2.2rem,4.6vw,4.2rem)]">
            <Lines lines={[title[0], <em key="e">{title[1]}</em>]} />
          </Reveal>
          <p className="lede mt-[clamp(0.8rem,1.8vh,1.2rem)] max-w-[54ch]">{lede}</p>
        </div>

        {marquee ? (
          <>
            <div
              className="group/mq mt-[clamp(2rem,5vh,3.5rem)] grid gap-[clamp(0.75rem,1.4vw,1.1rem)] overflow-x-auto [mask-image:linear-gradient(90deg,transparent,#000_9%,#000_91%,transparent)] [scrollbar-width:none] [.motion_&]:overflow-hidden [&::-webkit-scrollbar]:hidden"
              data-paused={paused || undefined}
            >
              {rows.map((row, ri) => (
                <div
                  key={ri}
                  className="flex w-max items-stretch gap-[clamp(0.75rem,1.4vw,1.1rem)] [.motion_&]:gap-0 [.motion_&]:[animation:var(--run)] group-hover/mq:[animation-play-state:paused] [[data-paused]_&]:[animation-play-state:paused]"
                  style={{ ["--run" as string]: `cp-marquee ${ri === 0 ? 56 : 64}s linear infinite ${ri === 1 ? "reverse" : "normal"}` }}
                >
                  <ul role="list" className="flex items-stretch gap-[clamp(0.75rem,1.4vw,1.1rem)] [.motion_&]:pr-[clamp(0.75rem,1.4vw,1.1rem)]">
                    {row.map((r, i) => <li key={i} className="flex"><Card r={r} /></li>)}
                  </ul>
                  {/* Second copy for a seamless loop: hidden from assistive tech, only shown with motion */}
                  <ul role="list" aria-hidden="true" inert className="hidden items-stretch gap-[clamp(0.75rem,1.4vw,1.1rem)] pr-[clamp(0.75rem,1.4vw,1.1rem)] [.motion_&]:flex">
                    {row.map((r, i) => <li key={i} className="flex"><Card r={r} /></li>)}
                  </ul>
                </div>
              ))}
            </div>
            <div className="mt-6 hidden justify-center [.motion_&]:flex">
              <button type="button" onClick={() => setPaused((p) => !p)} className="inline-flex min-h-11 items-center px-3 text-step-m1 text-muted underline-offset-4 hover:underline" aria-pressed={paused}>
                {paused ? "Play testimonials" : "Pause testimonials"}
              </button>
            </div>
          </>
        ) : (
          <ul role="list" className="mt-[clamp(2rem,5vh,3.5rem)] flex flex-wrap items-stretch justify-center gap-[clamp(0.75rem,1.4vw,1.1rem)]">
            {reviews.map((r, i) => <li key={i} className="flex"><Card r={r} /></li>)}
          </ul>
        )}
      </div>
    </section>
  );
}
