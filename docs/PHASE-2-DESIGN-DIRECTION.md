# Jazzberry Villas — Phase 2: design direction

Prepared 12 December 2026. Three art directions, each with a working hero prototype, on one shared design system. Nothing here is built in Next.js yet; that starts in Phase 3 once you pick a direction.

---

## How to view

Run this from the `Jazzberry villas ` folder, then open http://localhost:4330:

```bash
python3 -m http.server 4330 --bind 127.0.0.1 --directory site/prototypes
```

| Page | What it is |
|---|---|
| `/` | Overview of the three directions |
| `/a-evening-estate/` | Direction A hero prototype |
| `/b-daybreak/` | Direction B hero prototype |
| `/c-heirloom/` | Direction C hero prototype |
| `/system.html` | Design system: colour pairs with live contrast ratios, type scale, buttons, card, motion. The A/B/C switch re-themes it |

Tips: reload to replay an intro. Add `?reduced` to a prototype address to see the still version. The dark chip at the bottom-left is prototype navigation only; the × hides it. The prototypes load their fonts from Google Fonts, so they need an internet connection.

**Everything shown is from the brochure.** Every headline, paragraph and number is the client's own, and every image is one of the brochure's artist's impressions, labelled as such. Phone, WhatsApp and RERA details are left out until the client supplies them. Below each hero, all three prototypes show the same five sections (manifesto, generations, master-plan facts, villas, closing call to action) so they can be compared like for like.

---

## The three directions

### A — Evening Estate (recommended)
*Lights coming on across a private estate at dusk.*

| | |
|---|---|
| **Palette** | Forest night `#000F05` (background) · Espresso `#231C11` (alternate sections) · Navy `#00031F` (the closing section) · Ivory `#F3ECDF` (text, 16.7:1) · Stone `#B5AD9C` (secondary text, 8.8:1) · **Jazzberry gold `#D6AB4F`**, measured from the logo (accent and text, 9.2:1) · Light gold `#ECCE78` for the hero's italic line |
| **Type** | **Cormorant Garamond** for display, set the way the brochure sets its headings: letter-spaced capitals, with the emotional word in lower-case gold italic ("*One community.*"). **Hanken Grotesk** for text |
| **Motion** | "Golden hour": slow and weighted (1.0–1.7 s, expo-out). Headlines rise line by line from behind a mask; images open from darkness; the manifesto's words warm from grey to ivory and gold as you read |
| **Hero** | A short preloader (wordmark, a gold hairline that fills). Then the entrance avenue fills the screen, graded down to dusk. The headline sits low-left with the brochure's sub-line. As you scroll, the page holds for two screens: the image pushes in and dims, the headline lifts away, and the vision line arrives in the centre: "A place where every generation finds its own space, yet everyone belongs to *one extended community.*" |
| **Strengths** | It is the brochure, taken further: the same colours, the same serif capitals, the same gold. The dark grade and grain hide the softness of the renders, which is the main asset problem (audit, section 5). It has the strongest first impression and the most "private viewing" feel |
| **Risks** | Dark sites tire the eye in long reading, so floor plans, the master plan and legal pages need lighter panels. The daylight renders have to be graded consistently or they will look pasted in. The preloader adds about 2 seconds on a first visit |

### B — Daybreak
*Morning light on ivory.*

| | |
|---|---|
| **Palette** | Ivory `#F6F1E7` (background) · Sand `#ECE4D3` (alternate) · **Deep forest `#14241A`** (text and buttons, 14.4:1; also the closing section) · Moss `#535C4E` (secondary text, 6.2:1) · **Bronze `#765414`** (accent text, 6.1:1) · Logo gold `#D6AB4F` as decoration only (1.9:1 on ivory, so never as text) |
| **Type** | **Newsreader Light** for display, in sentence case with italics: closer to a magazine than a brochure. **DM Sans** for text |
| **Motion** | "Morning light": soft fades and short rises (0.9–1.4 s). A gold keyline draws around the picture frame. The only scroll-linked scene is a wide band that opens from an inset frame to the full width |
| **Hero** | A split layout. Headline, sub-line and two actions on the left; on the right, the morning street render in a tall frame with an offset gold keyline, a smaller second render overlapping its corner, and "Live · Grow · Thrive" running up the side. A facts strip closes the first screen: location, homes, master plan |
| **Strengths** | Shows every render at a size it can honestly carry, so nothing looks soft. The easiest to read, the fastest to load (no preloader, no pinned scene), and the daylight renders sit naturally on it. Feels calm and trustworthy, which suits retirees and parents |
| **Risks** | The least dramatic, and the furthest from the brochure's dark look, so brochure and website would feel like two different brands. Light, serif-and-ivory property sites are common; it would need the photography to stand out, and we have none. It is also the closest in feel to the Cholan site, which is light |

### C — Heirloom
*The family album.*

| | |
|---|---|
| **Palette** | Espresso `#231C11` (background) · Umber `#2E2518` (raised) · **Maroon `#2D0000`** (alternate and closing sections) · Parchment `#F2E8D5` (text and the photo mounts, 13.9:1) · Sandstone `#C2B49B` (secondary text, 8.3:1) · Jazzberry gold `#D6AB4F` (accent, 7.9:1) |
| **Type** | **Marcellus** for display: inscriptional Roman capitals, like lettering cut in stone. One weight and no italic, so emphasis is by gold. **Mulish** for text |
| **Motion** | "Album": prints handled by hand. Plates rise, sit gathered at slight angles, then lay out flat as you scroll |
| **Hero** | Centred headline over three mounted plates that tell the brochure's "A day at Jazzberry Villas": early morning (the street), afternoon (children on the lawn), evening (the sports court at sunset). Scrolling holds the page while the plates spread and their captions appear. On a phone they become a row you swipe |
| **Strengths** | The most distinctive idea, and it comes straight from the brand's promise of generations and memory. Small mounted prints suit low-resolution images best of all. It shows three sides of the community in the first screen instead of one |
| **Risks** | Warmer and more traditional: it could read as heritage or hospitality more than contemporary villas. All-capitals display type is harder to read in long headings and has no Tamil companion. The maroon and espresso together are heavy; it needs restraint to avoid feeling like a wedding album |

### Recommendation

**A (Evening Estate), with two things borrowed.** A matches the brochure the client already approved, gives the strongest opening, and is the most forgiving of the image-quality problem. From B, I'd take the light, framed treatment for the pages people study closely: floor plans, the master plan and the legal pages become ivory panels inside the dark site. From C, I'd take the three-plate "day at Jazzberry" as a section on the home page, restyled in A's colours. Because the three directions share one token system, mixing them is a small change.

If the client finds A too dark, B is the safe choice. I'd choose C only if the client specifically wants a heritage feel.

---

## Design system (shared by all three)

The structure is shared. Each direction only swaps colour, typefaces, corner shape and its motion signature, so a late change of direction is a token edit, not a rebuild. Source: `prototypes/shared/tokens.css` and `base.css`. These become the Tailwind theme in Phase 3.

### Type scale

Fluid from a 16 px base at a 360 px viewport to 18 px at 1440 px (`clamp()`, no breakpoints).

| Token | 360 px | 1440 px | Use |
|---|---|---|---|
| `--step-m2` | 12 | 12 | Eyebrows, captions, image labels |
| `--step-m1` | 13 | 14 | Buttons, navigation |
| `--step-0` | 16 | 18 | Body |
| `--step-1` | 19 | 24 | Lead paragraphs |
| `--step-2` | 23 | 32 | Statements, card titles |
| `--step-3` | 28 | 43 | Manifesto text |
| `--step-4` | 33 | 57 | Section headings (compact) |
| `--step-5` | 40 | 76 | Section headings |
| `--step-6` | 45 | 90 | Closing headline, large numerals |
| `--step-7` | 50 | 118 | Hero |

Body line-height 1.6, measure about 65 characters. Display leading 0.98–1.08 depending on the face.

### Space, grid and breakpoints

- Fluid spacing from 8 px to 128 px, plus 72 → 176 px between sections.
- Grid: 4 columns on phones, 8 from 768 px, 12 from 1024 px. Gutter 16 → 32 px, page margin 18 → 72 px, content maximum 1440 px.
- Touch targets at least 48 px (44 px in the header). Header 72 px on desktop, 64 px on phones.

### Components

- **Buttons:** one primary per view ("Book a private site visit"), a ghost secondary ("Request the brochure"), and a text link with an underline. The hover fill rises from the bottom over 420 ms. Focus ring 2 px, offset 3 px.
- **Image label:** every render carries a small "Artist's impression" tag on the image itself, so the label can never be separated from it.
- **Wordmark:** "JAZZBERRY" over spaced "VILLAS" between two hairlines, set in type. It stands in until the client supplies a vector logo.
- **Header:** transparent over the hero, solid with blur after it, hides on scroll-down and returns on scroll-up. "Enquire" is always visible from tablet size up.
- **Facts:** large numerals with a short label, used only for numbers the brochure prints (36 plots, 36 ft, 30 ft, 8 services), with the "illustrative, not to scale" caveat beneath.

### Motion rules

| Token | Value | Use |
|---|---|---|
| `--dur-micro` | 180 ms | Hover, focus |
| `--dur-ui` | 420 ms | Buttons, header, menus |
| `--dur-reveal` | 1000 ms | Content entering the viewport |
| `--dur-cinematic` | 1500 ms | Hero lines, image reveals |
| `--ease-out` | `cubic-bezier(0.16, 1, 0.3, 1)` | Entrances |
| `--ease-in-out` | `cubic-bezier(0.65, 0, 0.35, 1)` | Wipes, the preloader lift |

1. Scroll-linked motion is tied to the scrollbar, never timed, so it can't fight the reader.
2. Only transform, opacity and clip-path are animated. At most one held (pinned) scene on screen at a time.
3. Lines stagger by 110 ms; cards by 90 ms.
4. **Phones:** C's pinned album becomes a swipe row. A keeps its opening scene because it is a single image and stays smooth; this needs checking on real phones in Phase 4.
5. **Reduced motion:** no preloader, no holding, no scrubbing; everything is visible on first paint.

### Accessibility built in

Every text colour pair passes WCAG AA; the system page calculates the ratios live. On the light theme the logo gold is decoration only, and a darker bronze does its job as text. Each page has a skip link and visible focus rings. Animated headings keep a plain-text copy for screen readers, so they are not read out line by line. Every image has written alt text that says it is an artist's impression.

---

## What I checked

In the browser, at 1440 × 900, 768 × 1024 and 375 × 812:

- All three prototypes, the overview and the system page load with no console errors and no sideways scrolling.
- A: preloader, opening scene at rest and mid-scroll, manifesto, generations. B: hero, opening band, master-plan facts, villas, closing section. C: plates gathered and laid out.
- A's reduced-motion version: no preloader, nothing hidden.
- Contrast ratios for all 27 colour pairs (figures above are from that run).

Fixed along the way: images that never revealed (the scroll trigger was watching a fully clipped element), A's headline clipping on a 375 px phone, C's captions colliding with the button, and B's caption label hidden behind the inset picture.

**Not checked:** real phones and tablets (only emulated sizes), Safari and Firefox, screen readers, and the reduced-motion versions of B and C beyond the shared code path. The prototypes are plain HTML with no build step, so page-weight and Lighthouse figures would not carry over to the real site and were not measured.

---

## Trade-offs I made

- **Image resolution vs. full-screen drama.** The sharpest render is 1,672 px wide. A uses it full-screen behind a dark grade and grain; it holds up at 1440 px and will look softer on a large retina display. B and C avoid the problem by framing images small. New 3,000 px renders would remove the compromise.
- **One daylight render pretending to be dusk.** A's hero is a daytime image darkened in CSS. It works, but a real dusk or night render of the entrance would be far better and is the single most valuable asset to ask the visualiser for.
- **Fonts.** Each direction uses two families from Google Fonts. In Phase 3 they'll be self-hosted and subset through `next/font`, which removes the request to Google and avoids layout shift. A's Cormorant Garamond needs five styles (about 150–200 KB before subsetting); I'll measure and trim it in Phase 3.
- **Prototype code.** The prototypes use plain JavaScript so they run with no install. The real site uses GSAP, ScrollTrigger and Lenis, as the Cholan site does, which gives smoother holding and scrubbing than these prototypes show.
- **The wordmark is a stand-in.** It is set in Cormorant Garamond, not drawn from the client's logo, because the only logo supplied is a raster badge with an illustration inside it.

---

## What I need from you

1. **Which direction?** A, B or C, or a mix. Tell me what you like and dislike in each.
2. Reactions to the specifics: is the gold right, are the capitals too formal, is the dark too dark?
3. Whether to ask the visualiser for a dusk or night render of the entrance and wider versions of the street and villa renders.
4. Site size: the twelve-page plan or the tighter five pages (audit, section 8). With 13 usable renders I lean towards five.
5. The three launch blockers from Phase 1 are still open: sales phone and WhatsApp, the RERA number, and the "A Cholan Properties community" wording.
