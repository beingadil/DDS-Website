// "Selected work" — LAVA portfolio strip: a horizontal, draggable rail of the
// lab's real CAD cases. Click opens the shared lightbox.
import { GALLERY_CASES, img } from "../data/site.js";
import homeManifest from "../data/image-manifest.home.json" with { type: "json" };
import { createPicture } from "../data/picture.js";
import { escapeHtml } from "../util.js";

const picture = createPicture(homeManifest);
import { arrowL, arrowNE, arrowR } from "./ui.js";

export function workHTML() {
  const cards = GALLERY_CASES.map(
    (c, i) => `<button type="button" class="work-card" data-lightbox-src="${img(c.image)}" data-lightbox-title="${escapeHtml(c.title)}" data-lightbox-note="${escapeHtml(c.note)}" data-cursor="Open">
      <figure class="work-fig">
        ${picture(c.image, { alt: escapeHtml(c.title), sizes: "(max-width: 640px) 100vw, (max-width: 768px) 50vw, 380px", loading: i < 4 ? "eager" : "lazy", decoding: "async", className: "h-full w-full object-cover" })}
        <span class="work-open" aria-hidden="true">${arrowNE(16)}</span>
      </figure>
      <span class="work-meta">
        <span class="work-tag font-sf-mono">${String(i + 1).padStart(2, "0")} · ${escapeHtml(c.tagLabel)}</span>
        <span class="work-name">${escapeHtml(c.title)}</span>
        <span class="work-note">${escapeHtml(c.note)}</span>
      </span>
    </button>`,
  ).join("");

  return `<section class="work" id="work" data-work aria-labelledby="work-title">
    <div class="work-head">
      <div>
        <p class="h-eyebrow font-sf-mono"><i></i>Selected work</p>
        <h2 id="work-title" class="work-title">Real CAD from<br><em>our lab.</em></h2>
      </div>
      <div class="work-tools">
        <button type="button" class="work-btn" data-work-prev aria-label="Previous cases">${arrowL(18)}</button>
        <button type="button" class="work-btn" data-work-next aria-label="Next cases">${arrowR(18)}</button>
        <a class="pill pill--ink glass-btn glass-btn--ink glass-flat" href="/gallery.html">Full gallery ${arrowNE(15)}</a>
      </div>
    </div>
    <div class="work-rail" data-work-rail data-lenis-prevent tabindex="0" role="group" aria-label="Selected CAD cases, drag or scroll sideways">${cards}</div>
    <div class="work-progress" aria-hidden="true"><i data-work-bar></i></div>
  </section>`;
}

export function initWork() {
  const root = document.querySelector("[data-work]");
  if (!root) return;
  const rail = root.querySelector("[data-work-rail]");
  const bar = root.querySelector("[data-work-bar]");
  const prev = root.querySelector("[data-work-prev]");
  const next = root.querySelector("[data-work-next]");
  if (!rail) return;

  const step = () => {
    const card = rail.querySelector(".work-card");
    return card ? card.getBoundingClientRect().width + 20 : 380;
  };
  prev?.addEventListener("click", () => rail.scrollBy({ left: -step(), behavior: "smooth" }));
  next?.addEventListener("click", () => rail.scrollBy({ left: step(), behavior: "smooth" }));

  const progress = () => {
    if (!bar) return;
    const max = rail.scrollWidth - rail.clientWidth;
    bar.style.transform = `scaleX(${max > 0 ? (rail.scrollLeft / max).toFixed(4) : 0})`;
  };
  rail.addEventListener("scroll", progress, { passive: true });
  window.addEventListener("resize", progress);
  progress();

  // Drag to scroll with a mouse (touch scroll stays native).
  let down = false;
  let dragged = false;
  let startX = 0;
  let startLeft = 0;
  rail.addEventListener("pointerdown", (e) => {
    if (e.pointerType === "touch" || e.button !== 0) return;
    down = true;
    dragged = false;
    startX = e.clientX;
    startLeft = rail.scrollLeft;
    rail.classList.add("is-drag");
  });
  window.addEventListener("pointermove", (e) => {
    if (!down) return;
    const dx = e.clientX - startX;
    if (Math.abs(dx) > 5) dragged = true;
    if (dragged) rail.scrollLeft = startLeft - dx;
  });
  window.addEventListener("pointerup", () => {
    if (!down) return;
    down = false;
    rail.classList.remove("is-drag");
    window.setTimeout(() => {
      dragged = false;
    }, 30);
  });
  rail.addEventListener(
    "click",
    (e) => {
      if (dragged) {
        e.preventDefault();
        e.stopPropagation();
      }
    },
    true,
  );

  // Keyboard: left / right arrows scroll the rail when it has focus.
  rail.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      rail.scrollBy({ left: step(), behavior: "smooth" });
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      rail.scrollBy({ left: -step(), behavior: "smooth" });
    }
  });
}
