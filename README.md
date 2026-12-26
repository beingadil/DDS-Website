# Digital Dental Solutions — Website

Marketing site for **Digital Dental Solutions**, a digital dental lab in
Gujranwala / Lahore, Pakistan (clear aligners, zirconia & E-max crowns,
veneers, implant planning, home intraoral scans).

A Vite multi-page static site: six prerendered HTML pages, vanilla-JS page
modules, a React/Astryx header island, and real-time three.js viewers
(hero glass arches + workflow stages) fed by one shared scan geometry.

## Quick start

Requires **Node ≥ 20** (pinned: 22 in `.nvmrc`) and npm. This is the only
supported package manager — `package-lock.json` is the lockfile.

```sh
npm install
npm run dev        # dev server on http://localhost:5173 (binds 0.0.0.0)
```

Open the URL Vite prints. Note the dev server does **not** prerender, so
headers/nav render client-side there; production behavior is what
`npm run build` + `npm run preview` (or any static server on `dist/`) shows.

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Vite dev server |
| `npm run build` | Regenerates sitemap/robots → `vite build` → prerenders shell+pages into `dist/*.html` |
| `npm run preview` | Vite preview of `dist/` |
| `npm run check` | Full gate: lint + unit tests + build + SEO audit (same as CI) |
| `npm run lint` | Syntax-checks every JS/MJS file under `src/`, `scripts/`, `tests/` |
| `npm test` | Node test suite (`tests/*.test.mjs`) — data invariants + page manifest |
| `npm run seo` | SEO audit of the built output in `dist/` |
| `npm run seo:files` | Regenerates `public/sitemap.xml` + `public/robots.txt` only |
| `npm run icons` | Regenerates `src/icons.js` from `scripts/generate-icons.mjs` |
| `npm run test:browser` | Real-browser suite over CDP (needs Chrome/Chromium/Edge; set `CHROME_PATH` or `CDP_PORT`) |

CI (`.github/workflows/ci.yml`) runs `lint → test → build → seo` on every
push/PR; the real-browser job is informational until verified on a hosted
runner.

## Architecture

- **Pages**: `index/services/gallery/workflow/contact/faq.html` at the root
  are the Vite inputs. Their `<head>` sections (title, meta, canonical,
  OG/Twitter, JSON-LD) are hand-written per page — keep the canonical URL
  in sync with the manifest below (tests enforce it).
- **Page manifest**: `scripts/pages.mjs` is the single source of truth for
  the page list and site origin. Vite inputs, the prerender script, the
  SEO audit and the generated sitemap/robots all derive from it.
- **Prerender**: `scripts/prerender.mjs` injects the shell + page markup
  into `dist/*.html` at build time (crawlers/first paint get real content;
  `src/main.js` reuses it instead of re-rendering).
- **Header**: `src/shell.js` prerenders a complete **static nav fallback**
  (logo, links, WhatsApp CTA) so navigation works before — and even if —
  the React island (`src/header.jsx`, Astryx) fails to load. React replaces
  the fallback on mount.
- **Content data**: `src/data/site.js` holds services, gallery cases, FAQs,
  workflow steps, locations and contact details. Most copy edits happen
  there. **Opening hours** live in exactly one UI string (`SITE.hours`)
  plus `OPENING_DAYS` in `scripts/pages.mjs` for the JSON-LD heads —
  tests keep them aligned; change both together.
- **3D**: `src/three/scan-geometry.js` parses and normalizes the shared
  scan GLB once; `glass-arch.js` (hero) and `tooth-arch.js` (meet/workflow)
  render it with their own materials. Viewers expose `dispose()` and are
  torn down on `pagehide` (but not on bfcache freeze).
- **Intro**: `public/intro-gate.js` runs parser-blocking in `<head>` and
  hides `#app` before first paint on visits where the intro will play, so
  the hero never flashes before the brand overlay mounts (`src/intro.js`
  clears the gate the moment the overlay exists).
- **Scroll**: Lenis drives `#instruct-main-container` (not the window) —
  remember this for scroll-locking (lightbox) and IntersectionObservers.
- **Assets**: `public/sites/digital-dental-solution/` (images, fonts,
  videos, `models/upper-arch-scan.glb`) referenced via `img()`/`vid()`/
  `asset()` in `site.js`.

## Adding a page

1. Create `<name>.html` at the root (copy a head block, fix canonical).
2. Add the page module under `src/pages/` exporting `render()` (and
   optionally `init()`), register it in `src/main.js` `PAGE_LOADERS`.
3. Add one entry to `PAGES` in `scripts/pages.mjs`.
4. Run `npm run check` — tests will tell you if anything drifted.

## Deployment

- **Canonical origin**: `https://digital-dental-solution.vercel.app`
  (change it in `scripts/pages.mjs` + every HTML head canonical).
- **Vercel** is the primary host. `vercel.json` sets immutable caching for
  hashed `/assets/*`, long caching for `/sites/*`, and security headers
  including a Content-Security-Policy (frame-src allows the click-to-load
  Google Maps embeds on the contact page).
- The Freebuff worker (`worker/index.js`, `deploy.json`) serves the same
  `dist/` on another origin for previews; Vercel headers/CSP do **not**
  apply there, and canonical tags still point to the Vercel origin.
- Build: `npm run build` → output `dist/`. No environment variables needed.

## Notes

- The real-browser test (`scripts/real-browser-test.mjs`) expects a
  production build served at `http://127.0.0.1:4173` by default.
- `scripts/browser-bench.sh` needs the external `agent-browser` CLI and is
  not part of the standard workflow.
- Agent/skill tooling (`.agents/`, `.claude/`, `.opencode/`) is gitignored
  and not committed.

See `LICENSE` for usage terms.
