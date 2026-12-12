import Image from "next/image";
import { img, interests, site } from "@/lib/content";
import { EnquiryForm } from "@/components/enquiry/enquiry-form";
import { Reveal } from "@/components/motion/reveal";
import { Lines } from "@/components/ui-lines";
import { Mail, Phone, Pin, WhatsApp } from "@/components/icons";
import { waLink } from "@/lib/content";

/**
 * "Plan your visit", in the Cholan pattern: contact cards, then a picture card beside the enquiry form.
 * Phone, WhatsApp and the map only appear once the client supplies them (content/site.json).
 */
export function PlanVisit({ id = "visit" }: { id?: string }) {
  const { contact, location, calls } = site;
  const options = { interests, phone: contact.primaryPhone, whatsappNumber: contact.whatsappNumber, email: contact.email };
  const picture = img("images/community/entrance-arrival-court.jpg");
  type Info = { icon: typeof Pin; label: string; value: string; href?: string; note: string | null };
  const info: Info[] = [
    { icon: Pin, label: "Location", value: location.locality, href: location.mapsUrl ?? undefined, note: location.highway },
    ...(contact.primaryPhone ? [{ icon: Phone, label: "Phone", value: contact.primaryPhone.display, href: `tel:${contact.primaryPhone.tel}`, note: null }] : []),
    ...(contact.whatsappNumber ? [{ icon: WhatsApp, label: "WhatsApp", value: "Chat with us", href: waLink(contact.whatsappNumber, "Hello Jazzberry Villas, I would like to plan a site visit."), note: null }] : []),
    { icon: Mail, label: "Email", value: "Write to us", href: `mailto:${contact.email}`, note: contact.email },
  ];
  return (
    <section id={id} className="section scroll-mt-[var(--header-h)] bg-sand pb-[calc(var(--space-section)+clamp(1.75rem,3.5vw,3.5rem))]" aria-labelledby={`${id}-title`}>
      <div className="container-x">
        <div className="grid justify-items-center gap-5 text-center">
          <p className="eyebrow">Plan your visit</p>
          <Reveal as="h2" variant="lines" id={`${id}-title`} className="display text-step-6">
            <Lines lines={["Your Next Chapter", <em key="e">Begins Here.</em>]} />
          </Reveal>
          <p className="lede max-w-[52ch]">{calls.closingLine}</p>
        </div>

        <Reveal as="ul" variant="stagger" role="list" className={`mt-[clamp(2.5rem,5vw,4rem)] grid gap-[var(--gutter)] ${info.length > 2 ? "md:grid-cols-3" : "md:grid-cols-2"} ${info.length > 3 ? "lg:grid-cols-4" : ""}`}>
          {info.map(({ icon: Icon, label, value, href, note }) => (
            <li key={label} className="card-surface relative grid content-start gap-3 p-6 transition-transform duration-500 hover:-translate-y-1">
              <span className="grid h-11 w-11 place-items-center rounded-full bg-sand text-laterite"><Icon className="h-5 w-5" /></span>
              <p className="eyebrow">{label}</p>
              {href ? (
                <a href={href} className="font-display text-step-2 leading-tight after:absolute after:inset-0" {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{value}</a>
              ) : <p className="font-display text-step-2 leading-tight">{value}</p>}
              {note && <p className="break-all text-step-m1 text-muted">{note}</p>}
            </li>
          ))}
        </Reveal>

        <div className="mt-[var(--gutter)] grid gap-[var(--gutter)] lg:grid-cols-2">
          <div className="grid grid-rows-[1fr_auto] gap-4 overflow-hidden rounded-[22px] border border-line bg-white p-3">
            <div className="relative min-h-[18rem] overflow-hidden rounded-[14px] bg-sand">
              <Image src={picture.src} alt={picture.alt} fill sizes="(min-width: 1024px) 46vw, 92vw" className="object-cover" />
              {picture.label && <span className="tag">{picture.label}</span>}
            </div>
            <div className="grid gap-1 px-3 pb-3">
              <p className="eyebrow flex items-center gap-2"><Pin className="h-4 w-4" />Where we are</p>
              <p className="font-display text-step-2 leading-tight">{location.line}</p>
            </div>
          </div>
          <div className="rounded-[22px] border border-line bg-white p-[clamp(1.25rem,3vw,2.5rem)]">
            <h3 className="mb-6 font-display text-step-3">Book a site visit</h3>
            <EnquiryForm options={options} intent="visit" idPrefix={`${id}-form`} />
          </div>
        </div>
      </div>
    </section>
  );
}
