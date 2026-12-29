// Invariant tests for the site's content data: the lists the UI renders
// from must stay internally consistent (ids resolve, filter tags match,
// icons and images exist). Run with `npm test`.
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { resolve } from "node:path";

import {
  ASSET_BASE,
  GALLERY_CASES,
  GALLERY_FILTERS,
  NAV_LINKS,
  SERVICES,
  SERVICE_GROUPS,
  SITE,
  img,
  waLink,
} from "../src/data/site.js";
import { ICONS_16, ICONS_20 } from "../src/icons.js";
import { escapeHtml } from "../src/util.js";
import { QUICK_SERVICE_IDS } from "../src/shell.js";

const PUBLIC_DIR = resolve(process.cwd(), "public");

// img() returns a site-absolute URL under ASSET_BASE; map it back to the
// public/ file that Vite copies into dist/.
function publicFileFor(url) {
  assert.ok(url.startsWith(ASSET_BASE), `${url} should start with ${ASSET_BASE}`);
  return resolve(PUBLIC_DIR, "." + url);
}

test("escapeHtml escapes markup-significant characters", () => {
  assert.equal(
    escapeHtml(`<a href="x">'&'</a>`),
    "&lt;a href=&quot;x&quot;&gt;&#39;&amp;&#39;&lt;/a&gt;",
  );
  assert.equal(escapeHtml("plain text"), "plain text");
  assert.equal(escapeHtml(""), "");
  assert.equal(escapeHtml(undefined), "");
});

test("waLink builds a wa.me URL with an encoded message", () => {
  const url = waLink("hello world & friends");
  assert.match(url, /^https:\/\/wa\.me\/\d+\?text=/);
  assert.ok(!url.includes(" "), "message text must be URL-encoded");
  assert.ok(url.includes("%26") || url.includes("&amp;") === false);
});

test("SITE contact details are sane", () => {
  assert.match(SITE.whatsappNumber, /^\d+$/, "whatsappNumber must be digits only");
  assert.match(SITE.email, /^[^\s@]+@[^\s@]+\.[^\s@]+$/);
  assert.ok(SITE.hours && SITE.hours.trim().length > 0, "SITE.hours must be set");
  for (const loc of SITE.locations) {
    assert.ok(loc.city && loc.address, "each location needs city + address");
  }
});

test("service ids are unique and groups are known", () => {
  const ids = SERVICES.map((s) => s.id);
  assert.equal(new Set(ids).size, ids.length, "duplicate service id");
  const groups = new Set(SERVICE_GROUPS.map((g) => g.id).filter((id) => id !== "all"));
  for (const s of SERVICES) {
    assert.ok(groups.has(s.group), `${s.id} has unknown group ${s.group}`);
    assert.ok(s.name && s.description, `${s.id} needs name + description`);
  }
  // Every non-"all" group should have at least one service behind its pill.
  for (const g of groups) {
    assert.ok(SERVICES.some((s) => s.group === g), `group ${g} has no services`);
  }
});

test("footer quick-service ids all resolve", () => {
  const ids = new Set(SERVICES.map((s) => s.id));
  for (const id of QUICK_SERVICE_IDS) {
    assert.ok(ids.has(id), `QUICK_SERVICE_IDS contains unknown id ${id}`);
  }
});

test("gallery case tags match the filter list", () => {
  const filters = new Set(GALLERY_FILTERS.map((f) => f.id).filter((id) => id !== "all"));
  for (const c of GALLERY_CASES) {
    assert.ok(filters.has(c.tag), `case "${c.title}" has unknown tag ${c.tag}`);
    assert.ok(c.title && c.image, "each case needs title + image");
  }
  for (const f of filters) {
    assert.ok(GALLERY_CASES.some((c) => c.tag === f), `filter ${f} has no cases`);
  }
});

test("every icon referenced by content data exists", () => {
  const known = new Set([...Object.keys(ICONS_16), ...Object.keys(ICONS_20)]);
  const used = new Set([
    ...SERVICES.map((s) => s.icon),
    ...NAV_LINKS.map((n) => n.icon).filter(Boolean),
  ]);
  for (const name of used) {
    assert.ok(known.has(name), `icon "${name}" is used but not defined in src/icons.js`);
  }
});

test("content images exist under public/", () => {
  const missing = [];
  for (const s of SERVICES) if (s.image && !existsSync(publicFileFor(img(s.image)))) missing.push(s.image);
  for (const c of GALLERY_CASES) if (c.image && !existsSync(publicFileFor(img(c.image)))) missing.push(c.image);
  assert.deepEqual(missing, [], `missing images: ${missing.join(", ")}`);
});
