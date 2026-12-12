# Jazzberry Villas — Phase 4: quality pass

Re-run on 12 December 2026 after the site was rebuilt on the Cholan Properties design. Measured against the production build (`npm run build && npm run start`) on this machine, in Chrome. Every figure below was measured; what could not be measured is listed at the end.

---

## Summary

| Area | Result |
|---|---|
| Build, type check, content check | All pass. 28 images referenced, none missing a file, alt text or label |
| Accessibility scan (axe-core, WCAG 2.1 A and AA plus best practice) | **0 violations in 28 scans**: 14 page states at 1440 px and at 390 px |
| Lighthouse, phone (simulated slow 4G, mid-range phone) | Performance **99–100**, Accessibility **100**, Best practices **100**, SEO **100** on all five main pages |
| Layout shift while loading (CLS) | **0** on all five pages |
| Layout shift while scrolling | 0.000–0.002 on a phone. On desktop the home page records shifts at its three pinned sections: see "Open point" |
| Keyboard only | Header, menu, enquiry dialog, form, floor plans, enlarged plan, master plan, phone menu and the reviews pause button all work |
| Animations off | Nothing hidden, nothing pinned, no preloader, review rows still, no smooth scrolling |

### Lighthouse by page (phone)

| Page | Performance | LCP | CLS | Blocking time | Accessibility | Total weight |
|---|---|---|---|---|---|---|
| Home | 100 | 1.1 s | 0 | 40 ms | 100 | 481 KB |
| Villas | 100 | 1.6 s | 0 | 30 ms | 100 | 551 KB |
| Master plan | 100 | 1.6 s | 0 | 40 ms | 100 | 573 KB |
| The community | 99 | 2.1 s | 0 | 80 ms | 100 | 598 KB |
| Enquire | 100 | 1.4 s | 0 | 20 ms | 100 | 405 KB |

Budgets from the brief: LCP under 2.5 s (met on every page), CLS under 0.05 on load (met), home JavaScript under about 220 KB (**234 KB, 14 KB over**).

Every page carries 234 KB of JavaScript, 80 KB of fonts (down from 112 KB) and 18 KB of CSS, all compressed.

---

## Open point: layout shift on the desktop home page

Scrolling the whole home page at 1440 px records a layout-shift total of about 5.5–6.0. Almost all of it comes from six entries: one each time the "A day at Jazzberry Villas" arc, the generations cards and the amenities rail start and stop being held in place. In every one of those entries the element's position before and after is identical (0,0 to 0,0), so nothing moves on screen; the browser is counting the switch between normal and fixed positioning. The Cholan Properties site uses the same technique and will measure the same way.

- On a phone (touch scrolling) the same page records 0.000.
- Lighthouse, which measures loading only, records 0.
- The remaining desktop entries are small and real: the header menu opening (0.017) and the counting numbers (0.008).

I have not changed this. If the live site's field data later shows a poor CLS score on desktop, the fix is to hold those three sections with CSS `position: sticky` instead.

---

## Keyboard pass, in detail

- **First Tab** lands on "Skip to content". On an inner page the order is then: wordmark, Home, The Community, Villas, Master Plan, Contact, Book a visit.
- **Home page:** the menu starts closed over the opening image. Enter on "Open menu" opens the link row.
- **Enquiry dialog:** opens with focus on Close. Sixteen Tab presses never left it. Escape closes it and returns focus to "Book a visit".
- **Enquiry form:** submitting it empty moves focus to the name field, marks it invalid and ties "Please enter your name." to it.
- **Floor plans:** villa type and floor buttons work with Enter and Space. "Enlarge the plan" opens with focus on Close; Escape returns focus to the button.
- **Master plan:** Enter on plot 12 selects it and "Enquire about plot 12" opens the form with 12 filled in. The first plot is 11 Tab presses into the page; the drop-down list beside the plan avoids tabbing through 36 buttons.
- **Phone menu:** opens with focus on Home, tabs through the links to "Book a visit", closes on Escape and returns focus to the menu button. It is inert while closed.
- **Reviews:** "Pause testimonials" stops both rows and changes to "Play testimonials".

---

## Trade-offs I kept

- **JavaScript is 14 KB over the 220 KB target.** The page-transition curtain and the extra scroll scenes added 8 KB. Blocking time is under 80 ms on every page.
- **The preloader** still plays once per browser session on the home page, and never with animations off.
- **Reviews are samples.** The content checker lists them as a launch blocker until they are replaced.

---

## What I could not measure

- **Real phones and tablets**, **Safari and Firefox**, and **screen readers** (VoiceOver, TalkBack). Everything here is desktop Chrome, emulating a phone where stated.
- **Text over photographs.** The scanner cannot compute contrast for text on an image. I checked by eye: hero text sits on a dark gradient and image labels have a dark backing.
- **Real-world speed and INP.** These exist only once the site is live with visitors.
- **Enquiry delivery** to a real inbox, until a webhook or Resend key is set.

To re-run: `npm run build && npm run start`, then `npx lighthouse http://localhost:3310/ --view` for each page.

---

## Still open before launch

1. RERA registration number and authority website.
2. Sales phone number (and WhatsApp).
3. Where enquiries are delivered.
4. Real customer reviews in place of the samples.
5. Legal approval of the web disclaimer sentence and the privacy notice.
6. Confirmation that room dimensions may be published as text.
