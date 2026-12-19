import { icon } from "../icons.js";
import { escapeHtml } from "../util.js";
import { ctaBandHTML, pageHeroHTML } from "../shell.js";
import { SERVICES, SERVICE_GROUPS, CHIP_LABELS, img, waLink } from "../data/site.js";

const PILL_ACTIVE =
  "flex cursor-pointer items-center gap-1.5 rounded-6 border border-brand-300 bg-brand-50 px-3 py-2 transition-colors duration-200";
const PILL_INACTIVE =
  "flex cursor-pointer items-center gap-1.5 rounded-6 border border-dashed border-neutral-300 px-3 py-2 transition-colors duration-200 hover:bg-neutral-50";

const groupLabel = (id) => SERVICE_GROUPS.find((g) => g.id === id)?.label || id;

function chipsHTML(codes) {
  if (!codes || !codes.length) return "";
  return `<div class="flex items-center gap-1.5">
    ${codes
      .map(
        (code) => `<span title="${CHIP_LABELS[code] || code}" class="flex h-6 min-w-6 items-center justify-center rounded-3 border-1 border-neutral-950/5 bg-brand-50 px-1.5 font-sf-mono text-[10px] font-semibold leading-none text-brand-600">${code}</span>`,
      )
      .join("")}
  </div>`;
}

function serviceCardHTML(s) {
  return `<article id="${s.id}" data-group="${s.group}" class="service-card reveal flex scroll-mt-28 flex-col overflow-hidden rounded-8 border-1 border-neutral-250 bg-neutral-0 transition-shadow duration-300 hover:shadow-card">
    <div class="relative h-52 overflow-hidden bg-neutral-100">
      <img src="${img(s.image)}" alt="${escapeHtml(s.name)}" loading="lazy" width="800" height="420" class="h-full w-full object-cover">
      <div class="absolute inset-0 bg-gradient-to-t from-neutral-950/45 via-neutral-950/5 to-transparent"></div>
      <span class="absolute left-4 top-4 rounded-6 bg-white/90 px-3 py-1.5 font-sf-mono text-[10px] font-semibold uppercase tracking-wider text-brand-700 backdrop-blur">${groupLabel(s.group)}</span>
      <div class="absolute bottom-4 left-4 flex h-10 w-10 items-center justify-center rounded-3 bg-white/95 shadow-card">${icon(s.icon, 20, "#0078F0")}</div>
    </div>
    <div class="flex flex-1 flex-col gap-3 p-5 md:p-6">
      <h2 class="font-ivy-pesto text-[30px] leading-[1.15] text-neutral-900">${escapeHtml(s.name)}</h2>
      <p class="text-body text-neutral-500">${s.description}</p>
      <ul class="flex flex-col gap-2 pt-1">
        ${s.bullets
          .map(
            (b) => `<li class="flex items-start gap-2 text-sm text-neutral-700">
              <span class="mt-0.5 shrink-0">${icon("check-circle", 16, "#0078F0")}</span><span>${b}</span>
            </li>`,
          )
          .join("")}
      </ul>
      <div class="mt-auto flex flex-wrap items-center justify-between gap-3 pt-4">
        ${chipsHTML(s.chips)}
        <a href="${waLink(`Hello Digital Dental Solution, I would like to ask about ${s.name}.`)}" target="_blank" rel="noopener" class="inline-flex items-center gap-2 rounded-5 bg-brand-500 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-600">
          ${icon("chat-bubble-oval-left", 16, "#ffffff")}<span>WhatsApp about this</span>
        </a>
      </div>
    </div>
  </article>`;
}

export function render() {
  return `${pageHeroHTML({
    eyebrow: "Services",
    title: "One lab for aligners, crowns and digital planning.",
    subtitle:
      "Send a scan on WhatsApp and choose the service you need. Every design comes back for your approval, and you confirm the price and delivery time with us on WhatsApp.",
  })}
  <section class="mx-auto w-full max-w-[1200px] px-4 pb-16">
    <div id="service-filters" class="reveal flex flex-wrap items-center justify-center gap-2 pb-8" role="tablist" aria-label="Service groups"></div>
    <div id="service-grid" class="grid grid-cols-1 gap-5 md:grid-cols-2">
      ${SERVICES.map(serviceCardHTML).join("")}
    </div>
    <p id="service-empty" class="hidden pt-10 text-center text-body text-neutral-500">No services in this group yet.</p>
  </section>
  ${ctaBandHTML()}`;
}

export function init() {
  const filtersEl = document.getElementById("service-filters");
  const cards = [...document.querySelectorAll(".service-card")];
  const empty = document.getElementById("service-empty");
  let active = "all";

  function renderFilters() {
    filtersEl.innerHTML = SERVICE_GROUPS.map((g) => {
      const isActive = g.id === active;
      return `<button type="button" role="tab" aria-selected="${isActive}" data-filter="${g.id}" class="${isActive ? PILL_ACTIVE : PILL_INACTIVE}">
        <span class="text-sm font-medium ${isActive ? "text-brand-700" : "text-neutral-600"}">${g.label}</span>
      </button>`;
    }).join("");
  }

  function applyFilter() {
    let shown = 0;
    cards.forEach((card) => {
      const show = active === "all" || card.dataset.group === active;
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
