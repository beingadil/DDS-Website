# Inner pages complete redesign plan — Aventura + Lava preset

Date: 31 Dec 2026. Scope: `services.html`, `gallery.html`, `workflow.html`,
`contact.html`, `faq.html`. Goal: rebuild all five on the same dark / mint /
paper rhythm as the home page, using the same hero header, accordion, footer
and motion system. The home page stays as it is.

## 1. Preset to reuse (ditto the home page)

- Dark navy `#0d141c` for pinned and ink sections.
- Pale paper `#f2f0ea` for light sections.
- Pale mint `#dfe7e0` for FAQ and calm sections.
- Instrument Serif display + Inter Tight body + SF Mono labels.
- Aventura curve `cubic-bezier(.22,1,.36,1)` for UI and reveals.
- LAVA curve `cubic-bezier(.33,0,.11,1)` for scroll reveals.
- Glass tiers g1/g2/g3/gd and bezel from the home glass system.
- Same header, footer, CTA band, page hero, accordion and lightbox.

## 2. Shared shell (all five pages)

- Header: glass pill, dark tone over dark sections, scroll progress bar.
- Page hero: dark film band, gd eyebrow pill, L1 serif title, g1 subtitle
  plate. Padding-block 96 / 64.
- Footer: ink footer with CTA, five columns, social circles, cookie button.
- Floating WhatsApp button: single ink circle, bottom right.
- Page transition wipe on internal links.

## 3. Services page

Layout: Aventura services pinned block, adapted to our lab.

- Hero band: dark film, title "One lab for aligners, crowns and digital
  planning."
- Pinned dark block: left side shows a b&w stock lab photo with a huge italic
  serif category title at the bottom. Right side shows "Our solutions:", copy,
  a real CAD screen, and a service link list. Bottom rail shows "Services:
  01–04" plus an "All services" pill.
- Scroll switches four categories: Aligners, Crowns & veneers, Implant
  planning, Home scan. Photo, title and list crossfade.
- Below the pin: a light mint section lists all 12 services as numbered rows
  (LAVA style), each row links to WhatsApp.
- Static stack on phones and reduced motion.

## 4. Gallery page

Layout: LAVA portfolio strip, adapted to our CAD cases.

- Hero band: dark film, title "Real CAD cases from our lab."
- Light section: a horizontal, draggable rail of all 12 CAD cases. Each card
  shows the CAD screen, title, tag and note. Arrows, keyboard and a progress
  line control the rail. Click opens a lightbox.
- Filter chips above the rail: All, Crowns, Bridges, Implants, Dentures &
  splints, Aligner cases.
- Lightbox: full image, title, note, before/after where available.
- No patient photos. Only real CAD screens and stock lab shots with generic
  captions.
- Static grid (3 columns) on phones and reduced motion.

## 5. Workflow page

Layout: Aventura arc timeline + statement.

- Hero band: dark film, title "From scan on WhatsApp to a finished case."
- Pinned arc: six steps (Scan, Design, Make, Finish, Deliver) move along a
  curved path. A real CAD screen sits in the centre and swaps per step. Step
  labels sit on g3 pills.
- Statement block: "Send the scan. Get the case back." with word-by-word
  reveal over the milling film.
- FAQ accordion below (pale mint), same as the home FAQ.
- Static vertical list on phones and reduced motion.

## 6. Contact page

Layout: Aventura contact + LAVA location.

- Hero band: dark film, title "Talk to the lab on WhatsApp."
- Two-column section: left side shows a g2 card "WhatsApp is the fastest way"
  with the phone number and a green WhatsApp button. Right side shows the
  enquiry form as a g2 card. Form inputs are g3 plates that lift to white on
  focus. Submit opens WhatsApp with the message ready.
- Location section: two g2 cards (Gujranwala lab, Lahore home scan). Each card
  has a bezel map frame that loads Google Maps only on click.
- FAQ accordion below (pale mint), four items.
- Static single column on phones.

## 7. FAQ page

Layout: LAVA FAQ on pale mint.

- Hero band: dark film, title "Answers before you send a case."
- Pale mint section: sticky serif heading on the left, "Ask on WhatsApp" pill,
  four groups (Turnaround, Shipping, Revisions, Materials) on the right.
- Each group has a g3 icon circle and a short intro. Questions are g2 cards
  with a g3 sign circle that turns to × when open. One item open at a time.
- Static single column on phones.

## 8. Motion and accessibility

- ScrollTrigger defaults: scrub 0.5, start "top 80%", end "top top".
- Hover 240 ms, press scale 0.98 at 160 ms.
- No linear or ease-in-out on UI state changes.
- Only transform and opacity animate. Blur only through the scene helper.
- Reduced motion: drop camera, parallax, blur and fly-ins. Keep fades up to
  240 ms and static stacks.
- Reduced transparency and no backdrop-filter: solid surfaces with the same
  borders and shadows.
- Forced colours: system canvas, 1 px outline, no filters.

## 9. Assets

- Real lab outputs first: CAD screens, molar scan, milling film.
- Free stock for generic shots: lab interior, technician at CAD screen,
  milling close-up. Download into `public/sites/digital-dental-solution/`,
  never hotlink. Record each in `credits.md`.
- No stock patient faces in the cases area.
- Fonts stay local: Instrument Serif, Inter Tight, SF Mono.

## 10. Files to change

| File | Change |
|---|---|
| `src/pages/services.js` + `services.css` | pinned dark block, mint rows, glass |
| `src/pages/gallery.js` | horizontal rail, filters, lightbox, glass cards |
| `src/pages/workflow.js` | arc timeline, statement, FAQ cards |
| `src/pages/contact.js` | two-column contact, form, location cards |
| `src/pages/faq.js` | mint FAQ groups, g2 cards, g3 icons |
| `src/shell.js` | page hero, CTA band, footer (already new) |
| `src/style.css` | shared `.phero`, `.cta-band`, FAQ card styles |
| `src/home/glass.css` | reuse tiers; add missing `.glass-flat` |
| `src/home/motion.js` | reuse reveal helpers |

No new JS files. No scene engine on inner pages except the workflow arc, which
reuses the existing scroll story module.

## 11. Phases

- Phase 1: shared shell check (already done) + services page.
- Phase 2: gallery page with horizontal rail and lightbox.
- Phase 3: workflow page with arc timeline.
- Phase 4: contact page.
- Phase 5: FAQ page.
- Phase 6: QA (build, tests, preview, reduced motion, reduced transparency).

One page per build, with a preview screenshot at 1440 × 900 and 390 × 844.

## 12. Guardrails

- No backdrop-filter on anything wider than 720 px that scrolls.
- At most two glass layers visible at once.
- Text on glass: ink on g2/g3, paper on g1/gd, contrast at least 4.5:1.
- Keep all hairline rules on white (1 px, rgba(13,20,28,.10–.16)).
- Fallbacks for no backdrop-filter, reduced transparency and forced colours.
- No new images beyond stock logged in `credits.md`.
- All copy stays in the DOM.
- No patient-treatment talk, no invented testimonials, no pricing, no form
  submits beyond the existing WhatsApp hand-off.

## 13. Definition of done

1. All five inner pages use the same dark / mint / paper rhythm as the home.
2. Each page reuses the shared header, footer, page hero and accordion.
3. Gallery uses the horizontal rail with filters and lightbox.
4. Workflow uses the arc timeline and statement block.
5. Reduced motion, reduced transparency and mobile render the same content
   with static stacks.
6. Build passes, tests pass, preview has no console errors and no horizontal
   overflow at 390 and 1440 px.
