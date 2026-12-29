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
      input: Object.fromEntries(
        PAGES.map((page) => [
          page.file === "index.html" ? "main" : page.file.replace(/\.html$/, ""),
          resolve(import.meta.dirname, page.file),
        ]),
      ),
    },
  },
});
