import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";
import { ViteImageOptimizer } from "vite-plugin-image-optimizer";
import { resolve } from "node:path";
import { PAGES } from "./scripts/pages.mjs";

export default defineConfig({
  plugins: [
    tailwindcss(),
    // Shrinks the fallback JPG/PNG files in dist/. Modern AVIF/WebP sizes under
    // images/opt/ are already encoded by scripts/optimize-images.mjs.
    ViteImageOptimizer({
      includePublic: true,
      test: /\.(jpe?g|png)$/i,
      exclude: /images[\\/]opt[\\/]/,
      logStats: true,
      jpg: { quality: 78, mozjpeg: true, progressive: true },
      jpeg: { quality: 78, mozjpeg: true, progressive: true },
      png: { quality: 82, compressionLevel: 9 },
      cache: true,
      cacheLocation: "node_modules/.cache/image-optimizer",
    }),
  ],
  esbuild: {
    jsx: "automatic",
  },
  resolve: {
    alias: {
      "@": resolve(import.meta.dirname, "src"),
    },
  },
  build: {
    assetsInlineLimit: 4096,
    rollupOptions: {
      input: Object.fromEntries(
        PAGES.map((page) => [
          page.file === "index.html"
            ? "main"
            : page.file.replace(/[\\/]/g, "-").replace(/\.html$/, ""),
          resolve(import.meta.dirname, page.file),
        ]),
      ),
    },
  },
});
