// SEO audit for the built pages: checks head tags, JSON-LD and prerendered
// content in dist/*.html, then checks the same live URLs when a base URL is set.
// Usage: node scripts/seo-audit.mjs [baseUrl]
import { readFile } from "node:fs/promises";
import { resolve } from "node:path";

const BASE = "https://digital-dental-solution.vercel.app";
const LIVE = process.argv[2] || "";
const PAGES = ["index.html", "services.html", "gallery.html", "workflow.html", "faq.html", "contact.html"];
const failures = [];

const attr = (html, re) => (html.match(re) || [])[1] || "";
const decode = (s) => s.replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;/g, "'");

for (const file of PAGES) {
  const html = await readFile(resolve(process.cwd(), "dist", file), "utf8");
  const url = file === "index.html" ? `${BASE}/` : `${BASE}/${file}`;
  const title = decode(attr(html, /<title>([^<]+)<\/title>/));
  const desc = decode(attr(html, /<meta\s+name="description"\s+content="([^"]+)"/));
  const canonical = attr(html, /<link rel="canonical" href="([^"]+)"/);
  const robots = attr(html, /<meta name="robots" content="([^"]+)"/);
  const ogImage = attr(html, /<meta\s+property="og:image"\s+content="([^"]+)"/);
  const ogTitle = attr(html, /<meta\s+property="og:title"\s+content="([^"]+)"/);
  const ogDesc = attr(html, /<meta\s+property="og:description"\s+content="([^"]+)"/);
  const twImage = attr(html, /<meta\s+name="twitter:image"\s+content="([^"]+)"/);
  const h1s = [...html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/g)].map((m) =>
    decode(m[1].replace(/<[^>]+>/g, "")).trim(),
  );
  const jsonLd = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  const types = [];
  let badJson = 0;
  for (const m of jsonLd) {
    try {
      const data = JSON.parse(m[1]);
      const graph = data["@graph"] || [data];
      for (const node of graph) types.push(...[].concat(node["@type"]));
    } catch {
      badJson += 1;
    }
  }
  const mainMatch = html.match(/<main id="page-main"[^>]*>([\s\S]*?)<\/main>/);
  const text = mainMatch ? mainMatch[1].replace(/<script[\s\S]*?<\/script>/g, "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim() : "";
  const imgs = mainMatch ? [...mainMatch[1].matchAll(/<img\b[^>]*>/g)].map((m) => m[0]) : [];
  const imgsNoAlt = imgs.filter((t) => !/\balt="[^"]+"/.test(t)).length;
  const prerendered = /data-prerender="1"/.test(html);

  const check = (ok, msg) => {
    if (!ok) failures.push(`${file}: ${msg}`);
  };
  check(prerendered, "missing prerender marker");
  check(title.length >= 15 && title.length <= 65, `title length ${title.length}`);
  check(desc.length >= 70 && desc.length <= 160, `description length ${desc.length}`);
  check(canonical === url, `canonical ${canonical}`);
  check(/index/.test(robots), "robots meta missing index");
  check(ogTitle.length > 0 && ogDesc.length > 0, "missing og title/description");
  check(/^https:\/\//.test(ogImage), "og:image is not absolute");
  check(ogImage === twImage && twImage.startsWith("https://"), "twitter:image mismatch");
  check(h1s.length === 1, `h1 count ${h1s.length}`);
  check(badJson === 0 && types.length > 0, "JSON-LD missing or invalid");
  check(text.length >= 800, `prerendered main text too short (${text.length} chars)`);
  check(imgsNoAlt === 0, `${imgsNoAlt} images without alt`);

  console.log(
    `${file.padEnd(15)} title=${String(title.length).padStart(2)} desc=${String(desc.length).padStart(3)} h1=${h1s.length} jsonld=[${types.join(", ")}] text=${text.length} imgs=${imgs.length} missingAlt=${imgsNoAlt}`,
  );

  if (LIVE) {
    const res = await fetch(`${LIVE}/${file === "index.html" ? "" : file}`);
    const body = await res.text();
    const sameTitle = body.includes(`<title>${html.match(/<title>([^<]+)<\/title>/)[1]}</title>`);
    const livePre = body.includes('data-prerender="1"');
    const ok = res.ok && sameTitle && livePre;
    if (!ok) failures.push(`${file}: live check failed (status ${res.status}, title ${sameTitle}, prerender ${livePre})`);
    console.log(`  live ${res.status} prerendered=${livePre} titleMatch=${sameTitle}`);
  }
}

if (failures.length) {
  console.error(`\n${failures.length} issue(s):`);
  for (const f of failures) console.error(`- ${f}`);
  process.exit(1);
}
console.log("\nSEO audit passed.");
