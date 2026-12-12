import Link from "next/link";
import { Arrow } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="grid min-h-svh place-items-center bg-linen pb-[calc(var(--space-section)+3rem)] pt-[calc(var(--header-h)+3rem)]">
      <div className="container-x grid justify-items-center gap-5 text-center">
        <p className="eyebrow">Page not found</p>
        <h1 className="display text-step-6">This page has <em>moved on</em></h1>
        <p className="lede">The page you were looking for is not here. The community is.</p>
        <Link href="/" className="btn btn-primary mt-2">Back to the home page <Arrow /></Link>
      </div>
    </section>
  );
}
