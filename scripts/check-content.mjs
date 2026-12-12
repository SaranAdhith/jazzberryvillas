#!/usr/bin/env node
/**
 * Checks the content folder before a build or a launch:
 *   - every image a JSON file points to exists and has alt text and a brochure label
 *   - lists what the client still has to supply (the nulls)
 * `npm run check-content`            reports and fails only on broken content
 * `npm run check-content -- --launch` also fails while a launch blocker is open
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "content");
const read = (f) => JSON.parse(fs.readFileSync(path.join(root, f), "utf8"));
const files = fs.readdirSync(root).filter((f) => f.endsWith(".json"));
const alt = read("alt-text.json");
const labels = Object.fromEntries(read("images/_manifest.json").images.map((i) => [i.file, i.label]));

const errors = [];
const refs = new Set();
const walk = (v) => {
  if (typeof v === "string") { if (/^images\/.+\.(jpe?g|png|webp)$/i.test(v)) refs.add(v); }
  else if (Array.isArray(v)) v.forEach(walk);
  else if (v && typeof v === "object") Object.entries(v).forEach(([k, x]) => { if (!k.startsWith("_")) walk(x); });
};
for (const f of files) if (f !== "alt-text.json") walk(read(f));
for (const r of refs) {
  if (!fs.existsSync(path.join(root, r))) errors.push(`Missing image file: ${r}`);
  if (!alt[r]) errors.push(`No alt text for: ${r}`);
  if (!labels[r]) errors.push(`No brochure label for: ${r}`);
}

const site = read("site.json");
const blockers = [
  [!site.rera.number, "RERA registration number and authority website (site.json > rera)"],
  [read("reviews.json").sample, "The testimonials are samples, not customer reviews (reviews.json: replace them and set sample to false)"],
  [!site.contact.primaryPhone, "Sales phone number (site.json > contact.primaryPhone and phones)"],
  [!process.env.ENQUIRY_WEBHOOK_URL && !(process.env.RESEND_API_KEY && process.env.ENQUIRY_TO_EMAIL), "Enquiry delivery is not configured in this environment (.env.example)"],
].filter(([open]) => open).map(([, t]) => t);
const wanted = [
  [!site.contact.whatsappNumber, "WhatsApp number (site.json > contact.whatsappNumber)"],
  [!site.promoter.endorsementLine, "Promoter wording, e.g. 'A Cholan Properties community' (site.json > promoter.endorsementLine)"],
  [!site.location.mapsUrl, "Google Maps pin (site.json > location.mapsUrl)"],
  [!site.brand.logo.vector, "Vector logo (site.json > brand.logo.vector)"],
  [site.social.links.length === 0, "Confirmed social media links (site.json > social.links)"],
  [read("master-plan.json").plots.every((p) => !p.area && !p.status), "Plot sizes, facing and availability (master-plan.json > plots)"],
  [read("villas.json").types.every((t) => !t.builtUpArea), "Villa built-up areas and plot sizes (villas.json > types)"],
].filter(([open]) => open).map(([, t]) => t);

console.log(`[check-content] ${refs.size} images referenced, ${errors.length} problem(s).`);
errors.forEach((e) => console.log("  ✗ " + e));
if (blockers.length) { console.log("\nLaunch blockers (the site must not go public until these are closed):"); blockers.forEach((b) => console.log("  • " + b)); }
if (wanted.length) { console.log("\nStill to come from the client (the site hides these until supplied):"); wanted.forEach((b) => console.log("  • " + b)); }
if (errors.length || (process.argv.includes("--launch") && blockers.length)) process.exit(1);
