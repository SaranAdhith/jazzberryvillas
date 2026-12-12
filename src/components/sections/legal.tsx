import type { ReactNode } from "react";

/** Legal pages: plain, readable long-form text. */
export function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="bg-linen pb-[calc(var(--space-section)+3rem)] pt-[calc(var(--header-h)+clamp(2rem,6vw,5rem))]">
      <div className="container-x">
        <div className="prose-site mx-auto">
          <h1 className="display mb-8 text-step-6">{title}</h1>
          {children}
        </div>
      </div>
    </section>
  );
}
