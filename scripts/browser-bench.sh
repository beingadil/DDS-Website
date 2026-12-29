#!/usr/bin/env bash
# Real-browser audit + benchmark for the built site.
# Usage: scripts/browser-bench.sh [baseUrl] [viewportW] [viewportH]
# Needs: agent-browser (Chrome via CDP) and a running preview server.
set -u

BASE="${1:-http://127.0.0.1:4173}"
WIDTH="${2:-1440}"
HEIGHT="${3:-900}"
SESSION="dds-bench-$$"
OUT="/tmp/dds-bench-$$"
mkdir -p "$OUT"

PAGES=("" "services.html" "gallery.html" "workflow.html" "faq.html" "contact.html")

ab() { agent-browser --session "$SESSION" "$@"; }

ab set viewport "$WIDTH" "$HEIGHT" >/dev/null 2>&1

# Skip the once-per-session brand intro so measurements start on the real page.
ab open "$BASE/" >/dev/null 2>&1
ab eval "sessionStorage.setItem('dds-intro-seen','1')" >/dev/null 2>&1
ab reload >/dev/null 2>&1

echo "Base: $BASE  Viewport: ${WIDTH}x${HEIGHT}"
for p in "${PAGES[@]}"; do
  name="${p:-home}"
  ab console --clear >/dev/null 2>&1
  ab open "$BASE/$p" >/dev/null 2>&1
  ab wait 500 >/dev/null 2>&1
  result="$(ab eval --stdin < scripts/browser-audit.js 2>/dev/null)"
  printf '%s' "$result" > "$OUT/$name.json"
  console_json="$(ab console --json 2>/dev/null)"
  printf '%s' "$console_json" > "$OUT/$name.console.json"
  errors_json="$(ab errors --json 2>/dev/null)"
  printf '%s' "$errors_json" > "$OUT/$name.errors.json"
done

node - "$OUT" <<'NODE'
const fs = require("fs");
const path = require("path");
const out = process.argv[2];
const files = ["home", "services", "gallery", "workflow", "faq", "contact"];
const rows = [];
let problems = 0;
for (const name of files) {
  let data;
  try {
    data = JSON.parse(fs.readFileSync(path.join(out, `${name}.json`), "utf8"));
  } catch (e) {
    console.log(`${name}: could not parse eval result: ${e.message}`);
    problems++;
    continue;
  }
  let consoleErrors = 0;
  try {
    const parsed = JSON.parse(fs.readFileSync(path.join(out, `${name}.console.json`), "utf8"));
    const list = Array.isArray(parsed) ? parsed : parsed.logs || parsed.messages || [];
    consoleErrors = list.filter((l) => (l.type || l.level || "").toLowerCase() === "error").length;
  } catch {}
  let pageErrors = 0;
  try {
    const parsed = JSON.parse(fs.readFileSync(path.join(out, `${name}.errors.json`), "utf8"));
    const list = Array.isArray(parsed) ? parsed : parsed.errors || parsed.messages || [];
    pageErrors = list.length;
  } catch {}
  rows.push({ name, data, consoleErrors, pageErrors });
  if (data.badImgs.length) { console.log(`- ${name}: broken images ${data.badImgs.join(", ")}`); problems++; }
  if (data.missingAlt) { console.log(`- ${name}: images without alt: ${data.missingAlt}`); problems++; }
  if (!data.headerMounted) { console.log(`- ${name}: header not mounted`); problems++; }
  if (data.consoleErrors) { console.log(`- ${name}: console errors ${data.consoleErrors}`); problems++; }
  if (pageErrors) { console.log(`- ${name}: page errors ${pageErrors}`); problems++; }
  if (data.status !== 200) { console.log(`- ${name}: HTTP status ${data.status}`); problems++; }
  if (data.h1 !== 1) { console.log(`- ${name}: h1 count ${data.h1}`); problems++; }
  if (!data.ldOk) { console.log(`- ${name}: JSON-LD invalid`); problems++; }
}

console.log("\nPAGE       STATUS H1  H2  TEXT  IMG  LINKS  PRERENDER HEADER  LD    TRANSFER  JS    CSS   IMG   FCP   LCP   DCL   LOAD");
for (const { name, data: d } of rows) {
  console.log(
    [
      name.padEnd(10),
      String(d.status).padEnd(6),
      String(d.h1).padEnd(3),
      String(d.h2).padEnd(3),
      String(d.mainText).padEnd(5),
      String(d.images).padEnd(4),
      String(d.links).padEnd(6),
      String(d.prerendered).padEnd(9),
      String(d.headerMounted).padEnd(7),
      (d.ldOk ? "ok" : "bad").padEnd(5),
      `${d.transferKB}kB`.padEnd(9),
      `${d.byTypeKB.js}kB`.padEnd(5),
      `${d.byTypeKB.css}kB`.padEnd(5),
      `${d.byTypeKB.image}kB`.padEnd(5),
      `${d.fcpMs}ms`.padEnd(5),
      `${d.lcpMs}ms`.padEnd(5),
      `${d.dclMs}ms`.padEnd(5),
      `${d.loadMs}ms`,
    ].join(" "),
  );
  if (d.canvases.length) {
    console.log("           canvases: " + d.canvases.map((c) => `${c.id} ${c.w}x${c.h}${c.hidden ? " hidden" : ""}`).join(", "));
  }
}
console.log(problems ? `\n${problems} problem(s) found.` : "\nNo page, console or SEO problems found.");
console.log(`Raw results: ${out}`);
process.exit(problems ? 1 : 0);
NODE
status=$?
ab close >/dev/null 2>&1
exit $status
