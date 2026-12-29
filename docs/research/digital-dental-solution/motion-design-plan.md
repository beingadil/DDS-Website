# Digital Dental Solution — motion + 3D design plan

Date: 2026-12-28. Status: **Phases 1–2 built** (see section 8). Plan for the rest.

Positioning (confirmed by you): Digital Dental Solution is a **dental lab**, not a clinic. It sells
services to dentists. Copy speaks to clinics (send the scan, get files back). No patient photos,
no treatment talk, no code-built anatomy props in the home sections. 3D shows the real scan and
CAD parts only.

Goal: a modern healthcare motion site where
- the page reacts to the mouse (cursor, hover, drag, tilt),
- each scroll step brings a new motion, and
- **3D is a main layer: real-time WebGL objects that turn with the mouse and move with scroll**, and
- the visitor can interact in every main section.

3D is allowed to be heavy. Page weight is not a limit for this project.
We clone **design and motion patterns**, not other sites' models, photos, logos or text.
All copy, cases and models stay Digital Dental Solution's own.

Project already has: `three ^0.187`, `@react-three/fiber ^9.8`, `gsap ^3.15`, `lenis ^1.3`.
No new packages are needed for 3D.

## 1. Top 3D healthcare / dental sites (2024–2026)

| # | Site | Type | 3D in the hero | 3D with mouse | 3D with scroll | Stack / notes |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | **Clínica EquipeDente** clinicaequipedente.com.br (Ressolv, 2026) | Dental clinic | **Real-time 3D tooth with HDRI light** | Tooth turns and tilts with pointer | **Tooth turns, tilts and sinks with scroll** (GSAP ScrollTrigger + Lenis) | Next.js, R3F, GSAP, Lenis. Closest match to us |
| 2 | **Halo Dental** halodental.com (SOTD 2024) | Dental device | WebGL product replica | Exploded / interactive product view | Product page scroll; pricing scroll inside a 3D room | Nuxt, Lenis, WebGL |
| 3 | **Keikku** keikku.health (SOTD 2024) | Health device | 3D stethoscope disc spins to face camera | **WebGL exploded view on hover** | Scroll changes device scale and features | Nuxt, WebGL; `#0A36FF` on dark |
| 4 | **M2 Clinic** m2clinic.ru (Nominee Dec 2026) | Dental clinic | Large interactive 3D tooth | **Drag the tooth, ⌘+scroll zoom, drag the skull** | **20 pages with scroll-driven 3D stories**; treatment transitions | WebGL; dark + gold |
| 5 | **LUMIDENT** dev3.tech/demos/lumident (template, 2026) | Dental clinic | Molar in studio light with floating motes | — | **12 scroll chapters**, one 3D moment each: cut-away anatomy, implant post, whitening, aligner, scan ring | Next.js, R3F, three.js; paper white + mint; **teeth built in code, no model files** |
| 6 | **Lumen Dental — 3D Story** (GitHub, Three.js) | Dental demo | Glossy WebGL tooth, slow rotation | **Grab and spin the tooth** | **6 scroll chapters**: camera, rotation, whitening, sparkles, background all keyed to scroll | Three.js only; enamel material with clearcoat, sheen, iridescence; bloom |
| 7 | **Kriss.ai** kriss.ai (SOTD 2024) | Dental AI | 3D clinic "dollhouse" | **Hotspot hover; zoom into rooms** | Room-to-room transitions | Svelte 5, OGL, Blender; warm 70s look |
| 8 | **SL Super Ceramics** (2024) | Dental lab | Live 3D crown in the catalogue | **Rotate and inspect sample crowns** | — | Next.js, Three.js. Direct dental-lab example |
| 9 | **Sky Clinics** skyclinics.al (HM 2026) | Dental clinic | Scroll-driven Three.js flight | Day / night toggle | Scroll flies the camera; whole sky changes | Three.js; `#1A9E8F` / `#003934` |
| 10 | **South Cliff Dental** southcliffdentalgroup.com (HM 2026) | Dental group | 3D coast world | 3D nav, 3D map | Scroll moves the camera along the coast | Three.js, WebGL2, custom shaders; 14.6 MB |
| 11 | **Hushbay Dental** (2025, prototype) | Dental clinic | 3D tooth character greets you | Drag / touch chapters | **7 scroll chapters** | Three.js, GSAP, Vite |
| 12 | **Doctours** doctours.ai (2026) | Health startup | Dark / light WebGL world | — | **One scroll number drives 25 screens, 13 scenes** | Three.js, ScrollTrigger, Howler |
| 13 | **Vision by Dandy** meetdandy.com (HM 2025) | Dental lab hardware | 3D hero product film | Micro-interactions, hotspots | Hero 3D scroll → product details → compare | GSAP + pre-rendered 3D video, not live WebGL |
| 14 | **Oris Dental** (template 2026) | Dental clinic | 3D teeth visualizer | Rotate and inspect a tooth | Parallax section breaks | Next.js, R3F, GSAP, Lenis |

2D-motion reference stays too: **Aventura Dental Arts** (pinned services, numbers, curved footer),
**MyHealthPrac** (pinned rotating wheel), **Ader Dent** (hover swaps images), **Roveia Health**
(horizontal video rail, wave footer), **Function Health** (counters, marquee with Pause, cursor dot).

## 2. What we clone from which site (our home page)

| Section | Main source | 3D / motion on scroll | On mouse |
| --- | --- | --- | --- |
| **Hero** | EquipeDente + Lumen 3D Story + Aventura | **Live WebGL enamel tooth / crown in studio light.** It turns, tilts and sinks as you scroll; headline lines rise from a mask | Tooth turns and tilts with the pointer; soft key light follows the pointer |
| **Marquee strip** | Function | Thin service ticker with a real **Pause** button | — |
| **Inside the lab (pinned, ~320vh)** | LUMIDENT + Keikku + Aventura | 4 stages of one lab case, one 3D moment each: **scan in → crown design → clear aligners → implant plan**. Object comes together as you scroll, title rises from a mask, number 01→04, panel tone shifts | Hover or click a stage → it jumps there; the object leans with the pointer |
| **Interactive model viewer** | M2 Clinic + SL Super Ceramics | — | **Drag to rotate, wheel to zoom** a real case model; reset button; "drag me" hint |
| **Selected cases (scroll → horizontal)** | Roveia + LAVA + M2 | Horizontal rail of real CAD cases | Drag the rail; **before/after slider** (drag or pointer) |
| **Process (pinned, ~300vh)** | Lumen 3D Story + MyHealthPrac + Altira | **Scan ring sweeps over the tooth; layers lift apart** step by step; copy and image change each step | Pointer moves the scan ring |
| **Numbers + why cards** | Aventura + Function | Numbers count up on entry | Cards tilt 4–6° with pointer |
| **Testimonials rail** | Roveia | Horizontal cards with video | Drag; hover to play |
| **CTA + footer** | Aventura + Roveia + Sky Clinics | Curved footer rise, animated gradient wave | **Cursor follower dot**, magnetic "Start a case", **day/night accent toggle** (optional) |
| **Whole page** | Function | Section labels count in mono | Cursor ring grows on links, shows "drag" / "view" |

## 3. "Every scroll, a new motion" storyboard (with 3D)

1. **Hero:** page loads → 3D tooth fades in, headline assembles. Scroll → tooth turns, tilts, sinks; image type parallax.
2. **Marquee:** slow service ticker, Pause button.
3. **Case types (pinned):** stage 1 aligner → 2 crown → 3 veneer → 4 implant + guide. Each stage: new 3D state + photo + masked title + number.
4. **Model viewer:** drag-to-rotate real case model (not scroll-driven, fully interactive).
5. **Selected cases:** vertical scroll moves the rail left; middle card scales up.
6. **Process (pinned):** scan ring sweeps, layers lift, step 1→4.
7. **Numbers:** count up and settle.
8. **Testimonials:** horizontal video rail.
9. **CTA + footer:** curved rise, gradient wave, cursor dot.

Each section has a different motion. Pinned sections use normal wheel and touch scroll.

## 4. 3D quality bar (why the old arch looked cheap, and the fix)

Old arch: raw scan mesh, flat grey material, no light rig, no shadows, no post, no story.
New 3D must have:
- **Real model:** proper GLB of our own CAD exports (exocad/3Shape STL → GLB) or clean CC0 scans. Not the old raw scan mesh.
- **Material:** enamel with clearcoat, sheen and slight translucency; PBR metal for the implant post; glassy tray for aligners.
- **Light:** studio HDRI (three `RoomEnvironment`, no external file) + one moving key light + soft shadow.
- **Post:** ACES tone mapping, light bloom (`three/examples/jsm` EffectComposer — already in three).
- **Motion:** one continuous camera move per section, eased; never floaty.
- **Fallback:** poster image when WebGL is off or on low-end phones; still readable.
- **Control:** drag to spin, reset, keyboard arrows; `prefers-reduced-motion` shows a static render.

## 5. Mouse / interaction layer

- Cursor follower ring: grows on links, shows "drag" on the model viewer and rails, "view" on cases.
- Magnetic "Start a case" button.
- Hero object turns and tilts with the pointer; key light follows.
- Hover exploded view on the case-types stages; hover jumps to a stage.
- Drag-to-rotate model viewer (mouse, touch, arrow keys).
- Tilt cards; pointer before/after wipe; spotlight on the dark CTA band.
- Drag rails (cases, testimonials); tabs and mega nav on services.

## 6. Tech

- **three 0.187** (already installed) for WebGL; **GSAP 3.15** (ScrollTrigger, SplitText) + **Lenis 1.x** (already installed) for scroll-driven timelines.
- Renderer: cap DPR at 2, pause loop offscreen, resize with the container, dispose on page leave.
- Models: GLB + Draco/meshopt compression; preload hero model only; other models load on approach.
- Page transitions: native View Transitions API for the multi-page site, with fallback.
- Fonts: Instrument Serif + Inter Tight for display/UI, keep SF Mono labels (or keep ivypresto — decide).
- No new libraries needed.

## 7. Rules (non-negotiable)

- Real CAD cases, real milling video, real numbers. No AI images, no AI-generated 3D models.
- Everything dentists see must be true to the lab's work.
- No scroll jacking. Pinned sections stay skippable.
- Mobile: 3D stays, but lighter (lower DPR, fewer shadows, no bloom); rails become simple stacks.
- `prefers-reduced-motion`: motion off, static renders shown.
- Pause control on marquee; keyboard access on every slider, tab, viewer and rail; real buttons and links.
- All "start a case" actions stay WhatsApp links.

## 8. Build order

1. **Phase 1 — Motion base + hero (DONE 2026-12-28):** global type switch to Instrument Serif + Inter Tight (solid ink headings, blue `#0078f0` accent kept); cursor follower + magnetic CTA (`src/cursor.js`); new split hero with a live 3D molar (pointer tilt, drag / arrow keys, scroll sink — `src/three/hero-molar.js`, `src/hero.js`); service strip with Pause / Play. Model: real molar scan, University of Dundee, CC BY (see `credits.md`).
2. **Phase 2 — Pinned 3D lab stages + drag-to-rotate model viewer (DONE 2026-12-28):** `src/cases.js` + `src/three/cases-stage.js` — pinned section ("Inside the lab") with 4 scroll stages of one lab case: 01 scan in (real scan + scan ring) → 02 crown design (crown from the scan seats, margin line) → 03 clear aligners (clear tray from the scan seats) → 04 implant plan (guide sleeve, titanium post, crown on one axis). Rail with click + hover jump, progress underline, panel tone blend per stage. `src/viewer.js` + `src/three/model-viewer.js` — drag, wheel zoom, arrow keys, reset, real scan / crown design switch. No patient photos and no code-built veneer shells in these sections.
3. **Phase 3 — Process 3D (scan ring + exploded layers)** and interactive rails (cases with before/after, testimonials).
4. **Phase 4 — Footer, page transitions, inner pages aligned** (services, gallery, workflow, contact, FAQ).
5. **Phase 5 — Mobile pass, reduced motion, checks, preview.**

## 9. Decisions taken for Phase 1 (confirmed by you)

1. **Models:** open-licence scans for now (University of Dundee molar, CC BY). Your own exocad / 3Shape exports can replace the hero model later; drop a GLB at `public/sites/digital-dental-solution/models/hero-molar.glb`.
2. Fonts: Instrument Serif + Inter Tight (self-hosted, OFL).
3. Accent: logo blue `#0078f0` on warm ivory `#f2f0ea`, ink `#101820`.
4. Facts: 12–24h CAD turnaround, ~95% first-pass approval, established 2018 — confirmed.
