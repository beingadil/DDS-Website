import { escapeHtml } from "../util.js";
import { ctaBandHTML, pageHeroHTML } from "../shell.js";
import { GALLERY_CASES, GALLERY_FILTERS, BEFORE_AFTER_CASES, BEFORE_AFTER_FILTERS, img } from "../data/site.js";
import { createPicture } from "../data/picture.js";
import galleryManifest from "../data/image-manifest.gallery.json" with { type: "json" };

const picture = createPicture(galleryManifest);

const PILL_ACTIVE =
  "lg-seg lg-seg--on flex cursor-pointer items-center gap-1.5 px-3 py-2";
const PILL_INACTIVE =
  "lg-seg flex cursor-pointer items-center gap-1.5 px-3 py-2";

function baCardHTML(c) {
  return `<article class="ba-card reveal flex flex-col overflow-hidden rounded-7 border-1 border-neutral-250 bg-neutral-0" data-ba-tag="${c.tag}">
    <div class="grid grid-cols-2 gap-px bg-neutral-200">
      <figure class="relative aspect-[4/3] overflow-hidden bg-neutral-100">
        ${picture(c.before, { alt: `${c.title} before`, sizes: "(max-width: 640px) 50vw, (max-width: 768px) 25vw, 200px", className: "h-full w-full object-cover" })}
        <figcaption class="absolute left-2 top-2 rounded-3 bg-neutral-900/75 px-2 py-1 font-sf-mono text-[10px] font-semibold uppercase tracking-wider text-white">Before</figcaption>
      </figure>
      <figure class="relative aspect-[4/3] overflow-hidden bg-neutral-100">
        ${picture(c.after, { alt: `${c.title} after`, sizes: "(max-width: 640px) 50vw, (max-width: 768px) 25vw, 200px", className: "h-full w-full object-cover" })}
        <figcaption class="absolute left-2 top-2 rounded-3 bg-brand-600 px-2 py-1 font-sf-mono text-[10px] font-semibold uppercase tracking-wider text-white">After</figcaption>
      </figure>
    </div>
    <div class="flex flex-1 flex-col gap-1 p-4">
      <div class="flex items-center justify-between gap-2">
        <p class="text-sm font-medium text-neutral-800">${escapeHtml(c.title)}</p>
        <span class="shrink-0 rounded-3 bg-brand-50 px-2 py-1 font-sf-mono text-[10px] font-semibold uppercase tracking-wider text-brand-700">${escapeHtml(c.tagLabel)}</span>
      </div>
      <p class="text-xs text-neutral-500">${escapeHtml(c.note)}</p>
      <a href="${c.source}" target="_blank" rel="noopener" class="mt-1 w-fit text-[10px] text-neutral-400 transition-colors hover:text-brand-600">${escapeHtml(c.credit)}</a>
    </div>
  </article>`;
}

function caseCardHTML(c) {
  return `<button type="button" data-case-tag="${c.tag}" data-lightbox-src="${img(c.image)}" data-lightbox-title="${escapeHtml(c.title)}" data-lightbox-note="${escapeHtml(c.note)}" class="gallery-card case-card reveal group relative flex flex-col overflow-hidden rounded-7 border-1 border-neutral-250 bg-neutral-0 text-left">
    <div class="relative aspect-[4/3] overflow-hidden bg-neutral-100">
      ${picture(c.image, { alt: c.title, sizes: "(max-width: 640px) 100vw, (max-width: 768px) 50vw, 380px", className: "h-full w-full object-cover" })}
      <span class="absolute right-3 top-3 rounded-3 bg-white/90 px-2 py-1 font-sf-mono text-[10px] font-semibold uppercase tracking-wider text-brand-700 opacity-0 transition-opacity duration-200 group-hover:opacity-100">Open</span>
    </div>
    <div class="flex flex-1 items-center justify-between gap-2 p-4">
      <div class="flex min-w-0 flex-col gap-0.5">
        <p class="truncate text-sm font-medium text-neutral-800">${escapeHtml(c.title)}</p>
        <p class="line-clamp-2 text-xs text-neutral-500">${escapeHtml(c.note)}</p>
      </div>
      <span class="shrink-0 rounded-3 bg-brand-50 px-2 py-1 font-sf-mono text-[10px] font-semibold uppercase tracking-wider text-brand-700">${escapeHtml(c.tagLabel)}</span>
    </div>
  </button>`;
}

export function render() {
  return `${pageHeroHTML({
    eyebrow: "Gallery",
    title: "Real CAD cases from our lab.",
    subtitle:
      "Crowns, bridges, implant designs, dentures, splints and aligner setups designed by our technicians. Press any case to see it larger.",
  })}
  <section class="mx-auto w-full max-w-[1200px] px-4 pb-16">
    <div class="flex flex-col items-center gap-2 pb-8 text-center">
      <p class="reveal font-sf-mono text-xs uppercase tracking-wider text-brand-600">Before &amp; after</p>
      <h2 class="reveal pb-0.5 text-center font-ivy-pesto text-h2 font-normal leading-[1.3] MeetInstructGradient">Real patient cases</h2>
      <p class="reveal max-w-[620px] text-sm text-neutral-500">Compare the start and the finished result. Filter by treatment type.</p>
    </div>
    <div id="ba-filters" class="reveal flex flex-wrap items-center justify-center gap-2 pb-8" role="tablist" aria-label="Before and after filters"></div>
    <div id="ba-grid" class="grid grid-cols-1 gap-4 md:grid-cols-3">
      ${BEFORE_AFTER_CASES.map(baCardHTML).join("")}
    </div>
    <p id="ba-empty" class="hidden pt-10 text-center text-body text-neutral-500">No before and after cases in this group yet.</p>
  </section>

  <section class="mx-auto w-full max-w-[1200px] px-4 pb-16">
    <div class="flex flex-col items-center gap-2 pb-8 text-center">
      <p class="reveal font-sf-mono text-xs uppercase tracking-wider text-brand-600">CAD gallery</p>
      <h2 class="reveal pb-0.5 text-center font-ivy-pesto text-h2 font-normal leading-[1.3] MeetInstructGradient">CAD designs from our lab</h2>
      <p class="reveal max-w-[620px] text-sm text-neutral-500">Crowns, bridges, implants, dentures and aligner setups. Press any case to see it larger.</p>
    </div>
    <div id="gallery-filters" class="reveal flex flex-wrap items-center justify-center gap-2 pb-8" role="tablist" aria-label="Case filters"></div>
    <div id="gallery-grid" class="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
      ${GALLERY_CASES.map(caseCardHTML).join("")}
    </div>
    <p id="gallery-empty" class="hidden pt-10 text-center text-body text-neutral-500">No cases in this group yet.</p>
  </section>
  ${ctaBandHTML()}
  <div id="lightbox-root"></div>`;
}

export function init() {
  const filtersEl = document.getElementById("gallery-filters");
  const cards = [...document.querySelectorAll(".gallery-card")];
  const empty = document.getElementById("gallery-empty");
  let active = "all";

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
      if (show) {
        shown += 1;
        card.classList.add("is-visible");
      }
    });
    empty.classList.toggle("hidden", shown > 0);
  }

  filtersEl.addEventListener("click", (event) => {
    const button = event.target.closest("[data-filter]");
    if (!button || button.dataset.filter === active) return;
    active = button.dataset.filter;
    renderFilters();
    applyFilter();
  });

  renderFilters();

  const baFiltersEl = document.getElementById("ba-filters");
  const baCards = [...document.querySelectorAll(".ba-card")];
  const baEmpty = document.getElementById("ba-empty");
  let baActive = "all";

  function renderBaFilters() {
    baFiltersEl.innerHTML = BEFORE_AFTER_FILTERS.map((f) => {
      const isActive = f.id === baActive;
      return `<button type="button" role="tab" aria-selected="${isActive}" data-ba-filter="${f.id}" class="${isActive ? PILL_ACTIVE : PILL_INACTIVE}">
        <span class="text-sm font-medium ${isActive ? "text-brand-700" : "text-neutral-600"}">${f.label}</span>
      </button>`;
    }).join("");
  }

  function applyBaFilter() {
    let shown = 0;
    baCards.forEach((card) => {
      const show = baActive === "all" || card.dataset.baTag === baActive;
      card.classList.toggle("hidden", !show);
      if (show) {
        shown += 1;
        card.classList.add("is-visible");
      }
    });
    baEmpty.classList.toggle("hidden", shown > 0);
  }

  baFiltersEl.addEventListener("click", (event) => {
    const button = event.target.closest("[data-ba-filter]");
    if (!button || button.dataset.baFilter === baActive) return;
    baActive = button.dataset.baFilter;
    renderBaFilters();
    applyBaFilter();
  });

  renderBaFilters();
}
