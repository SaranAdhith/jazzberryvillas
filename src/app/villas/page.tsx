import { img, story, villas } from "@/lib/content";
import { pageMeta, JsonLd, breadcrumbLd } from "@/lib/seo";
import { Chips, CtaBand, Lines, Media, PageHero, SectionHead } from "@/components/ui";
import { Reveal } from "@/components/motion/reveal";
import { PlanViewer, type ViewerType } from "@/components/plans/plan-viewer";

export const metadata = pageMeta({
  title: "Independent villas and floor plans",
  description: `${villas.intro.eyebrow} ${villas.designs.body}`,
  path: "/villas",
  image: "/og/villas.jpg",
});

export default function VillasPage() {
  const { intro, designs } = villas;
  // Only what the brochure states is shown. Area, plot size and price are not in the brochure, so they do not appear.
  const types: ViewerType[] = villas.types.map((t) => ({
    key: t.key,
    title: t.title,
    eyebrow: t.eyebrow,
    summary: t.summary,
    facts: [
      t.bedrooms ? { label: "Bedrooms", value: String(t.bedrooms) } : null,
      { label: t.floors === 1 ? "Level" : "Floors", value: String(t.floors) },
      t.carParking ? { label: "Car parking", value: String(t.carParking) } : null,
    ].filter((x): x is { label: string; value: string } => !!x),
    points: t.points ?? [],
    caveat: t.caveat ?? villas.plansCaveat,
    plans: t.plans.map((p) => {
      const image = img(p.image);
      return { floor: p.floor, image, text: p.text, rooms: p.rooms, zoomable: image.width >= 1200 };
    }),
  }));
  const inv = story.investment;

  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "Villas", path: "/villas" }])} />
      <PageHero eyebrow={intro.eyebrow} title={["Independent", <em key="e">villas</em>]} lead={intro.statement} image={img(intro.image)}>
        <a href="#plans" className="btn btn-primary">View floor plans</a>
      </PageHero>

      {/* Villa designs: pictures first */}
      <section className="section bg-linen !pt-0" aria-labelledby="v-designs">
        <div className="container-x">
          <div className="grid gap-[var(--gutter)] md:grid-cols-[1.6fr_1fr]">
            <Media image={img(designs.images[0])} sizes="(min-width: 768px) 58vw, 92vw" className="aspect-[16/10]" />
            <Media image={img(designs.images[1])} sizes="(min-width: 768px) 36vw, 92vw" className="aspect-[16/10] md:aspect-auto" delay={0.12} focus="38% 50%" />
          </div>
          <div className="mt-[clamp(2rem,4vw,3.5rem)] grid items-start gap-6 lg:grid-cols-[1fr_1.2fr]">
            <div className="grid gap-3">
              <p className="eyebrow">{designs.eyebrow}</p>
              <Reveal as="h2" variant="lines" id="v-designs" className="display text-step-5"><Lines lines={["Villa", <em key="e">designs</em>]} /></Reveal>
            </div>
            <div className="grid gap-5">
              <p className="lede">{designs.body}</p>
              <Chips items={intro.points} />
            </div>
          </div>
        </div>
      </section>

      <section id="plans" className="section scroll-mt-[var(--header-h)] bg-sand" aria-labelledby="v-plans">
        <div className="container-x">
          <SectionHead eyebrow={intro.title} id="v-plans" title={["Illustrative", <em key="e">floor plans</em>]} lede={villas.plansCaveat} />
          <Reveal><PlanViewer types={types} /></Reveal>
        </div>
      </section>

      {/* An investment in your family's future: one picture, one line */}
      <section className="section bg-linen" aria-labelledby="v-inv">
        <div className="container-x">
          <div className="on-dark relative isolate grid min-h-[min(80svh,40rem)] items-end overflow-hidden rounded-[28px] bg-grove-deep p-[clamp(1.5rem,4vw,4rem)] text-white">
            <Media image={img(inv.image)} sizes="92vw" reveal={false} className="!absolute inset-0 -z-10 !rounded-none [&>img]:opacity-70" />
            <div className="absolute inset-0 -z-10 bg-[linear-gradient(0deg,rgb(14_20_16/0.85),rgb(14_20_16/0.1)_70%)] max-md:bg-[linear-gradient(0deg,rgb(14_20_16/0.9),rgb(14_20_16/0.55))]" />
            <div className="grid gap-5">
              <p className="eyebrow">{inv.eyebrow}</p>
              <Reveal as="h2" variant="lines" id="v-inv" className="display max-w-[20ch] text-step-6 text-white">
                <Lines lines={["Don't just buy a property.", <em key="e">Choose the life.</em>]} />
              </Reveal>
              <Chips items={inv.list} />
            </div>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
