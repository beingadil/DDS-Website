// Generates public/sitemap.xml and public/robots.txt from the page
// manifest (scripts/pages.mjs) so the origin and URL list can never drift
// from the rest of the build, and sitemap <lastmod> stays current.
// Runs automatically as the first step of `npm run build`.
import { writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { PAGES, SITE_ORIGIN } from "./pages.mjs";

const lastmod = new Date().toISOString().slice(0, 10);

const urls = PAGES.map(
  (p) =>
    `  <url><loc>${SITE_ORIGIN}${p.path}</loc><lastmod>${lastmod}</lastmod><changefreq>${p.changefreq}</changefreq><priority>${p.priority}</priority></url>`,
).join("\n");

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;

const robots = `User-agent: *
Allow: /

Sitemap: ${SITE_ORIGIN}/sitemap.xml
`;

writeFileSync(resolve(process.cwd(), "public/sitemap.xml"), sitemap);
writeFileSync(resolve(process.cwd(), "public/robots.txt"), robots);
console.log(`Generated sitemap.xml (${PAGES.length} URLs, lastmod ${lastmod}) and robots.txt.`);
