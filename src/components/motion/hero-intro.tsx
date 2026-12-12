import type { ReactNode } from "react";

/**
 * Wrapper for above-the-fold heroes. Elements inside marked data-hero="lines|blur|rise|fade|arch"
 * animate in with pure CSS (see "Hero entrances" in globals.css); set style={{"--d": "0.2s"}} to stagger.
 * CSS-only so the entrance starts on first paint instead of waiting for JavaScript.
 */
export function HeroIntro({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={className}>{children}</div>;
}

/** Inline style helper for the entrance delay: style={d(0.3)} */
export const d = (seconds: number) => ({ "--d": `${seconds}s` }) as React.CSSProperties;
