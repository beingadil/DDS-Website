// Single source of truth for the site's pages and origin.
//
// Adding a page used to mean editing the same list in vite.config.js, the
// prerender script, the SEO audit, sitemap.xml and every HTML head. Those
// copies drifted (see the hours/schema fix that came with this manifest).
// Now: add the page here, add the root HTML file, done. tests/pages.test.mjs
// pins the manifest against the actual files on disk.
import { SERVICES } from "../src/data/site.js";

export const SITE_ORIGIN = "https://digital-dental-solution.vercel.app";

// One page per service under /service/<id>.html (Aventura service page shape).
const SERVICE_PAGES = SERVICES.map((service) => ({
  file: `service/${service.id}.html`,
  path: `/service/${service.id}.html`,
  module: "/src/pages/service.js",
  service: service.id,
  changefreq: "monthly",
  priority: "0.7",
}));

export const PAGES = [
  { file: "index.html", path: "/", module: "/src/pages/home.js", changefreq: "weekly", priority: "1.0" },
  { file: "services.html", path: "/services.html", module: "/src/pages/services.js", changefreq: "weekly", priority: "0.9" },
  ...SERVICE_PAGES,
  { file: "gallery.html", path: "/gallery.html", module: "/src/pages/gallery.js", changefreq: "weekly", priority: "0.8" },
  { file: "workflow.html", path: "/workflow.html", module: "/src/pages/workflow.js", changefreq: "monthly", priority: "0.7" },
  { file: "faq.html", path: "/faq.html", module: "/src/pages/faq.js", changefreq: "monthly", priority: "0.7" },
  { file: "contact.html", path: "/contact.html", module: "/src/pages/contact.js", changefreq: "monthly", priority: "0.8" },
];

// Opening days claimed in JSON-LD (index/contact heads). SITE.hours in
// src/data/site.js carries the human-readable version of the same fact;
// tests/pages.test.mjs keeps the two in sync.
export const OPENING_DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
