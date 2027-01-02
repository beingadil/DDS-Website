// Build-time prerender: writes the real shell and page markup into dist/*.html
// so crawlers and first paint get content without waiting for JavaScript.
import { createServer } from "vite";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";

const root = process.cwd();

import { PAGES } from "./pages.mjs";

const APP_SLOT = /<div id="app" class="relative flex min-h-screen w-full flex-col"><\/div>/;
const HERO_SIZES = "(max-width: 1023px) 100vw, 60vw";

const homeManifest = JSON.parse(
  await readFile(resolve(root, "src/data/image-manifest.home.json"), "utf8"),
);
const heroPoster = homeManifest["home/hero-mill-poster.jpg"];
if (!heroPoster) throw new Error("Prerender: hero poster manifest entry is missing.");
const heroPreload = `    <link rel="preload" as="image" type="image/avif" imagesrcset="${heroPoster.avif}" imagesizes="${HERO_SIZES}" fetchpriority="high" />
  `;

const server = await createServer({
  root,
  configFile: false,
  appType: "custom",
  server: { middlewareMode: true },
  logLevel: "error",
});

try {
  const { renderShell } = await server.ssrLoadModule("/src/shell.js");
  const shell = renderShell();

  for (const { file, module: modulePath, service } of PAGES) {
    const page = await server.ssrLoadModule(modulePath);
    const content = page.render({ service });
    const full = shell.replace(/(<main id="page-main"[^>]*>)(<\/main>)/, (match, open, close) =>
      `${open}${content}${close}`,
    );
    if (full === shell) throw new Error("Prerender: main slot not found in shell.");

    const outPath = resolve(root, "dist", file);
    await mkdir(dirname(outPath), { recursive: true });
    let html = await readFile(outPath, "utf8");
    if (!APP_SLOT.test(html)) throw new Error(`Prerender: app slot not found in ${file}.`);
    html = html.replace(
      APP_SLOT,
      () => `<div id="app" data-prerender="1" class="relative flex min-h-screen w-full flex-col">${full}</div>`,
    );
    if (file === "index.html") html = html.replace("</head>", () => `${heroPreload}</head>`);
    await writeFile(outPath, html);
    console.log(`Prerendered ${file} (${content.length} bytes of page HTML)`);
  }
} finally {
  await server.close();
}
