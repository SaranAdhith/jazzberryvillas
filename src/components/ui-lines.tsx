import type { ReactNode } from "react";

/** Split a heading into masked lines: lines={["Building Trust,", <em>Creating Futures.</em>]} */
export function Lines({ lines }: { lines: ReactNode[] }) {
  return <>{lines.map((l, i) => <span key={i} className="line-mask" style={{ "--l": i } as React.CSSProperties}><span>{l}</span></span>)}</>;
}
