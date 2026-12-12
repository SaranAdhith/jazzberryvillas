import { amenities, farm, img, masterPlan, plots as plotsText } from "@/lib/content";
import { pageMeta, JsonLd, breadcrumbLd } from "@/lib/seo";
import { Arrow, Chips, CtaBand, Lines, Media, PageHero, SectionHead } from "@/components/ui";
import { Reveal } from "@/components/motion/reveal";
import { Stats } from "@/components/home/stats";
import { MasterPlanExplorer } from "@/components/plans/master-plan-explorer";
import { EnquireButton } from "@/components/enquiry/enquiry-provider";

export const metadata = pageMeta({ title: "Master plan", description: masterPlan.body, path: "/master-plan", image: "/og/master-plan.jpg" });

export default function MasterPlanPage() {
  const f = masterPlan.facts;
  const land = [
    { key: "plots", eyebrow: plotsText.eyebrow, title: plotsText.title, line: plotsText.statement, chips: plotsText.points.slice(0, 4), image: img(plotsText.image), cta: "Ask about plots", note: plotsText.lede },
    ...(farm ? [{ key: "farm", eyebrow: farm.eyebrow, title: farm.title, line: farm.statement, chips: farm.points.slice(0, 4), image: img(farm.image), cta: "Ask about farm land", note: null as string | null }] : []),
  ];
  const zone = [
    { name: "Sports, pool and leisure", image: img("images/amenities/sports-court-pool-deck.jpg") },
    { name: "Banquet and community lawns", image: img("images/amenities/banquet-hall.jpg") },
    { name: "Children's play", image: img("images/amenities/playground-caterpillar-tunnel.jpg") },
  ];
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "Master plan", path: "/master-plan" }])} />
      <PageHero eyebrow={masterPlan.eyebrow} title={["A thoughtfully planned", <em key="e">community</em>]} lead={masterPlan.body} image={img("images/community/entrance-arrival-court.jpg")}>
        <a href="#plan" className="btn btn-primary">Explore the plan</a>
      </PageHero>

      <section className="bg-linen pb-[var(--space-section)]" aria-label="The plan in numbers">
        <div className="container-x">
          <Stats items={[
            { value: f.totalPlots, suffix: "", label: "Residential plots" },
            { value: f.internalRoadFt, suffix: " ft", label: "Internal road" },
            { value: f.crossRoadFt, suffix: " ft", label: "Cross roads" },
            { value: amenities.amenityZone.items.length, suffix: "", label: "Proposed amenities" },
          ]} />
        </div>
      </section>

      <section id="plan" className="section scroll-mt-[var(--header-h)] bg-sand" aria-labelledby="mp-plan">
        <div className="container-x">
          <SectionHead eyebrow="Choose a plot" id="mp-plan" title={["The", <em key="e">master plan</em>]} lede={masterPlan.caveat} />
          <Reveal><MasterPlanExplorer image={img(masterPlan.image)} plots={masterPlan.plots} caveat={masterPlan.caveat} /></Reveal>
        </div>
      </section>

      <section className="section bg-linen" aria-labelledby="mp-zone">
        <div className="container-x">
          <SectionHead eyebrow={`${amenities.amenityZone.qualifier} amenity zone`} id="mp-zone" title={["Play. Swim.", <em key="e">Unwind.</em>]} link={{ href: "/life#amenities", label: "See the amenities" }} />
          <div className="grid gap-[var(--gutter)] md:grid-cols-3">
            {zone.map((z, i) => (
              <figure key={z.name} className="grid gap-3">
                <Media image={z.image} sizes="(min-width: 768px) 30vw, 92vw" className="aspect-[4/5]" delay={i * 0.1} />
                <figcaption className="font-display text-step-2 leading-tight">{z.name}</figcaption>
              </figure>
            ))}
          </div>
          <Chips items={amenities.amenityZone.items} className="mt-8" />
          <p className="caveat mt-4 max-w-[80ch]">{amenities.caveat}</p>
        </div>
      </section>

      <section className="section bg-sand" aria-labelledby="mp-land">
        <div className="container-x">
          <SectionHead eyebrow="Build your own" id="mp-land" title={["Your land.", <em key="e">Your vision.</em>]} />
          <div className={`grid gap-[var(--gutter)] ${land.length > 1 ? "lg:grid-cols-2" : ""}`}>
            {land.map((l) => (
              <article key={l.key} className="grid overflow-hidden rounded-[28px] border border-line bg-white p-3 md:p-4">
                <Media image={l.image} sizes="(min-width: 1024px) 44vw, 92vw" className="aspect-[16/10] !rounded-[20px]" />
                <div className="grid justify-items-start gap-4 p-[clamp(1rem,2.5vw,2rem)]">
                  <p className="eyebrow">{l.eyebrow}</p>
                  <h3 className="font-display text-[clamp(2rem,3.1vw,2.75rem)] leading-[1.02] tracking-[-0.02em]">{l.title}</h3>
                  <p className="tagline text-step-1 leading-snug">{l.line}</p>
                  <Chips items={l.chips} />
                  {l.note && <p className="caveat">{l.note}</p>}
                  <EnquireButton intent="enquire" className="btn btn-ghost">{l.cta} <Arrow /></EnquireButton>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
