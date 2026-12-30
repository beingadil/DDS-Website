// ---------------------------------------------------------------------------
// Digital Dental Solution — all site content and links in one place.
// ---------------------------------------------------------------------------

export const SITE = {
  name: "Digital Dental Solution",
  shortName: "DDS",
  tagline: "Your digital dental lab",
  whatsappNumber: "923307124377",
  phoneDisplay: "+92 330 7124377",
  email: "umar.irshad1042@gmail.com",
  hours: "Monday–Saturday, Closed Sunday",
  googleBusinessProfile: "https://share.google/OvSAuPQbUCKii7fU6",
  locations: [
    {
      city: "Gujranwala",
      label: "Lab & production",
      address: "Street 1 Bukhari Road, Civil Lines, Gujranwala, 54000, Pakistan",
      note: "Aligner planning, CAD design and production.",
      mapLink: "https://maps.app.goo.gl/3zATBpvPVawbTNqG7",
      mapEmbed: "https://www.google.com/maps?q=Street+1+Bukhari+Road,+Civil+Lines,+Gujranwala,+54000,+Pakistan&output=embed",
      directions: "From the main Civil Lines road, turn onto Bukhari Road and follow it to Street 1. The lab is on the left side of the street.",
      parking: "Street parking is available outside the lab. Please park without blocking the gate or neighbouring driveways.",
    },
    {
      city: "Lahore",
      label: "Home intraoral scan",
      address: "4D Commercial Zone, Canal View Main Blvd, Canal View, Lahore, Pakistan",
      note: "Home and clinic visits by booking.",
      mapLink: "https://maps.app.goo.gl/G7f52uu9iYPRoEwVA",
      mapEmbed: "https://www.google.com/maps?q=4D+Commercial+Zone,+Canal+View+Main+Blvd,+Canal+View,+Lahore,+Pakistan&output=embed",
      directions: "The meeting point is the 4D Commercial Zone on Canal View Main Boulevard. We come to your home or clinic from here.",
      parking: "Parking is available in the commercial zone. We will meet you at the agreed spot on WhatsApp.",
    },
  ],
  socials: [
    { name: "Facebook", icon: "facebook", href: "https://www.facebook.com/p/Dental-Solutions-61554907406159/" },
    { name: "Instagram", icon: "instagram", href: "https://www.instagram.com/dental_solutionspk/" },
  ],
};

export const ASSET_BASE = "/sites/digital-dental-solution";
export const img = (path) => `${ASSET_BASE}/images/${path}`;
export const vid = (path) => `${ASSET_BASE}/videos/${path}`;
export const asset = (path) => `${ASSET_BASE}/${path}`;

export function waLink(message) {
  const base = `https://wa.me/${SITE.whatsappNumber}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}

export const WHATSAPP_DEFAULT_MESSAGE =
  "Hello Digital Dental Solution, I would like to ask about a digital dental case.";

/* ------------------------------ Navigation ------------------------------ */

export const NAV_LINKS = [
  { label: "Services", href: "/services.html", dropdown: true, icon: "squares-2x2" },
  { label: "Gallery", href: "/gallery.html", icon: "photo" },
  { label: "Workflow", href: "/workflow.html", icon: "arrow-path-rounded-square" },
  { label: "FAQ", href: "/faq.html", icon: "chat-bubble-left-right" },
  { label: "Contact", href: "/contact.html", icon: "chat-bubble-oval-left" },
];

export const CHIP_LABELS = {
  "3S": "3Shape",
  EX: "exocad",
  iT: "iTero",
  TR: "TRIOS",
  ME: "Medit",
  PS: "Primescan",
};

/* ------------------------------- Services -------------------------------- */

export const SERVICE_GROUPS = [
  { id: "all", label: "All services", subtitle: "Everything our digital dental lab does" },
  { id: "aligners", label: "Aligners", subtitle: "Clear aligner planning and in-house manufacturing" },
  { id: "restorative", label: "Restorative", subtitle: "Crowns, veneers, inlays and endo crowns" },
  { id: "planning", label: "Implant planning", subtitle: "Scan and CBCT based implant planning" },
  { id: "scan", label: "Home scan", subtitle: "Home-based intraoral scan in Lahore & Gujranwala" },
];

export const SERVICES = [
  {
    id: "clear-aligner-planning",
    name: "Clear Aligner Planning",
    short: "Treatment planning with staging, attachments and IPR, ready for your approval.",
    description:
      "Send the intraoral scan and your prescription. We plan the movement from the first tray to the final position, including attachments and IPR, then send the setup back for your approval within 12–24 hours.",
    icon: "sparkles",
    group: "aligners",
    chips: ["3S", "EX"],
    bullets: ["Digital staging from start to final position", "Attachment and IPR plan", "Refinements after review", "Plan approved before any tray is made"],
    image: "home/aligner-manufacturing.webp",
  },
  {
    id: "clear-aligner-manufacturing",
    name: "Clear Aligner Manufacturing",
    short: "From the approved setup to finished trays and retainers, made in-house.",
    description:
      "Once you approve the digital setup, we print the models, thermoform the clear aligner trays and finish them in our lab. Retainers and refinement trays are available on the same case.",
    icon: "cube",
    group: "aligners",
    chips: ["3S", "EX"],
    bullets: ["Trays made from the approved setup", "Refinement trays and retainers", "Case label with patient and tray number", "Shipped to your clinic"],
    image: "home/aligner-manufacturing.webp",
  },
  {
    id: "zirconia-crowns",
    name: "Zirconia Crowns",
    short: "Scan-based zirconia crowns with clean margins and contacts, ready for the mill.",
    description:
      "Full-contour zirconia crowns designed on exocad and 3Shape from your intraoral scan. Margins, contacts and occlusion are checked so the crown seats with less chair time.",
    icon: "cube",
    group: "restorative",
    chips: ["EX", "3S"],
    bullets: ["Anatomic or reduced occlusal design", "Margin and contact check", "Mill-ready STL and design report", "Single units, bridges and implant crowns"],
    image: "cad/crown-design.jpeg",
  },
  {
    id: "emax-crowns",
    name: "E-max Crowns",
    short: "Lithium disilicate crowns planned for natural translucency and a strong fit.",
    description:
      "E-max crowns for anterior and posterior cases, designed with the reduction and cement space your mill or pressing workflow needs.",
    icon: "sparkles",
    group: "restorative",
    chips: ["EX", "3S"],
    bullets: ["Anterior and posterior units", "Natural contour and shade space", "Mill or press-ready design", "Fast revisions"],
    image: "cad/anterior-bridge-design.jpeg",
  },
  {
    id: "lithium-disilicate",
    name: "Lithium Disilicate",
    short: "Crowns, veneers and onlays designed for lithium disilicate blocks.",
    description:
      "Design for E-max and other lithium disilicate materials. We plan the cut-back and connector sizes so the finished unit stays strong.",
    icon: "beaker",
    group: "restorative",
    chips: ["3S", "EX"],
    bullets: ["Crowns, veneers and onlays", "Connector size check for bridges", "Cut-back design for layering", "Mill-ready files"],
    image: "cad/bridge-design.jpeg",
  },
  {
    id: "veneers",
    name: "Veneers",
    short: "Thin veneers planned for a balanced smile line and a natural surface texture.",
    description:
      "Smile design and veneer planning from your scans and photos. We plan the shape and thickness, then send the approved design for production.",
    icon: "heart",
    group: "restorative",
    chips: ["3S", "EX"],
    bullets: ["Smile line and proportion check", "Minimal preparation planning", "Surface texture and anatomy", "Metal-free and porcelain options"],
    image: "cad/anterior-bridge-design.jpeg",
  },
  {
    id: "inlay-onlay",
    name: "Inlay / Onlay",
    short: "Conservative inlays and onlays with a precise, sealed fit.",
    description:
      "Digitally designed inlays and onlays that remove less tooth structure than a full crown. Each piece is checked for fit and contact before it goes to the mill.",
    icon: "squares-2x2",
    group: "restorative",
    chips: ["EX", "3S"],
    bullets: ["Conservative preparation", "Clean internal fit", "Occlusal and proximal contact check", "Single or multi-unit"],
    image: "cad/posterior-crown-design.jpeg",
  },
  {
    id: "endo-crowns",
    name: "Endo Crowns",
    short: "Endo crowns designed for a strong, sealed fit after root canal treatment.",
    description:
      "Digital endo crowns with a deep core and reduced wall thickness. We design the internal relief so the crown seats fully on the prepared tooth.",
    icon: "shield-check",
    group: "restorative",
    chips: ["EX", "3S"],
    bullets: ["Deep core and internal relief", "Margins placed on sound tooth", "Reduced wall thickness", "Mill-ready STL"],
    image: "cad/crown-design.jpeg",
  },
  {
    id: "scan-based-pfm",
    name: "Scan-based PFM Crowns",
    short: "PFM crowns designed from your intraoral scan, no impression needed.",
    description:
      "Porcelain-fused-to-metal crowns with a digitally designed coping and the same anatomy as a full-contour crown. Send the scan and shade; we send back the design ready for production.",
    icon: "cpu-chip",
    group: "restorative",
    chips: ["EX", "3S"],
    bullets: ["Scan-based coping design", "Even ceramic space", "Metal and zirconia-ceramic options", "Mill-ready files"],
    image: "cad/bridge-design.jpeg",
  },
  {
    id: "scan-based-zirconia",
    name: "Scan-based Zirconia Crowns",
    short: "Zirconia crowns designed directly from intraoral scans.",
    description:
      "The same full-contour zirconia workflow, built only from your digital scan and prescription. No physical model is needed unless you ask for a printed one.",
    icon: "bolt",
    group: "restorative",
    chips: ["EX", "3S"],
    bullets: ["Direct from scan to design", "Optional printed model", "Margin and occlusion check", "12–24 hour turnaround"],
    image: "cad/posterior-crown-design.jpeg",
  },
  {
    id: "implant-planning",
    name: "Implant Planning",
    short: "Implant position, angle and guide planning from CBCT and scans.",
    description:
      "We plan the implant position, angle and size from CBCT data and intraoral scans, and prepare the surgical guide design for your review before grinding or printing.",
    icon: "cog-6-tooth",
    group: "planning",
    chips: ["EX", "3S"],
    bullets: ["CBCT and scan alignment", "3D implant position and angle", "Surgical guide design", "Implant crown design after healing"],
    image: "cad/implant-crown-design.jpeg",
  },
  {
    id: "home-intraoral-scan",
    name: "Home Intraoral Scan",
    short: "We bring the intraoral scanner to your home or clinic in Lahore & Gujranwala.",
    description:
      "No scanner at your clinic? We visit your home or clinic with an intraoral scanner, capture the full arch digitally and send the files straight to the lab. For patients and clinics in Lahore and Gujranwala.",
    icon: "home-modern",
    group: "scan",
    chips: ["iT", "TR", "ME", "PS"],
    bullets: ["Visit at your home or clinic", "Full upper and lower arch scan", "Bite registration and photos", "Files shared with your dentist"],
    image: "about/lab-designer-exocad.jpeg",
  },
];

// Shown on each service card. Keep in line with the 12–24h CAD claim used site-wide.
export const SERVICE_TURNAROUND = {
  "clear-aligner-planning": "Setup in 12–24h",
  "clear-aligner-manufacturing": "Date confirmed on WhatsApp",
  "zirconia-crowns": "Design in 12–24h",
  "emax-crowns": "Design in 12–24h",
  "lithium-disilicate": "Design in 12–24h",
  veneers: "Design in 12–24h",
  "inlay-onlay": "Design in 12–24h",
  "endo-crowns": "Design in 12–24h",
  "scan-based-pfm": "Design in 12–24h",
  "scan-based-zirconia": "Design in 12–24h",
  "implant-planning": "Plan in 12–24h",
  "home-intraoral-scan": "Visit by booking",
};

export const MATERIAL_GUIDE = [
  {
    material: "Full-contour zirconia",
    bestFor: "Posterior crowns, bridges and implant crowns",
    focus: "Margins, contacts and occlusion for a strong, mill-ready unit",
    serviceId: "zirconia-crowns",
  },
  {
    material: "E-max / lithium disilicate",
    bestFor: "Anterior crowns, veneers and onlays",
    focus: "Natural contour, shade space and connector size",
    serviceId: "emax-crowns",
  },
  {
    material: "PFM",
    bestFor: "Crowns where a metal or zirconia core is preferred",
    focus: "Coping design with even ceramic space",
    serviceId: "scan-based-pfm",
  },
  {
    material: "Composite or ceramic",
    bestFor: "Inlays and onlays that save tooth structure",
    focus: "Internal fit and proximal contacts",
    serviceId: "inlay-onlay",
  },
  {
    material: "Clear thermoplastic",
    bestFor: "Aligner trays, refinements and retainers",
    focus: "Trays made only from the approved setup",
    serviceId: "clear-aligner-manufacturing",
  },
];

export const SUPPORTED_INPUTS = [
  {
    title: "Intraoral scanners",
    icon: "cube-transparent",
    items: ["iTero", "TRIOS", "Medit", "CEREC", "Primescan", "Any open STL export"],
  },
  {
    title: "Files we accept",
    icon: "document-text",
    items: ["STL and PLY scans", "Scanner share links", "CBCT / DICOM for implants", "Photos for smile design"],
  },
  {
    title: "Design platforms",
    icon: "cpu-chip",
    items: ["exocad", "3Shape", "OnyxCeph for aligner staging", "Mill and print-ready output"],
  },
];

/* ------------------------ Hero pills + card grid ------------------------ */

export const HERO_CATEGORIES = [
  { id: "featured", label: "Featured", subtitle: "Explore what Digital Dental Solution can do", icon: "squares-2x2" },
  { id: "aligners", label: "Aligners", subtitle: "Planning and manufacturing in one digital lab", icon: "sparkles" },
  { id: "restorative", label: "Restorative", subtitle: "Crowns, veneers and inlays designed for the mill", icon: "shield-check" },
  { id: "more", label: "More services", subtitle: "Everyday lab work, fully digital", icon: "plus" },
];

export const HERO_TEMPLATES = {
  featured: [
    {
      title: "Clear Aligners",
      description: "Plan, stage and manufacture clear aligners in one digital lab",
      image: "home/aligner-manufacturing.webp",
      chips: ["3S", "EX", "iT", "TR"],
    },
    {
      title: "Zirconia Crowns",
      description: "Scan-based zirconia with clean margins and contacts",
      image: "cad/crown-design.jpeg",
      chips: ["EX", "3S"],
    },
    {
      title: "Implant Planning",
      description: "Implant position, angle and guide design from CBCT and scans",
      image: "cad/implant-crown-design.jpeg",
      chips: ["EX", "3S"],
    },
    {
      title: "Home Intraoral Scan",
      description: "We scan at your home or clinic in Lahore & Gujranwala",
      image: "about/lab-designer-exocad.jpeg",
      chips: ["iT", "TR", "ME", "PS"],
    },
  ],
  aligners: [
    { title: "Aligner Planning", description: "Staging, attachments and IPR planned on 3Shape and exocad", icon: "sparkles", chips: ["3S", "EX"] },
    { title: "Aligner Manufacturing", description: "From approved setup to finished trays and retainers, made in-house", icon: "cube" },
    { title: "Implant Planning", description: "CBCT-based implant position and guide design", icon: "cog-6-tooth", chips: ["EX", "3S"] },
    { title: "Home Intraoral Scan", description: "Digital scans at your home or clinic in Lahore & Gujranwala", icon: "home-modern", chips: ["iT", "TR", "ME", "PS"] },
  ],
  restorative: [
    { title: "Zirconia Crowns", description: "Full-contour zirconia designed for the mill", icon: "cube", chips: ["EX", "3S"] },
    { title: "E-max Crowns", description: "Lithium disilicate crowns with natural translucency", icon: "sparkles", chips: ["EX", "3S"] },
    { title: "Veneers", description: "Thin veneers planned for a balanced smile line", icon: "heart", chips: ["3S", "EX"] },
    { title: "Inlay / Onlay", description: "Conservative inlays and onlays with a precise, sealed fit", icon: "squares-2x2", chips: ["EX", "3S"] },
  ],
  more: [
    { title: "Lithium Disilicate", description: "Crowns, veneers and onlays designed for lithium disilicate blocks", icon: "beaker", chips: ["3S", "EX"] },
    { title: "Endo Crowns", description: "Deep-core endo crowns designed for a strong, sealed fit", icon: "shield-check", chips: ["EX", "3S"] },
    { title: "Scan-based PFM", description: "PFM crowns designed from your intraoral scan", icon: "cpu-chip", chips: ["EX", "3S"] },
    { title: "Scan-based Zirconia", description: "Zirconia crowns designed directly from scans", icon: "bolt", chips: ["EX", "3S"] },
  ],
};

/* -------------------- "From scan to smile" scroll steps -------------------- */

export const MEET_STEPS = [
  {
    id: "scan",
    icon: "cube-transparent",
    label: "Scan",
    title: ["Send the scan,", "from anywhere"],
    description:
      "Export from any intraoral scanner — iTero, TRIOS, Medit, CEREC, Primescan or open STL — and send it on WhatsApp with your prescription. In Lahore and Gujranwala we can also visit your clinic or home and scan the case for you.",
  },
  {
    id: "design",
    icon: "paint-brush",
    label: "Design",
    title: ["We plan and", "design it"],
    description:
      "Aligner staging or restorative CAD in exocad and 3Shape. Our technicians design margins, contacts and occlusion, then send the case back for your approval within 12–24 hours.",
  },
  {
    id: "deliver",
    icon: "truck",
    label: "Deliver",
    title: ["Approve, then", "we produce"],
    description:
      "Download mill-ready files for your lab, or let us manufacture the clear aligners in-house and ship them to your clinic. No online payment: you confirm every case on WhatsApp first.",
  },
];

/* -------------------- "Every case, one digital lab" cards -------------------- */

export const USE_CASES = [
  {
    id: "aligners",
    icon: "sparkles",
    label: "Aligners",
    prompt:
      "Plan this clear aligner case: staging, attachments and IPR. Send the digital setup back for my approval before we make the trays.",
    video: "aligners.mp4",
    image: "home/aligner-manufacturing.webp",
  },
  {
    id: "crowns",
    icon: "shield-check",
    label: "Crown & Bridge",
    prompt:
      "Design a scan-based zirconia crown on tooth 46 with clean margins and contacts, and send the mill-ready STL with the design report.",
    video: "crown-bridge.mp4",
    image: "cad/crown-design.jpeg",
  },
  {
    id: "implants",
    icon: "cog-6-tooth",
    label: "Implant Planning",
    prompt:
      "Plan the implant position, angle and size from this CBCT and scan. Prepare a surgical guide design for my review.",
    video: "implant-planning.mp4",
    image: "cad/implant-crown-design.jpeg",
  },
  {
    id: "homescan",
    icon: "home-modern",
    label: "Home Intraoral Scan",
    prompt:
      "Book a home intraoral scan in Lahore or Gujranwala. I will send my location on WhatsApp and pick a time slot.",
    video: "home-scan.mp4",
    image: "about/lab-designer-exocad.jpeg",
  },
];

/* ------------------------------- Gallery ---------------------------------- */

export const GALLERY_FILTERS = [
  { id: "all", label: "All cases" },
  { id: "crowns", label: "Crowns" },
  { id: "bridges", label: "Bridges" },
  { id: "implants", label: "Implants" },
  { id: "dentures", label: "Dentures & splints" },
  { id: "aligners", label: "Aligner cases" },
];

export const GALLERY_CASES = [
  { title: "Anterior Crown Design", tag: "crowns", tagLabel: "Crowns", image: "cad/crown-design.jpeg", note: "Scan-based zirconia crown with natural incisal anatomy." },
  { title: "Posterior Crown Design", tag: "crowns", tagLabel: "Crowns", image: "cad/posterior-crown-design.jpeg", note: "Molar crown with checked contacts and occlusion." },
  { title: "Anterior Bridge Design", tag: "bridges", tagLabel: "Bridges", image: "cad/anterior-bridge-design.jpeg", note: "Three-unit anterior bridge with balanced proportions." },
  { title: "Bridge Design", tag: "bridges", tagLabel: "Bridges", image: "cad/bridge-design.jpeg", note: "Multi-unit bridge designed for the mill." },
  { title: "Implant Crown Design", tag: "implants", tagLabel: "Implants", image: "cad/implant-crown-design.jpeg", note: "Screw-retained implant crown on a digital model." },
  { title: "All-on-6 Full-Arch Design", tag: "implants", tagLabel: "Implants", image: "cad/all-on-6-design.jpeg", note: "Full-arch implant bridge planned for a stable bite." },
  { title: "Full Denture Design", tag: "dentures", tagLabel: "Dentures & splints", image: "cad/full-denture-design.jpeg", note: "Digital complete denture set-up." },
  { title: "Complete Denture Design", tag: "dentures", tagLabel: "Dentures & splints", image: "cad/complete-denture-design.jpeg", note: "Upper and lower complete denture design." },
  { title: "Partial Framework Design", tag: "dentures", tagLabel: "Dentures & splints", image: "cad/partial-framework-design.jpeg", note: "Removable partial framework design." },
  { title: "Occlusal Splint Design", tag: "dentures", tagLabel: "Dentures & splints", image: "cad/splint-design.jpeg", note: "Occlusal splint designed for a night guard case." },
  { title: "Crossbite — Initial", tag: "aligners", tagLabel: "Aligner cases", image: "cad/crossbite-initial.webp", note: "Starting position before aligner treatment." },
  { title: "Crossbite — Final", tag: "aligners", tagLabel: "Aligner cases", image: "cad/crossbite-final.webp", note: "Final position after the approved aligner setup." },
];

export const HOME_GALLERY_IDS = [0, 2, 4, 7, 9, 11];

/* --------------------------- Before & after cases --------------------------- */
export const BEFORE_AFTER_FILTERS = [
  { id: "all", label: "All cases" },
  { id: "veneers", label: "Veneers" },
  { id: "crowns", label: "Crowns" },
  { id: "aligners", label: "Aligners" },
];

export const BEFORE_AFTER_CASES = [
  {
    id: "veneers",
    title: "Veneers — smile makeover",
    tag: "veneers",
    tagLabel: "Veneers",
    before: "gallery/veneers-before.jpg",
    after: "gallery/veneers-after.jpg",
    note: "Worn and discoloured front teeth before and after ceramic veneers.",
    credit: "Photo: Yvul, CC BY-SA 4.0, via Wikimedia Commons",
    source: "https://commons.wikimedia.org/wiki/File:Faccette_estetiche_confronto_prima_e_dopo.jpg",
  },
  {
    id: "crowns",
    title: "CAD-CAM crown",
    tag: "crowns",
    tagLabel: "Crowns",
    before: "gallery/crown-before.jpg",
    after: "gallery/crown-after.jpg",
    note: "Prepared tooth before treatment and the final CAD-CAM crown in the mouth.",
    credit: "Photo: AmirAttallah, CC BY-SA 4.0, via Wikimedia Commons",
    source: "https://commons.wikimedia.org/wiki/File:CAD-CAM_Crown_Preparation_and_Final_Result.jpg",
  },
  {
    id: "aligners",
    title: "Orthodontic aligner case",
    tag: "aligners",
    tagLabel: "Aligners",
    before: "gallery/ortho-before.jpg",
    after: "gallery/ortho-after.jpg",
    note: "Crowded and spaced teeth before treatment and the aligned result after.",
    credit: "Photo: Jeffrey Dorfman, CC BY-SA 3.0, via Wikimedia Commons",
    source: "https://commons.wikimedia.org/wiki/File:Before_and_After_Photos_following_Orthodontic_Treatment_-_Teeth_Braces.jpg",
  },
];

/* ------------------------------- Why us ----------------------------------- */

export const STATS = [
  { value: "12–24h", label: "CAD turnaround" },
  { value: "~95%", label: "First-pass approval" },
  { value: "2018", label: "Established" },
  { value: "3", label: "Core CAD platforms" },
];

export const WHY_CARDS = [
  {
    title: "CAD built for the mill",
    text: "Every restoration is designed with margins, contacts and nesting in mind — ready for milling or printing.",
    icon: "cube",
  },
  {
    title: "Aligner plan + manufacture",
    text: "We do not stop at staging files. We plan and manufacture clear aligners for your patients in-house.",
    icon: "sparkles",
  },
  {
    title: "12–24 hour CAD turnaround",
    text: "Most CAD and planning cases return fast so your chair time and lab schedule stay protected.",
    icon: "clock",
  },
  {
    title: "exocad · 3Shape · OnyxCeph",
    text: "Specialist technicians working on the platforms your clinic and lab already use.",
    icon: "cpu-chip",
  },
  {
    title: "~95% first-pass approval",
    text: "Fewer redesign loops — cleaner CAD, clearer communication and smoother production.",
    icon: "check-badge",
  },
  {
    title: "Built for clinics and labs",
    text: "Whether you need design-only outsourcing or finished aligners, we fit your digital workflow.",
    icon: "building-office",
  },
];

/* ------------------------------- Workflow --------------------------------- */

export const WORKFLOW_STEPS = [
  {
    n: "01",
    title: "Case intake",
    icon: "chat-bubble-oval-left",
    text: "Send the scans, prescription and case notes on WhatsApp. Tell us the service and the shade or setup you need.",
    points: ["Message us on WhatsApp", "Attach STL, PLY or scans", "Add your prescription"],
  },
  {
    n: "02",
    title: "Scans & record review",
    icon: "magnifying-glass",
    text: "We check the scan quality, bite and case records before design starts. If anything is missing, we tell you in hours, not days.",
    points: ["Scan quality check", "Bite and records check", "Clear list of any missing items"],
  },
  {
    n: "03",
    title: "CAD design / treatment planning",
    icon: "paint-brush",
    text: "Our technicians design the aligner staging or restorative CAD on exocad and 3Shape, then send it back for your approval.",
    points: ["Aligner staging and IPR", "Crown, bridge and veneer CAD", "Implant position and guide design"],
  },
  {
    n: "04",
    title: "Production files or manufacturing",
    icon: "cube",
    text: "After you approve, download mill or print-ready files — or we produce the clear aligners and ship them to your clinic.",
    points: ["Mill-ready STL and design report", "In-house aligner production", "Shipping to your clinic"],
  },
];

export const WORKFLOW_CHECKLIST = [
  "Upper and lower arch scans (STL, PLY or scanner link)",
  "Bite registration in centric occlusion",
  "Prescription: service, teeth, shade and material",
  "Photos for veneer and smile design cases",
  "CBCT / DICOM files for implant planning",
  "Your clinic name and patient ID on the case",
];

/* --------------------------------- FAQs ----------------------------------- */

export const FAQS = [
  {
    q: "How do I send a case?",
    a: "Message us on WhatsApp with your scans and prescription. We reply within hours and confirm the price and delivery time on WhatsApp before we start.",
  },
  {
    q: "Do I need a 3D scanner?",
    a: "No. You can send scans from any intraoral scanner. If you do not have a scanner, we can visit your home or clinic in Lahore or Gujranwala and scan the case for you.",
  },
  {
    q: "How fast is a CAD design returned?",
    a: "Most CAD and aligner planning cases are sent back for approval within 12–24 hours after we receive a complete case.",
  },
  {
    q: "How do I pay?",
    a: "There is no online payment on this website. We confirm the price on WhatsApp, and you pay the lab directly by the method we agree on WhatsApp.",
  },
  {
    q: "Can I request changes to a design?",
    a: "Yes. Revisions are included until you approve the design. Tell us what to change on WhatsApp and we update the case.",
  },
  {
    q: "Do you make the aligners in-house?",
    a: "Yes. After you approve the digital setup, we manufacture the clear aligner trays and retainers in our lab and ship them to your clinic.",
  },
];

export const FAQ_SECTIONS = [
  {
    id: "turnaround",
    label: "Turnaround",
    intro: "How fast we return designs and finish cases.",
    items: [
      {
        q: "How fast is a CAD design returned?",
        a: "Most CAD and aligner planning cases are sent back for approval within 12–24 hours after we receive a complete case. Large or complex cases can take a little longer.",
      },
      {
        q: "When does the 12–24 hour clock start?",
        a: "The clock starts when we have your scans, bite, prescription and any photos or CBCT files we need. If something is missing, we tell you on WhatsApp the same day.",
      },
      {
        q: "How long does aligner manufacturing take?",
        a: "Aligner production starts after you approve the digital setup. The exact time depends on the number of trays. We confirm the delivery date on WhatsApp before production starts.",
      },
      {
        q: "Can you rush a case?",
        a: "Tell us your deadline on WhatsApp when you send the case. We will confirm if we can meet it before we start.",
      },
    ],
  },
  {
    id: "shipping",
    label: "Shipping",
    intro: "How finished cases and files reach you.",
    items: [
      {
        q: "How are finished aligners shipped?",
        a: "Finished trays and retainers are packed in labelled boxes and sent to your clinic by courier. Each box shows the patient name and tray number.",
      },
      {
        q: "Do you ship outside Pakistan?",
        a: "Yes. We can arrange international shipping for finished cases. Send your clinic address on WhatsApp and we will confirm the shipping details before we start.",
      },
      {
        q: "How do I get my CAD files?",
        a: "After you approve the design, we send the mill-ready STL and the design report on WhatsApp or by email. Large files can be shared by a download link.",
      },
      {
        q: "Can I collect a case from the lab?",
        a: "Yes. You can collect from our Gujranwala lab by appointment. Tell us on WhatsApp before you come so the case is ready.",
      },
    ],
  },
  {
    id: "revisions",
    label: "Revisions",
    intro: "What happens if the design needs a change.",
    items: [
      {
        q: "Are revisions included?",
        a: "Yes. Revisions are included until you approve the design. Tell us what to change on WhatsApp and we update the case.",
      },
      {
        q: "How do I request a revision?",
        a: "Send the case name, the tooth numbers and a short note or marked screenshot on WhatsApp. We reply with the updated design for your approval.",
      },
      {
        q: "When does production start?",
        a: "Production starts only after you approve the final design. We do not mill or print a case before approval.",
      },
      {
        q: "What if a finished case does not fit?",
        a: "Contact us on WhatsApp with photos and the case details. We check the design, scan and production records and tell you the next step.",
      },
    ],
  },
  {
    id: "materials",
    label: "Materials",
    intro: "Materials we design for and how we choose them.",
    items: [
      {
        q: "Which crown materials do you design for?",
        a: "We design for full-contour zirconia, E-max and other lithium disilicate, PFM, and composite or ceramic inlays and onlays. Tell us the material on your prescription.",
      },
      {
        q: "What are clear aligners made from?",
        a: "Clear aligner trays are made from medical-grade clear thermoplastic sheets. We confirm the sheet type on WhatsApp if your case needs a specific brand or thickness.",
      },
      {
        q: "Can you design for my mill or printer?",
        a: "Yes. We design mill-ready STL files and can prepare files for your printer. Tell us your system and nesting needs when you send the case.",
      },
      {
        q: "Do you design implant crowns and guides?",
        a: "Yes. We plan implant position and angle from CBCT and scans, design surgical guides, and design implant crowns after healing.",
      },
    ],
  },
];
