import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";
import { resolve } from "node:path";
import { PAGES } from "./scripts/pages.mjs";

export default defineConfig({
  plugins: [tailwindcss()],
  esbuild: {
    jsx: "automatic",
  },
  resolve: {
    alias: {
      "@": resolve(import.meta.dirname, "src"),
    },
  },
  build: {
    rollupOptions: {
      // Page list comes from scripts/pages.mjs (single source of truth).
      input: Object.fromEntries(
        PAGES.map((p) => [
          p.file === "index.html" ? "main" : p.file.replace(/\.html$/, ""),
          resolve(import.meta.dirname, p.file),
        ]),
      ),
    },
  },
});
