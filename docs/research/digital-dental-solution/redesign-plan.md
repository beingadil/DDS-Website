# Digital Dental Solution — research and redesign plan

Date: 2026-12-28. Status: research and proposal only. The 3D teeth arch and the
hero look switcher were removed before this plan.

## 1. What top healthcare and dental sites do (2024–2026)

| Site | Hero | Type / colour | Motion | Other pages |
| --- | --- | --- | --- | --- |
| Aventura Dental Arts (Awwwards SOTD, Mar 2026) | Split hero: headline left, editorial photo right, italic emphasis word | Instrument Serif headlines, near-black `#14151D` + pale `#EAE8E8` | Headline letters assemble on load; scroll interaction; animated services slider | Services, technology, team, testimonials, locations, booking, FAQ |
| LAVA Dental (Awwwards HM, CSSDA WOTD Jan 2026) | Split hero: "Dentistry that will make you smile" + landscape image + video thumb + appointment button | Deep green `#031C14` + pale green `#AABEAF` | Calm numbered process arc, progress nav, horizontal case strip, before/after | One page: process, cases, services, team, pricing, FAQ, contact |
| Taravilla Lab (dental lab, Awwwards HM 2025) | "Crafted to fit" hero with technical, precision feel | Technical type + colour-coded illustration system | Animated transitions, parallax, sticky work section | Home, Work, Method (5 steps: receive → design → fabricate → QC → deliver), About, Contact |
| M2 Clinic (Awwwards Nominee, Dec 2026) | Drag-to-rotate 3D tooth + clear copy + specialty links + prices | Dark cinematic with warm gold | Scroll-driven 3D across 20 procedure pages | Specialties, doctors, prices, process, contact |
| Sky Clinics (Awwwards HM, Jul 2026) | Scroll-driven 3D flight; day / aurora night toggle | Premium clinic palette | One toggle inverts whole site | Clinical systems, experience |
| South Cliff Dental Group (Awwwards HM, Jun 2026) | Fully 3D interactive practice map | — | 3D navigation, interactive treatments page | Treatments, locations |
| West LA Orthodontics (Web Excellence Award) | Dynamic hero video, floating retainers | Bold sans headings, vibrant shapes | Bouncy motion, before/after sliders, interactive FAQ | Services, FAQ, booking |
| Parsley Health | Headline + two clear paths (ongoing care / lab review) | Teodor display + Euclid Circular body; cream, teal, sage, terracotta | — | Conditions, clinicians, comparison, FAQ |
| Function Health | Offer, volume, cadence, price up front | Financier Display + FT Base + Fragment Mono; warm tones | Pause / play motion toggle on workflow page | How it works: 4 numbered steps |
| Superpower (Awwwards case study) | Cinematic human-form hero that leads into product story | — | "Wormhole" sequence: footage + data viz, CSS instead of Three.js for speed | Testing, health data, clinician support |
| Tia | Headline + booking and location actions | — | — | Services, outcomes, symptoms, 4-step "How Tia works", providers, FAQ |
| Carbon Health | Provider photo + "This is care as it should be" | — | — | Symptom / service search + booking right in the hero |
| Hims / Hers | Offer-led hero with product paths | — | Layering, unfolding, pausing motion system | Categories, products, pricing |
| Ro, Oscar, Maven, Headspace, Calm | Clear offer, two actions, plain benefit points | — | Motion mostly restrained | Steps, costs, credentials, FAQs, member stories |

Notes: Forward closed in 2024 and K Health's app closed in Dec 2025, so they are
not live benchmarks.

## 2. Common patterns

- **Hero:** one clear promise for the visitor, plus one main action and one
  secondary action. The visual shows real work (photo, film, real case), not a
  generic smiling stock patient.
- **Type:** expressive serif display for headlines + very legible sans for body
  + small mono for labels and technical data. Serif display must be used with
  restraint; body text must stay simple.
- **Colour:** a small, coherent palette. Many premium sites move away from
  generic clinical blue-white: deep green, cream, warm neutrals, near-black.
  One strong accent, used only for actions and key marks.
- **Motion:** motion carries meaning. Scroll-driven reveals, numbered process
  steps, before/after sliders, one signature moment in the hero. Not motion on
  every element. Reduced-motion option is a plus.
- **Trust:** real cases, named people, real numbers (turnaround, approval rate),
  clear next step. For a lab: materials, equipment, QC steps, delivery area,
  remake policy.
- **Workflow:** 4–5 numbered steps, showing what the customer sends and what
  the lab does next.
- **3D:** only worth it when the object is the product (M2's tooth, South Cliff's
  map). A cheap-looking 3D model hurts more than it helps.

## 3. Where Digital Dental Solution is today

- instruct.ai clone: ivory base, ivypresto headings, Satoshi body, blue
  `#0078f0`, kinetic headline-wall hero, sticky 3-step "From scan to smile",
  hover video cards, case strip, stats, CTA band, cookie banner.
- Pages: Home, Services (12), Gallery (12 real CAD cases + lightbox), Workflow,
  FAQ, Contact. All "start a case" actions are WhatsApp links.
- Problems the user named: looks like "AI slop", not a professional website.
  The 3D arch was removed on 2026-12-28 (hero + how-it-works card + workflow 3D
  viewer + look switcher).
- Content assets on hand: real logo, CAD screenshots, milling video, stock
  service videos, Satoshi / ivypresto / SF Mono fonts.

## 4. Proposed direction (for approval)

Positioning: **a modern digital dental lab for dentists** — clear aligners,
crowns, veneers, implant planning. The site must look like a high-end lab /
studio, not a patient clinic and not an AI demo.

### 4.1 Visual system

- **Palette:** warm ivory / bone base (`#F5F1EA`-type), deep ink for text,
  one accent. Option: keep the logo blue `#0078F0` as the accent (brand tie)
  but drop the pale blue gradients and glows. Option B: deep clinical green or
  teal as base accent. Decide together.
- **Type:** keep ivypresto for display headlines if it reads premium, but
  tighten sizes and line lengths; Satoshi for body; SF Mono only for small
  labels and numbers. No gradients inside headline text.
- **Layout:** strong grid, generous white space, large real imagery, hairline
  rules, numbered section labels. Less rounded-card stacking, fewer shadows and
  blurs.
- **Imagery:** real CAD screenshots and milling footage, cropped and treated
  consistently. No invented renders, no AI images.

### 4.2 Home page

1. **Hero:** short, confident headline for dentists + one line of proof
   ("12–24h CAD turnaround · ~95% first-pass approval · Gujranwala & Lahore"),
   main action "Send a case on WhatsApp", secondary "See casework".
   Visual: a strong real case image or a short silent milling/CAD film loop.
   Keep one signature motion moment (e.g. lines of the headline slide in, or a
   scroll-linked case image), not a wall of moving text.
2. **Services strip:** case types (aligners, crowns, veneers, implant planning)
   as a compact, scannable index with real images.
3. **Selected cases:** 3–4 real CAD cases with case type + material captions.
4. **Process:** 4–5 numbered steps, scroll-linked, with "what you send" and
   "what we send back".
5. **Why this lab:** real numbers, materials, software (exocad / 3Shape), QC,
   delivery area, remake policy (only facts the client confirms).
6. **CTA band + footer.**

### 4.3 Other pages

- **Workflow:** timeline + "what to send" checklist + FAQ. No 3D viewer.
- **Gallery:** case grid with filters and lightbox; add case details.
- **Services:** grouped service index with one image per service.
- **Contact:** WhatsApp, phone, email, hours, two locations, message form that
  opens WhatsApp.
- **FAQ:** keep.

### 4.4 Motion

- One clear hero moment + scroll reveals (fade/rise) + hover states.
- A before/after or scroll-linked case viewer if real before/after photos exist.
- Respect `prefers-reduced-motion`.

### 4.5 Phases

1. Agree direction (palette, hero concept, type sizes).
2. Rebuild home hero + services strip + selected cases.
3. Rebuild process section.
4. Restyle inner pages to match.
5. Check on desktop + mobile, build, update preview.

## 5. Open questions for the user

- Accent colour: keep logo blue, or move to a deeper green / teal?
- Hero visual: real case image, film loop, or something else?
- Are there real before/after photos, team photos, or lab photos we can use?
- Which brand facts are confirmed (turnaround, approval rate, materials)?
