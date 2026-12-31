# Inner pages glass-text plan — services, gallery, workflow, contact, FAQ

Date: 31 Dec 2026. Scope: five inner pages plus the shared shell (header, footer,
page hero, CTA band). The home page stays as it is. Goal: give the inner pages
the same glass look as the home page, with the same glass tiers, 8 pt spacing,
and the same calm fallbacks.

## 1. What "glass text" means here

On the home page, text sits on glass plates, not on bare white. The plate gives
the text a clear edge, a soft shadow, and a light rim. The text itself stays
sharp and readable. Glass floats details, not surfaces. No full-width scrolling
section gets a blur. At most two glass layers show at once.

## 2. Rules carried over from the home plan

1. White canvas under the plate: use g2 or g3 glass and add `.glass-flat` (no
   backdrop-filter). The plate keeps its fill, rim and shadow.
2. Over a photo or dark film: use g1 or gd glass with the blur.
3. Inner pages have no pinned scene, so no camera, parallax or depth of field.
   Only the shared entry fade (y 16 → 0, blur 4 → 0, staggered 60 ms) remains.
4. Mobile under 1024 px, reduced motion, reduced transparency and no
   backdrop-filter get solid surfaces with the same borders and shadows.
5. All spacing stays on the 8 pt scale. 4 px is only for hairlines and optical
   fixes.

## 3. Glass tiers to use on inner pages

| Tier | Where on inner pages |
|---|---|
| g1 film | Text over photos: page hero over the hero film, gallery lightbox captions |
| g2 card | Main text plates: service group head, contact cards, location cards, FAQ cards |
| g3 control | Pills, tabs, filter chips, icon circles, WhatsApp buttons, form inputs at rest |
| gd dark | Page hero eyebrow over the dark film only |
| bezel | Photo thumbs, service group figure, location map frame, gallery card image |

## 4. Page hero (shared, all five pages)

Current: `.phero` with a plain dark band and white text.

Plan:
- Keep the dark film background so g1 text stays readable.
- Eyebrow becomes a gd pill (padding 8 16, radius full), like the home hero.
- Title stays L1 serif, white, max-width 1024 px.
- Subtitle becomes a g1 plate (padding 16 24, radius 24) floating over the
  film corner, like the goal note on the home page.
- Spacing: padding-block 96 / 64, title-to-subtitle gap 24, eyebrow 16 above
  title.

## 5. CTA band (shared, services and gallery)

Current: `.cta-band` with a dark band and glass buttons already.

Plan:
- Keep the dark band and the existing glass buttons.
- Title becomes a g1 plate behind the two lines, so the text reads as a
  lifted plate over the film.
- Eyebrow becomes a gd pill.
- Actions keep g3 pills (green WhatsApp, film contact).

## 6. Services page

Current: `.svcp` with ink index, service groups, hairline rows, plain buttons.

Plan:
- Ink index bar: keep the dark ink background. Each group button becomes a g3
  pill at rest (padding 8 16, radius full, ink text). Active button lifts to
  g2 with an ink dash, like the case-notes tabs on the home page.
- Service group head: the figure becomes a bezel (outer 24, inner 16). The
  kicker, title and lede move onto a g2 card plate (padding 32, radius 24)
  that overlaps the figure by 24 px, like the founder side card.
- Service rows: keep hairline rules. Each row's number becomes a g3 chip
  (padding 4 8, radius full). The "Ask on WhatsApp" button becomes a g3 pill.
- Spacing: group padding-top 96, head gap 48, row min-height 40, row padding
  8 0, body gap 24.

## 7. Gallery page

Current: Tailwind cards with `border-neutral-250 bg-neutral-0`, plain pills.

Plan:
- Page heading and intro stay on white. The "CAD gallery" eyebrow becomes a g3
  pill (padding 8 16).
- Filter pills become g3 pills. Active pill lifts to g2 with an ink dash.
- Case cards: outer bezel (8 px shell + hairline ring), inner core is the
  photo plus a g2 text plate (padding 16 24) for title, note and tag. The
  "Open" badge becomes a g3 chip.
- Before/after cards: same bezel + g2 text plate. The "Before"/"After"
  badges become g1 chips over the photo.
- Lightbox caption becomes a g1 plate (padding 16 24, radius 24) over the
  photo.
- Spacing: section padding 96, grid gap 24, card padding 16, image radius 16.

## 8. Workflow page

Current: plain heading, five step chips, scroll story.

Plan:
- Heading stays on white. The eyebrow becomes a g3 pill.
- The five step chips ("1. Scan" … "5. Deliver") become g3 pills in a row,
  active step (driven by the scroll story) lifts to g2.
- Scroll story panels: each panel gets a g2 card plate (padding 32, radius 24)
  with a bezel shell, like the case-notes panel on the home page.
- FAQ accordion items on this page become g2 cards (gap 8, radius 24, padding
  0 24) with a g3 sign circle, matching the home FAQ.
- Spacing: section padding 96, panel gap 40, chip gap 8, chip height 32.

## 9. Contact page

Current: cards with `bg-neutral-0`, `shadow-card`, form with `bg-neutral-0`.

Plan:
- Page hero stays as in section 4.
- "WhatsApp is the fastest way" card becomes a g2 card (padding 32, radius 24)
  with a soft brand tint, like a g2 plate over the white canvas.
- Contact row card (phone, email, hours) becomes a g2 card with g3 icon
  circles (32 px) for each row.
- Enquiry form becomes a g2 card (padding 32, radius 24). Form inputs at rest
  are g3 plates (padding 8 16, radius 12) that lift to white on focus.
- Location cards become g2 cards with a bezel around the map frame.
- FAQ accordion on this page matches the home FAQ (g2 cards, g3 sign).
- Spacing: section padding 96, card gap 24, form gap 16, input height 40.

## 10. FAQ page

Current: plain heading, filter links, `faq-item` accordions on white.

Plan:
- Page hero as in section 4.
- Section filter links become g3 pills (padding 8 16, radius full).
- Section headings get a g3 icon circle (40 px) on the left, like the home
  case-notes tabs.
- FAQ items become g2 cards (gap 8, radius 24, padding 0 24) with a g3 sign
  circle that turns to × when open. This matches the home FAQ exactly.
- Spacing: section padding 96, item gap 8, question min-height 72, answer
  padding-bottom 24.

## 11. Shared header and footer

- Header: already glass. No change. Keep g2 pill at rest, gd over dark film.
- Footer: already uses glass social circles and glass buttons. Keep as is.
  Only check that the footer circle keeps its paper colour `#f2f0ea`.

## 12. Files to change

| File | Change |
|---|---|
| `src/shell.js` | page hero and CTA band get glass classes |
| `src/pages/services.css` | g2 plates, g3 pills, bezel, 8 pt snap |
| `src/pages/services.js` | add glass classes to markup |
| `src/pages/gallery.js` | glass cards, chips, lightbox caption |
| `src/pages/workflow.js` | glass chips, panels, FAQ cards |
| `src/pages/contact.js` | glass cards, form, inputs, location cards |
| `src/pages/faq.js` | glass filter pills, section icons, FAQ cards |
| `src/style.css` | shared `.phero` glass, `.cta-band` plate, shared FAQ card styles |
| `src/home/glass.css` | reuse only; add `.glass-flat` where missing |

No new JS files. No scene engine on inner pages.

## 13. Phases

- Phase A: shared shell (page hero, CTA band) + shared FAQ card style.
- Phase B: services page.
- Phase C: gallery page.
- Phase D: workflow page.
- Phase E: contact page.
- Phase F: FAQ page.
- Phase G: QA (build, tests, preview, reduced motion, reduced transparency).

One page per build, with a preview screenshot at 1440 × 900 and 390 × 844.

## 14. Guardrails

- No backdrop-filter on anything wider than 720 px that scrolls.
- At most two glass layers visible at once.
- Text on glass: ink on g2/g3, paper on g1/gd, contrast at least 4.5:1.
- Keep all hairline rules on white (1 px, rgba(13,20,28,.10–.16)).
- Fallbacks for no backdrop-filter, reduced transparency and forced colours.
- No new images. All copy stays in the DOM.
- No patient-treatment talk, no invented testimonials, no pricing, no form
  submits beyond the existing WhatsApp hand-off.

## 15. Definition of done

1. Every inner page uses the same glass tiers as the home page.
2. No off-grid spacing in the audited inner-page CSS.
3. Reduced motion, reduced transparency and mobile render the same content
   with solid surfaces.
4. Build passes, tests pass, preview has no console errors and no horizontal
   overflow at 390 and 1440 px.
