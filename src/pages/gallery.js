import "./gallery.css";
import { escapeHtml } from "../util.js";
import { ctaBandHTML, pageHeroHTML } from "../shell.js";
import { GALLERY_CASES, GALLERY_FILTERS, img } from "../data/site.js";
import { createPicture } from "../data/picture.js";
import galleryManifest from "../data/image-manifest.gallery.json" with { type: "json" };
import { arrowL, arrowNE, arrowR } from "../home/ui.js";

const picture = createPicture(galleryManifest);

const PILL_ACTIVE =
  "lg-seg lg-seg--on flex cursor-pointer items-center gap-1.5 px-3 py-2";
const PILL_INACTIVE =
  "lg-seg flex cursor-pointer items-center gap-1.5 px-3 py-2";

function caseCardHTML(c, i) {
  return `<button type="button" data-case-tag="${c.tag}" data-lightbox-src="${img(c.image)}" data-lightbox-title="${escapeHtml(c.title)}" data-lightbox-note="${escapeHtml(c.note)}" class="gallery-card" data-cursor="Open">
    <figure class="gallery-fig">
      ${picture(c.image, { alt: c.title, sizes: "(max-width: 640px) 100vw, (max-width: 768px) 50vw, 380px", loading: i < 4 ? "eager" : "lazy", decoding: "async", className: "h-full w-full object-cover" })}
      <span class="gallery-open" aria-hidden="true">${arrowNE(16)}</span>
    </figure>
    <span class="gallery-meta glass-2 glass-flat">
      <span class="gallery-tag font-sf-mono">${String(i + 1).padStart(2, "0")} · ${escapeHtml(c.tagLabel)}</span>
      <span class="gallery-name">${escapeHtml(c.title)}</span>
      <span class="gallery-note">${escapeHtml(c.note)}</span>
    </span>
  </button>`;
}

export function render() {
  const cards = GALLERY_CASES.map(caseCardHTML).join("");

  return `${pageHeroHTML({
    eyebrow: "Gallery",
    title: "Real CAD cases from our lab.",
    subtitle:
      "Crowns, bridges, implant designs, dentures, splints and aligner setups designed by our technicians. Press any case to see it larger.",
  })}
  <section class="gallery-sec" data-gallery>
    <div class="wrap gallery-head">
      <div>
        <p class="h-eyebrow font-sf-mono"><i></i>CAD gallery</p>
        <h2 class="gallery-title">Real CAD cases <br><em>from our lab.</em></h2>
        <p class="gallery-lede">Crowns, bridges, implants, dentures and aligner setups. Press any case to see it larger.</p>
      </div>
      <div class="gallery-tools">
        <div id="gallery-filters" class="gallery-filters" role="tablist" aria-label="Case filters"></div>
        <div class="gallery-arrows">
          <button type="button" class="gallery-btn" data-gallery-prev aria-label="Previous cases">${arrowL(18)}</button>
          <button type="button" class="gallery-btn" data-gallery-next aria-label="Next cases">${arrowR(18)}</button>
        </div>
      </div>
    </div>
    <div class="gallery-rail" data-gallery-rail data-lenis-prevent tabindex="0" role="group" aria-label="CAD cases, drag or scroll sideways">${cards}</div>
    <div class="gallery-progress" aria-hidden="true"><i data-gallery-bar></i></div>
    <p id="gallery-empty" class="hidden gallery-empty">No cases in this group yet.</p>
  </section>
  ${ctaBandHTML()}
  <div id="lightbox-root"></div>`;
}

export function init({ container, lenis } = {}) {
  const rail = document.querySelector("[data-gallery-rail]");
  const bar = document.querySelector("[data-gallery-bar]");
  const prev = document.querySelector("[data-gallery-prev]");
  const next = document.querySelector("[data-gallery-next]");
  const filtersEl = document.getElementById("gallery-filters");
  const empty = document.getElementById("gallery-empty");
  const cards = [...document.querySelectorAll(".gallery-card")];
  let active = "all";

  if (!rail) return;

  function renderFilters() {
    filtersEl.innerHTML = GALLERY_FILTERS.map((f) => {
      const isActive = f.id === active;
      return `<button type="button" role="tab" aria-selected="${isActive}" data-filter="${f.id}" class="${isActive ? PILL_ACTIVE : PILL_INACTIVE}">
        <span class="text-sm font-medium ${isActive ? "text-brand-700" : "text-neutral-600"}">${f.label}</span>
      </button>`;
    }).join("");
  }

  function applyFilter() {
    let shown = 0;
    cards.forEach((card) => {
      const show = active === "all" || card.dataset.caseTag === active;
      card.classList.toggle("hidden", !show);
      if (show) shown += 1;
    });
    empty.classList.toggle("hidden", shown > 0);
    rail.scrollTo({ left: 0, behavior: "smooth" });
    window.setTimeout(progress, 320);
  }

  filtersEl.addEventListener("click", (event) => {
    const button = event.target.closest("[data-filter]");
    if (!button || button.dataset.filter === active) return;
    active = button.dataset.filter;
    renderFilters();
    applyFilter();
  });

  renderFilters();

  const step = () => {
    const card = rail.querySelector(".gallery-card:not(.hidden)");
    return card ? card.getBoundingClientRect().width + 20 : 360;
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