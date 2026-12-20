import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";
import { resolve } from "node:path";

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
      input: {
        main: resolve(import.meta.dirname, "index.html"),
        services: resolve(import.meta.dirname, "services.html"),
        gallery: resolve(import.meta.dirname, "gallery.html"),
        workflow: resolve(import.meta.dirname, "workflow.html"),
        contact: resolve(import.meta.dirname, "contact.html"),
        faq: resolve(import.meta.dirname, "faq.html"),
      },
    },
  },
});
