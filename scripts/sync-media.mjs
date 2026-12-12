#!/usr/bin/env node
/**
 * Copies content/images -> public/media, records every image's real size
 * (src/generated/media-manifest.json, so pages never shift as images load),
 * and makes the 1200x630 social-share images in public/og.
 * Runs automatically before `npm run dev` and `npm run build`.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const content = path.join(root, "content");
const pub = path.join(root, "public");

function copyDir(src, dest) {
  if (!fs.existsSync(src)) return 0;
  fs.mkdirSync(dest, { recursive: true });
  let n = 0;
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    if (entry.name.startsWith(".") || entry.name === "_manifest.json") continue;
    const s = path.join(src, entry.name);
    const d = path.join(dest, entry.name);
    if (entry.isDirectory()) n += copyDir(s, d);
    else {
      const ss = fs.statSync(s);
      if (!fs.existsSync(d) || fs.statSync(d).mtimeMs < ss.mtimeMs || fs.statSync(d).size !== ss.size) { fs.copyFileSync(s, d); n++; }
    }
  }
  return n;
}
const copied = copyDir(path.join(content, "images"), path.join(pub, "media")) + copyDir(path.join(content, "documents"), path.join(pub, "documents"));

const manifestPath = path.join(root, "src", "generated", "media-manifest.json");
fs.mkdirSync(path.dirname(manifestPath), { recursive: true });
if (!fs.existsSync(manifestPath)) fs.writeFileSync(manifestPath, "{}");

let made = 0;
try {
  const { default: sharp } = await import("sharp"); // ships with Next.js
  const manifest = {};
  const walk = async (dir) => {
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, e.name);
      if (e.isDirectory()) { await walk(full); continue; }
      if (!/\.(jpe?g|png|webp|avif)$/i.test(e.name)) continue;
      const rel = path.relative(content, full).split(path.sep).join("/");
      const m = await sharp(full).metadata();
      manifest[rel] = [m.width, m.height];
    }
  };
  await walk(path.join(content, "images"));
  fs.writeFileSync(manifestPath, JSON.stringify(manifest));

  // Share images: [name, source, crop position]. Darkened slightly to match the site.
  const jobs = [
    ["default", "images/community/entrance-avenue.jpg", "centre"],
    ["villas", "images/villas/villa-stone-timber-single-storey.jpg", "centre"],
    ["master-plan", "images/plans/master-plan.jpg", "centre"],
    ["life", "images/amenities/sports-court-pool-deck.jpg", "centre"],
  ];
  const ogDir = path.join(pub, "og");
  fs.mkdirSync(ogDir, { recursive: true });
  for (const [name, rel, pos] of jobs) {
    const src = path.join(content, rel), out = path.join(ogDir, `${name}.jpg`);
    if (!fs.existsSync(src)) continue;
    if (fs.existsSync(out) && fs.statSync(out).mtimeMs > fs.statSync(src).mtimeMs) continue;
    await sharp(src).resize(1200, 630, { fit: "cover", position: pos }).jpeg({ quality: 82, mozjpeg: true }).toFile(out);
    made++;
  }
} catch (e) {
  console.warn("[sync-media] Skipped image sizes and share images:", e.message);
}
console.log(`[sync-media] ${copied} file(s) copied, ${made} share image(s) made.`);
