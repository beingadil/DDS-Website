// The page list and site origin live in one manifest (scripts/pages.mjs):
// Vite inputs, the prerender script, the SEO audit and the generated
// sitemap/robots all derive from it. These tests pin the manifest against
// the files on disk and the hand-written HTML heads, so adding a page (or
// changing the origin / opening hours) in only one place fails loudly here.
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { resolve } from "node:path";

import { OPENING_DAYS, PAGES, SITE_ORIGIN } from "../scripts/pages.mjs";
import { NAV_LINKS, SITE } from "../src/data/site.js";

const root = process.cwd();
const read = (p) => readFileSync(resolve(root, p), "utf8");
const htmlFiles = [
  ...readdirSync(root).filter((f) => f.endsWith(".html")),
  ...(existsSync(resolve(root, "service"))
    ? readdirSync(resolve(root, "service"))
        .filter((f) => f.endsWith(".html"))
        .map((f) => `service/${f}`)
    : []),
].sort();

test("manifest lists exactly the root HTML files", () => {
  assert.deepEqual(PAGES.map((p) => p.file).sort(), htmlFiles);
  for (const p of PAGES) {
    assert.equal(p.path, p.file === "index.html" ? "/" : `/${p.file}`);
    assert.ok(p.module, `${p.file} needs a prerender module`);
    assert.ok(read(p.file).length > 0, `${p.file} exists`);
  }
});

test("build tooling consumes the manifest instead of its own list", () => {
  for (const f of ["vite.config.js", "scripts/prerender.mjs", "scripts/seo-audit.mjs"]) {
    assert.ok(read(f).includes("pages.mjs"), `${f} must import scripts/pages.mjs`);
  }
});

test("every HTML head canonical matches the manifest origin + path", () => {
  for (const p of PAGES) {
    const html = read(p.file);
    const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
    assert.equal(canonical, `${SITE_ORIGIN}${p.path}`, `${p.file} canonical drifted from manifest`);
  }
});

test("sitemap URLs match the manifest", () => {
  const paths = [...read("public/sitemap.xml").matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) =>
    new URL(m[1]).pathname,
  );
  assert.deepEqual(paths.sort(), PAGES.map((p) => p.path).sort());
  assert.ok(read("public/robots.txt").includes(`${SITE_ORIGIN}/sitemap.xml`));
});

test("JSON-LD opening days match OPENING_DAYS and SITE.hours", () => {
  for (const p of PAGES) {
    const html = read(p.file);
    const match = html.match(/"dayOfWeek":\[([^\]]+)\]/);
    if (!match) continue;
    const days = match[1].split(",").map((d) => d.replace(/"/g, ""));
    assert.deepEqual(days, OPENING_DAYS, `${p.file} JSON-LD opening days drifted`);
    assert.ok(!html.includes('"opens":"00:00"'), `${p.file} still claims 24h opening`);
  }
  // The human-readable hours are stated once (SITE.hours) and never
  // contradicted ("24 hours" vs "Closed on Sunday" used to disagree).
  assert.ok(SITE.hours.includes("Closed Sunday"), `SITE.hours should state the Sunday closure: ${SITE.hours}`);
  assert.ok(!read("src/pages/contact.js").includes('"Closed on Sunday"'), "contact page must not restate hours separately");
});

test("intro gate script loads in every <head> (no hero flash before intro)", () => {
  assert.ok(existsSync(resolve(root, "public/intro-gate.js")), "public/intro-gate.js must exist");
  for (const p of PAGES) {
    const html = read(p.file);
    const gate = html.indexOf("/intro-gate.js");
    assert.ok(gate > -1 && gate < html.indexOf("</head>"), `${p.file} must load /intro-gate.js in <head>`);
  }
  // The bundle must clear the gate in every exit path of initIntro.
  assert.ok(read("src/intro.js").includes('remove("intro-pending")'), "intro.js must clear the gate");
});

test("nav links point at real pages", () => {
  for (const link of NAV_LINKS) {
    const file = link.href.replace(/^\//, "");
    assert.ok(htmlFiles.includes(file), `NAV_LINKS href ${link.href} has no matching page`);
  }
});
