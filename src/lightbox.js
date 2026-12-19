import { icon } from "./icons.js";

// Simple image lightbox used by the gallery page.
export function initLightbox() {
  const root = document.getElementById("lightbox-root");
  if (!root) return;

  function close() {
    root.innerHTML = "";
    document.body.style.removeProperty("overflow");
    window.removeEventListener("keydown", onKey);
  }
  function onKey(e) {
    if (e.key === "Escape") close();
  }
  function open({ src, title, note }) {
    root.innerHTML = `
      <div class="lightbox fixed inset-0 z-100 flex items-center justify-center bg-neutral-950/85 p-4 backdrop-blur-sm" data-lightbox-backdrop>
        <button type="button" data-lightbox-close aria-label="Close image" class="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20">
          ${icon("x-mark", 20, "#ffffff")}
        </button>
        <figure class="flex max-h-full w-full max-w-4xl flex-col items-center gap-3">
          <img src="${src}" alt="${title}" class="max-h-[76vh] w-auto max-w-full rounded-6 object-contain shadow-[0_30px_80px_-20px_rgba(0,0,0,0.7)]" />
          <figcaption class="text-center">
            <p class="text-base font-semibold text-white">${title}</p>
            ${note ? `<p class="mt-0.5 text-sm text-neutral-400">${note}</p>` : ""}
          </figcaption>
        </figure>
      </div>`;
    requestAnimationFrame(() => {
      root.querySelector("[data-lightbox-close]")?.addEventListener("click", close);
      root.querySelector("[data-lightbox-backdrop]")?.addEventListener("click", (e) => {
        if (e.target === e.currentTarget) close();
      });
    });
    window.addEventListener("keydown", onKey);
  }

  document.addEventListener("click", (e) => {
    const trigger = e.target.closest("[data-lightbox-src]");
    if (!trigger) return;
    e.preventDefault();
    open({ src: trigger.dataset.lightboxSrc, title: trigger.dataset.lightboxTitle, note: trigger.dataset.lightboxNote });
  });
}
