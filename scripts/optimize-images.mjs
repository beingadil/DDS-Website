// Build-time responsive images (sharp):
// For every JPG/WebP under public/sites/digital-dental-solution/images it
// creates AVIF + WebP files at a few widths under images/opt/, plus a tiny
// blur placeholder (LQIP). File names carry a content hash, so a replaced
// image gets a new URL and can be cached for a year as immutable.
//
// The result is written to one manifest per page under src/data/, so a page
// only bundles data for the images it actually shows:
//   image-manifest.home.json, image-manifest.gallery.json,
//   image-manifest.services.json.
//
// Runs before `vite build` and `vite dev`. Variants with the same source hash
// are reused; stale variant files (old hashes) are removed.
import sharp from "sharp";
import { createHash } from "node:crypto";
import { mkdir, readdir, readFile, rmdir, stat, unlink, writeFile } from "node:fs/promises";
import { dirname, join, relative, resolve, sep } from "node:path";
import { BEFORE_AFTER_CASES, GALLERY_CASES, SERVICES } from "../src/data/site.js";
import { SERVICE_GALLERY, SERVICE_PAGE_MEDIA } from "../src/data/service-pages.js";

const ROOT = process.cwd();
const ASSET_BASE = "/sites/digital-dental-solution";
const IMAGES_DIR = resolve(ROOT, "public/sites/digital-dental-solution/images");
const OPT_DIR = join(IMAGES_DIR, "opt");
const DATA_DIR = resolve(ROOT, "src/data");

// Widths the browser can choose from. The original width is always added.
const WIDTHS = [480, 800, 1200, 1600, 2000];
const AVIF = { quality: 52, effort: 4 };
const WEBP = { quality: 78, effort: 4 };
const SOURCE_RE = /\.(jpe?g|webp)$/i;
const SKIP_DIRS = new Set(["opt", "brand"]);
// Part of the hash input, so changing a quality or width makes new file names.
const PIPELINE = `w${WIDTHS.join("-")}-avif${AVIF.quality}/${AVIF.effort}-webp${WEBP.quality}/${WEBP.effort}-v1`;

const HOME_TECH_IMAGES = [
  "home/why-clinics-choose-us.webp",
  "lab/cad-quality-check.webp",
  "tech/aligner-planning.jpg",
  "tech/implant-planning.jpg",
  "lab/sla-printing.jpg",
  "tech/quality-check.jpg",
];
const HOME_SVC_IMAGES = [
  "svc/aligners-1.jpg",
  "svc/aligners-2.jpg",
  "svc/crowns-1.jpg",
  "svc/crowns-2.jpg",
  "svc/implant-1.jpg",
  "svc/implant-2.jpg",
  "svc/scan-1.jpg",
  "svc/scan-2.jpg",
  "svc/home-scan-dentist.jpg",
];
const GALLERY_IMAGES = GALLERY_CASES.map((c) => c.image);
const HOME_SERVICE_IMAGES = SERVICES.map((s) => s.image);
const SERVICE_HERO_IMAGES = Object.values(SERVICE_PAGE_MEDIA).map((m) => m.hero);
const SERVICE_GALLERY_IMAGES = SERVICE_GALLERY.map((g) => g.img);
const WORKFLOW_IMAGES = [
  "scroll/scene-scan.jpg",
  "scroll/scene-design.jpg",
  "scroll/scene-print.jpg",
  "scroll/scene-finish.jpg",
  "scroll/scene-deliver.jpg",
];

const PAGE_MANIFESTS = {
  home: {
    file: join(DATA_DIR, "image-manifest.home.json"),
    keys: [
      "av/banner-cad.jpg",
      "about/founder-umar-irshad.jpg",
      "home/hero-mill-poster.jpg",
      "home/lab-flythrough-poster.jpg",
      "stock/sla-printer-clean.jpg",
      ...HOME_TECH_IMAGES,
      ...HOME_SVC_IMAGES,
      ...HOME_SERVICE_IMAGES,
      ...GALLERY_IMAGES,
    ],
  },
  gallery: {
    file: join(DATA_DIR, "image-manifest.gallery.json"),
    keys: [...GALLERY_IMAGES, "lab/crown-check.jpg"],
  },
  workflow: {
    file: join(DATA_DIR, "image-manifest.workflow.json"),
    keys: [...WORKFLOW_IMAGES, "lab/milling-unit.jpg"],
  },
  faq: {
    file: join(DATA_DIR, "image-manifest.faq.json"),
    keys: ["lab/aligner-trays.jpg"],
  },
  contact: {
    file: join(DATA_DIR, "image-manifest.contact.json"),
    keys: ["service/implant-planning.jpg"],
  },
  services: {
    file: join(DATA_DIR, "image-manifest.services.json"),
    keys: [
      "lab/aligners-planning.jpg",
      "lab/crowns-arch.jpg",
      "lab/implant-planning.jpg",
      "lab/quality-check.jpg",
      "svc/home-scan-dentist.jpg",
    ],
  },
  service: {
    file: join(DATA_DIR, "image-manifest.service.json"),
    keys: [...new Set([...SERVICE_HERO_IMAGES, ...SERVICE_GALLERY_IMAGES])],
  },
};

async function walk(dir) {
  const out = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, entry.name);
    if (entry.isDirectory()) {
      if (!SKIP_DIRS.has(entry.name)) out.push(...(await walk(p)));
    } else if (SOURCE_RE.test(entry.name)) out.push(p);
  }
  return out;
}

function widthsFor(w) {
  const list = WIDTHS.filter((x) => x < w);
  list.push(w);
  return [...new Set(list)];
}

function contentHash(buf) {
  return createHash("sha256").update(buf).update(PIPELINE).digest("hex").slice(0, 8);
}

async function exists(dest) {
  try {
    return (await stat(dest)).size > 0;
  } catch {
    return false;
  }
}

async function encode(buf, dest, make) {
  if (await exists(dest)) return false;
  await mkdir(dirname(dest), { recursive: true });
  await make(sharp(buf).rotate()).toFile(dest);
  return true;
}

async function lqip(buf) {
  const out = await sharp(buf).rotate().resize({ width: 24 }).webp({ quality: 32 }).toBuffer();
  return `data:image/webp;base64,${out.toString("base64")}`;
}

async function pool(items, limit, fn) {
  const queue = [...items];
  const workers = Array.from({ length: Math.min(limit, queue.length) }, async () => {
    while (queue.length) await fn(queue.shift());
  });
  await Promise.all(workers);
}

async function prune(dir, keep) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, entry.name);
    if (entry.isDirectory()) {
      await prune(p, keep);
      if ((await readdir(p)).length === 0) await rmdir(p);
    } else if (!keep.has(p)) {
      await unlink(p);
    }
  }
}

const files = (await walk(IMAGES_DIR)).sort();
await mkdir(OPT_DIR, { recursive: true });

const manifest = {};
const keep = new Set();
let encoded = 0;
let bytesBefore = 0;
let bytesAfter = 0;

await pool(files, 4, async (src) => {
  const rel = relative(IMAGES_DIR, src).split(sep).join("/");
  const buf = await readFile(src);
  const meta = await sharp(buf).metadata();
  const w = meta.width;
  const h = meta.height;
  const base = rel.replace(SOURCE_RE, "");
  const hash = contentHash(buf);
  const widths = widthsFor(w);
  const avif = [];
  const webp = [];

  for (const width of widths) {
    const tag = `${base}-${width}.${hash}`;
    const avifRel = `opt/${tag}.avif`;
    const webpRel = `opt/${tag}.webp`;
    const avifDest = join(IMAGES_DIR, avifRel);
    const webpDest = join(IMAGES_DIR, webpRel);
    try {
      if (
        await encode(buf, avifDest, (s) =>
          s.resize({ width, withoutEnlargement: true }).avif(AVIF),
        )
      ) {
        encoded += 1;
      }
      if (
        await encode(buf, webpDest, (s) =>
          s.resize({ width, withoutEnlargement: true }).webp(WEBP),
        )
      ) {
        encoded += 1;
      }
    } catch (error) {
      console.warn(`skip ${rel}: ${error.message}`);
      return;
    }
    keep.add(avifDest);
    keep.add(webpDest);
    avif.push(`${ASSET_BASE}/images/${avifRel} ${width}w`);
    webp.push(`${ASSET_BASE}/images/${webpRel} ${width}w`);
  }

  bytesBefore += buf.length;
  bytesAfter += (
    await stat(join(IMAGES_DIR, `opt/${base}-${widths[widths.length - 1]}.${hash}.avif`))
  ).size;
  manifest[rel] = {
    w,
    h,
    lqip: await lqip(buf),
    avif: avif.join(", "),
    webp: webp.join(", "),
  };
});

// Remove old variant files (for example the un-hashed names from before).
await prune(OPT_DIR, keep);

for (const [page, { file, keys }] of Object.entries(PAGE_MANIFESTS)) {
  const wanted = new Set(keys);
  const missing = [...wanted].filter((key) => !manifest[key]);
  if (missing.length) console.warn(`Manifest ${page}: missing source(s): ${missing.join(", ")}`);
  const out = {};
  for (const key of Object.keys(manifest)
    .filter((k) => wanted.has(k))
    .sort()) {
    out[key] = manifest[key];
  }
  await writeFile(file, JSON.stringify(out, null, 2) + "\n");
}

const pct = bytesBefore ? Math.round((1 - bytesAfter / bytesBefore) * 100) : 0;
console.log(
  `Images ready: ${files.length} sources, ${encoded} files encoded, ${Object.keys(PAGE_MANIFESTS).length} page manifests saved. Largest AVIF is ${pct}% smaller than the source files.`,
);
