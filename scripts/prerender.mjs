// Build-time prerender: writes the real shell and page markup into dist/*.html
// so crawlers and first paint get content without waiting for JavaScript.
import { createServer } from "vite";
import { readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";

const root = process.cwd();

const PAGES = [
  ["index.html", "/src/pages/home.js"],
  ["services.html", "/src/pages/services.js"],
  ["gallery.html", "/src/pages/gallery.js"],
  ["workflow.html", "/src/pages/workflow.js"],
  ["faq.html", "/src/pages/faq.js"],
  ["contact.html", "/src/pages/contact.js"],
];

const APP_SLOT = /<div id="app" class="relative flex min-h-screen w-full flex-col"><\/div>/;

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

  for (const [file, modulePath] of PAGES) {
    const page = await server.ssrLoadModule(modulePath);
    const content = page.render();
    const full = shell.replace(/(<main id="page-main"[^>]*>)(<\/main>)/, (match, open, close) =>
      `${open}${content}${close}`,
    );
    if (full === shell) throw new Error("Prerender: main slot not found in shell.");

    const outPath = resolve(root, "dist", file);
    let html = await readFile(outPath, "utf8");
    if (!APP_SLOT.test(html)) throw new Error(`Prerender: app slot not found in ${file}.`);
    html = html.replace(
      APP_SLOT,
      () => `<div id="app" data-prerender="1" class="relative flex min-h-screen w-full flex-col">${full}</div>`,
    );
    await writeFile(outPath, html);
    console.log(`Prerendered ${file} (${content.length} bytes of page HTML)`);
  }
} finally {
  await server.close();
}
