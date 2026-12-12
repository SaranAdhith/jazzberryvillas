import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import type { Img } from "@/lib/content";
import { site, waLink } from "@/lib/content";
import { Reveal } from "@/components/motion/reveal";
import { d } from "@/components/motion/hero-intro";
import { TLink } from "@/components/providers/transition";
import { EnquireButton } from "@/components/enquiry/enquiry-provider";
import { Arrow, WhatsApp, Phone } from "@/components/icons";
import { Lines } from "@/components/ui-lines";
export { Lines };
export { Arrow, Close, WhatsApp } from "@/components/icons";

/** Typographic wordmark. Stands in until the client supplies a vector logo. */
export function Wordmark({ className = "", style }: { className?: string; style?: CSSProperties }) {
  return <span className={`wordmark ${className}`} style={style}><b>JAZZBERRY</b>{" "}<i>VILLAS</i></span>;
}

/** An image in a rounded frame with its brochure label ("Artist's impression"…) fixed on top of it. */
export function Media({ image, sizes, className = "", reveal = true, delay = 0, focus, contain = false, priority = false }: {
  image: Img; sizes: string; className?: string; reveal?: boolean; delay?: number; focus?: string; contain?: boolean; priority?: boolean;
}) {
  const inner = (
    <>
      <Image src={image.src} width={image.width} height={image.height} alt={image.alt} sizes={sizes} priority={priority}
        style={{ objectPosition: focus, ...(contain ? { objectFit: "contain" as const, padding: "1rem" } : {}) }} />
      {image.label && <span className="tag">{image.label}</span>}
    </>
  );
  return reveal ? <Reveal variant="arch" delay={delay} className={`media ${className}`}>{inner}</Reveal> : <div className={`media ${className}`}>{inner}</div>;
}

/** Eyebrow + large heading, with an optional short line or link on the right. */
export function SectionHead({ eyebrow, title, lede, link, id, center = false, className = "" }: {
  eyebrow?: string; title: ReactNode[]; lede?: string; link?: { href: string; label: string }; id?: string; center?: boolean; className?: string;
}) {
  const head = (
    <div className={`grid gap-4 ${center ? "justify-items-center text-center" : ""}`}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <Reveal as="h2" variant="lines" id={id} className="display text-step-6"><Lines lines={title} /></Reveal>
      {center && lede && <p className="lede max-w-[52ch]">{lede}</p>}
    </div>
  );
  if (center) return <div className={`mb-[clamp(2rem,3.5vw,3.25rem)] ${className}`}>{head}</div>;
  return (
    <div className={`mb-[clamp(2rem,3.5vw,3.25rem)] grid items-end gap-6 lg:grid-cols-[1.2fr_1fr] ${className}`}>
      {head}
      {(lede || link) && (
        <div className="grid gap-5 lg:justify-items-end lg:text-right">
          {lede && <p className="lede max-w-[44ch]">{lede}</p>}
          {link && <TLink href={link.href} className="link-arrow">{link.label} <Arrow /></TLink>}
        </div>
      )}
    </div>
  );
}

/** Short phrases as rounded chips: the brochure's bullet lists, without the wall of text. */
export function Chips({ items, className = "" }: { items: string[]; className?: string }) {
  return (
    <Reveal as="ul" variant="stagger" role="list" className={`flex flex-wrap gap-2 ${className}`}>
      {items.map((t) => <li key={t} className="pill">{t}</li>)}
    </Reveal>
  );
}

/** Top of an inner page: text on the left, a tall rounded image on the right. */
export function PageHero({ eyebrow, title, lead, image, focus, children }: {
  eyebrow: string; title: ReactNode[]; lead?: string; image: Img; focus?: string; children?: ReactNode;
}) {
  return (
    <section className="relative pt-[calc(var(--header-h)+clamp(2rem,6vw,5rem))]">
      <div className="container-x grid-cols-site items-end gap-y-10 pb-[clamp(3rem,7vw,6rem)]">
        <div className="col-span-4 grid gap-6 md:col-span-8 lg:col-span-6">
          <p className="eyebrow" data-hero="rise">{eyebrow}</p>
          <h1 className="display text-step-7" data-hero="lines" style={d(0.05)}><Lines lines={title} /></h1>
          {lead && <p className="lead measure text-muted" data-hero="lift" style={d(0.35)}>{lead}</p>}
          {children && <div className="flex flex-wrap gap-3" data-hero="rise" style={d(0.5)}>{children}</div>}
        </div>
        <div className="col-span-4 md:col-span-8 lg:col-span-6">
          <div className="arch relative aspect-[4/3] bg-sand lg:aspect-[5/4]" data-hero="arch" style={d(0.1)}>
            <Image src={image.src} width={image.width} height={image.height} alt={image.alt} preload sizes="(min-width: 1024px) 46vw, 92vw" className="h-full w-full object-cover" style={{ objectPosition: focus }} />
            {image.label && <span className="tag">{image.label}</span>}
          </div>
        </div>
      </div>
    </section>
  );
}

/** An image beside a heading, one short line and chips. Used for the chapters on the inner pages. */
export function Split({ id, eyebrow, title, line, chips, note, images, flip = false, tone = "linen", children }: {
  id: string; eyebrow?: string; title: ReactNode[]; line?: string; chips?: string[]; note?: string; images: { image: Img; focus?: string }[]; flip?: boolean; tone?: "linen" | "sand"; children?: ReactNode;
}) {
  return (
    <section id={id} className={`section scroll-mt-[var(--header-h)] ${tone === "sand" ? "bg-sand" : "bg-linen"}`} aria-labelledby={`${id}-t`}>
      <div className="container-x grid items-center gap-[clamp(2rem,5vw,5rem)] lg:grid-cols-[1.15fr_1fr]">
        <div className={`grid items-end gap-[var(--gutter)] ${images.length > 1 ? "grid-cols-[3fr_2fr]" : ""} ${flip ? "lg:order-2" : ""}`}>
          <Media image={images[0].image} focus={images[0].focus} sizes="(min-width: 1024px) 34vw, 60vw" className={images.length > 1 ? "aspect-[4/5]" : "aspect-[4/3]"} />
          {images[1] && <Media image={images[1].image} focus={images[1].focus} sizes="(min-width: 1024px) 22vw, 40vw" className="aspect-[3/4]" delay={0.12} />}
        </div>
        <div className="grid content-start justify-items-start gap-5">
          {eyebrow && <p className="eyebrow">{eyebrow}</p>}
          <Reveal as="h2" variant="lines" id={`${id}-t`} className="display text-step-5"><Lines lines={title} /></Reveal>
          {line && <p className="lede max-w-[46ch]">{line}</p>}
          {chips && <Chips items={chips} />}
          {children}
          {note && <p className="caveat max-w-[52ch]">{note}</p>}
        </div>
      </div>
    </section>
  );
}

/** Closing call to action used at the end of the inner pages. */
export function CtaBand() {
  const { contact, calls, location } = site;
  return (
    <section className="on-dark relative overflow-hidden bg-laterite pb-[clamp(1.75rem,3.5vw,3.5rem)] text-[#FBFAF7]" data-header="dark">
      <div className="container-x grid-cols-site items-end gap-y-10 py-[clamp(4rem,9vw,8rem)]">
        <div className="col-span-4 grid gap-5 md:col-span-8 lg:col-span-7">
          <p className="eyebrow !text-[#FBFAF7]">{location.line}</p>
          <Reveal as="h2" variant="lines" className="display text-step-6 [&_em]:!text-amber">
            <Lines lines={["Your next chapter", <em key="e">begins here.</em>]} />
          </Reveal>
          <p className="max-w-[44ch] text-[#FBFAF7]">{calls.closingLine}</p>
        </div>
        <div className="col-span-4 flex flex-wrap gap-3 md:col-span-8 lg:col-span-5 lg:justify-end">
          <EnquireButton intent="visit" className="btn btn-light">Book a site visit <Arrow /></EnquireButton>
          <EnquireButton intent="brochure" className="btn btn-ghost-light">Request the brochure</EnquireButton>
          {contact.whatsappNumber && <a className="btn btn-ghost-light" href={waLink(contact.whatsappNumber, "Hello Jazzberry Villas, I would like to know more.")} target="_blank" rel="noopener noreferrer"><WhatsApp className="h-5 w-5" /> WhatsApp</a>}
          {contact.primaryPhone && <a className="btn btn-ghost-light" href={`tel:${contact.primaryPhone.tel}`}><Phone className="h-4 w-4" /> {contact.primaryPhone.display}</a>}
        </div>
      </div>
    </section>
  );
}
