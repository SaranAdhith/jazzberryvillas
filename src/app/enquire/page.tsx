import { img, interests, site } from "@/lib/content";
import { pageMeta } from "@/lib/seo";
import { story } from "@/lib/content";
import { PageHero } from "@/components/ui";
import { EnquiryForm } from "@/components/enquiry/enquiry-form";
import { Mail, Phone, Pin } from "@/components/icons";

export const metadata = pageMeta({ title: "Enquire and book a private site visit", description: story.closing.body[1], path: "/enquire" });

export default function EnquirePage() {
  const { contact, location, calls } = site;
  const options = { interests, phone: contact.primaryPhone, whatsappNumber: contact.whatsappNumber, email: contact.email };
  const row = "flex items-center gap-4";
  const icon = "grid h-11 w-11 flex-none place-items-center rounded-full bg-sand text-laterite";
  return (
    <>
      <PageHero eyebrow={calls.primary} title={["Your next chapter", <em key="e">begins here</em>]} lead={calls.closingLine} image={img("images/community/entrance-arrival-court.jpg")} />
      <section className="bg-sand py-[var(--space-section)] pb-[calc(var(--space-section)+clamp(1.75rem,3.5vw,3.5rem))]" aria-label="Enquiry form">
        <div className="container-x grid gap-[var(--gutter)] lg:grid-cols-[1fr_1.4fr]">
          <div className="card-surface grid content-start gap-6 p-[clamp(1.25rem,3vw,2.5rem)]">
            <h2 className="font-display text-step-3">Reach us</h2>
            <ul role="list" className="grid gap-5">
              <li className={row}><span className={icon}><Pin className="h-5 w-5" /></span><span><span className="eyebrow block">Location</span>{location.mapsUrl ? <a className="text-link" href={location.mapsUrl} target="_blank" rel="noopener noreferrer">{location.line}</a> : location.line}</span></li>
              {contact.phones.map((p) => <li key={p.tel} className={row}><span className={icon}><Phone className="h-5 w-5" /></span><span><span className="eyebrow block">Call</span><a className="text-link" href={`tel:${p.tel}`}>{p.display}</a></span></li>)}
              <li className={row}><span className={icon}><Mail className="h-5 w-5" /></span><span className="min-w-0"><span className="eyebrow block">Email</span><a className="text-link break-all" href={`mailto:${contact.email}`}>{contact.email}</a></span></li>
            </ul>
          </div>
          <div className="rounded-[22px] border border-line bg-white p-[clamp(1.25rem,3vw,2.5rem)]">
            <h2 className="mb-6 font-display text-step-3">Book a private site visit</h2>
            <EnquiryForm options={options} intent="visit" idPrefix="page" />
          </div>
        </div>
      </section>
    </>
  );
}
