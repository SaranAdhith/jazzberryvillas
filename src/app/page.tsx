import Image from "next/image";
import { amenities, community, farm, img, masterPlan, reviews, site, story, villas, wellness } from "@/lib/content";
import { HomeHero } from "@/components/home/home-hero";
import { Stats } from "@/components/home/stats";
import { ExperienceOrbit } from "@/components/home/experience-orbit";
import { StackCards, type StackItem } from "@/components/home/stack-cards";
import { GenerationsTrack } from "@/components/home/generations-track";
import { AmenitiesRail } from "@/components/home/amenities-rail";
import { TestimonialMarquee } from "@/components/home/testimonial-marquee";
import { PlanVisit } from "@/components/sections/plan-visit";
import { Reveal, Parallax } from "@/components/motion/reveal";
import { TLink } from "@/components/providers/transition";
import { Lines } from "@/components/ui";

/** "Peace, dignity, wellness, companionship and a relaxed lifestyle." -> ["Peace", "Dignity", …] */
const words = (s: string) => s.replace(/\.$/, "").split(/,\s*|\s+and\s+/).map((w) => w.trim().replace(/^an? /, "")).filter(Boolean).map((w) => w[0].toUpperCase() + w.slice(1));

export default function Home() {
  const cover = story.cover;
  const f = masterPlan.facts;
  const day = community.day;
  const gens = community.generations;
  const ways = community.waysToLive;
  const way = (key: string) => ways.items.find((w) => w.key === key)!;
  const villa = villas.types[0];

  const dayImages: [string, string?][] = [
    ["images/community/street-morning-walk.jpg", "30% 50%"],
    ["images/villas/villa-two-storey-day.jpg"],
    ["images/amenities/playground-caterpillar-tunnel.jpg"],
    ["images/amenities/pergola-walkway-pool.jpg"],
    ["images/amenities/community-lawn-children-balloons.jpg"],
  ];
  const genImages: [string, string, string?][] = [
    ["images/community/street-elderly-couple-cyclist.jpg", "Peaceful mornings amidst greenery", "40% 60%"],
    ["images/villas/villa-stone-timber-single-storey.jpg", "A valuable asset for the future"],
    ["images/amenities/sports-court-pool-deck.jpg", "A vibrant social environment"],
    ["images/amenities/playground-picket-fence.jpg", "A happy childhood"],
  ];

  const stack: StackItem[] = [
    {
      name: "Luxury Villas", place: site.location.locality, tag: villas.intro.eyebrow, body: way("independent-villas").body,
      facts: [villa.bedrooms ? `${villa.bedrooms} bedrooms` : null, `${villa.floors} floors`, villa.carParking ? `${villa.carParking}-car parking` : null].filter(Boolean) as string[],
      image: img("images/villas/villa-dusk-two-storey.jpg"), inset: img("images/villas/villa-two-storey-day.jpg"), href: "/villas", cta: "View the villas",
    },
    {
      name: "Residential Plots", place: site.location.locality, tag: "Your land. Your vision.", body: way("residential-plots").body,
      facts: [`${f.totalPlots} plots`, `${f.internalRoadFt} ft internal road`],
      image: img("images/plans/master-plan.jpg"), contain: true, href: "/master-plan", cta: "Explore the master plan",
    },
    ...(farm ? [{
      name: "Farm Land", place: site.location.locality, tag: farm.eyebrow, body: way("farm-living").body, facts: [],
      image: img(farm.image), cta: "Ask about farm land",
    }] : []),
  ];

  const rail = [
    { name: "Sports court", place: "Play", cover: img("images/amenities/sports-court-pool-deck.jpg") },
    { name: "Pool and pergola", place: "Swim", cover: img("images/amenities/pergola-walkway-pool.jpg") },
    { name: "Banquet hall", place: "Celebrate", cover: img("images/amenities/banquet-hall.jpg") },
    { name: "Community lawns", place: "Gather", cover: img("images/amenities/community-lawn-children-balloons.jpg") },
    { name: "Playground", place: "Grow", cover: img("images/amenities/playground-picket-fence.jpg") },
    { name: "Gardens", place: "Unwind", cover: img("images/community/garden-night-bollard-lights.jpg") },
    { name: "The entrance", place: "Arrive", cover: img("images/community/entrance-arrival-court.jpg") },
  ];

  const storyImage = img("images/community/garden-jazzberry-love-sign.jpg");

  return (
    <>
      <HomeHero
        layout="center"
        kicker={site.brand.positioning}
        title={cover.title}
        lede={cover.line}
        image={img("images/community/entrance-avenue.jpg")}
        landing={{
          before: "A lifetime of happiness",
          accent: "begins here.",
          sub: `${site.brand.offer.join(" · ")}. ${site.location.line}.`,
          cta: { href: "#story", label: "Explore now" },
        }}
      />

      {/* ---------- The idea + the plan in numbers ---------- */}
      <section id="story" className="section scroll-mt-[var(--header-h)] bg-linen" aria-labelledby="story-title">
        <div className="container-x grid gap-[clamp(2.5rem,4.5vw,4rem)]">
          <div className="grid items-center gap-[clamp(2.5rem,6vw,6rem)] lg:grid-cols-[1fr_1.05fr]">
            <div className="grid gap-6">
              <p className="eyebrow">{site.brand.positioning}</p>
              <Reveal as="h2" variant="lines" id="story-title" className="display text-step-6">
                <Lines lines={["What makes a house", <em key="e">a home?</em>]} />
              </Reveal>
              <p className="lede max-w-[46ch]">{story.home.body[1]}</p>
              <TLink href="/life" className="btn btn-ghost justify-self-start">Discover the community</TLink>
            </div>
            <figure>
              <Reveal variant="clip" className="relative overflow-hidden rounded-[22px]">
                <Parallax className="aspect-[4/3] lg:aspect-[5/4]">
                  <Image src={storyImage.src} width={storyImage.width} height={storyImage.height} alt={storyImage.alt} sizes="(min-width: 1024px) 48vw, 92vw" className="h-full w-full object-cover" />
                </Parallax>
                {storyImage.label && <span className="tag">{storyImage.label}</span>}
              </Reveal>
            </figure>
          </div>

          <div className="grid gap-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h3 className="eyebrow">At a glance</h3>
              <p className="text-step-m1 text-muted">{masterPlan.caveat}</p>
            </div>
            <Stats items={[
              { value: f.totalPlots, suffix: "", label: "Residential plots" },
              { value: f.internalRoadFt, suffix: " ft", label: "Internal road" },
              { value: f.crossRoadFt, suffix: " ft", label: "Cross roads" },
              { value: wellness.services.items.length, suffix: "", label: "Services at your doorstep" },
            ]} />
          </div>
        </div>
      </section>

      <ExperienceOrbit
        eyebrow={day.eyebrow}
        title={["A day at", "Jazzberry Villas"]}
        lede={day.statement}
        cards={day.moments.map((m, i) => ({ title: m.time, body: m.body, image: img(dayImages[i][0]), focus: dayImages[i][1] }))}
        cta={{ href: "/life", label: "Life in the community" }}
      />

      <StackCards
        id="ways"
        eyebrow={ways.lede}
        title={ways.title}
        lede={story.belonging.line}
        items={stack}
      />

      <GenerationsTrack
        eyebrow={gens.eyebrow}
        title={["Every generation has", "a different dream."]}
        lede={gens.statement}
        cards={gens.items.map((g, i) => ({ label: g.label, tag: genImages[i][1], words: words(g.body), image: img(genImages[i][0]), focus: genImages[i][2] }))}
        cta={{ href: "/life", label: "Life in the community" }}
      />

      <AmenitiesRail
        eyebrow={community.communityLife.eyebrow}
        title={<>Where neighbours become <em>family</em></>}
        items={rail}
        link={{ href: "/life", label: "See community life" }}
        note={amenities.caveat}
      />

      <TestimonialMarquee badge={reviews.badge} title={reviews.title} lede={reviews.lede} reviews={reviews.items} />

      <PlanVisit />
    </>
  );
}
