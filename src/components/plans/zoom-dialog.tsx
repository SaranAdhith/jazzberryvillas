"use client";
import Image from "next/image";
import { useRef, type ReactNode } from "react";
import type { Img } from "@/lib/content";
import { Close } from "@/components/ui";
import { lockScroll } from "@/components/providers/smooth-scroll";

/** A button that opens a drawing full-screen on a light ground, where it can be scrolled and pinch-zoomed. */
export function ZoomButton({ image, title, caveat, children, className = "btn btn-ghost btn-sm" }: { image: Img; title: string; caveat: string; children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDialogElement>(null);
  const close = () => { ref.current?.close(); lockScroll(false); };
  return (
    <>
      <button type="button" className={className} aria-haspopup="dialog" onClick={() => { ref.current?.showModal(); lockScroll(true); }}>{children}</button>
      <dialog ref={ref} className="sheet" aria-label={title} data-lenis-prevent onCancel={(e) => { e.preventDefault(); close(); }}>
        <div className="flex h-full flex-col bg-linen text-ink">
          <div className="flex flex-none items-center justify-between gap-4 border-b border-(--line) px-(--page-margin) py-3">
            <div className="grid gap-0.5">
              <p className="font-display text-step-2">{title}</p>
              <p className="caveat">{caveat}</p>
            </div>
            <button type="button" onClick={close} className="grid h-12 w-12 flex-none cursor-pointer place-items-center rounded-full border border-line hover:bg-ink hover:text-linen" aria-label="Close"><Close className="h-5 w-5" /></button>
          </div>
          <div className="min-h-0 flex-1 overflow-auto overscroll-contain bg-[#FDFBF6] p-4" tabIndex={0}>
            <Image src={image.src} width={image.width} height={image.height} alt={image.alt} sizes="(min-width: 64rem) 1400px, 200vw" quality={85}
              className="mx-auto h-auto w-[max(100%,56rem)] max-w-none lg:w-[min(100%,calc((100svh-9rem)*var(--r)))] lg:min-w-[48rem]" style={{ "--r": image.width / image.height } as React.CSSProperties} />
          </div>
        </div>
      </dialog>
    </>
  );
}
