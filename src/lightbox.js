import { icon } from "./icons.js";
import { escapeHtml } from "./util.js";

// Image lightbox used by the gallery page. Accessible dialog: labelled,
// focus moves to the close button on open, Tab is trapped inside, Escape
// or backdrop click closes, focus returns to the triggering card, and the
// page scroll (Lenis + the custom scroll container) locks while open.
export function initLightbox({ lenis } = {}) {
  const root = document.getElementById("lightbox-root");
  if (!root) return;
  const scroller = document.getElementById("instruct-main-container");
  let lastTrigger = null;

  function close() {
    root.innerHTML = "";
    window.removeEventListener("keydown", onKey);
    lenis?.start();
    if (scroller) scroller.style.removeProperty("overflow");
    lastTrigger?.focus?.();
    lastTrigger = null;
  }

  function onKey(e) {
    if (e.key === "Escape") {
      close();
      return;
    }
    if (e.key !== "Tab") return;
    const focusables = [...root.querySelectorAll("button, a[href], [tabindex]:not([tabindex='-1'])")];
    if (!focusables.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }

  function open({ src, title, note }, trigger) {
    lastTrigger = trigger || null;
    const safeTitle = escapeHtml(title || "");
    root.innerHTML = `
      <div class="lightbox fixed inset-0 z-100 flex items-center justify-center bg-neutral-950/85 p-4 backdrop-blur-sm" data-lightbox-backdrop role="dialog" aria-modal="true" aria-label="${safeTitle}">
        <button type="button" data-lightbox-close aria-label="Close image" class="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20">
          ${icon("x-mark", 20, "#ffffff")}
        </button>
        <figure class="flex max-h-full w-full max-w-4xl flex-col items-center gap-3">
          <img src="${escapeHtml(src || "")}" alt="${safeTitle}" class="max-h-[76vh] w-auto max-w-full rounded-6 object-contain shadow-[0_30px_80px_-20px_rgba(0,0,0,0.7)]" />
          <figcaption class="text-center">
            <p class="text-base font-semibold text-white">${safeTitle}</p>
            ${note ? `<p class="mt-0.5 text-sm text-neutral-400">${escapeHtml(note)}</p>` : ""}
          </figcaption>
        </figure>
      </div>`;
    root.querySelector("[data-lightbox-close]")?.addEventListener("click", close);
    root.querySelector("[data-lightbox-backdrop]")?.addEventListener("click", (e) => {
      if (e.target === e.currentTarget) close();
    });
    lenis?.stop();
    if (scroller) scroller.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    root.querySelector("[data-lightbox-close]")?.focus();
  }

  document.addEventListener("click", (e) => {
    const trigger = e.target.closest("[data-lightbox-src]");
    if (!trigger) return;
    e.preventDefault();
    open(
      { src: trigger.dataset.lightboxSrc, title: trigger.dataset.lightboxTitle, note: trigger.dataset.lightboxNote },
      trigger,
    );
  });
}
