// Real-browser test with Edge/Chrome headless over CDP (no extra packages).
// Checks every page's rendering, console errors, failed requests, SEO fields,
// images, internal links, and key interactions on desktop and mobile.
// Usage: node scripts/real-browser-test.mjs [baseUrl]
import { spawn } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, existsSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { SERVICES, GALLERY_CASES, SITE } from "../src/data/site.js";

const BASE = process.argv[2] || "http://127.0.0.1:4173";
// Vite dev serves the HTML without the build-time prerender; production must have it.
const EXPECT_PRERENDER = !/:(5173)\b/.test(BASE);
const PORT = Number(process.env.CDP_PORT || 9333);
// Browser discovery: CHROME_PATH/CHROME_BIN win, then platform defaults
// (Windows Edge/Chrome, Linux chromium/google-chrome, macOS apps) so the
// suite runs unchanged on a developer machine and in CI.
const BROWSER_CANDIDATES = [
  process.env.CHROME_PATH,
  process.env.CHROME_BIN,
  "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
  "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
  "/usr/bin/chromium-browser",
  "/opt/google/chrome/chrome",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge",
].filter(Boolean);
const browserPath = BROWSER_CANDIDATES.find((p) => existsSync(p));
if (!browserPath) {
  console.error("No Chrome/Chromium/Edge binary found. Install Chrome or set CHROME_PATH to its executable.");
  process.exit(1);
}

const profile = mkdtempSync(join(tmpdir(), "dds-cdp-"));
const browser = spawn(
  browserPath,
  [
    "--headless=new",
    "--disable-gpu",
    "--ignore-gpu-blocklist",
    "--use-angle=swiftshader",
    "--enable-unsafe-swiftshader",
    "--no-sandbox",
    "--no-first-run",
    "--no-default-browser-check",
    "--disable-extensions",
    "--disable-background-networking",
    `--remote-debugging-port=${PORT}`,
    `--user-data-dir=${profile}`,
    "about:blank",
  ],
  { stdio: "ignore" },
);

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function getTarget() {
  for (let i = 0; i < 60; i += 1) {
    try {
      const res = await fetch(`http://127.0.0.1:${PORT}/json/list`);
      const list = await res.json();
      const page = list.find((t) => t.type === "page");
      if (page) return page;
    } catch {}
    await sleep(250);
  }
  throw new Error("Browser did not open a debugging port.");
}

const target = await getTarget();
const ws = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((ok, fail) => {
  ws.addEventListener("open", ok, { once: true });
  ws.addEventListener("error", fail, { once: true });
});

let nextId = 1;
const pending = new Map();
const events = [];
ws.addEventListener("message", (event) => {
  const msg = JSON.parse(event.data);
  if (msg.id && pending.has(msg.id)) {
    const { resolve: res, reject } = pending.get(msg.id);
    pending.delete(msg.id);
    if (msg.error) reject(new Error(msg.error.message));
    else res(msg.result);
    return;
  }
  events.push(msg);
});
const send = (method, params = {}) =>
  new Promise((res, rej) => {
    const id = nextId++;
    pending.set(id, { resolve: res, reject: rej });
    ws.send(JSON.stringify({ id, method, params }));
  });

await send("Page.enable");
await send("Runtime.enable");
await send("Log.enable");
await send("Network.enable");

let currentErrors = [];
let currentFailed = [];
let consoleErrors = [];
let failedRequests = [];
let requestStats = { count: 0, bytes: 0 };

ws.addEventListener("message", (event) => {
  const msg = JSON.parse(event.data);
  if (msg.method === "Runtime.consoleAPICalled" && msg.params.type === "error") {
    const text = msg.params.args.map((a) => a.value ?? a.description ?? "").join(" ");
    if (!/WebGL context could not be created|Error creating WebGL context/.test(text)) {
      currentErrors.push(text);
    }
  }
  if (msg.method === "Runtime.exceptionThrown") {
    currentErrors.push(msg.params.exceptionDetails.text + " " + (msg.params.exceptionDetails.exception?.description || ""));
  }
  if (msg.method === "Log.entryAdded" && msg.params.entry.level === "error") {
    const text = msg.params.entry.text || "";
    if (!/favicon|net::ERR_ABORTED|WebGL context/.test(text)) currentErrors.push(text);
  }
  if (msg.method === "Network.responseReceived" && msg.params.response.status >= 400) {
    currentFailed.push(`${msg.params.response.status} ${msg.params.response.url}`);
  }
  if (msg.method === "Network.loadingFailed" && !msg.params.canceled) {
    currentFailed.push(`failed ${msg.params.errorText} ${msg.params.requestId}`);
  }
});

async function evaluate(expression) {
  const res = await send("Runtime.evaluate", {
    expression,
    awaitPromise: true,
    returnByValue: true,
  });
  if (res.exceptionDetails) throw new Error(res.exceptionDetails.exception?.description || "eval failed");
  return res.result.value;
}

const AUDIT_JS = readFileSync(resolve(process.cwd(), "scripts/browser-audit.js"), "utf8");

async function goto(path, { width = 1440, height = 900, wait = 1700 } = {}) {
  await send("Emulation.setDeviceMetricsOverride", {
    width,
    height,
    deviceScaleFactor: 1,
    mobile: width < 600,
  });
  await send("Page.navigate", { url: `${BASE}${path}` });
  for (let i = 0; i < 50; i += 1) {
    await sleep(100);
    const href = await evaluate("location.href").catch(() => "");
    if (typeof href === "string" && href.startsWith(BASE)) break;
  }
  await sleep(wait);
}

async function audit(path, opts) {
  currentErrors = [];
  currentFailed = [];
  await goto(path, opts);
  const raw = await evaluate(AUDIT_JS);
  const data = JSON.parse(raw);
  data.consoleErrors = currentErrors.slice();
  data.failedRequests = currentFailed.slice();
  return data;
}

const PAGES = [
  ["home", "/"],
  ["services", "/services.html"],
  ["gallery", "/gallery.html"],
  ["workflow", "/workflow.html"],
  ["faq", "/faq.html"],
  ["contact", "/contact.html"],
];

const problems = [];
const results = [];
const internalLinks = new Set();

// Skip the once-per-session intro so every measured page starts clean.
await goto("/", { wait: 600 });
await evaluate("sessionStorage.setItem('dds-intro-seen','1')");

for (const [name, path] of PAGES) {
  const data = await audit(path);
  results.push(data);
  const linkRaw = await evaluate(
    `JSON.stringify([...document.querySelectorAll('a[href]')].map(a => a.href).filter(h => h.startsWith(location.origin)))`,
  );
  if (typeof linkRaw === "string" && linkRaw.length) {
    for (const h of JSON.parse(linkRaw)) internalLinks.add(new URL(h).pathname + new URL(h).search + new URL(h).hash);
  } else {
    problems.push(`${name}: could not read internal links (${typeof linkRaw})`);
  }
  if (data.status !== 200) problems.push(`${name}: HTTP ${data.status}`);
  if (EXPECT_PRERENDER && !data.prerendered) problems.push(`${name}: not prerendered`);
  if (!data.headerMounted) problems.push(`${name}: header not mounted`);
  if (data.h1 !== 1) problems.push(`${name}: h1 count ${data.h1}`);
  if (!data.ldOk) problems.push(`${name}: invalid JSON-LD`);
  if (!data.robots) problems.push(`${name}: robots meta missing`);
  if (!data.ogImageAbsolute) problems.push(`${name}: og:image not absolute`);
  if (data.badImgs.length) problems.push(`${name}: broken images ${data.badImgs.join(", ")}`);
  if (data.missingAlt) problems.push(`${name}: ${data.missingAlt} images without alt`);
  if (data.consoleErrors.length) problems.push(`${name}: console errors ${data.consoleErrors.join(" | ")}`);
  if (data.failedRequests.length) problems.push(`${name}: failed requests ${data.failedRequests.join(" | ")}`);
}

// ---------- Interaction tests ----------
const interactions = [];
const check = (label, ok, detail = "") => {
  interactions.push({ label, ok, detail });
  if (!ok) problems.push(`interaction: ${label} ${detail}`.trim());
};

// 1. Brand intro on a fresh visit: overlay appears, then handoff finishes.
await evaluate("sessionStorage.removeItem('dds-intro-seen')");
await goto("/", { wait: 500 });
const introStart = await evaluate(
  "JSON.stringify({intro: !!document.getElementById('site-intro'), cls: document.documentElement.className, canvas: !!document.getElementById('hero-glass')})",
);
const introObj = JSON.parse(introStart);
check("intro overlay shows on first visit", introObj.intro && introObj.cls.includes("intro-open"), introStart);
if (introObj.intro) await evaluate("document.getElementById('site-intro').click()");
await sleep(1800);
const introEnd = await evaluate(
  "JSON.stringify({intro: !!document.getElementById('site-intro'), cls: document.documentElement.className, seen: sessionStorage.getItem('dds-intro-seen')})",
);
const introEndObj = JSON.parse(introEnd);
check("intro closes after skip", !introEndObj.intro && !introEndObj.cls.includes("intro-open"), introEnd);
check("intro marks session as seen", introEndObj.seen === "1", introEnd);

// Wait for hero 3D or fallback, then check hero row motion.
await evaluate("sessionStorage.setItem('dds-intro-seen','1')");
await goto("/", { wait: 2500 });
const heroReady = JSON.parse(
  await evaluate(
    `JSON.stringify({
      canvasHidden: document.getElementById('hero-glass')?.classList.contains('hidden') ?? true,
      fallbackHidden: document.getElementById('hero-fallback')?.hidden ?? false,
      looks: document.querySelectorAll('[data-hero-look]').length,
      looksHidden: document.querySelector('.hero-looks')?.hasAttribute('hidden') || false,
      rows: document.querySelectorAll('.hero-row').length,
      canvases: [...document.querySelectorAll('canvas')].map(c => ({id: c.id, w: c.width, h: c.height, hidden: c.classList.contains('hidden')}))
    })`,
  ),
);
check("hero rows rendered", heroReady.rows >= 6, JSON.stringify(heroReady));
check(
  "hero 3D canvas or fallback visible",
  (!heroReady.canvasHidden && heroReady.fallbackHidden) || (heroReady.canvasHidden && !heroReady.fallbackHidden),
  JSON.stringify(heroReady),
);
const trackT0 = await evaluate(
  "(() => { const t = document.querySelector('.hero-track'); if (!t) return null; return getComputedStyle(t).transform; })()",
);
await sleep(800);
const trackT1 = await evaluate(
  "(() => { const t = document.querySelector('.hero-track'); if (!t) return null; return getComputedStyle(t).transform; })()",
);
check("hero kinetic rows are moving", !!trackT0 && trackT0 !== trackT1, `${trackT0} -> ${trackT1}`);

// Look switcher works after 3D is ready.
if (heroReady.looks && !heroReady.looksHidden) {
  await evaluate("document.querySelector('[data-hero-look=\"aligner\"]').click()");
  await sleep(300);
  const look = await evaluate(
    "document.querySelector('[data-hero-look=\"aligner\"]').getAttribute('aria-pressed')",
  );
  check("hero look switcher updates", look === "true", `aria-pressed=${look}`);
}

// Scroll the home page container to the footer.
await evaluate(
  "(() => { const c = document.getElementById('instruct-main-container'); c.scrollTop = c.scrollHeight; })()",
);
await sleep(600);
const footerVisible = await evaluate(
  "(() => { const f = document.querySelector('footer'); if (!f) return false; const r = f.getBoundingClientRect(); return r.top < innerHeight && r.bottom > 0; })()",
);
check("home scrolls to footer", footerVisible === true);

// 2. Services filter.
await goto("/services.html");
await evaluate("document.querySelector('[data-filter=\"aligners\"]').click()");
await sleep(250);
const svcVisible = await evaluate(
  `JSON.stringify([...document.querySelectorAll('.service-card')].filter(c => !c.classList.contains('hidden')).length)`,
);
const alignerCount = SERVICES.filter((s) => s.group === "aligners").length;
check("services filter shows only aligner cards", Number(svcVisible) === alignerCount, `visible=${svcVisible} expected=${alignerCount}`);

// 3. Gallery filters + lightbox.
await goto("/gallery.html");
await evaluate("document.querySelector('[data-filter=\"crowns\"]').click()");
await sleep(250);
const galVisible = await evaluate(
  `JSON.stringify([...document.querySelectorAll('.gallery-card')].filter(c => !c.classList.contains('hidden')).length)`,
);
const crownCount = GALLERY_CASES.filter((c) => c.tag === "crowns").length;
check("gallery filter shows only crown cases", Number(galVisible) === crownCount, `visible=${galVisible} expected=${crownCount}`);
await evaluate("document.querySelector('.gallery-card:not(.hidden)').click()");
await sleep(400);
const lightbox = await evaluate(
  "JSON.stringify({root: (document.getElementById('lightbox-root')?.children.length || 0) > 0})",
);
check("gallery lightbox opens", JSON.parse(lightbox).root === true, lightbox);

// 4. FAQ details toggle.
await goto("/faq.html");
const faqBefore = await evaluate("document.querySelectorAll('details.faq-item[open]').length");
await evaluate("document.querySelectorAll('details.faq-item')[1].open = true");
await sleep(150);
const faqAfter = await evaluate("document.querySelectorAll('details.faq-item[open]').length");
check("FAQ answers toggle open", faqAfter === faqBefore + 1, `${faqBefore} -> ${faqAfter}`);

// 5. Workflow 3D stage buttons and caption.
await goto("/workflow.html", { wait: 2400 });
await evaluate("document.querySelector('[data-wf-stage=\"design\"]').click()");
await sleep(300);
const wf = JSON.parse(
  await evaluate(
    `JSON.stringify({
      pressed: document.querySelector('[data-wf-stage="design"]').getAttribute('aria-pressed'),
      caption: document.querySelector('[data-wf-caption]').textContent.length,
      fallbackHidden: document.getElementById('workflow-arch-fallback').hidden,
      canvasHidden: document.getElementById('workflow-arch').classList.contains('hidden') || document.getElementById('workflow-arch').style.display === 'none' || getComputedStyle(document.getElementById('workflow-arch')).display === 'none'
    })`,
  ),
);
check("workflow stage button selects design step", wf.pressed === "true" && wf.caption > 0, JSON.stringify(wf));
check(
  "workflow 3D canvas or fallback visible",
  (!wf.canvasHidden && wf.fallbackHidden) || (wf.canvasHidden && !wf.fallbackHidden),
  JSON.stringify(wf),
);

// 6. Contact form validation keeps the error visible and does not navigate.
await goto("/contact.html");
await evaluate("document.getElementById('enquiry-form').requestSubmit()");
await sleep(300);
const locationCount = SITE.locations.length;
const contact = JSON.parse(
  await evaluate(
    `JSON.stringify({
      errorShown: !document.getElementById('enq-error').classList.contains('hidden'),
      url: location.pathname,
      facades: document.querySelectorAll('[data-map-facade]').length,
      loadButtons: document.querySelectorAll('[data-map-load]').length,
      iframesBefore: document.querySelectorAll('[data-map-facade] iframe').length
    })`,
  ),
);
check("contact form shows required-field error", contact.errorShown === true, JSON.stringify(contact));
check(
  "contact maps are click-to-load facades (no Google iframe upfront)",
  contact.facades === locationCount && contact.loadButtons === locationCount && contact.iframesBefore === 0,
  JSON.stringify(contact),
);
await evaluate("document.querySelector('[data-map-load]')?.click()");
await sleep(300);
const mapsAfter = await evaluate("document.querySelectorAll('[data-map-facade] iframe').length");
check("contact map embeds after Load click", Number(mapsAfter) === 1, `iframes=${mapsAfter}`);

// 7. Mobile: viewport, touch layout, burger opens drawer.
for (const [name, path] of [["home", "/"], ["services", "/services.html"]]) {
  const data = await audit(path, { width: 390, height: 844, wait: 1400 });
  checks: {
    if (data.consoleErrors.length) problems.push(`mobile ${name}: console errors ${data.consoleErrors.join(" | ")}`);
    if (data.badImgs.length) problems.push(`mobile ${name}: broken images ${data.badImgs.join(", ")}`);
    if (data.headerMounted !== true) problems.push(`mobile ${name}: header not mounted`);
  }
  const overflow = await evaluate(
    "JSON.stringify({sw: document.documentElement.scrollWidth, iw: innerWidth, burger: !!document.querySelector('.header-burger')})",
  );
  const ov = JSON.parse(overflow);
  check(`mobile ${name} has no horizontal overflow`, ov.sw <= ov.iw + 1, `scrollWidth=${ov.sw} innerWidth=${ov.iw}`);
}
await goto("/", { width: 390, height: 844, wait: 1200 });
await evaluate("document.querySelector('.header-burger')?.click()");
await sleep(500);
const drawer = await evaluate(
  "JSON.stringify({open: !!document.querySelector('[role=\"dialog\"], dialog[open], .astryx-mobile-nav, nav[aria-label=\"Menu\"]'), links: document.querySelectorAll('#site-header a, [role=\"dialog\"] a').length, bodyText: document.body.innerText.includes('Services')})",
);
check("mobile menu opens from burger", JSON.parse(drawer).open === true, drawer);

// ---------- Internal link status ----------
const linkStatuses = [];
for (const href of [...internalLinks].sort()) {
  const res = await fetch(`${BASE}${href}`, { method: "GET" });
  linkStatuses.push({ href, status: res.status });
  if (res.status >= 400) problems.push(`internal link ${href} -> ${res.status}`);
}

// ---------- Report ----------
console.log("PAGE RESULTS (desktop 1440x900)");
console.log("page      status h1 h2 text  img links prerender header ld     transfer  js    css   img   fcp    lcp    dcl    load   console failed");
for (const d of results) {
  console.log(
    [
      d.url.replace("/", "") || "home",
      String(d.status).padEnd(6),
      String(d.h1).padEnd(2),
      String(d.h2).padEnd(2),
      String(d.mainText).padEnd(5),
      String(d.images).padEnd(3),
      String(d.links).padEnd(5),
      String(d.prerendered).padEnd(9),
      String(d.headerMounted).padEnd(6),
      (d.ldOk ? "ok" : "bad").padEnd(6),
      `${d.transferKB}kB`.padEnd(9),
      `${d.byTypeKB.js}kB`.padEnd(5),
      `${d.byTypeKB.css}kB`.padEnd(5),
      `${d.byTypeKB.image}kB`.padEnd(5),
      `${d.fcpMs}ms`.padEnd(6),
      `${d.lcpMs}ms`.padEnd(6),
      `${d.dclMs}ms`.padEnd(6),
      `${d.loadMs}ms`.padEnd(6),
      String(d.consoleErrors.length).padEnd(7),
      String(d.failedRequests.length),
    ].join(" "),
  );
  if (d.canvases.length) {
    console.log(
      "          canvases: " + d.canvases.map((c) => `${c.id} ${c.w}x${c.h}${c.hidden ? " hidden" : ""}`).join(", "),
    );
  }
}

console.log("\nINTERACTIONS");
for (const i of interactions) console.log(`${i.ok ? "PASS" : "FAIL"}  ${i.label}${i.detail && !i.ok ? ` (${i.detail})` : ""}`);

console.log(`\nINTERNAL LINKS (${linkStatuses.length} checked)`);
const bad = linkStatuses.filter((l) => l.status >= 400);
console.log(bad.length ? bad.map((l) => `FAIL ${l.status} ${l.href}`).join("\n") : "All internal links return 200/redirect.");

console.log(problems.length ? `\n${problems.length} problem(s):\n- ${problems.join("\n- ")}` : "\nAll real-browser checks passed.");

ws.close();
browser.kill();
await sleep(300);
try {
  rmSync(profile, { recursive: true, force: true });
} catch {}
process.exit(problems.length ? 1 : 0);
