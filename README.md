# Jazzberry Villas — website

The site for jazzberryvillas.in. Direction A, "Evening Estate" (chosen in Phase 2). Next.js 16, React 19, TypeScript, Tailwind v4, GSAP and Lenis.

## Run it

```bash
npm install
```

```bash
npm run dev
```

Opens on http://localhost:3300. Other commands:

| Command | What it does |
|---|---|
| `npm run build` then `npm run start` | Production build, served on port 3310 |
| `npm run build:review` then `npm run start:review` | Client-review build on port 3320: hidden from search engines, and the enquiry form is accepted but not sent anywhere |
| `npm run check-content` | Checks every image has a file, alt text and a label, and lists what the client still owes |
| `npm run check-content -- --launch` | The same, but fails while a launch blocker is open |
| `npm run typecheck` | TypeScript check |

## Change the content

Every word, number and image comes from `content/`. Edit a JSON file and the site changes; no code needed.

| File | What it holds |
|---|---|
| `content/site.json` | Brand lines, contact details, RERA, disclaimer, image labels |
| `content/story.json` | Cover, "What makes a house a home?", vision, promise, closing |
| `content/community.json` | Generations, nature, community life, streets, ways to live, a day at Jazzberry Villas |
| `content/villas.json` | Villa text, the three plan types, rooms and dimensions |
| `content/master-plan.json` | Master plan text, facts and the 36 plots |
| `content/amenities.json`, `wellness.json`, `plots-and-farm.json` | The amenity, wellness, services, retirement, plots and farm chapters |
| `content/alt-text.json` | The description of every image, for screen readers and search engines |
| `content/images/` | The images. Add one here, give it alt text, and add it to `images/_manifest.json` with its label |

**The rule: nothing is invented.** A `null` means the client has not supplied that fact, and the site leaves it off the page. Fill a `null` and the element appears:

- `site.json > contact.primaryPhone` and `phones` (`{ "display": "+91 …", "tel": "+91…" }`): phone links appear in the footer, the enquiry page and the form's fallback.
- `site.json > contact.whatsappNumber`: the WhatsApp button appears on phones.
- `site.json > rera`: the registration line appears in the footer and on the disclaimer page.
- `site.json > promoter.endorsementLine`: appears in the footer.
- `site.json > location.mapsUrl`: a directions link appears on the enquiry page.
- `master-plan.json > plots[]`: fill `status`, `area`, `areaUnit`, `facing`, `type` or `price` for a plot and its panel shows them.
- `plots-and-farm.json > farm.publish`: set to `false` to hide farm living everywhere.

## Before launch

Run `npm run check-content -- --launch`. It must pass. Open items today:

1. **RERA registration number** and authority website, or written confirmation that registration is not required.
2. **Sales phone number.**
3. **Enquiry delivery.** Copy `.env.example` to `.env.local` (or set the variables in the host) and configure a webhook or Resend email. Without it, the production form returns an error.
4. **Legal approval** of two texts written for the web: the disclaimer's last sentence ("This website is not an offer or a contract", `site.json > disclaimer.web`) and the privacy notice (`src/app/privacy/page.tsx`).
5. **Confirm room dimensions may be published.** The villa pages list room sizes as text, read from the plan drawings.

## How it is put together

- `src/lib/content.ts` reads `content/` and hands typed data to the pages.
- `src/app/` has one folder per page: home, `villas`, `master-plan`, `life`, `enquire`, `disclaimer`, `privacy`, plus `api/enquiry`.
- `src/components/motion/` holds the animation pieces. Everything animated is also visible with JavaScript off or with reduced motion (add `?motion=off` to any address to see that version).
- `src/app/globals.css` holds the design tokens (`@theme`) and component styles.
- `scripts/sync-media.mjs` copies images to `public/media`, records their sizes and makes the share images. It runs before `dev` and `build`.
- `prototypes/` and `docs/` are the Phase 2 design prototypes and the phase documents. They are not part of the built site.
