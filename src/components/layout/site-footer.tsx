import { TLink } from "@/components/providers/transition";
import { nav, site } from "@/lib/content";
import { Wordmark } from "@/components/ui";

/** Footer in the Cholan pattern: an olive panel with rounded top corners, an italic line, three columns and a giant cropped wordmark. */
export function SiteFooter() {
  const { contact, rera, promoter, social, location, brand, disclaimer, calls } = site;
  const col = "grid content-start gap-4";
  const link = "inline-flex min-h-11 items-center md:min-h-9 text-on-dark transition-colors hover:text-amber";
  return (
    <footer className="on-dark relative -mt-[clamp(1.75rem,3.5vw,3.5rem)] overflow-hidden rounded-t-[clamp(1.75rem,3.5vw,3.5rem)] bg-laterite-deep text-on-dark" data-header="dark">
      <div className="container-x grid gap-[clamp(3rem,6vw,5rem)] pb-[calc(3.5rem+1.5rem)] pt-[clamp(4rem,8vw,7rem)] md:pb-8">
        <div className="grid items-end gap-8 lg:grid-cols-[1.4fr_1fr]">
          <div className="grid gap-6">
            <TLink href="/" className="justify-self-start text-white"><Wordmark className="text-[1.25rem]" /><span className="sr-only">, home</span></TLink>
            <p className="max-w-[18ch] font-display text-[clamp(2.2rem,4.2vw,3.9rem)] italic leading-[1.02] text-white">{calls.backCover.join(" ")}.</p>
          </div>
          <ul role="list" className="flex flex-wrap gap-2 lg:justify-end">
            {brand.motto.map((m) => <li key={m} className="inline-flex min-h-11 items-center rounded-full border border-white/30 px-5 text-step-m1">{m}</li>)}
            {social.map((s) => (
              <li key={s.href}><a href={s.href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center rounded-full border border-white/30 px-5 text-step-m1 transition-colors hover:bg-white hover:text-laterite">{s.label}</a></li>
            ))}
          </ul>
        </div>

        <div className="grid gap-10 border-t border-white/20 pt-10 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1.3fr]">
          <nav aria-label="Footer" className={col}>
            <p className="eyebrow">Explore</p>
            <ul role="list" className="grid gap-0.5 text-step-0">
              {nav.map((n) => <li key={n.href}><TLink href={n.href} className={link}>{n.label}</TLink></li>)}
            </ul>
          </nav>
          <div className={col}>
            <p className="eyebrow">{brand.descriptor}</p>
            <ul role="list" className="grid gap-0.5 text-step-0">
              {brand.offer.map((o) => <li key={o} className="flex min-h-11 items-center md:min-h-9">{o}</li>)}
            </ul>
          </div>
          <div className={col}>
            <p className="eyebrow">Visit</p>
            <p className="text-step-0 leading-relaxed">{location.line}</p>
            {promoter.endorsementLine && <p className="text-step-m1 text-on-dark-muted">{promoter.endorsementLine}</p>}
            <ul role="list" className="grid gap-0.5 text-step-0">
              {contact.phones.map((p) => <li key={p.tel}><a href={`tel:${p.tel}`} className={link}>{p.display}</a></li>)}
              <li><a href={`mailto:${contact.email}`} className={`${link} break-all`}>{contact.email}</a></li>
            </ul>
          </div>
        </div>

        <div className="grid gap-2">
          {rera.number && (
            <p className="caveat !text-on-dark">
              RERA registration: {rera.number}
              {rera.authorityUrl && <> · <a className="text-link" href={rera.authorityUrl} target="_blank" rel="noopener noreferrer">{rera.authorityUrl.replace(/^https?:\/\//, "")}</a></>}
            </p>
          )}
          <p className="caveat max-w-[90ch]">{disclaimer.web}</p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 text-step-m2 text-on-dark-muted">
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <p className="flex flex-wrap items-center gap-x-5">
            <TLink href="/privacy" className="inline-flex min-h-11 items-center hover:text-on-dark">Privacy</TLink>
            <TLink href="/disclaimer" className="inline-flex min-h-11 items-center hover:text-on-dark">Disclaimer</TLink>
            <span>{location.locality}, {location.state}</span>
          </p>
        </div>
      </div>
      <div aria-hidden="true" data-word="Jazzberry" className="pointer-events-none -mb-[0.2em] select-none text-center font-display text-[clamp(4.5rem,22vw,22rem)] italic leading-[0.78] tracking-[-0.03em] text-white/[0.09] before:content-[attr(data-word)]" />
    </footer>
  );
}
