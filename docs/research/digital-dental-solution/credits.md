# Digital Dental Solution — third-party assets and credits

Date: 2026-12-28.

## 3D model (hero)

- `public/sites/digital-dental-solution/models/hero-molar.glb`
- Source: "mandibular_first_molar.glb" from the `sameralseedbth-Dental/dental-3d-models`
  repository (jsDelivr), originally published on Sketchfab.
- Credit: **3D model © University of Dundee, School of Dentistry — CC BY (Creative Commons Attribution)**.
- Licence: CC BY. Commercial use is allowed with credit. (The credit line was removed from the footer in the Dec 2026 rebuild, because the home page no longer shows the 3D viewer. Keep this credit if the model is used again.)
- Changes: material replaced with a clearcoat enamel material; mesh re-centred and scaled in code.
- Note: models from other websites (Halo Dental, Keikku, M2 Clinic, Sky Clinics and others) are
  their own property. They were used as design references only; no asset was copied from them.

Other files in `models/` (`upper-teeth-arch.glb`, `lower-teeth-arch.glb`, `upper-arch-scan.glb`)
are not used by the hero.

## Stock photos and film (home rebuild, Dec 2026)

All files are stored locally in `public/sites/digital-dental-solution/images/stock/`
(no hotlinks). Generic lab shots only — they are never shown as a case from our lab.

| File | Shows | Source | Author / licence |
|---|---|---|---|
| `stock/lab-team.jpg` | Dental lab team working at CAD workstations | https://www.flickr.com/photos/161389331@N04/46520575082 | Formlabs Inc. — CC BY 2.0 |
| `stock/lab-print-farm.jpg` | Technician taking printed dental models from a 3D printer | https://www.flickr.com/photos/161389331@N04/32699020738 | Formlabs Inc. — CC BY 2.0 |
| `stock/printer-models.jpg` | 3D printer beside printed crown and bridge models | https://www.flickr.com/photos/161389331@N04/31631769697 | Formlabs Inc. — CC BY 2.0 |
| `stock/lab-models.jpg` | Technician holding 3D printed dental models | https://www.flickr.com/photos/161389331@N04/46520572612 | Formlabs Inc. — CC BY 2.0 |
| `stock/lab-cad-technician.jpg` | Technician checking a digital dental arch on a CAD workstation | https://www.flickr.com/photos/161389331@N04/45873578174 | Formlabs Inc. — CC BY 2.0 |
| `stock/dental-implants.jpg` | Dental implant models | https://commons.wikimedia.org/wiki/File:Dental_implants.jpg | Tiia Monto — CC BY 4.0 |
| `stock/sla-printer-photon.jpg` | Anycubic Photon P1 MAX SLA resin 3D printer in the lab | Frame cut from the lab's own "Photon P1 MAX" video (6.0 s) | Lab's own footage |
| `stock/quality-check-glazing.jpg` | Crown being glazed and checked after milling | Frame cut from the lab's own "Crown Milling and Glazing" video (12.5 s) | Lab's own footage |
| `stock/milling-frame.jpg` | CNC mill cutting a zirconia disc | (existing stock, real milling frame) | (see prior credits) |

Film frames cut from the lab's own videos: `images/home/hero-mill-poster.jpg` (from `videos/milling.mp4`, frame at 0.5 s), `images/stock/sla-printer-photon.jpg` (from the Photon P1 MAX video, frame at 6.0 s) and `images/stock/quality-check-glazing.jpg` (from the "Crown Milling and Glazing" video, frame at 12.5 s).

## New home service and tools photos (Dec 2026)

Downloaded from the free-licence sources below, stored locally (no hotlinks).

| File | Shows | Source | Author / licence |
|---|---|---|---|
| `svc/aligners-1.jpg` | Hands holding clear dental aligners | https://www.pexels.com/photo/invisalign-28407749/ | lauravillela — Pexels License |
| `svc/aligners-2.jpg` | Gloved hands holding a clear aligner tray | https://www.pexels.com/photo/a-clear-retainer-on-a-person-s-hands-wearing-gloves-10896051/ | Victor Castardo — Pexels License |
| `svc/crowns-1.jpg` | Gloved hands holding a printed crown and bridge | https://www.flickr.com/photos/161389331@N04/46520569922 | Formlabs Inc. — CC BY 2.0 |
| `svc/crowns-2.jpg` | Dental veneers on a dark reflective surface | https://www.pexels.com/photo/close-up-of-dental-veneers-on-reflective-surface-33748047/ | Tarik Bayram — Pexels License |
| `svc/implant-1.jpg` | Dental surgical guide held in a gloved hand | https://www.pexels.com/photo/dental-surgical-guide-in-sterile-environment-37301641/ | Kris tina — Pexels License |
| `svc/implant-2.jpg` | Dental implant model with a crown on a model | https://www.pexels.com/photo/dental-implants-with-screw-on-table-in-clinic-4687905/ | Jonathan Borba — Pexels License |
| `svc/scan-1.jpg` | Dentist showing a digital teeth scan on a computer screen | https://www.pexels.com/photo/dentist-sitting-by-desk-and-showing-teeth-on-screen-6812508/ | Pavel Danilyuk — Pexels License |
| `svc/scan-2.jpg` | Dental scan shown on a tablet | https://www.pexels.com/photo/person-holding-black-ipad-with-white-case-5355731/ | Tima Miroshnichenko — Pexels License |
| `tech/aligner-planning.jpg` | 3D printed dental models on a reflective surface | https://www.pexels.com/photo/33800640/ | Tarik Bayram — Pexels License |
| `tech/implant-planning.jpg` | Dental implant model and surgical guide in a gloved hand | https://www.pexels.com/photo/dental-implant-model-held-by-gloved-hand-38658585/ | Kris tina — Pexels License |
| `tech/quality-check.jpg` | Lab technician refining a 3D printed dental model | https://www.pexels.com/photo/3d-printed-dental-model-in-laboratory-setting-30874064/ | Dr. Dexter Mattox — Pexels License |

## Home videos (Dec 2026)

- Hero film: `videos/milling.mp4` — cut from the lab's own "Crown Milling and Glazing" footage (CEREC milling machine, 3.0–16.0 s, 13.0 s loop, 720×1280, audio stripped); graded to black and white in CSS, poster `images/home/hero-mill-poster.jpg` (frame at 0.5 s).
- Statement banner: `videos/milling.mp4` as well; the old `crown-bridge.mp4` (filament FDM printer) is no longer used because the lab prints on SLA resin printers.
- Header: the original glass pill header (React island `src/header.jsx` + `src/astryx-themes.js` + `src/style.css` / `src/liquid-glass.css` rules), restored to match the live site meetdds.com. Only dark-tone readability rules and the footer social icon buttons (`/icons/whatsapp.svg`, `instagram.svg`, `facebook.svg`) sit in `src/home/base.css`.
- Footer socials now show the original brand icons for WhatsApp, Instagram and Facebook.
- `aligners.mp4`, `implant-planning.mp4`, `home-scan.mp4` are not used on the rebuilt home page.

## Fonts (self-hosted in `public/sites/digital-dental-solution/fonts/`)

- **Instrument Serif** (regular + italic) — SIL Open Font License 1.1. Source: Google Fonts.
  Files: `instrument-serif-400.woff2`, `instrument-serif-italic-400.woff2`.
- **Inter Tight** (variable, 100–900) — SIL Open Font License 1.1. Source: Google Fonts.
  File: `inter-tight-variable.woff2`.
- **SF Mono** — already in the project (labels only).
- Old files (`ivypresto-headline-*.woff2`, `satoshi.woff2`) are kept on disk but are no longer
  referenced by the design tokens.
