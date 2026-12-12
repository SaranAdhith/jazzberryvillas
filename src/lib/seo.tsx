import type { Metadata } from "next";
import { site } from "./content";

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.jazzberryvillas.in").replace(/\/$/, "");
export const abs = (path: string) => (path.startsWith("http") ? path : `${SITE_URL}${path.startsWith("/") ? "" : "/"}${path}`);

/** Per-page metadata with canonical URL and share image. */
export function pageMeta({ title, description, path, image }: { title: string; description: string; path: string; image?: string }): Metadata {
  const img = image ?? "/og/default.jpg";
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, images: [{ url: img, width: 1200, height: 630 }] },
    twitter: { card: "summary_large_image", title, description, images: [img] },
  };
}

/** Structured data for search engines. Only facts the brochure states: no price, no address beyond the locality. */
export function communityLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Residence",
    "@id": `${SITE_URL}/#community`,
    name: site.name,
    description: site.brand.subLine,
    url: SITE_URL,
    image: abs("/og/default.jpg"),
    address: {
      "@type": "PostalAddress",
      addressLocality: site.location.locality,
      addressRegion: site.location.state,
      ...(site.location.pincode ? { postalCode: site.location.pincode } : {}),
      addressCountry: "IN",
    },
    ...(site.location.coordinates ? { geo: { "@type": "GeoCoordinates", latitude: site.location.coordinates.lat, longitude: site.location.coordinates.lng } } : {}),
    ...(site.contact.primaryPhone ? { telephone: site.contact.primaryPhone.tel } : {}),
  };
}

export function breadcrumbLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: abs(it.path) })),
  };
}

export function JsonLd({ data }: { data: object | object[] }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
