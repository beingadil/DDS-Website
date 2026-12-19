import { escapeHtml } from "../util.js";
import { ctaBandHTML, pageHeroHTML } from "../shell.js";
import { GALLERY_CASES, GALLERY_FILTERS, img } from "../data/site.js";

const PILL_ACTIVE =
  "flex cursor-pointer items-center gap-1.5 rounded-6 border border-brand-300 bg-brand-50 px-3 py-2 transition-colors duration-200";
const PILL_INACTIVE =
  "flex cursor-pointer items-center gap-1.5 rounded-6 border border-dashed border-neutral-300 px-3 py-2 transition-colors duration-200 hover:bg-neutral-50";

function caseCardHTML(c) {
  return `<button type="button" data-case-tag="${c.tag}" data-lightbox-src="${img(c.image)}" data-lightbox-title="${escapeHtml(c.title)}" data-lightbox-note="${escapeHtml(c.note)}" class="gallery-card case-card reveal group relative flex flex-col overflow-hidden rounded-7 border-1 border-neutral-250 bg-neutral-0 text-left">
    <div class="relative aspect-[4/3] overflow-hidden bg-neutral-100">
      <img src="${img(c.image)}" alt="${escapeHtml(c.title)}" loading="lazy" width="720" height="540" class="h-full w-full object-cover">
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
}
