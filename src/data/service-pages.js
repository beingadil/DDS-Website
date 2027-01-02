// Media and shared blocks for the /service/<id>.html pages.
// Every photo here is one of our own lab photos in
// public/sites/digital-dental-solution/images; every key here must exist under
// public/sites/digital-dental-solution/images.

export const SERVICE_PAGE_MEDIA = {
  "clear-aligner-planning": {
    hero: "service/clear-aligner-planning.jpg",
    alt: "Technician planning clear aligner tooth movement on a monitor in the lab",
  },
  "clear-aligner-manufacturing": {
    hero: "service/clear-aligner-manufacturing.jpg",
    alt: "Gloved technician checking a printed dental model and clear aligner trays in the lab",
  },
  "zirconia-crowns": {
    hero: "service/zirconia-crowns.jpg",
    alt: "Zirconia crowns on a dental arch model with a milling machine behind",
  },
  "emax-crowns": {
    hero: "service/emax-crowns.jpg",
    alt: "Gloved technician checking a glass-ceramic crown in the lab",
  },
  "lithium-disilicate": {
    hero: "service/lithium-disilicate.jpg",
    alt: "Ceramic crowns on an arch model with a glazing oven in the background",
  },
  veneers: {
    hero: "service/veneers.jpg",
    alt: "Veneers on a tray beside a dental model held by a technician",
  },
  "inlay-onlay": {
    hero: "service/inlay-onlay.jpg",
    alt: "Dental model with ceramic inlays and onlays beside a desktop scanner",
  },
  "endo-crowns": {
    hero: "service/endo-crowns.jpg",
    alt: "Technician designing an endocrown on a 3D molar model",
  },
  "scan-based-pfm": {
    hero: "service/scan-based-pfm.jpg",
    alt: "Porcelain-fused-to-metal crown on a model with a ceramic brush",
  },
  "scan-based-zirconia": {
    hero: "service/scan-based-zirconia.jpg",
    alt: "Gloved technician staining a zirconia crown beside a CAD screen",
  },
  "implant-planning": {
    hero: "service/implant-planning.jpg",
    alt: "Technician reviewing a jaw scan and implant plan on a monitor",
  },
  "home-intraoral-scan": {
    hero: "service/home-intraoral-scan.jpg",
    alt: "Gloved hands holding an intraoral scanner with a 3D tooth scan on screen",
  },
};

// Our lab photos (bright, real hands-on work) used in the "Key points" block.
const POINT = {
  aligners: {
    img: "lab/aligner-trays.jpg",
    alt: "Blue-gloved hands holding clear aligner trays over printed dental models",
  },
  crown: {
    img: "lab/crown-check.jpg",
    alt: "Gloved hands placing a ceramic crown on a dental model with tweezers",
  },
  mill: {
    img: "lab/milling-unit.jpg",
    alt: "Gloved technician lifting a freshly milled crown from the milling machine tray",
  },
  screen: {
    img: "lab/cad-station.jpg",
    alt: "Technician reviewing a 3D arch scan on a monitor in the lab",
  },
};

// Each service page shows our own lab photo in the "Key points" block, so the
// photo is never the same one as the hero above it.
export const SERVICE_POINT = {
  "clear-aligner-planning": POINT.aligners,
  "clear-aligner-manufacturing": POINT.aligners,
  "zirconia-crowns": POINT.mill,
  "emax-crowns": POINT.crown,
  "lithium-disilicate": POINT.crown,
  veneers: POINT.crown,
  "inlay-onlay": POINT.mill,
  "endo-crowns": POINT.mill,
  "scan-based-pfm": POINT.crown,
  "scan-based-zirconia": POINT.mill,
  "implant-planning": POINT.screen,
  "home-intraoral-scan": POINT.screen,
};

// Gallery marquee: our lab photos first, then the service hero photos. Each
// service page leaves out its own hero and its Key points photo.
export const SERVICE_GALLERY = [
  POINT.aligners,
  POINT.crown,
  POINT.mill,
  POINT.screen,
  ...Object.values(SERVICE_PAGE_MEDIA).map((m) => ({ img: m.hero, alt: m.alt })),
];

export const SERVICE_SOLUTIONS_BG = {
  img: "stock/lab-cad-technician.jpg",
  alt: "",
};

export const SERVICE_CTA_BG = {
  img: "home/lab-technician-at-work.jpg",
  alt: "",
};

export const SERVICE_PROCESS_SHARED =
  "Send the scans, bite and prescription on WhatsApp. We check the case, design it in exocad or 3Shape, and send it back for your approval within 12–24 hours. Nothing goes into production before you approve.";

export const SERVICE_PROCESS_SCAN =
  "Book a visit on WhatsApp. We bring an intraoral scanner to your home or clinic in Lahore or Gujranwala, capture both arches, and send the files to your dentist and to the lab.";
