import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement>;
const base = { fill: "none", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };

export const Arrow = (p: P) => (
  <svg viewBox="0 0 24 24" className="arrow" {...base} {...p}><path d="M4 12h15M13 6l6 6-6 6" /></svg>
);
export const ArrowUpRight = (p: P) => (
  <svg viewBox="0 0 24 24" className="arrow" {...base} {...p}><path d="M7 17 17 7M8 7h9v9" /></svg>
);
export const WhatsApp = (p: P) => (
  <svg viewBox="0 0 24 24" {...base} strokeWidth={1.6} {...p}>
    <path d="M20 11.6a8 8 0 0 1-11.9 7L4 20l1.4-4A8 8 0 1 1 20 11.6Z" />
    <path d="M9.2 8.6c.3 2.8 2.6 5.3 5.6 5.9l1-1.2-1.7-.9-.8.8c-1.1-.5-2-1.4-2.5-2.5l.8-.8-.9-1.7-1.5.4Z" strokeWidth={1.2} />
  </svg>
);
export const Phone = (p: P) => (
  <svg viewBox="0 0 24 24" {...base} {...p}><path d="M5 4h3l1.5 4-2 1.3a11 11 0 0 0 7.2 7.2l1.3-2 4 1.5v3a2 2 0 0 1-2.2 2A17 17 0 0 1 3 6.2 2 2 0 0 1 5 4Z" /></svg>
);
export const Mail = (p: P) => (
  <svg viewBox="0 0 24 24" {...base} {...p}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m4 7 8 6 8-6" /></svg>
);
export const Pin = (p: P) => (
  <svg viewBox="0 0 24 24" {...base} {...p}><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21Z" /><circle cx="12" cy="9.5" r="2.5" /></svg>
);
export const Close = (p: P) => (
  <svg viewBox="0 0 24 24" {...base} {...p}><path d="M6 6l12 12M18 6 6 18" /></svg>
);
export const ChevronLeft = (p: P) => (
  <svg viewBox="0 0 24 24" {...base} {...p}><path d="m15 5-7 7 7 7" /></svg>
);
export const ChevronRight = (p: P) => (
  <svg viewBox="0 0 24 24" {...base} {...p}><path d="m9 5 7 7-7 7" /></svg>
);
export const Play = (p: P) => (
  <svg viewBox="0 0 24 24" {...p} aria-hidden><path d="M8 5.5v13l11-6.5-11-6.5Z" fill="currentColor" /></svg>
);
export const Expand = (p: P) => (
  <svg viewBox="0 0 24 24" {...base} {...p}><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" /></svg>
);
/** Small arch glyph, the direction's ornament. */
export const ArchGlyph = (p: P) => (
  <svg viewBox="0 0 20 26" {...base} {...p}><path d="M2 25V10a8 8 0 0 1 16 0v15" /></svg>
);
