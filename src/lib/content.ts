/**
 * Content layer. Every page reads its words, numbers and images from /content through this file,
 * so editing a JSON file is all it takes to change the site.
 * Rule: nothing is invented. A null in the JSON means "the client has not supplied this",
 * and the element is left off the page.
 */
import siteJson from "@content/site.json";
import storyJson from "@content/story.json";
import communityJson from "@content/community.json";
import villasJson from "@content/villas.json";
import masterPlanJson from "@content/master-plan.json";
import amenitiesJson from "@content/amenities.json";
import wellnessJson from "@content/wellness.json";
import plotsFarmJson from "@content/plots-and-farm.json";
import altJson from "@content/alt-text.json";
import reviewsJson from "@content/reviews.json";
import imageManifest from "@content/images/_manifest.json";
import sizes from "@/generated/media-manifest.json";

export type Img = { src: string; width: number; height: number; alt: string; label: string | null };

const alt = altJson as Record<string, string>;
const dims = sizes as unknown as Record<string, [number, number]>;
const labelNames = siteJson.imageLabels as unknown as Record<string, string>;
const labelKeys: Record<string, string> = Object.fromEntries(imageManifest.images.map((i) => [i.file, i.label]));

/** file is relative to /content, e.g. "images/villas/villa-two-storey-day.jpg". The label is the brochure's own ("Artist's impression"…). */
export function img(file: string): Img {
  const [width, height] = dims[file] ?? [1600, 900];
  const key = labelKeys[file];
  // The brochure's two line drawings carry no printed label; they are illustrations.
  const label = key === "logo" ? null : labelNames[key] ?? "Illustration";
  return { src: "/media/" + file.replace(/^images\//, ""), width, height, alt: alt[file] ?? "", label };
}

type Phone = { display: string; tel: string };
type Contact = { salesName: string | null; phones: Phone[]; primaryPhone: Phone | null; whatsappNumber: string | null; email: string; website: string };
type Rera = { number: string | null; authorityUrl: string | null };
type Location = { line: string; locality: string; highway: string; district: string | null; state: string; pincode: string | null; coordinates: { lat: number; lng: number } | null; mapsUrl: string | null };
type SocialLink = { label: string; href: string };

export const site = {
  name: "Jazzberry Villas",
  brand: siteJson.brand,
  promoter: siteJson.promoter as { name: string; website: string; endorsementLine: string | null },
  location: siteJson.location as unknown as Location,
  contact: siteJson.contact as unknown as Contact,
  social: siteJson.social.links as unknown as SocialLink[],
  rera: siteJson.rera as unknown as Rera,
  disclaimer: siteJson.disclaimer,
  calls: siteJson.calls,
};

export const story = storyJson;
/** Testimonials. While "sample" is true these are stand-ins for an internal preview, not customer reviews. */
export const reviews = reviewsJson;
export const community = communityJson;
export const amenities = amenitiesJson;
export const wellness = wellnessJson;
export const plots = plotsFarmJson.plots;
export const farm = plotsFarmJson.farm.publish ? plotsFarmJson.farm : null;

export type Room = { name: string; size: string | null };
export type Plan = { floor: string; image: string; text: string | null; rooms: Room[] };
export type VillaType = {
  key: string; title: string; eyebrow?: string; summary: string | null; bedrooms: number | null; floors: number; carParking: number | null;
  builtUpArea: string | null; plotSize: string | null; price: string | null; points?: string[]; plans: Plan[]; caveat?: string;
};
export const villas = { ...villasJson, types: villasJson.types as unknown as VillaType[] };

export type Plot = { plotNo: string; status: string | null; area: number | null; areaUnit: string | null; facing: string | null; type: string | null; price: string | null };
export const masterPlan = { ...masterPlanJson, plots: masterPlanJson.plots as unknown as Plot[] };

/** What a visitor can say they are interested in. The brochure's own three offers. */
export const interests = [...site.brand.offer.filter((o) => o !== "Farm Land" || farm), "Not sure yet"];

export const nav = [
  { href: "/", label: "Home" },
  { href: "/life", label: "The Community" },
  { href: "/villas", label: "Villas" },
  { href: "/master-plan", label: "Master Plan" },
  { href: "/enquire", label: "Contact" },
];

/** "Four generations." -> sentence case helper for brochure lines printed in capitals. */
export const waLink = (number: string, text: string) => `https://wa.me/${number.replace(/\D/g, "")}?text=${encodeURIComponent(text)}`;
