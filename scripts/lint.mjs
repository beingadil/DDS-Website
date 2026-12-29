// Syntax lint: parse-checks every .js/.mjs file under src/, scripts/ and
// tests/ (plus the root Vite config) with `node --check`. JSX files are
// covered by the Vite build instead. Exits non-zero on the first failure
// batch so CI fails fast on syntax errors.
import { execFileSync } from "node:child_process";
import { existsSync, readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const roots = ["src", "scripts", "tests"];
const extra = ["vite.config.js"];
const SKIP_DIRS = new Set(["node_modules", "dist"]);

function* walk(dir) {
  for (const entry of readdirSync(dir)) {
    if (SKIP_DIRS.has(entry)) continue;
    const p = join(dir, entry);
    if (statSync(p).isDirectory()) yield* walk(p);
    else if (/\.(js|mjs)$/.test(entry)) yield p;
  }
}

const files = [];
for (const r of roots) if (existsSync(r)) files.push(...walk(r));
for (const f of extra) if (existsSync(f)) files.push(f);

const failures = [];
for (const file of files) {
  try {
    execFileSync(process.execPath, ["--check", file], { stdio: "pipe" });
  } catch (e) {
    failures.push(`${relative(process.cwd(), file)}:\n${e.stderr?.toString() || e.message}`);
  }
}

if (failures.length) {
  console.error(`Lint failed (${failures.length}/${files.length} files):\n`);
  for (const f of failures) console.error(f, "\n");
  process.exit(1);
}
console.log(`Lint passed: ${files.length} JS/MJS files parse cleanly.`);
