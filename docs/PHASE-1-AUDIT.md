# Jazzberry Villas — Phase 1 audit

Prepared 12 December 2026. Covers the client's brochure (`Jazzberry_Villas_brochure.pdf`, 30 pages) and the reference site (`Cholan Properties/`). No website code has been written. This phase produced the image library, the content files and this audit.

---

## 1. The short version

1. **The brochure is strong on story and thin on facts.** It gives a clear voice, a complete chapter structure and good taglines. It gives almost no hard data: no prices, no plot or villa sizes, no total area, no possession date, no approvals, no address and no phone number.
2. **Two launch blockers are printed as placeholders in the brochure itself** (p29): the sales contact is `[NAME AND PHONE]` and the RERA line is `[REGISTRATION NUMBER AND AUTHORITY WEBSITE]`. The site cannot go public without both.
3. **Every image is an artist's impression, an illustration or an illustrative plan.** There is not one photograph of the land. The brochure labels them correctly, and the website must do the same.
4. **The four largest "photos" are not really large.** The dusk villa, the family portrait and the two night-garden images are 2,382 px wide on paper, but they are enlarged crops with the real detail of a 480–790 px image. **The dusk villa I proposed as the hero in the prompt is not usable full-screen.** The sharpest hero candidates are the 1,672 px street and entrance renders (section 5).
5. **The dusk villa and the family portrait come from the logo artwork.** They are the same villa and the same family that appear inside the logo badge, cut out and enlarged.
6. **The floor plans hold more than the brochure's text says.** The east- and north-facing plans carry room names and dimensions (for example Bedroom 1 at 16′0″ × 22′0″, parking at 30′0″ × 20′0″). I captured them in `villas.json`, marked as indicative.
7. **"Farm land" is offered but never shown.** The cover, p16, p24 and p26 sell farm land and farm living. The master plan shows 36 residential plots and nothing else.
8. **The only logo is a raster badge with a family illustration inside it.** It will not read at header size. A vector logo is needed.

---

## 2. What the brochure is

| | |
|---|---|
| File | `Jazzberry_Villas_brochure.pdf`, 15.5 MB, 30 pages, A4 portrait |
| Created | 11 December 2026 (PDF metadata), author "Jazzberry Villas" |
| Text | Fully selectable. I read all 30 pages as text and looked at all 30 as images |
| Images | 34 placements, 32 unique files, all JPEG |
| Palette | Forest night `#000F05` and espresso `#231C11` pages, gold type, ivory body text; one navy page (`#00031F`, p26) and one maroon page (`#2D0000`, p28) |
| Voice | Warm, family-first, short sentences, three-beat taglines ("Live · Grow · Thrive") |

---

## 3. Content inventory

All of this is now in `site/content/`. Each entry records its brochure page.

| Page | Chapter | Content file |
|---|---|---|
| 1 | Cover: "Four Generations. One Community. A Lifetime of Happiness." | `site.json`, `story.json` → `cover` |
| 2 | What makes a house a home? | `story.json` → `home` |
| 3 | Our vision | `story.json` → `vision` |
| 4 | Contents (15 entries) | used for the site map only |
| 5 | A community that brings generations together | `community.json` → `generations` |
| 6 | Independent villas (7 points) | `villas.json` → `intro` |
| 7 | Where nature becomes part of your home (6 points) | `community.json` → `nature` |
| 8 | Where neighbours become family (8 "possibilities") | `community.json` → `communityLife` |
| 9 | Sports, pool and leisure | `amenities.json` |
| 10 | Banquet and community lawns | `amenities.json` |
| 11 | A playground for every childhood | `amenities.json` |
| 12 | Wellness living (6 dimensions) | `wellness.json` → `wellness` |
| 13 | Services at your doorstep (8 services) | `wellness.json` → `services` |
| 14 | Your golden years deserve the best (8 points) | `wellness.json` → `retirement` |
| 15 | Residential plots (6 points) | `plots-and-farm.json` → `plots` |
| 16 | Farm living (7 points) | `plots-and-farm.json` → `farm` |
| 17 | The master plan | `master-plan.json` |
| 18 | The entrance | `community.json` → `entrance` |
| 19 | Streets made for living | `community.json` → `streets` |
| 20 | Villa designs | `villas.json` → `designs` |
| 21 | East-facing villa: ground and first floor | `villas.json` → `types[0]` |
| 22 | North-facing villa: ground and first floor | `villas.json` → `types[1]` |
| 23 | Single-level villa concept | `villas.json` → `types[2]` |
| 24 | One destination. Multiple ways to live (6 ways) | `community.json` → `waysToLive` |
| 25 | A day at Jazzberry Villas (5 moments) | `community.json` → `day` |
| 26 | Different homes. One shared belonging | `story.json` → `belonging` |
| 27 | An investment in your family's future | `story.json` → `investment` |
| 28 | The Jazzberry promise | `story.json` → `promise` |
| 29 | Your next chapter begins here; contact block | `story.json` → `closing`, `site.json` |
| 30 | Back cover and disclaimer | `site.json` → `disclaimer`, `legal/disclaimer.md` |

### Hard facts the brochure does give

| Fact | Value | Page |
|---|---|---|
| Location | Avinashi, on the Coimbatore to Salem National Highway | 1, 3, 29 |
| Product mix | Luxury villas, residential plots, farm land | 1, 26 |
| Residential plots | 36 | 17 |
| Internal road | 36 ft | 17 |
| Cross roads | 30 ft | 17 |
| Amenity zone (proposed) | Clubhouse, swimming and leisure area, sports turf, children's play area | 17 |
| East-facing villa | 4 bedrooms with dressing areas, central courtyard, family lounge, 3-car parking, two floors | 21 |
| Managed services | 8, run by the Villa Welfare Association | 13 |
| Email | cholanpropertiesindia@gmail.com | 29, 30 |
| Website | jazzberryvillas.in | 29, 30 |
| Social handle | @jazzberryvillas on six platforms | 29, 30 |

### What I read from the drawings (not stated in the text)

**Master plan (p17).** Plots numbered 1 to 36. One 36 ft road runs across the site from a gate on the main road, and 30 ft cross roads branch off both sides. The amenity zone is outlined in yellow along the top edge, between plots 30 and 10: two roofed buildings, a freeform pool, a sports pitch and play areas. Plots are unequal in size. A small building is drawn on plot 33. The plan has no north arrow, no scale and no plot dimensions.

**East-facing villa (p21).** The compass shows north to the right and a "36′ Road" along the bottom, so the road is on the east. Ground floor: sit-out 11′0″ × 16′0″, living hall 17′0″ × 16′0″, family 22′0″ × 16′0″, dining 16′0″ × 16′9″, kitchen 16′0″ × 16′0″, utility 10′0″ × 6′0″, store, courtyard, pooja, bedroom 1 at 16′0″ × 22′0″ and bedroom 2 at 22′0″ × 16′0″ (each with a dressing room and toilet), a common toilet, an outer deck, an outer toilet, lawns and parking for three cars at 30′0″ × 20′0″. First floor: bedroom 3 at 20′0″ × 16′0″, bedroom 4 at 16′0″ × 22′0″ (each with a dressing room and toilet), a family lounge 16′6″ × 22′3″, a covered balcony 17′6″ × 22′0″ and an open terrace.

**North-facing villa (p22).** The compass shows north pointing down, with a "36′ Road" on the north side and another on the west: a corner plot. The rooms and dimensions match the east-facing villa, rotated. The brochure gives this villa no written description.

**Single-level concept (p23).** A long single-storey home with a pool deck and three cars on an open forecourt. No labels, compass or dimensions.

---

## 4. What the brochure does not say

These are all `null` in the content files. The website hides the element until the client fills it in.

- Prices for villas, plots or farm land; payment plans; booking amount
- Plot sizes, facings and availability for the 36 plots
- Villa built-up areas, plot sizes per villa type, number of villas
- Total site area; open-space reservation
- RERA registration number; DTCP or local-body layout approval
- Possession or completion dates; construction status
- Sales contact name, phone number, WhatsApp number
- Site address, pincode, district, map pin, distances to anywhere
- Construction specifications (structure, flooring, fittings)
- Maintenance charges; whether the Villa Welfare Association exists yet
- The promoter's name (Cholan Properties is implied by the email only)
- Testimonials, awards, the developer's track record

---

## 5. Image audit

32 unique images (12 MB) are in `site/content/images/`, extracted byte-for-byte from the PDF with no re-compression, renamed by what they show. `images/_manifest.json` records each file's size, brochure page and caption label. I looked at every image, and at the bottom corners of each at full size for watermarks. **I found no watermarks.**

"Real detail" below is measured: the smallest width that reproduces the file when scaled back up. A value far below the file's width means the image was enlarged before it went into the brochure.

### Renders (usable)

| File | Size | Real detail | Shows | Best use |
|---|---|---|---|---|
| `community/entrance-avenue.jpg` | 1672 × 941 | 1672 | Paved avenue, timber gates, stone pillars, woman walking | **Hero candidate** |
| `community/street-morning-walk.jpg` | 1672 × 941 | 1672 | Tree-lined street in morning light, villas, parked car | **Hero candidate** |
| `community/street-elderly-couple-cyclist.jpg` | 1672 × 941 | 1672 | Elderly couple walking, cyclist, villas | Vision; generations |
| `villas/villa-two-storey-day.jpg` | 1600 × 900 | 1600 | Two-storey villa, wide roofs, compound wall | Villa designs |
| `villas/villa-stone-timber-single-storey.jpg` | 1600 × 939 | 1440 | Low stone-and-timber villa, car porch, warm light | **Hero candidate**; villas |
| `amenities/sports-court-pool-deck.jpg` | 1536 × 1024 | 1536 | Glass sports court across a pool, under a pergola, evening sun | Amenities lead; "evening" |
| `community/entrance-arrival-court.jpg` | 1280 × 544 | 1280 | Timber-roofed arrival court, water feature, palms | Entrance; closing band |
| `amenities/pergola-walkway-pool.jpg` | 1280 × 853 | 1280 | Vine pergola walkway by the pool | Amenities |
| `amenities/banquet-hall.jpg` | 1280 × 853 | 1152 | Stone-clad banquet hall on a lawn | Amenities |
| `amenities/community-lawn-children-balloons.jpg` | 1280 × 853 | 1152 | Children running with balloons | Amenities; "weekends" |
| `community/garden-jazzberry-love-sign.jpg` | 1280 × 853 | 1152 | Garden with a "Jazzberry Love" sign | Community life |
| `amenities/playground-picket-fence.jpg` | 1280 × 853 | 1024 | Playground, picket fence, dog | Playground |
| `amenities/playground-caterpillar-tunnel.jpg` | 1280 × 853 | 896 | Children, caterpillar tunnel, swings | Playground; "afternoon" |

### Enlarged crops (soft: use small, or behind text only)

| File | Size | Real detail | Note |
|---|---|---|---|
| `villas/villa-dusk-two-storey.jpg` | 2382 × 1453 | **595** | The villa from the logo badge, enlarged about four times. A gold arc is baked into two corners |
| `community/four-generations-family.jpg` | 2382 × 1202 | **786** | The family from the logo badge, enlarged about three times. Gold arc and a roof shape baked in |
| `community/garden-night-bollard-lights.jpg` | 2382 × 1438 | **476** | Very soft. Works only as a dark, blurred backdrop |
| `community/night-water-reflections.jpg` | 2382 × 1438 | **476** | Very soft. Works as a preloader or section backdrop |

### Crops of images we already have at better quality (do not use)

| File | Is a crop of |
|---|---|
| `community/street-elderly-couple-crop.jpg` (1100 × 555) | `street-elderly-couple-cyclist.jpg` |
| `community/entrance-avenue-wide-crop.jpg` (1672 × 603) | `entrance-avenue.jpg` |
| `villas/villa-stone-timber-wide-crop.jpg` (1600 × 618) | `villa-stone-timber-single-storey.jpg` |
| `community/entrance-arrival-court-wide-crop.jpg` (1280 × 366) | `entrance-arrival-court.jpg` |

That leaves **13 usable renders, 4 soft backdrops and 6 plans** to carry a 12-page site.

### Plans

| File | Size | Note |
|---|---|---|
| `plans/master-plan.jpg` | 1280 × 1030 | Plot numbers and road labels are legible. Small for deep zoom; fine as the base for a traced overlay |
| `plans/east-facing-ground-floor.jpg`, `-first-floor.jpg` | 1680 × 2194 | Room labels legible when zoomed. Labels inside the dark toilets are hard to read |
| `plans/north-facing-ground-floor.jpg`, `-first-floor.jpg` | 2194 × 1680 | Same |
| `plans/single-level-concept.jpg` | 498 × 1130 | Too small to zoom. Show small, labelled "Concept illustration" |

The four villa plans have "Ground Floor" / "First Floor" and a compass baked into the image. Both ground-floor plans spell the sit-out **"Sirout"**. This can only be fixed in the architect's source file.

### Graphics (redraw, don't reuse)

`illustrations/wellness-meditation-lineart.jpg`, `retirement-bench-sunset.jpg`, `plots-grid.jpg`, `farm-landscape.jpg` are flat graphics saved as JPEG. I'd redraw the ones we keep as SVG in the site's own style so they stay sharp.

### What this means for the design

- **No image supports a full-screen hero on a large retina display** (that wants 2,400 px or more of real detail). The best we have is 1,672 px.
- Phase 2 options: (a) a framed or part-width hero that never stretches an image past its real size, (b) a full-bleed hero with a dark grade, vignette and grain to hide softness, or (c) new 3,000 px+ renders from the visualiser, which would lift the whole site. I recommend asking for (c) now and designing for (a) or (b) meanwhile.
- The images come from at least three visual sources (the logo-style illustration, the warm street and villa renders, and the brighter amenity renders with a different sky and palette). One consistent colour grade across all of them will matter.
- The day-to-night "A Day at Jazzberry" idea in the prompt has only one evening-lit render (the sports court) and no true night render with real detail. It needs rethinking in Phase 2.

---

## 6. Inconsistencies inside the brochure

| # | Issue | Where |
|---|---|---|
| 1 | "Four generations" is the headline, but the brochure names four life stages (grandparents, parents, young adults, children), and the illustration shows three generations | p1, p5, p28 |
| 2 | Farm land is sold on four pages but is absent from the master plan | p1, p16, p24, p26 vs p17 |
| 3 | Villa plans show frontage on a "36′ Road"; on the master plan most plots front 30 ft cross roads | p21, p22 vs p17 |
| 4 | The single-level concept says "covered parking for three cars"; the drawing shows an open forecourt | p23 |
| 5 | "Round-the-clock security" and "permanent on-board staff" are firm promises beside a caveat that scope and staffing are not final | p13 |
| 6 | "Swimming and leisure facilities, where provided" (p8, p9, p23) beside a pool drawn in the amenity zone and described as part of the plan (p17) | p8, p9, p17, p23 |
| 7 | "Book your dream home" is the call to action, with no RERA number printed | p29 |
| 8 | "WhatsApp: jazzberryvillas" is not a usable WhatsApp contact; no number is given | p29, p30 |
| 9 | The contents page (p4) lists no entry for farm living (p16) or for p26 | p4 |
| 10 | The disclaimer calls the plans "the final approved master plan" in the future tense: nothing says a plan is approved today | p17, p30 |

None of these stops the build. Numbers 2, 5, 6 and 7 affect what the site may claim and need the client's answer.

---

## 7. The reference site: what carries over

`Cholan Properties/` is a Next.js 16 / React 19 / Tailwind CSS v4 site with GSAP, ScrollTrigger and Lenis. Its final visual direction is light: paper, olive and amber, set in Instrument Serif and Instrument Sans.

| Carry over | Change for Jazzberry |
|---|---|
| Stack, versions, folder structure, `content/` → typed loader → pages | Palette, typefaces, logo treatment |
| Content checker and media-sync scripts | Hero composition and every section name |
| Preloader, pinned opening scene, line-masked headings, reveal and parallax helpers | A single-destination site map instead of a projects index |
| Enquiry dialog, `/api/enquiry`, spam protection, sticky phone bar, WhatsApp button | Projects filters, calculators, home-loans and link-in-bio pages are dropped |
| Motion rules, reduced-motion version, `?motion=off` | New signature sections: generations, master plan, villa explorer, ways to live |
| Accessibility bar (WCAG 2.1 AA), security headers, JSON-LD, sitemap, review build | Plot grid restyled and fed from `master-plan.json` |

**Facts to keep consistent across both sites.** The Cholan site already names JAZZBERRY as its third wellness community, at "Avinashi, Tiruppur", with "plots, prices and plans not published yet". The Jazzberry brochure says only "Avinashi". Cholan's own Wellness Assured brochure also describes facilities for all three communities (cloud kitchen, staff model, water management) in more detail than the Jazzberry brochure does. I have **not** used any of that here, because the Jazzberry brochure is the stated source. If the client wants it used, they need to confirm it applies to Jazzberry.

The Cholan audit also noted a QR code for Jazzberry's location that goes through a third-party redirect, so we still have no direct map link.

---

## 8. Proposed site map (for discussion in Phase 2)

```
/                       The story in one scroll, ending in a site-visit booking
/the-community          Vision, generations, nature, community life, six ways to live
/villas                 Villa designs, east- and north-facing plans, single-level concept
/master-plan            Interactive plan, entrance, streets, amenity zone
/amenities              Sports and pool, banquet and lawns, playground
/wellness               Six dimensions, eight managed services, peaceful retirement
/plots-and-farm-land    Residential plots, farm living   (farm half waits on question 6)
/location               Avinashi, map, directions        (waits on questions 1 and 7)
/gallery                All images with their labels
/enquire                Book a private site visit, request the brochure
/privacy, /terms, /disclaimer
```

With only 13 usable renders, twelve pages may spread the imagery too thin. A tighter option is five pages (Home, Villas, Master plan, Life at Jazzberry, Enquire) plus legal. I'll show both in Phase 2.

---

## 9. Risks

| Risk | Effect | What I suggest |
|---|---|---|
| No RERA number | The site can't lawfully launch as an advertisement if registration is required | Build now behind a no-index review link; launch when the number arrives |
| No sales phone or WhatsApp | The main conversion path (call, WhatsApp) has nowhere to go | Email-only enquiry form until supplied |
| Image softness | A full-screen hero will look blurred on large screens | Request 3,000 px+ renders; design a framed hero meanwhile |
| All imagery is conceptual | Buyers may read renders as reality | A label on every image; the disclaimer in the footer and on its own page |
| Farm land undefined | A whole chapter may describe something that isn't in the layout | Hold the farm section until the client explains |
| No vector logo | The header mark will be a rebuilt wordmark, not the client's logo | Client to supply the logo source file |
| Thin facts | The site will be mostly mood, with few reasons to act | Client to supply sizes and "from" prices, or approve "Price on request" |

---

## 10. Open questions for the client

**Launch blockers**
1. Sales contact: name, phone number(s) and WhatsApp number.
2. RERA registration number and the authority's website. If registration is not required or is pending, please say so in writing.
3. May the site say "A Cholan Properties community" and link to cholanproperties.in? What exact wording?

**Needed to build the pages properly**
4. Prices: "starting from" figures for villas and plots, or approval to show "Price on request".
5. The 36 plots: size, facing and availability of each. Which are villas and which are open plots? Should the site show a live availability map?
6. Farm land: where is it, how many parcels, what sizes? It is not on the master plan.
7. Location: a Google Maps pin, the district to print (Tiruppur?), and any distances you are happy to publish (Avinashi town, Tiruppur, Coimbatore, the airport).
8. Villa sizes: built-up area and plot size for the east-facing, north-facing and single-level types.
9. May the room dimensions drawn on the floor plans be published as text on the site?
10. North-facing villa: please supply a short description, or approve reusing the east-facing wording.
11. Which amenities are committed and which are possibilities? In particular, is the swimming pool confirmed?
12. Villa Welfare Association: does it exist yet? May we say "round-the-clock security" and "permanent staff" while scope is not final?
13. Total site area and layout approval (DTCP or local body) number.

**Assets**
14. A vector logo (SVG, AI or PDF). Should the family-illustration badge appear on the site at all?
15. Higher-resolution renders (3,000 px or wider) from the visualiser, especially a dusk or night exterior and the entrance. Any real photographs or drone footage of the land?
16. The architect's original floor plans (PDF), so "Sirout" can be corrected and the plans can zoom cleanly.
17. Which of the six social accounts actually exist? Please send the links.

**Decisions**
18. Site size: the full twelve pages, or a tighter five?
19. Should the brochure be downloadable, and only after an enquiry?
20. Where should enquiries go (email addresses, CRM)?
21. Canonical address: `www.jazzberryvillas.in` or `jazzberryvillas.in`? Who manages the domain's DNS?
22. English only, or Tamil as well?
23. Is the call to action "Book a private site visit" acceptable in place of the brochure's "Book your dream home"?
24. Does Cholan's Wellness Assured brochure (cloud kitchen, staff model, water management) apply to Jazzberry, and may we draw on it?

---

## 11. How this was gathered

- **Brochure:** text extracted from all 30 pages; every page rendered and viewed; all embedded images extracted at their original resolution and viewed individually; floor plans and master plan read at full size; bottom corners of every image checked at 100% for watermarks; background colours sampled from the pages.
- **Real-detail figures:** measured by scaling each image down and back up and comparing with the original (38 dB threshold). They are estimates of sharpness, not exact pixel counts.
- **Reference site:** `README.md`, the Phase 1, 2 and 4 documents, `package.json`, `next.config.ts`, `globals.css`, `layout.tsx`, the home page, the hero, stacking-cards, generations-track, orbit and preloader components, `types.ts` and a sample of the content files. I did not run the Cholan site in this phase.
- **Not done:** no social handles, domains or map locations were checked online; no RERA lookup; nothing inside `Cholan Properties/` was changed.
