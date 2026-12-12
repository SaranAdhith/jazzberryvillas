import { amenities, masterPlan, site, villas, wellness } from "@/lib/content";
import { pageMeta } from "@/lib/seo";
import { LegalPage } from "@/components/sections/legal";

export const metadata = pageMeta({ title: "Disclaimer", description: site.disclaimer.short, path: "/disclaimer" });

export default function DisclaimerPage() {
  const { rera } = site;
  return (
    <LegalPage title="Disclaimer">
      <p>{site.disclaimer.web}</p>
      <h2>Images</h2>
      <p>{site.disclaimer.short} Every image on this website is an artist&rsquo;s impression, an illustration or an illustrative plan, and is labelled as such.</p>
      <h2>Master plan and floor plans</h2>
      <p>{masterPlan.caveat}</p>
      <p>{villas.plansCaveat}</p>
      <h2>Amenities and services</h2>
      <p>{amenities.caveat}</p>
      <p>{wellness.services.caveat}</p>
      {rera.number && (
        <>
          <h2>RERA registration</h2>
          <p>Registration number: {rera.number}.{rera.authorityUrl && <> Authority website: <a className="text-link" href={rera.authorityUrl} target="_blank" rel="noopener noreferrer">{rera.authorityUrl}</a>.</>}</p>
        </>
      )}
    </LegalPage>
  );
}
