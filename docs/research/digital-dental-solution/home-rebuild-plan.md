# Home rebuild plan — one theme, ordered services, LAVA + Aventura motion

Date: 30 Dec 2026. Based on a fresh look at the live pages
(https://lavadental.lv/en and https://aventuradentalarts.com/) at 1440×900
(DOM + computed styles + JS chunks + section screenshots).

## 1. What the two references do (measured)

### LAVA dental — Services block
- Pale mint header band (`#ddefde`) with a big left-aligned `Services` heading.
- Body moves to deep green (`#031c14`).
- Cards: one wide card (01, 1290×300) then four tall cards (02–05, 300×410),
  4-column grid, 30px gap. Each card has the photo full bleed, the number top
  left, a 60px round arrow top right, title bottom left.
- Card photos are a **tinted monochrome** (green/teal duotone), not full colour.
  The colour returns on hover and the image scales up.
- Each card carries a reveal delay (`--delay`: 0s, 0.3s, 0.6s, 0.9s, 1.2s) and
  rises in over 1s with `cubic-bezier(.33,0,.11,1)`. Numbers, titles and arrows
  ease in with the card.
- Rows 06–10 sit on the dark body: 3 columns (number, title, arrow), 130px tall,
  `1px` bottom border `rgba(221,239,222,.2)`, generous 160px top/bottom padding.
  Row hover lifts title + arrow (arrow fills, moves up-right).

### Aventura Dental Arts — Technology ("Digital tools")
- Section `#EAE8E8`, 216px top padding, 6 step spacers + a sticky 100vh stage.
- Background word `Technology-Driven` (Instrument Serif 153px, tracking -.03em)
  is two layers: a pale base word + an ink copy clipped with a polygon. On
  scroll the word slides in and the ink copy is revealed by the clip, then the
  word settles lower behind the sticky stage.
- Headline `Dentistry for Exceptional Results` (Instrument Serif 153px, 2 lines,
  italic `for`) sits above the sticky stage.
- Sticky stage: counter left (`01 / 06`, serif 55px + Inter Tight 14px),
  photo tile 396×472 in the middle (images crossfade, .4s ease-in-out),
  list right (584px wide; items 145px tall, 48px top/bottom padding, name in
  serif 55px; active item ink, others 40% opacity). As the track scrolls the
  list translates up by `scroller height / items` and the active index steps
  from 0 to 5. Clicking a list item opens it.
- Small label `Technology` sits above the list.

### Aventura Dental Arts — Team of Experts (pattern for our founder)
- Dark section `#14151D`, huge centered serif title (276px) with the photo
  group in front of / below it (title sits behind the heads).
- Photo block scrolls with a slow parallax (`translateX(-5.4rem)` + overlay
  slide, scrub .4).
- Below the photo: columns with name (Inter Tight 20px 600), role (12px, 40%
  white) and description (12px). Then a big editorial line (serif 55px) where
  one phrase rotates through several words in a loop (char/word stagger),
  plus a link.
- Text blocks use the site-wide "lines rise out of a mask" reveal.

### Aventura Dental Arts — Footer
- Light pre-footer line ("Bringing Your Perfect Smile to Life") that gets
  partly covered by the footer.
- Footer is a huge dark **circle** (2534px wide, `border-radius: 50%`) that
  rises with scroll (`scale` 2.7 → scrub .4) so the top edge is an arc.
- Inside: centered logo, 2-column top (left: social circles + nav columns;
  right: serif "Ready to …? *Book a call.*" + compact form + 80px round submit),
  2-column link area (Services / Our Clinic / Locations), bottom row with
  copyright + links.
- Colours: `#14151D`/`#EAE8E8`, Instrument Serif 55px for the footer headline.

## 2. What we change on our home page

### 2.1 One theme (tokens)
| Token | Value | Use |
|---|---|---|
| `--paper` | `#f2f0ea` | page canvas, goal, tech, work, pre-footer peek |
| `--mint` | `#dfe7e0` | solutions header band, FAQ |
| `--ink` | `#0d141c` | solutions body, banner, numbers, founder, footer |
| `--blue` / `--blue-deep` / `--sky` | `#0078f0` / `#0064c8` / `#9ecbff` | accent + italic on dark |
| `--wrap` | 1290px content | every section uses the same left/right edge |

- Remove the four near-black tones (`#080c11`, `#0a1017`, `#0b1118`, `#111a24`)
  and the extra warm grey (`#e9e6de`). All dark surfaces become `--ink`.
- All big headings: Instrument Serif 400, italic accent with `.`; eyebrows:
  SF Mono 10.5px; body: Inter Tight. Card and row titles in "Our solutions" move
  from sans to Instrument Serif so the section uses the same type system.
- Section rhythm: paper → (mint + ink) solutions → ink film → paper tools → ink
  numbers + founder → paper work → mint FAQ → mint peek → ink footer.

### 2.2 Section order (one flow)
1. Hero (pinned film, unchanged)
2. Our goal (paper)
3. Our solutions (mint band + ink body) — all **12 services in services-page order**
4. Inside the lab film banner (ink)
5. Digital tools (paper, Aventura pinned stage)
6. A lab that finishes the case (ink numbers)
7. The founder (ink, Aventura team pattern)
8. Selected work (paper rail)
9. FAQ (mint)
10. Pre-footer peek + Aventura curved footer (ink)

### 2.3 Pictures (clean, consistent, real)
- Lab frames carry a baked-in "I am Sorry !!!!" caption at the bottom-left.
  New clean crops (bottom strip removed): `stock/milling-frame-clean.jpg`,
  `stock/sla-printer-clean.jpg`, `stock/printer-models-clean.jpg`,
  `home/hero-mill-poster-clean.jpg`.
- Drop low-quality / patient-face photos from the home page
  (`about/lab-designer-exocad.jpeg`, `home/hero-aligner.jpg`).
- All solution cards get the LAVA treatment: one petrol/mint duotone over the
  photo (grayscale + `mix-blend-mode: color`), full colour on hover with zoom.
- Our solutions picture map (order = `SERVICES`):
  | # | Service | Picture |
  |---|---|---|
  | 01 | Clear aligner planning (wide) | `home/aligner-manufacturing.webp` |
  | 02 | Clear aligner manufacturing | `stock/sla-printer-clean.jpg` |
  | 03 | Zirconia crowns | `stock/milling-frame-clean.jpg` |
  | 04 | E-max crowns | `cad/anterior-bridge-design.jpeg` |
  | 05 | Lithium disilicate | `cad/bridge-design.jpeg` |
  | 06–12 | Veneers, Inlay / onlay, Endo crowns, Scan-based PFM, Scan-based zirconia, Implant planning, Home intraoral scan | numbered rows, no photo (LAVA) |
- Digital tools tile (ink tile, grayscale photos + dark CAD):
  01 intraoral scan (`home/why-clinics-choose-us.webp`), 02 crown & bridge CAD
  (`cad/posterior-crown-design.jpeg`), 03 aligner planning
  (`home/aligner-manufacturing.webp`), 04 implant planning
  (`cad/all-on-6-design.jpeg`), 05 SLA printing & milling
  (`stock/printer-models-clean.jpg`), 06 quality check & delivery
  (`home/hero-mill-poster-clean.jpg`).
- Our goal photo: `home/clinicians-reviewing-plan.jpeg` (generic lab review,
  no faces). Numbers photo: `stock/sla-printer-clean.jpg` (toned, ink gradient).
- Founder: full-width cinematic crop of `about/founder-umar-irshad.jpg`
  (object-position top, dark gradient for caption).
- Selected work: CAD screens shown at their native 16:10 ratio so the whole
  seat design is visible, not a 4:5 crop.

### 2.4 Motion plan (what moves, when, how long)
| Block | Motion |
|---|---|
| Global | LAVA curve `cubic-bezier(.33,0,.11,1)` for reveals, Aventura curve `cubic-bezier(.22,1,.36,1)` for UI. Headings use a mask line rise (GSAP, yPercent 110 → 0, 1s, stagger .1, start `top 85%`). `.reveal` elements rise 24px + fade with `--reveal-delay`. All off under `prefers-reduced-motion`. |
| Hero | unchanged (title mask entrance after intro, pinned film, stage 2 rise) |
| Our goal | heading/word fill on scroll (existing), photo parallax 1.08 → 1 + clip rise, facts stagger |
| Our solutions | title line rise; cards rise + fade (1s, stagger 140ms via `--reveal-delay`), image scales 1.14 → 1 inside the card, tint fades 0.85 → 0.15 on hover with image zoom 1.05; rows rise 24px + fade (stagger 70ms), hover shifts title 10px and fills the arrow blue |
| Film banner | scroll-scrubbed film (existing), surface to `--ink` |
| Digital tools | sticky ghost word slides in with clip reveal; headline line rise; stage pinned: image crossfade .45s, list translate follows scroll, counter slides on change, click-to-jump; static thumb list ≤1023px and reduced motion |
| Numbers | headline line rise, stats count up on entry (95, 2018, 3), why items stagger |
| The founder | giant title lines rise (masks); portrait clip-wipes up + inner image scale 1.16 → 1 with parallax scrub; caption/role/name/facts rise; bio fills word by word; rotating word loop (checked / mill-ready / on time / approved) in the statement |
| Selected work | rail drag/scroll + progress, cards fade-rise |
| FAQ | sticky heading, smooth accordion (existing) |
| Footer | giant peek line slightly covered by the curved ink circle; circle scales up on scroll (scrub .4); content blocks rise; CTA magnetic; socials lift |

### 2.5 Footer (Aventura pattern, our content)
- Mint peek band: eyebrow "Start a case", serif `Send your first case. / We take it from there.`
- Curved ink circle rises over the bottom of that line.
- Inside: centered logo; top grid = left (title `Ready to send a case? / Start on WhatsApp.`, note, WhatsApp pill, social circles, hours) + right (Explore, Services, Where we work columns); bottom row = copyright, photo credit, Cookie Settings.
- No form, no email send, no payment — every action is WhatsApp or a page link.
- Drop the old marquee row.

## 3. Check list
- `"$FREEBUFF_BUN" run build` passes and `npm test` passes.
- Headless 1440×900 and 390×844: no console errors, no horizontal overflow.
- Solutions: 5 cards + 7 rows, numbers 01–12 in service order, all reveal.
- Tools: 6 steps advance on scroll, title/word reveal, calm fallback on phone.
- Founder: title, portrait, word fill, rotating words, CTA.
- Footer: arc rises, peek line reads, links resolve, cookie button works.

---

## Final direction: Aventura home clone (Dec 2026)

The client dropped LAVA and asked for one Aventura-style home page in our theme
(paper, ink, mint) using Aventura's own photos where the layout needs them.

### Section order (Aventura, cloned and merged with our content)

| # | Section | Aventura block | Motion | Content |
|---|---------|----------------|--------|---------|
| 1 | Hero | `section.hero` | existing clone | unchanged |
| 2 | Our goal | Aventura hero-plus-goal pattern | pinned 250vh; the lab film starts as a rounded frame and grows to full bleed (clip-path inset + zoom 1.14→1), scroll scrubs the film frame by frame (currentTime, as the first `lab-flythrough.mp4` banner film worked), statement fills word by word | full-screen film `videos/lab-tour.mp4` (trimmed to 11.42 s: the "Fly through a dental lab" iLab promo title (0–2.33 s) and the iLab ad end card (13.75–18.17 s) are cut off; all keyframes, no audio), note + Est. 2018 badge + workflow pill, "Our goal is" + big statement |
| 3 | Our solutions | `section.services` | pinned stage, 325vh; each 75vh part wipes the next photo up from beneath (clip-path + zoom 1.4→1) and crossfades title, copy, thumb, list, nav (1s) | 4 groups in service order: Aligners planning (01–02), Crowns & veneers (03–10), Implant planning (11), Home scan (12) |
| 4 | Banner | `section.banner` | photo drifts against scroll, heading lines rise | photo alt "Precision, planned before the mill." |
| 5 | Digital tools | `section.technology` | pinned stage 6 tools (existing clone) | centred 3-line heading, ghost word removed |
| 6 | The founder | `section.experts` | giant title, clip wipe + zoom + drift, bio word-fill, rotating word | Umar Irshad, one portrait in front of the title |
| 7 | Case notes | `section.testimonials` | left list, hairline note right, scroll or click switches the note; calm stacked list on phones | 4 factual notes (no invented quotes) |
| 8 | FAQ | — | accordion (kept) | kept |
| 9 | Pre-footer + footer | `section.pre-footer` + `footer.footer` | curved arc, 240vw circle scale .84→1 | kept |

Numbers and the selected work rail were taken off the home page to keep
Aventura's order; their files remain in `src/home/`.

### Measured Aventura values used (1440×900)

- Services stage: sticky 100vh, bg `#14151d`; photo 720×900 left; title
  Instrument Serif 153px / lh 122.4 / ls −4.59px, centred on the 50vw seam;
  right column 388px wide (x 1020→1408); label 14px/28px top; copy 20px/600 at
  y 112; thumb 164×244 at y 208; list 190px wide at x 1218; nav bottom-left;
  "Learn more" pill 158×48 bottom-right; three 675px (75vh) scroll parts.
- Experts: bg `#14151d`, title 276px / ls −11px, team label 20px/600 + role
  12px at 40% opacity, body columns 680/696, statement 55px serif.
- Testimonials: pad 168px 32px 96px, label + list 14px/500, active white,
  inactive 40% white, note 20px/600 beside a 1px hairline, meta 12px.

### Photos

Aventura photos were downloaded and cropped into
`public/sites/digital-dental-solution/images/av/` as placeholders (banner,
old group shots). They are Aventura's property — replace them with the lab's
own photos before publishing.

Lab photos from the client's "Videos for website" folder now live in
`public/sites/digital-dental-solution/images/lab/` and are used in Our
goal (film `videos/lab-tour.mp4` + `lab/goal-poster.jpg`), Our solutions
(aligners-planning, crowns-arch, implant-planning, quality-check + thumbs),
Digital tools (cad-quality-check, aligners-planning, implant-planning,
sla-printing, quality-check) and the services page. The founder section keeps
our own portrait of Umar Irshad.

### Files

- `src/home/goal.js`, `services.js` (stage + calm list + nav jump), `banner.js`,
  `founder.js`, `cases.js`, `tech.js`, `src/pages/home.js`
- `src/home/sections.css` (goal, banner, svc, case notes), `sections2.css`
  (tech heading, founder hero)
- `src/pages/services.js` + `src/pages/services.css` (editorial service groups)
- `src/main.js` — ScrollTrigger refresh after load / fonts
