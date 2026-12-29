# Clone plan — LAVA Dental + Aventura Dental Arts

Goal: rebuild the whole Digital Dental Solution site (home and inner pages) with the
motion, layout rhythm and transitions of two references:

- **LAVA dental studio** — https://lavadental.lv/en (DigiComm, Riga; Awwwards Honorable Mention, Jan 2026)
- **Aventura Dental Arts** — https://aventuradentalarts.com/ (The First The Last; Awwwards Site of the Day, Mar 2026)

We do **not** copy their code, photos, videos or text. We capture each section and
motion, then rebuild the same pattern in our stack (Vite MPA, Tailwind v4, vanilla JS,
GSAP ScrollTrigger, Lenis) with our lab voice, our real CAD screens and real footage,
plus free stock photo/video where a generic shot is needed.

Both references were captured on 29 Dec 2026 at 1440×900 with headless Edge:
section list, headings, computed colors and fonts (DOM probe), and screenshots of every
scroll step (intro + 14–16 steps per site). Temp captures live in
`%TEMP%/refcap` (`av-*`, `lv-*`) until the work is done.

---

## 1. What each reference does

### Aventura Dental Arts

| # | Section | What happens | Motion / transition |
|---|---|---|---|
| 0 | Preloader | Dark screen, one line of text at a time ("Implant Restoration", "Advanced Esthetic", "Restorative Dentistry") | Text swaps in a mask, then the dark curtain lifts into the hero |
| 1 | Hero (pinned, 2.8 screens) | Split: pale panel `#EAE8E8` left, full-height video right. 150 px Instrument Serif headline ("Premium / Esthetic / Dentistry") sits over the split; "Based in:" location list bottom-left; service list bottom-right | Headline scrolls up; video zooms in; second headline "Your smile, effortlessly enhanced" and service tips rise in; header stays fixed |
| 2 | Our goal | Light section: big serif "Our goal is …" on the left, photo + "About us" pill + avatar row on the right | Lines reveal from masks on scroll, photo parallax |
| 3 | Services (pinned) | Dark `#14151D` pinned block. Left: b&w photo with a huge italic serif category title at the bottom. Right: "Our Solutions:", copy, small photo, link list with ↗. Index list "Services:" bottom-left, "Learn More" pill bottom-right | Scroll switches 4 categories (Esthetic, Restorative, Preventive, Beyond the Smile); photo, title and list crossfade |
| 4 | Banner | Full-width statement "Modern Dentistry: Faster Smarter Pain-Free" | Word-by-word reveal, dark/light flip |
| 5 | Technology (pinned) | Big serif headline "Technology-Driven Dentistry for Exceptional Results", then numbered list 01/06 with active item highlighted and image on the left | Scroll steps through 6 items; active item fills, others fade |
| 6 | Experts | Dark section, "Team of Experts", person name + role + text, portraits | Slides / stagger reveals |
| 7 | Testimonials + cases | Dark "wrap-anim-bg" block with circular loader markers and slide names (Implant Restoration, Crowns and bridges, …) | Rotating circle progress, slide crossfade |
| 8 | Pre-footer + Footer | "Bringing Your Perfect Smile to Life" then footer: "Ready to Transform Your Smile? Book a call.", location columns, bottom nav bars | Curved/video curtain rise, large type, marquee nav rows |

Type: Instrument Serif + Inter Tight (same fonts we already host). Palette: pale
`#EAE8E8`, ink `#14151D`. Easing: long `cubic-bezier(.22,1,.36,1)` reveals.

### LAVA dental

| # | Section | What happens | Motion / transition |
|---|---|---|---|
| 0 | Preloader | Deep forest-green screen `#031C14`, mountain mark, thin line | Counter/line, then reveal into hero |
| 1 | Hero | Left forest-green panel: geometric headline, body line, mint pill CTA. Right: full-height photo. Inline video thumbnail straddles the split | Fade/rise copy; video opens in a dialog |
| 2 | Intro statement | Full-screen green, "We change the experience and help you regain confidence" | Line-by-line opacity/rise tied to scroll |
| 3 | Sticky image sequence | Tall pinned block: one clinic photo at a time, framed, sliding into place | Slow scale/clip reveals, long 2–3 s foils |
| 4 | Portfolio showcase | Light section: "Our patients' smiles speak for themselves." + horizontal gallery strip of cases with tags | Horizontal drag/scroll, hover zoom, click opens lightbox with before/after slider |
| 5 | Services | Pale mint `#AABEAF` canvas: one wide card ("Complex diagnostics") + four cards (hygiene, veneers, implants, All-on-X) | Cards rise, hover lift |
| 6 | Team | "There's a team behind every smile", portrait grid | Stagger reveal |
| 7 | Price list | "Price list — invest in your smile" | Rows reveal |
| 8 | FAQ | "Before you start, you might want to know more." Accordion | Smooth height accordion, chevron rotate |
| 9 | Location | "We are right here." map/photo + address | Reveal |
| 10 | Footer | Forest green, CONTACTS / ADDRESS in large type, cookie banner | Slow rise |

Type: PP Neue Montreal + Josefin Sans; palette forest `#031C14`, mint `#AABEAF`,
white. Workhorse ease `cubic-bezier(.33,0,.11,1)` at ~0.5 s, slow 0.8 s reveals.
A thin top progress bar doubles as navigation. Dark green sections breathe with pale
mint sections (invert rhythm).

---

## 2. What we take from each (our clone map)

| Our block | Reference pattern | Our content (lab voice) | Our real assets |
|---|---|---|---|
| 0. Intro loader | Aventura preloader + original DDS intro | Dark navy `#0d141c` stage. A thin ivory ring draws around the centre while three lines rise at the bottom, left → centre → right (stacked and centred on phones): "Clear aligners" / "Crown & bridge" / "Implant planning". The ring closes, the original brand lockup rises inside it (gold tooth mark in an ivory disc + "Digital Dental" / "SOLUTION"), then the stage lifts into the hero. Once per session (`?intro=1` forces it), click/Esc/Enter skips, off under reduced motion | Brand mark `brand/logo.png` + `/icons/*` |
| 1. Hero (pinned, 260svh) | Aventura hero | Pale paper panel left, **the milling film** full-height right (black and white). Three-line Instrument Serif "Designed / in our lab. / Approved by you." centred over the split with a difference blend (ink on paper, light on film). "Based in Gujranwala / Lahore" bottom-left, note bottom-right, round scroll button top-right, caption "In the lab — Zirconia milling". Scroll: title lifts, panel slides out, film widens to full bleed over a dark scrim, second eyebrow "Deliver · Approve, then we produce", headline "From your scan / to a finished case.", lede "Download mill-ready files for your lab… No online payment…", WhatsApp CTA + proof rise in | `videos/milling.mp4` + `images/home/hero-mill-poster.jpg` |
| 2. Service strip | LAVA horizontal tagline | Keep the light ticker (already built) | Type only |
| 3. Services (pinned, dark) | Aventura Services pinned dark block | Dark `#0d141c` pinned block, 4 categories (Aligners, Crowns & veneers, Implant planning, Scan service). Left: b&w stock lab photo + huge italic serif category title. Right: "Our solutions:", copy, real CAD screen, service links. Bottom rail "Services: 01–04" + "All services" pill; scroll crossfades and tabs jump | Free stock lab photos + real CAD screens |
| 4. Statement banner (full bleed) | Aventura banner + LAVA intro statement | Milling film behind "Send the scan. / Get the case back." — words fill in on scroll; bottom row: proof line, "See the workflow" pill, locations | `videos/milling.mp4` + poster `images/home/hero-mill-poster.jpg` |
| 5. Digital tools (pinned, light) | Aventura Technology | `#e9e6de` section, serif headline "Digital tools for a predictable case.", then pinned list 01/06 with big counter, image tile (real CAD screens, milling frame, lab photo) and active step in ink; tabs jump | `cad/*`, `stock/lab-cad-technician.jpg`, `stock/milling-frame.jpg` |
| 6. Numbers + why (dark) | Aventura Experts dark block | `#0d141c` section "A lab that finishes the case." — stock lab photo, 4 stats (12–24h, ~95%, 2018, 3 platforms) and 6 reasons in two columns, reveal on scroll | `stock/lab-models.jpg` + `STATS` / `WHY_CARDS` |
| 7. Selected work (light) | LAVA portfolio strip | Horizontal draggable rail of all 12 real CAD cases with tags and notes; arrows, keyboard, progress line; click opens lightbox; "Full gallery" pill | Existing `GALLERY_CASES` CAD screens (`cad/*`) |
| 8. FAQ (pale mint) | LAVA FAQ accordion | `#dfe7e0` section: sticky serif heading + "Ask on WhatsApp" pill, 6 questions in a smooth one-open accordion | Type only (`FAQS`) |
| 9. Header + global motion | Aventura flat header + LAVA progress bar | Original glass pill header restored from the live site (meetdds.com): logo pill left, nav capsule with icons centre, tagline + blue WhatsApp pill right; scroll state; dark tone over dark sections; thin blue scroll progress bar; page-transition wipe on internal links | `/icons/*.svg`, brand mark |
| 10. CTA + footer | Aventura pre-footer + LAVA footer | Ink footer: huge serif "Send your first case. We take it from there.", WhatsApp CTA, 5 columns (brand, explore, services, contact, locations), serif marquee row, bottom credit + cookie settings; reworked cookie card and single ink WhatsApp float | Type + brand logo |
| 11. Page transitions | Aventura between-pages overlay + LAVA top progress bar | Thin scroll progress bar at the top; internal link click wipes an ink panel across, then loads the next page. Same intro on first visit per session | Pure motion |
| 12. Inner pages | Same system | `services.html`, `gallery.html`, `workflow.html`, `faq.html`, `contact.html` rebuilt on the same dark/mint/paper rhythm, same hero header, same accordion, same footer | Real CAD + stock where it fits |

---

## 3. Asset rules

1. **Real lab outputs first.** Case work, process steps and the 3D viewer use only the
   lab's own CAD screens (`cad/*`) and the real molar scan. No stock photo is ever shown
   as "a case from our lab".
2. **Our own videos.** `videos/milling.mp4` is the hero film. `aligners.mp4`,
   `crown-bridge.mp4`, `implant-planning.mp4`, `home-scan.mp4` are used only where they
   match the service they show.
3. **Free stock for generic shots.** Library interiors, a technician at a CAD screen, a
   milling close-up, an aligner in the hand, implant models — from Pexels / Pixabay
   (free licence). Download the file into `public/sites/digital-dental-solution/…`,
   never hotlink. Record each file (source URL, author, licence) in `credits.md`.
4. **No stock patient faces** in the cases area, and no stock image where the caption
   says "our lab" or "our case". Generic shots carry generic captions ("Dental lab CAD
   workstation", not "Our technician Umar").
5. **Do not** reuse old stock files that carry watermarks (`home/cadcam.jpg`,
   `home/lab-technician-at-work.jpg`) or that do not match the lab (`about/*` patient
   photos).
6. Fonts stay local: Instrument Serif + Inter Tight + SF Mono (already in `fonts/`).

---

## 4. Phases

Each phase ends with `"$FREEBUFF_BUN" run build` and a preview check (screenshots + console).

- **Phase 1 — Motion system + intro + hero** (starts now)
  - Aventura-style loader in `src/intro.js` (masked service lines, blue progress, counter, curtain lift, skip, reduced-motion off, once per session).
  - New pinned hero in `src/hero.js`: paper panel + milling video, two-stage scroll swap, masked title entrance after the loader, video pause off screen, static stacked fallback under 1023 px and reduced motion. Poster frame cut from the video.
- **Phase 2 — Global shell**: top scroll progress bar, page-transition wipe, new header states over dark sections, new ink footer + CTA band (`src/shell.js`), cookie banner restyle.
- **Phase 3 — Statement + arc timeline**: "How a case moves" pinned arc with 6 steps and centre CAD screen; "Send the scan" statement block.
- **Phase 4 — Dark pinned blocks**: move "Inside the lab" 3D stages and the scan viewer onto the dark surface with the numbered list / index rail pattern.
- **Phase 5 — Services (mint) + Selected work (horizontal)**: pinned category slider with stock imagery per service, horizontal CAD rail with lightbox.
- **Phase 6 — Numbers, why, FAQ accordion**: dark numbers block, free stock lab photo, accordion from the existing FAQ data.
- **Phase 7 — Inner pages**: services, gallery, workflow, faq, contact rebuilt on the new system (stock media where it matches each service).
- **Phase 8 — Polish pass**: reduced-motion audit, mobile pass, performance (lazy video, posters), credits + docs.

## 5. Phase 1 status — DONE

- [x] Reference capture (screenshots, DOM probe, fonts, colors, video URLs)
- [x] Plan (this file)
- [x] Intro loader (Aventura pattern, rebuilt 29 Dec 2026 as the classic logo intro in Aventura style): `src/intro.js` — dark navy stage, thin ivory ring draws (SVG dash + slight rotation), three service lines rise at the bottom left/centre/right, lockup (mark in ivory disc + "Digital Dental / SOLUTION") rises inside the closed ring, curtain lift, click/key skip, once per session, off under reduced motion. CSS in `src/style.css` (`.site-intro`, `.intro-ring*`, `.intro-lockup`, `.intro-line*`, `.intro-texts`). The bottom lines are `<span class="c1">` because the Astryx adopted stylesheet styles `<p>` elements.
- [x] Pinned hero with milling video (Aventura + LAVA pattern): `src/hero.js` — paper panel + full-height `videos/milling.mp4`, GSAP entrance after the intro, sticky 240svh stage: headline lifts, film zooms 1 → 1.09, second headline + copy + WhatsApp CTA rise in; video pauses off screen; static stacked hero ≤1023 px; still frame under reduced motion
- [x] Poster frame cut from the video (`images/home/milling-poster.jpg`), build passes (4.2 s), headless preview check at 1440×900 and 390×844: intro plays and lifts, stage 1 → stage 2 scrub clean, no console errors

---

## 6. Whole-home rebuild — DONE (29 Dec 2026)

The first build of Phase 1 kept the old sections below the hero. On 29 Dec 2026 the user asked
for a complete rebuild of the home page with no old sections left. The home page was rebuilt
from top to bottom in the LAVA + Aventura pattern:

- **Hero** (`src/hero.js`, `src/home/hero.css`): three-line blended title over paper panel + b&w milling film (`videos/milling.mp4`, poster `hero-mill-poster.jpg`, caption "In the lab — Zirconia milling"); pinned stage 2 with full-bleed film, "Deliver · Approve, then we produce" eyebrow, mill-ready-files lede and WhatsApp action. Static stack on phones and under reduced motion (`is-static`).
- **Our goal** (`src/home/goal.js`): serif statement with word-by-word scroll reveal, stock lab photo, facts row.
- **Services** (`src/home/services.js`): pinned dark category block, 4 categories, stock photos + real CAD, clickable index rail. Static stack on phones / reduced motion (`is-calm`).
- **Statement banner** (`src/home/banner.js`): `videos/milling.mp4` film behind the big serif line, word reveal. The filament-printer clip `crown-bridge.mp4` was removed.
- **Digital tools** (`src/home/tech.js`): pinned 01/06 list with image tile.
- **Numbers + why** (`src/home/numbers.js`): dark stats + six reasons + stock photo.
- **Selected work** (`src/home/work.js`): draggable 12-case rail + lightbox + progress line.
- **FAQ** (`src/home/faq.js`): pale mint accordion.
- **Shell** (`src/shell.js`, `src/home/base.css`): original glass pill header (live meetdds.com version) with dark-tone rules, footer social icon buttons (WhatsApp, Instagram, Facebook with `/icons/*.svg`), scroll progress bar, page-transition wipe, ink footer with CTA + marquee, new cookie card, single WhatsApp float, new inner-page hero and CTA band.
- **Removed old home code**: `src/meet.js`, `src/fluent.js`, `src/cases.js`, `src/viewer.js`, `src/three/*`, old hero/strip/cases/viewer CSS and the old footer/cta markup. Old home screenshots were replaced in `docs/research/digital-dental-solution/` (`phase1-hero*.png`, `home-rebuild-*.png`).
- **Stock assets**: Formlabs Inc. photos + Tiia Monto implant photo, logged in `credits.md`.
- Checked: build passes; headless Edge at 1440×900 and 390×844 — no console errors, no horizontal overflow; intro → hero entrance → stage 2 scrub; services 01→04; tools 01→06; header tone flips; inner pages render the new shell.

Still to do: rebuild the inner pages (`services.html`, `gallery.html`, `workflow.html`, `faq.html`, `contact.html`) on the same system (their body content still uses the old card styles below the new page hero), then a mobile / reduced-motion / performance pass.

- **Tech list** (`src/home/tech.js`): 01 Intraoral scan (Panda P3, Shining 3D), 02 Crown & bridge CAD, 03 Aligner planning, 04 Implant planning, 05 SLA 3D printing & milling (Photon P1 MAX frame + CNC mill frame), 06 Quality check & delivery (glazing frame). Hero/banner film cut from the lab's own "Crown Milling and Glazing" footage.
- **Asset gaps closed (Dec 2026):** milling film cut from the lab's own CEREC "Crown Milling and Glazing" footage; SLA printing photo from a frame of the lab's own Photon P1 MAX video; milling photo `stock/milling-frame.jpg`; QC photo from a glazing frame of the CEREC video; scan photo `about/treatment-planning.png`; lab team `stock/lab-team.jpg`; printed models `stock/lab-models.jpg`. Watermarked files (`home/cadcam.jpg`, `home/lab-technician-at-work.jpg`, `home/workstation.png`) are no longer referenced.
