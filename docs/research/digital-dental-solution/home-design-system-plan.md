# Home design system plan — hierarchy, 8 pt grid, layered glass, scroll scene

Date: 31 Dec 2026. Scope: the white homepage in its current order
(Header → Hero → Our goal → Our solutions → Banner → Digital tools → The founder
→ Case notes → FAQ → Peek + curved footer). Content and section order stay
the same. This plan adds one system layer on top: visual hierarchy, an 8 pt
spacing reference, layered glass on every floating detail, and a scroll camera
with type in the scene, depth of field and one exploded view.

## 1. Direction

**Vibe:** clinical light glass. White paper canvas, ink serif display type, one
blue accent. The lab's own materials (clear aligner trays, translucent zirconia,
glass slabs) become the interface material: cards and controls are thin glass
plates that sit in a milled bezel and float a few millimetres over the page.

**Signature element (spend boldness here):** the glass deck. Every card, chip,
thumb and caption is a double-bezel glass plate (outer shell + inner core) that
lifts and sharpens as the scroll camera reaches its focal plane. Everything else
stays quiet: white space, hairlines, one accent word per heading.

**Laws**
1. One viewport, one primary voice. Each screen shows one L0/L1 heading; all
   other text is at least two hierarchy steps below it.
2. Blue is for action, active state and one italic word. Never for body text.
3. Glass floats details, not surfaces. Never blur a full-width scrolling
   container; never stack more than two glass layers in one viewport.
4. Every value follows the 8 pt scale. 4 px is only for hairlines and optical
   fixes (letter-spacing, shadows, icon centring).
5. Motion is transform and opacity only. Blur is a depth cue (max 6 px) and is
   never left on resting body copy.
6. Reduced motion, reduced transparency and phones (<1024 px) get a calm,
   static version of every scene.

## 2. Visual hierarchy

### 2.1 Type roles

| Level | Role | Font | Size (clamp) | Line height | Tracking | Colour |
|---|---|---|---|---|---|---|
| L0 | Hero title | Instrument Serif 400 | 64 → 160 px | 0.90 | −0.03em | #fff, difference blend over film |
| L0 | Section display (goal statement, tech, banner, peek) | Instrument Serif 400 | 40 → 128 px | 0.92–1.06 | −0.026em | ink; italic = blue-deep |
| L1 | Block heading (services title, founder title, FAQ, footer title) | Instrument Serif 400 | 40 → 152 px | 0.82–1.00 | −0.024em | ink; italic = blue-deep |
| L2 | Card / group / question title | Instrument Serif 400 | 24 → 64 px | 1.00–1.10 | −0.02em | ink |
| L3 | Lede / description | Satoshi 500–600 | 15 → 20 px | 1.55–1.65 | −0.01em | #33404c |
| L4 | UI label, nav, list row, pill | Satoshi 500–600 | 14 px | 1.20 | −0.01em | ink; inactive rgba(13,20,28,.45) |
| L5 | Eyebrow, counter, meta, proof | SF Mono 600 | 10.5 → 12 px | 1.30 | +0.14–0.18em, uppercase | #6c7681 or blue-deep |

Rules:
- Eyebrow (L5 pill) always sits 16 px above its heading.
- Inactive → hover → active opacity ramp: `.45 → .72 → 1`.
- Total text colours per section: ink, one muted grey (#48535f or #33404c), one
  accent (blue-deep). No other text colours on white.
- Measure: lede ≤ 42em (≈640 px), statement ≤ 1024 px, list row ≤ 388 px.

### 2.2 Reading order

Every section reads: eyebrow → heading → one proof/copy block → one action.

### 2.3 Current audit (to fix in the token pass)

| Where | Now | 8 pt value |
|---|---|---|
| `--pad-x` | clamp(20px, 4vw, 48px) | clamp(24px, 4vw, 48px) |
| Section padding-block | 84, 104, 130, 132, 168, 188 | 96, 96, 128, 128, 168, 192 |
| `.svc-col` width / padding-top | 388 px / 102 px | 392 px / 96 px |
| `.svc-thumb` | 164 × 244, r14 | 168 × 248, r16 |
| `.svc-item` padding | 12 px 0 | 8 px 0, min-height 40 px |
| `.svc-title` clamp | 58 → 153 px | 56 → 152 px |
| `.tech-title` clamp | 40 → 108 px | 40 → 104 px |
| `.banner-title` clamp | 40 → 126 px | 40 → 128 px |
| `.fd-title` clamp | 56 → 276 px | 56 → 272 px |
| `.fd-figure` width, r | 500 px, r26 | 480 px, r32 |
| Radii 14, 18, 20, 22, 26, 30 | mixed | 16, 16, 24, 24, 24, 32 |
| Card padding 18, 20, 22 | mixed | 24 (small 16) |

## 3. The 8 pt grid (reference, not drawing)

Base unit **8 px**. Half-step **4 px** only for hairlines, icon centring,
letter-spacing and shadow offsets. Layout spacing is always a multiple of 8.

### 3.1 Spacing tokens

```
--sp-1: 8px;   --sp-2: 16px;  --sp-3: 24px;  --sp-4: 32px;  --sp-5: 40px;
--sp-6: 48px;  --sp-8: 64px;  --sp-10: 80px; --sp-12: 96px; --sp-16: 128px;
--sp-20: 160px; --sp-24: 192px; --sp-30: 240px; --sp-40: 320px;
--sp-h: 4px; /* optical only */
```

### 3.2 Layout grid

| Breakpoint | Container max | Side padding | Columns | Gutter | Content width |
|---|---|---|---|---|---|
| Desktop ≥1280 | 1392 px | 48 px | 12 | 24 px | 1296 px |
| Laptop 1024–1279 | 100% | 32 px | 12 | 24 px | fluid |
| Tablet 768–1023 | 100% | 32 px | 8 | 24 px | fluid |
| Phone <768 | 100% | 24 px | 4 | 16 px | fluid |

- `--wrap: 1392px` (8 × 174). Content stays on the same left and right edge in
  every section (already true via `.wrap`).
- Media blocks: 16:10 (cards, calm lists), 4:5 (tech tile, portrait), 50vw × 100vh
  (services stage panel), full-bleed (hero, goal, banner).
- Text columns align to the same column edges; never centre a paragraph wider
  than 640 px.

### 3.3 Vertical rhythm

| Token | Desktop | Tablet | Phone |
|---|---|---|---|
| Section padding-block | 192 / 168 | 128 | 96 |
| Header → body gap | 64 | 48 | 32 |
| Heading → lede | 24 | 24 | 16 |
| Card padding | 32 | 24 | 24 |
| Grid gap | 24 | 24 | 16 |
| List row | min-height 40, padding 8 0 | same | min-height 44 |
| Pill height | 40 (large 48) | 40 | 40 |
| Icon circle | 32 / 40 / 48 | 32 / 40 | 32 / 40 |
| Divider | 1 px hairline | — | — |

### 3.4 Radius and elevation

- Radius scale: `--r-1: 8px; --r-2: 16px; --r-3: 24px; --r-4: 32px; --r-full: 999px`.
  Double-bezel: outer 32, inner 24 (concentric), or outer 24, inner 16.
- Elevation (only soft ambient shadows, never hard black):
  `--e-1: 0 8px 16px -8px rgba(13,20,28,.16)`
  `--e-2: 0 16px 32px -20px rgba(13,20,28,.22)`
  `--e-3: 0 32px 64px -40px rgba(13,20,28,.28)`
  `--e-4: 0 48px 96px -56px rgba(13,20,28,.36)`
  One elevation step per floating element, so depth reads at a glance.

## 4. Layered glass system

Three tiers. Every floating detail uses exactly one tier.

### 4.1 Tokens

```
/* g1 — film glass: over video and photos */
--g1-bg: rgba(255,255,255,.10); --g1-border: rgba(255,255,255,.30);
--g1-blur: 24px; --g1-sat: 160%;
--g1-shadow: inset 0 1px 0 rgba(255,255,255,.35), 0 24px 48px -28px rgba(13,20,28,.55);

/* g2 — card glass: over the white canvas */
--g2-bg: rgba(255,255,255,.62); --g2-border: rgba(255,255,255,.72);
--g2-ring: rgba(13,20,28,.08);
--g2-blur: 20px; --g2-sat: 140%;
--g2-shadow: inset 0 1px 0 rgba(255,255,255,.9), 0 32px 64px -40px rgba(13,20,28,.28);

/* g3 — control glass: pills, chips, tabs, icon circles */
--g3-bg: rgba(255,255,255,.78); --g3-border: rgba(13,20,28,.10);
--g3-blur: 12px; --g3-sat: 130%;
--g3-shadow: inset 0 1px 0 rgba(255,255,255,.85), 0 8px 16px -8px rgba(13,20,28,.18);

/* gd — dark glass: over the hero and goal film */
--gd-bg: rgba(13,20,28,.42); --gd-border: rgba(255,255,255,.16);
```

### 4.2 Double-bezel utility

```
.bezel { padding: 8px; border-radius: 32px;
         background: rgba(13,20,28,.04);
         box-shadow: inset 0 0 0 1px rgba(13,20,28,.06); }
.bezel > .core { border-radius: 24px; overflow: hidden; background: var(--g2-bg); }
```

Use on: services thumb, tech tile, founder photo, case-note panel, FAQ items,
calm-list cards, footer social circles.

### 4.3 Rules

- Glass only on fixed/sticky elements (header, float stack, nav) or on small
  cards that move with `transform` (≤ 720 px wide). No `backdrop-filter` on
  full-width scrolling sections.
- Max two glass layers visible at once (header + one card). A card inside a card
  is bezel + core, not glass in glass.
- Text on glass: ink on g2/g3; paper on g1/gd. Keep contrast ≥ 4.5:1 by backing
  film glass with the existing dark shade (≥ .35 alpha).
- Fallbacks: `@supports not (backdrop-filter: blur(1px))` and
  `prefers-reduced-transparency` → solid `#fff` / `var(--paper)` with the same
  border and shadow. `forced-colors` → system canvas + 1 px outline.
- Glass never replaces the hairline rules on white; rules stay 1 px
  `rgba(13,20,28,.10–.16)`.

## 5. Scene, scroll camera, depth of field, type in scene, exploded view

A scene is a sticky section wrapper with `perspective: 1400px`. Its children are
real DOM layers placed on the Z axis. One ScrollTrigger per scene drives a
virtual camera with `scrub: .5`. Nothing is rendered to canvas; text stays real,
selectable and readable by screen readers.

### 5.1 Z tokens and camera

```
--z-back: -240px; --z-mid-back: -120px; --z-plane: 0; --z-mid-front: 80px;
--z-front: 160px; --z-near: 240px;
```

Per scene progress `t` (0 → 1):

| Camera value | Start | End |
|---|---|---|
| Dolly `translateZ` | 0 | +120 px |
| Crane `translateY` | +24 px | −24 px |
| Tilt `rotateX` | 2° | 0° |
| Orbit `rotateY` | −1.5° | +1.5° (services, tech only) |

Parallax factor per layer = `1 − |z| / 480` (far layers move slower, near
layers move faster than the scroll). Apply as `translate3d(0, Y·f, z)`.

### 5.2 Depth of field

- Focus plane sits on the active reading layer (z between 0 and +80).
- Decorative back layers (z ≤ −120) carry a base blur of 2 px.
- Moving in: blur 6 px → 0 over the first 35 % of the reveal.
- Moving out: blur 0 → 3 px over the last 25 % of the exit.
- Hard limits: max 6 px; never blur body copy, FAQ answers or list rows while
  they are at rest; no blur on the hero title after its 600 ms entrance.
- Implement with a single `filter: blur(Npx)` on each layer, written from JS
  only when the value changes by ≥ 0.25 px.

### 5.3 Type in the scene

- Each scene has at most three type layers: eyebrow (z = +160), heading
  (z = +40 to +80, split per line), meta/counter (z = +96).
- Ghost type (an oversized outline index like “01” / “02”) sits at z = −240,
  colour `rgba(13,20,28,.06)`, aria-hidden, base blur 2 px.
- Heading lines enter from y +32 px, z −80 px, blur 5 px → settle at y 0, z
  their token, blur 0 over 760 ms (`--e-out`). Exit: y −24 px, blur 3 px.
- Eyebrow pills sit in front (z +160) so they drift fastest: the classic
  “foreground glass floats over the type” read.
- Reading order never depends on Z: DOM order stays the accessible order.

### 5.4 Exploded view (signature moment)

The exploded view lives in **Digital tools**. The big tile becomes a three-plate
stack that splits along Z, swaps the part, then closes:

| Plate | Content | Rest Z | Exploded Z | Tier |
|---|---|---|---|---|
| Back | tool photo (crossfades between tools) | 0 | −40 px | bezel core |
| Middle | glass spec plate: tool name + one-line description | +8 px | +72 px | g2 |
| Front | index chip “03 / 06” + short label | +16 px | +144 px | g3 |

Timeline per tool step (≈ 520 ms): split 0 → 1 (240 ms, `--e-out`), photo swap
at the peak (existing crossfade), close 1 → 0 (280 ms, `--e-in-out`). The
plates are `rotateX(8deg)` at full split so the middle plate reads as a layer
above the photo. Works with no WebGL. Optional Phase B (only if the existing
molar GLB has separate meshes): explode scan shell / design / crown in Three.js
at the same scroll point; skip if the meshes are merged.

## 6. Section-by-section plan

Order stays: Header → Hero → Our goal → Our solutions → Banner → Digital tools
→ The founder → Case notes → FAQ → Peek + curved footer.

### 6.1 Header (fixed, all pages)

- **Hierarchy:** L4 nav items, CTA pill L4, logo L2. One primary action only
  (blue “WhatsApp us”).
- **8 pt:** floating pill height 64 desktop / 56 scrolled, top 16, padding-x 24,
  gap 8 between items, nav capsule padding 8, mega menu sheet radius 24,
  padding 24, row height 40, icon circle 32.
- **Glass:** pill stays g2 (already `rgba(255,255,255,.18)` + blur 40). Keep
  blur 40 only here (fixed element). Dark tone over goal film stays gd. Mega
  menu and mobile drawer = g2 sheet at 90 % opacity + scrim.
- **Scene:** none. Header is the fixed glass layer of every scene.
- **Motion:** hide on scroll down / show on scroll up (existing), width
  -24 px at scrolled state, active nav dash, arrow-circle nudge on CTA hover.

### 6.2 Hero

- **Hierarchy:** L0 title (3 lines, 160 px) → stage-2 title (2 lines, 104 px)
  → L3 lede (17 px) → L5 eyebrow pill → actions (blue pill 48 + ghost link) →
  L5 proof (3 items, 11 px mono).
- **8 pt:** content padding-top 128, sides 48, bottom 48; stage-1 gap 32; note
  max-width 384; proof padding-top 16, gap 24; CTA height 48, inner icon
  circle 40; stage gap 24.
- **Glass:** eyebrow gd pill; CTA is solid blue with inner 40 px glass-white
  circle (button-in-button); proof items sit on one gd strip (padding 16 24,
  radius full) only after the film goes full-bleed; scroll cue = g3 circle 40.
- **Scene:** perspective on `.hero-pin`. Title lines at z +96 / +48 / +8
  (parallax 0.80 / 0.90 / 0.98); stage-1 block z +64; stage-2 block z +32;
  media z −120. Camera: dolly 0 → +120 over 260 vh.
- **DOF / type in scene:** on load the three title lines resolve 6 px → 0
  (staggered 90 ms). Stage-1 leaves with blur 0 → 3 px; stage-2 enters blur
  6 px → 0 and z −80 → 0. Media never blurs (it is the focus).
- **Calm version (<1024, reduced motion):** current static stack, no Z, no
  blur.

### 6.3 Our goal

- **Hierarchy:** L0 statement (64 px, words fill on scroll) → L5 label “Our
  goal is” → L5 note (15 px) → 2018 badge (88 px circle) → L4 pill
  “How we work”.
- **8 pt:** content padding-top 128, sides 128 (desktop) / 48 / 24; top row
  gap 24; badge 88 px; pill height 48; media inset 48 → 0.
- **Glass:** badge = paper disc in a glass ring (g2, outer 8 px); note = g1
  plate (padding 16 24, radius 24) floating over the frame corner; pill = g1.
- **Scene:** media z 0, scaled 1.14 → 1 (dolly out) over 250 vh; note z +48,
  badge z +96, pill z +64, statement z +24. Statement stays above the film.
- **DOF:** film starts 4 px soft → 0 (resolves with the dolly-out), words
  fill with a 2 px → 0 mini-blur on each fill pass; badge and pill drift at
  parallax 1.2 for a “floating detail” read.
- **Calm:** inline loop + calm text stack.

### 6.4 Our solutions (pinned stage)

- **Hierarchy:** L1 group title centred on the seam (152 px) → L5 count
  “01 / 04” + label → L3 description (20 px) → L2 thumb → L4 rows → L4 nav →
  L2 “Learn more”.
- **8 pt:** right column 392 px at 20.8vw, padding-top 96; description
  margin-top 32; thumb 168 × 248 r16 inside a 24 px bezel; rows 8 px 0,
  min-height 40; nav padding 16; stage padding-bottom 32.
- **Glass:** thumb = double-bezel (outer 24 + 8 px shell, inner 16); count =
  g3 pill (padding 8 16); nav = g2 vertical capsule (padding 16, radius 24);
  “Learn more” = ink pill with inner 32 px glass circle; calm cards = g2
  bezel cards.
- **Scene:** perspective on `.svc-pin`. Photo stack z −80; title z +64 (two
  lines, its own line z +80 / +48); right column z +40; nav z +24; pill z +48.
  Orbit rotates −1.5° → +1.5° across the whole pin.
- **Camera / DOF:** on each group change the incoming photo wipes up as now,
  plus enters from z +160 with blur 6 px → 0 (resolves into the focal plane);
  outgoing photo sinks to z −80 with blur 0 → 3 px. Title exits y −24, blur
  0 → 3; enters y +32 → 0, blur 5 → 0, 900 ms `--e-lava`. This is the place
  where “type in the scene” is most visible.
- **Calm:** existing single-column cards, glass bezel, no scene.

### 6.5 Banner

- **Hierarchy:** L0 title (2 lines, 128 px) on the photo → L5 eyebrow pill.
  Nothing else competes.
- **8 pt:** padding-block 160 / 128; title max-width 1160; eyebrow offset 24
  from the title; left edge on the content column.
- **Glass:** one g1 eyebrow pill (“Inside the lab”) at top-left; no card.
- **Scene:** media z −120 with scale 1.08 → 1 and y −24 → +24 (existing
  parallax kept). Title line 1 z +48, line 2 z +24; eyebrow z +160.
- **DOF:** title resolves 5 px → 0 over the first 35 %; photo drifts 0 → 2 px
  blur as it exits (leaves the focal plane).
- **Calm:** static photo + title.

### 6.6 Digital tools (pinned, 6 tools)

- **Hierarchy:** L0 heading (3 lines, 104 px) → L5 counter “03 / 06” (64 px
  mono) → L2 list names (48 px serif; active ink, rest rgba(13,20,28,.28)) →
  L5 “Technology” + “Digital tools” labels → L2 tile photo.
- **8 pt:** grid 120 / 560 / 560 with 64 px gaps; tile aspect 4/5 (560 × 700),
  radius 24 with 24 px bezel; list rows padding 24 0; counter block left 24;
  section padding-block 160 / 128.
- **Glass:** tile = bezel + core; the two extra plates of the exploded view
  (g2 spec plate, g3 index chip); calm-list thumbs 96 px in g2 bezel cards.
- **Scene:** perspective on `.tech-pin`. Heading z +64 (rises out as the pin
  starts); tile z 0; counter z +48; list z +24. Orbit −1.5° → +1.5°.
- **Exploded view (section 5.4):** tile splits into 3 plates on every tool
  step: photo (z 0 → −40), glass spec plate (g2, name + one line, z +8 →
  +72, rotateX 8°), index chip (g3, “03 / 06”, z +16 → +144). Split 240 ms,
  swap at the peak, close 280 ms.
- **DOF:** outgoing tile 0 → 4 px blur and scale .96; incoming 6 px → 0 from
  z −60. List names sharpen .28 → 1 ink with blur 2 px → 0 on the active row
  only (subtle).
- **Calm:** existing single-column cards; keep 03/04/06 photos.

### 6.7 The founder

- **Hierarchy:** L1 title “The founder” (272 px, behind portrait) → L2 name
  caption (24 px) + L5 role → L5 fact chips → L3 bio → L0 statement (40 px)
  with one rotating italic blue-deep word → CTA pill.
- **8 pt:** section padding 128 / 96; figure 480 px wide, radius 32, margin-top
  −64; facts row gap 32; columns gap 64; side padding-top 80; caption bottom
  24; card padding 24.
- **Glass:** portrait = bezel (outer 8 px + ring) floating on e-4; fact chips
  = g3 pills (padding 8 16, height 32); side facts list = g2 card (padding 24,
  radius 24); CTA = ink pill with inner 32 px glass circle; calm portrait
  radius 24.
- **Scene:** title z 0, portrait z +80 (parallax 1.0 vs title 0.6); chips
  z +120 (float the most). No orbit here; tilt 2° → 0° only.
- **DOF:** portrait clip-wipe (existing) + blur 8 px → 0; title gains 0 →
  2 px blur as the portrait passes in front of it, then returns to 0.
- **Calm:** stacked, no Z.

### 6.8 Case notes

- **Hierarchy:** L5 heading + tabs (14 px; active ink, rest .45) → L2 note
  text (21 px) → L5 meta (12 px mono) → L4 controls.
- **8 pt:** section padding 160 / 96; columns gap 64; right column padding-
  left 32; tabs padding 8 16, height 32, gap 8; slide gap 40; panel padding
  32, radius 32.
- **Glass:** quote panel = g2 bezel card; active tab = g3 pill with ink dash;
  meta = g3 chip; arrow controls = g3 circles 40.
- **Scene:** panel z +40, tabs z +24, heading z 0.
- **DOF:** outgoing slide y −16, blur 0 → 3; incoming y +24, z −60 → 0,
  blur 6 px → 0, 520 ms.
- **Calm:** stacked g2 cards, gap 16.

### 6.9 FAQ

- **Hierarchy:** L1 title (64 px) → L3 note → L4 pill → L2 questions (28 px
  serif) → L5 numbers (10.5 px blue-deep) → L3 answers (15.5 px).
- **8 pt:** section padding 128 / 96; columns gap 80; list gap 8; question
  padding 24 0, min-height 72; sign circle 32; answer padding-bottom 24;
  head sticky top 112.
- **Glass:** change the plain hairline list to floating g2 cards: gap 8,
  radius 24, padding 0 24, bezel ring. Open item lifts to e-2 and its inner
  answer sits behind a soft top hairline. Sign = g3 circle (turns to ×).
  This one change gives the FAQ the “every detail floats” read.
- **Scene:** section is not a camera scene; items use the shared entry
  (y 16 → 0, blur 4 → 0, staggered 60 ms).
- **DOF:** open answer 2 px → 0; closing 0 → 2.
- **Calm:** same cards, full width.

### 6.10 Peek band + curved footer

- **Hierarchy:** peek title L0 (2 lines, 128 px) + eyebrow → footer title L1
  (64 px) → L3 note → actions (blue 56 pill + g3 contact pill) → socials →
  column heads L5 + links L4 → bottom line L5.
- **8 pt:** peek padding-block 112 / 160, gap 24; footer inner padding-top 288
  / 176; top row gap 80; columns gap 32; socials gap 12; bottom margin-top
  80, padding-top 24; pills height 48 (large 56) with 40 px inner circles.
- **Glass:** peek eyebrow = g3 pill; social circles = bezel g3 (48 px);
  contact pill = g3; footer circle keeps paper `#f2f0ea` and gets a 1 px
  inner top highlight (glass rim) so the arc reads as a lifted plate over the
  white band.
- **Scene:** circle scale .84 → 1 (existing scrub); peek title exits into
  the circle (z −80, blur 0 → 3); footer content enters staggered z +40 → 0.
- **Calm:** static.

## 7. Motion tokens

```
--dur-1: 160ms; --dur-2: 240ms; --dur-3: 360ms; --dur-4: 520ms;
--dur-5: 760ms; --dur-6: 1050ms; --dur-7: 1250ms;
--e-out:  cubic-bezier(.22, 1, .36, 1);     /* enter, camera settle */
--e-lava: cubic-bezier(.33, 0, .11, 1);     /* stage wipes, title swaps */
--e-veil: cubic-bezier(.76, 0, .24, 1);     /* curtains, page wipe */
--e-press: cubic-bezier(.34, 1.36, .64, 1); /* micro pop only: active chip */
```

- No `linear` and no `ease-in-out` on UI state changes.
- ScrollTrigger defaults: `scrub: .5`, start “top 80 %”, end “top top”.
- Hover: 240 ms; press: scale .98, 160 ms; active dash and count: 360 ms.
- Only `transform` and `opacity` animate. `filter: blur` only through the scene
  helper. `will-change` only while a scene is in view.

## 8. Accessibility and performance guardrails

- **Contrast:** ink on white 17:1; #33404c on white 9.4:1; #48535f 7.4:1;
  inactive UI text never below .45 alpha; g1/gd text always over a ≥ .35 shade.
- **Keyboard:** glass pills, tabs, accordion headers and circles keep visible
  `:focus-visible` rings (2 px blue-deep, 2 px offset). Z never changes tab
  order.
- **prefers-reduced-motion:** drop the camera, parallax, DOF blur and type
  fly-ins. Keep fades (≤ 240 ms), the existing quiet reveals and static
  stacks for hero, services and tech.
- **prefers-reduced-transparency / no backdrop-filter:** solid g2/g3 surfaces.
- **forced-colors:** system canvas, 1 px outline, no filters.
- **Glass budget:** at most 2 `backdrop-filter` layers per viewport (header +
  one card); no backdrop-filter on anything wider than 720 px that scrolls.
- **Scene budget:** scenes only at ≥ 1024 px and motion allowed; max 6 px blur;
  one ScrollTrigger per scene; ~12 animated layers total across the page.
- **Images/text:** no new images; all copy stays in the DOM.
- **Checks:** 320 / 390 / 768 / 1024 / 1440 / 1920 widths: no horizontal
  overflow, no console errors, contrast pass, calm fallback screenshots.

## 9. Implementation phases

**Phase 0 — tokens + 8 pt pass.** Add `src/home/tokens.css` (spacing, radius,
radius mapping, elevation, glass g1–g3/gd, z, motion, scene tokens) imported by
`base.css`. Snap the audited values in section 2.3 across `base.css`,
`hero.css`, `sections.css`, `sections2.css`. No visual redesign yet; check
screenshots before/after.

**Phase 1 — glass components.** Add `.bezel` + `.glass-1/2/3/glass-dark`
utilities. Apply to: services thumb/nav/count/calm cards, tech tile/calm
cards, founder photo/chips/side card, case note panel/tabs/controls, FAQ cards
(new floating card layout), footer socials/contact pill, hero/goal pills.
Add fallbacks and reduced-transparency.

**Phase 2 — scene engine.** New `src/home/scene.js`: register scene roots
(`perspective`, camera progress from ScrollTrigger), set layer Z and parallax,
DOF map (base / enter / exit), type-line split (already split in hero, goal,
tech), clean up on `prefers-reduced-motion`, `<1024 px` and teardown. Reuse
`src/gsap` setup and `--e-lava` / `--e-out`.

**Phase 3 — section integration, in order:** hero → goal → services (incl.
exploded-field photo/title Z + DOF) → banner → digital tools (exploded tile
plates, section 5.4) → founder → case notes → FAQ cards → peek/footer. One
section per build + preview screenshot at 1440 × 900 and 390 × 844.

**Phase 4 — QA.** Build, 15 tests, sitemap restore, preview probe (no console
errors, overflowX 0), reduced-motion pass, calm (mobile) screenshots, contrast
spot-checks.

### Files

| File | Change |
|---|---|
| `src/home/tokens.css` (new) | all tokens from sections 3, 4, 5, 7 |
| `src/home/base.css` | import tokens, wrap padding 24, header/scrim sizing |
| `src/home/hero.css` | 8 pt paddings, eyebrow/CTA glass, line Z + blur |
| `src/home/sections.css` | goal, banner, services, case notes: 8 pt, glass, scene |
| `src/home/sections2.css` | tech, founder, FAQ, footer: 8 pt, glass, exploded tile |
| `src/home/scene.js` (new) | camera, parallax, DOF, line-split helper |
| `src/home/hero.js`, `goal.js`, `services.js`, `tech.js`, `founder.js`, `cases.js`, `faq.js`, `shell.js` | add data-layer/z attributes, wire scene, exploded tile timeline |
| `src/header.jsx` (shared) | only if glass fallback tokens need it; no layout change |

### Risks and mitigations

| Risk | Mitigation |
|---|---|
| 3D transforms break sticky pinning on iOS Safari | Scenes disabled < 1024 px; test pin on iOS; fall back to 2D wipe if sticky drifts |
| `backdrop-filter` jank on low-end GPUs | Only small/fixed surfaces; max 2 per viewport; drop to g3 solid on `prefers-reduced-transparency` |
| Blur on large layers repaints slowly | Blur only on decorative layers and short reveal windows; max 6 px |
| Pin length makes the page too long | Keep current pin lengths (hero 260 vh, goal 250 vh, svc 325 vh, tech 6 × 62 vh); do not add new pins |
| Type-in-scene harms reading | Text stays on/near the focal plane at rest; no blur on resting copy |
| FAQ card change alters rhythm | Keep 6 items, 8 px gap, same accordion JS; verify open/close height transition |

### Definition of done

1. No off-grid layout spacing remains in the audited home CSS (section 2.3).
2. Every floating detail named in section 6 uses one glass tier + one elevation.
3. Hero, goal, services, banner, tech, founder, case notes, footer show the
   camera/DOF/type-in-scene behaviour at 1440 px; the tech tile splits into
   three plates on each tool step.
4. Calm mode (mobile, reduced motion, no transparency) renders every section
   with the same content and hierarchy.
5. Build passes, 15 tests pass, preview has no console errors and no
   horizontal overflow at 390 and 1440 px.
