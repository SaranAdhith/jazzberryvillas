import Image from "next/image";
import { amenities, community, img, wellness } from "@/lib/content";
import { pageMeta, JsonLd, breadcrumbLd } from "@/lib/seo";
import { CtaBand, Lines, Media, PageHero, SectionHead, Split } from "@/components/ui";
import { Reveal } from "@/components/motion/reveal";

export const metadata = pageMeta({
  title: "Life in the community",
  description: `${community.generations.statement} ${community.nature.lede}`,
  path: "/life",
  image: "/og/life.jpg",
});

export default function LifePage() {
  const { nature, communityLife, streets, entrance } = community;
  const { wellness: well, services, retirement } = wellness;
  const calm = img(retirement.image);
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "The community", path: "/life" }])} />
      <PageHero eyebrow={communityLife.eyebrow} title={["Where neighbours", <em key="e">become family</em>]} lead={community.generations.statement} image={img(streets.images[1])} focus="50% 62%" />

      {/* Arrival: two large pictures, almost no words */}
      <section className="bg-linen pb-[var(--space-section)]" aria-label="The entrance and the streets">
        <div className="container-x grid gap-[var(--gutter)] md:grid-cols-2">
          {[{ image: img(entrance.images[0]), eyebrow: entrance.eyebrow, title: entrance.title }, { image: img(streets.images[0]), eyebrow: streets.eyebrow, title: streets.title }].map((x, i) => (
            <figure key={x.title} className="grid gap-4">
              <Media image={x.image} sizes="(min-width: 768px) 46vw, 92vw" className="aspect-[4/3]" delay={i * 0.12} />
              <figcaption className="grid gap-1">
                <span className="eyebrow">{x.eyebrow}</span>
                <span className="font-display text-step-3 leading-tight">{x.title}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <Split id="nature" tone="sand" eyebrow={nature.eyebrow} title={["Where nature becomes", <em key="e">part of your home</em>]} line={nature.statement} chips={nature.points}
        images={[{ image: img(nature.image) }, { image: img("images/community/night-water-reflections.jpg") }]} />

      <section id="amenities" className="section scroll-mt-[var(--header-h)] bg-linen !pb-0" aria-labelledby="am-t">
        <div className="container-x">
          <SectionHead center eyebrow={`${amenities.amenityZone.qualifier} amenities`} id="am-t" title={["Play. Swim.", <em key="e">Unwind.</em>]} lede={communityLife.statement} className="!mb-0" />
        </div>
      </section>
      {amenities.chapters.map((c, i) => (
        <Split key={c.key} id={c.key} flip={i % 2 === 1} eyebrow={c.eyebrow} title={[c.title]} chips={c.points} images={c.images.map((f) => ({ image: img(f) }))}
          note={i === amenities.chapters.length - 1 ? amenities.caveat : undefined} />
      ))}

      {/* Wellness: six short cards */}
      <section id="wellness" className="section scroll-mt-[var(--header-h)] bg-sand" aria-labelledby="well-t">
        <div className="container-x">
          <SectionHead eyebrow={well.statement} id="well-t" title={["Wellness", <em key="e">living</em>]} lede={well.lede} />
          <Reveal as="ul" variant="stagger" role="list" className="grid gap-[var(--gutter)] sm:grid-cols-2 lg:grid-cols-3">
            {well.dimensions.map((x, i) => (
              <li key={x.key} className="card-surface grid content-start gap-3 p-6">
                <span className="text-step-m1 tabular-nums tracking-[0.12em] text-muted">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="font-display text-step-3 leading-tight">{x.title}</h3>
                <p className="text-step-m1 text-muted">{x.body}</p>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Services: an olive band, names only */}
      <section id="services" className="on-dark section scroll-mt-[var(--header-h)] bg-grove text-on-dark" aria-labelledby="svc-t" data-header="dark">
        <div className="container-x">
          <div className="mb-[clamp(2.5rem,5vw,4.5rem)] grid items-end gap-6 lg:grid-cols-[1.2fr_1fr]">
            <div className="grid gap-4">
              <p className="eyebrow">{services.eyebrow}</p>
              <Reveal as="h2" variant="lines" id="svc-t" className="display text-step-6 text-white"><Lines lines={["Services at", <em key="e">your doorstep</em>]} /></Reveal>
            </div>
            <p className="lede max-w-[44ch] lg:justify-self-end lg:text-right">{services.statement}</p>
          </div>
          <Reveal as="ol" variant="stagger" role="list" className="grid grid-cols-2 gap-px overflow-hidden rounded-[22px] border border-white/15 bg-white/15 lg:grid-cols-4">
            {services.items.map((x) => (
              <li key={x.key} className="grid content-start gap-3 bg-grove p-[clamp(1rem,2.2vw,1.75rem)]">
                <span className="text-step-m1 tabular-nums tracking-[0.12em] text-amber">{x.no}</span>
                <h3 className="font-display text-step-2 leading-tight text-white">{x.title}</h3>
              </li>
            ))}
          </Reveal>
          <p className="caveat mt-6">{services.caveat}</p>
        </div>
      </section>

      {/* Peaceful retirement */}
      <section id="retirement" className="section scroll-mt-[var(--header-h)] bg-linen" aria-labelledby="ret-t">
        <div className="container-x">
          <div className="relative grid items-center gap-[clamp(1.5rem,4vw,4rem)] overflow-hidden rounded-[28px] border border-line bg-white p-3 md:p-4 lg:grid-cols-[1.2fr_1fr]">
            <div className="relative aspect-[2/1] overflow-hidden rounded-[20px] bg-sand lg:aspect-auto lg:h-full lg:min-h-[24rem]">
              <Image src={calm.src} width={calm.width} height={calm.height} alt={calm.alt} sizes="(min-width: 1024px) 50vw, 92vw" className="h-full w-full object-cover" />
              {calm.label && <span className="tag">{calm.label}</span>}
            </div>
            <div className="grid justify-items-start gap-5 p-[clamp(1rem,2.5vw,2.5rem)]">
              <p className="eyebrow">{retirement.eyebrow}</p>
              <Reveal as="h2" variant="lines" id="ret-t" className="display text-step-5"><Lines lines={["Your golden years", <em key="e">deserve the best</em>]} /></Reveal>
              <p className="tagline text-step-1 leading-snug">{retirement.statement}</p>
              <ul role="list" className="flex flex-wrap gap-2">{retirement.points.slice(0, 5).map((p) => <li key={p} className="pill">{p}</li>)}</ul>
            </div>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
