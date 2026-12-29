// Summarises Lighthouse JSON reports from a folder.
// Usage: node scripts/lighthouse-summary.mjs /tmp/lh
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const dir = process.argv[2] || "/tmp/lh";
const files = readdirSync(dir).filter((f) => f.endsWith(".json")).sort();
const score = (v) => (typeof v === "number" ? Math.round(v * 100) : "-");
const ms = (v) => (typeof v === "number" ? `${Math.round(v)}ms` : "-");
const kb = (v) => (typeof v === "number" ? `${Math.round(v / 1024)}kB` : "-");

console.log("REPORT           PERF A11Y BP  SEO  FCP    LCP    TBT   CLS    SI     TRANSFER  CONSOLE-ERR  FAILED-SEO/A11Y");
for (const file of files) {
  const report = JSON.parse(readFileSync(join(dir, file), "utf8"));
  const c = report.categories;
  const a = report.audits;
  const failures = [];
  for (const catKey of ["accessibility", "best-practices", "seo"]) {
    const cat = c[catKey];
    if (!cat) continue;
    for (const ref of cat.auditRefs) {
      const audit = a[ref.id];
      if (audit && audit.score !== null && audit.score < 1 && ref.weight > 0) {
        failures.push(`${catKey}:${ref.id}`);
      }
    }
  }
  console.log(
    [
      file.replace(".json", "").padEnd(16),
      String(score(c.performance?.score)).padEnd(4),
      String(score(c.accessibility?.score)).padEnd(4),
      String(score(c["best-practices"]?.score)).padEnd(3),
      String(score(c.seo?.score)).padEnd(4),
      ms(a["first-contentful-paint"]?.numericValue).padEnd(6),
      ms(a["largest-contentful-paint"]?.numericValue).padEnd(6),
      ms(a["total-blocking-time"]?.numericValue).padEnd(5),
      (typeof a["cumulative-layout-shift"]?.numericValue === "number"
        ? a["cumulative-layout-shift"].numericValue.toFixed(3)
        : "-"
      ).padEnd(6),
      ms(a["speed-index"]?.numericValue).padEnd(6),
      kb(a["total-byte-weight"]?.numericValue).padEnd(9),
      String(a["errors-in-console"]?.details?.items?.length ?? 0).padEnd(12),
      failures.join(", ") || "none",
    ].join(" "),
  );
}
