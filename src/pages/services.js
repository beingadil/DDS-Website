import { icon } from "../icons.js";
import { escapeHtml } from "../util.js";
import { ctaBandHTML, pageHeroHTML } from "../shell.js";
import { faqHTML } from "./workflow.js";
import {
  SERVICES,
  SERVICE_GROUPS,
  SERVICE_TURNAROUND,
  MATERIAL_GUIDE,
  SUPPORTED_INPUTS,
  WORKFLOW_STEPS,
  FAQ_SECTIONS,
  CHIP_LABELS,
  img,
  waLink,
} from "../data/site.js";

const PILL_ACTIVE =
  "lg-seg lg-seg--on flex cursor-pointer items-center gap-2 px-3 py-2";
const PILL_INACTIVE =
  "lg-seg flex cursor-pointer items-center gap-2 px-3 py-2";

const GROUP_ICONS = {
  aligners: "sparkles",
  restorative: "shield-check",
  planning: "cog-6-tooth",
  scan: "home-modern",
};

const groupLabel = (id) => SERVICE_GROUPS.find((g) => g.id === id)?.label || id;
const groupCount = (id) =>
  id === "all" ? SERVICES.length : SERVICES.filter((s) => s.group === id).length;
const serviceName = (id) => SERVICES.find((s) => s.id === id)?.name || id;

function sectionHeadingHTML({ eyebrow, title, text }) {
  return `<div class="flex flex-col items-center gap-2 pb-8 text-center">
    <p class="reveal font-sf-mono text-xs uppercase tracking-wider text-brand-600">${eyebrow}</p>
    <h2 class="reveal max-w-2xl text-balance pb-0.5 text-center font-ivy-pesto text-h2 font-normal leading-[1.3] max-md:text-[32px] max-md:leading-[1.2] MeetInstructGradient">${title}</h2>
    ${text ? `<p class="reveal max-w-xl text-pretty text-body text-neutral-500">${text}</p>` : ""}
  </div>`;
}

function chipsHTML(codes) {
  if (!codes || !codes.length) return "";
  return `<div class="flex items-center gap-1.5">
    ${codes
      .map(
        (code) => `<span title="${escapeHtml(CHIP_LABELS[code] || code)}" class="flex h-6 min-w-6 items-center justify-center rounded-3 border-1 border-neutral-950/5 bg-brand-50 px-1.5 font-sf-mono text-[10px] font-semibold leading-none text-brand-600">${escapeHtml(code)}</span>`,
      )
      .join("")}
  </div>`;
}

function groupOverviewHTML() {
  const groups = SERVICE_GROUPS.filter((g) => g.id !== "all");
  return `<div class="grid grid-cols-1 gap-3 pb-10 sm:grid-cols-2 lg:grid-cols-4">
    ${groups
      .map(
        (g) => `<button type="button" data-group-jump="${g.id}" class="reveal group flex cursor-pointer flex-col gap-3 rounded-7 border-1 border-neutral-250 bg-neutral-50 p-5 text-left transition-colors hover:border-brand-400 hover:bg-neutral-0">
          <span class="flex items-center justify-between gap-3">
            <span class="flex h-10 w-10 items-center justify-center rounded-3 bg-neutral-0 ring-1 ring-neutral-200">${icon(GROUP_ICONS[g.id] || "squares-2x2", 20, "#0078F0")}</span>
            <span class="font-sf-mono text-xs text-neutral-500">${groupCount(g.id)} ${groupCount(g.id) === 1 ? "service" : "services"}</span>
          </span>
          <span class="flex flex-col gap-1">
            <span class="font-ivy-pesto text-[24px] leading-[1.2] text-neutral-900">${escapeHtml(g.label)}</span>
            <span class="text-sm leading-relaxed text-neutral-500">${escapeHtml(g.subtitle)}</span>
          </span>
          <span class="mt-auto flex items-center gap-1.5 text-sm font-semibold text-brand-600">
            <span>View services</span>
            <span class="transition-transform group-hover:translate-x-0.5">${icon("arrow-right", 16, "#0064C8")}</span>
          </span>
        </button>`,
      )
      .join("")}
  </div>`;
}

function serviceCardHTML(s) {
  const turnaround = SERVICE_TURNAROUND[s.id];
  return `<article id="${escapeHtml(s.id)}" data-group="${escapeHtml(s.group)}" class="service-card reveal flex scroll-mt-28 flex-col overflow-hidden rounded-8 border-1 border-neutral-250 bg-neutral-0 transition-shadow duration-300 hover:shadow-card">
    <div class="relative h-52 overflow-hidden bg-neutral-100">
      <img src="${img(s.image)}" alt="${escapeHtml(s.name)} - digital dental lab service" loading="lazy" width="800" height="420" class="h-full w-full object-cover">
      <div class="absolute inset-0 bg-gradient-to-t from-neutral-950/45 via-neutral-950/5 to-transparent"></div>
      <span class="absolute left-4 top-4 rounded-6 bg-white/90 px-3 py-1.5 font-sf-mono text-[10px] font-semibold uppercase tracking-wider text-brand-700 backdrop-blur">${escapeHtml(groupLabel(s.group))}</span>
      <div class="absolute bottom-4 left-4 flex h-10 w-10 items-center justify-center rounded-3 bg-white/95 shadow-card">${icon(s.icon, 20, "#0078F0")}</div>
      ${
        turnaround
          ? `<span class="absolute bottom-4 right-4 flex items-center gap-1.5 rounded-6 bg-white/90 px-3 py-1.5 text-xs font-medium text-neutral-700 backdrop-blur">${icon("clock", 16, "#0078F0")}<span>${escapeHtml(turnaround)}</span></span>`
          : ""
      }
    </div>
    <div class="flex flex-1 flex-col gap-3 p-5 md:p-6">
      <h2 class="font-ivy-pesto text-[30px] leading-[1.15] text-neutral-900">${escapeHtml(s.name)}</h2>
      <p class="text-body text-neutral-500">${escapeHtml(s.description)}</p>
      <ul class="grid grid-cols-1 gap-2 pt-1 sm:grid-cols-2">
        ${s.bullets
          .map(
            (b) => `<li class="flex items-start gap-2 text-sm text-neutral-700">
              <span class="mt-0.5 shrink-0">${icon("check-circle", 16, "#0078F0")}</span><span>${escapeHtml(b)}</span>
            </li>`,
          )
          .join("")}
      </ul>
      <div class="mt-auto flex flex-wrap items-center justify-between gap-3 border-t-1 border-neutral-200 pt-4">
        ${chipsHTML(s.chips)}
        <a href="${waLink(`Hello Digital Dental Solutions, I would like to ask about ${s.name}.`)}" target="_blank" rel="noopener" class="lg-btn lg-btn--prominent inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white">
          ${icon("chat-bubble-oval-left", 16, "#ffffff")}<span>WhatsApp about this</span>
        </a>
      </div>
    </div>
  </article>`;
}

function processStripHTML() {
  return `<section class="mx-auto w-full max-w-[1200px] px-4 pb-20" aria-labelledby="services-process-title">
    <div class="reveal flex flex-col gap-8 rounded-8 border-1 border-neutral-250 bg-neutral-50 p-6 md:p-10">
      <div class="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div class="flex max-w-lg flex-col gap-2">
          <p class="font-sf-mono text-xs uppercase tracking-wider text-brand-600">How ordering works</p>
          <h2 id="services-process-title" class="text-balance pb-0.5 font-ivy-pesto text-[32px] font-normal leading-[1.2] text-neutral-900">Every service follows the same four steps.</h2>
        </div>
        <a href="/workflow.html" class="lg-btn lg-btn--plain inline-flex items-center gap-2 self-start px-5 py-3 text-sm font-semibold md:self-auto">
          <span>See the full workflow</span>${icon("arrow-right", 16, "#1d1d1f")}
        </a>
      </div>
      <ol class="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        ${WORKFLOW_STEPS.map(
          (s) => `<li class="flex flex-col gap-3 rounded-6 border-1 border-neutral-200 bg-neutral-0 p-5">
            <span class="flex items-center justify-between">
              <span class="flex h-9 w-9 items-center justify-center rounded-full bg-brand-600 font-sf-mono text-xs font-semibold text-white">${s.n}</span>
              ${icon(s.icon, 20, "#0078F0")}
            </span>
            <span class="text-base font-semibold text-neutral-900">${escapeHtml(s.title)}</span>
            <span class="text-sm leading-relaxed text-neutral-500">${escapeHtml(s.text)}</span>
          </li>`,
        ).join("")}
      </ol>
    </div>
  </section>`;
}

function materialGuideHTML() {
  return `<section id="materials" class="mx-auto w-full max-w-[1200px] scroll-mt-28 px-4 pb-20">
    ${sectionHeadingHTML({
      eyebrow: "Material guide",
      title: "Pick the material, we design for it.",
      text: "A quick guide to the materials we design for. Write the material on your prescription, or ask us on WhatsApp if you are not sure.",
    })}
    <div class="reveal overflow-hidden rounded-8 border-1 border-neutral-250 bg-neutral-0">
      <table class="w-full border-collapse text-left">
        <caption class="sr-only">Dental materials, what each is best for, and what we check in the design</caption>
        <thead class="hidden bg-neutral-50 md:table-header-group">
          <tr>
            <th scope="col" class="px-6 py-4 font-sf-mono text-xs font-semibold uppercase tracking-wider text-neutral-500">Material</th>
            <th scope="col" class="px-6 py-4 font-sf-mono text-xs font-semibold uppercase tracking-wider text-neutral-500">Best for</th>
            <th scope="col" class="px-6 py-4 font-sf-mono text-xs font-semibold uppercase tracking-wider text-neutral-500">What we check</th>
            <th scope="col" class="px-6 py-4"><span class="sr-only">Service</span></th>
          </tr>
        </thead>
        <tbody>
          ${MATERIAL_GUIDE.map(
            (m) => `<tr class="flex flex-col gap-2 border-t-1 border-neutral-200 px-5 py-5 first:border-t-0 md:table-row md:px-0 md:py-0 md:first:border-t-1">
              <th scope="row" class="font-ivy-pesto text-[22px] font-normal leading-[1.2] text-neutral-900 md:px-6 md:py-5 md:align-top">${escapeHtml(m.material)}</th>
              <td class="text-sm leading-relaxed text-neutral-700 md:px-6 md:py-5 md:align-top"><span class="font-semibold text-neutral-900 md:hidden">Best for: </span>${escapeHtml(m.bestFor)}</td>
              <td class="text-sm leading-relaxed text-neutral-500 md:px-6 md:py-5 md:align-top"><span class="font-semibold text-neutral-900 md:hidden">We check: </span>${escapeHtml(m.focus)}</td>
              <td class="md:px-6 md:py-5 md:text-right md:align-top">
                <a href="#${escapeHtml(m.serviceId)}" data-service-link="${escapeHtml(m.serviceId)}" class="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 hover:text-brand-700">
                  <span>${escapeHtml(serviceName(m.serviceId))}</span>${icon("arrow-up-right", 16, "#0064C8")}
                </a>
              </td>
            </tr>`,
          ).join("")}
        </tbody>
      </table>
    </div>
  </section>`;
}

function supportedInputsHTML() {
  return `<section class="mx-auto w-full max-w-[1200px] px-4 pb-20">
    ${sectionHeadingHTML({
      eyebrow: "Works with your setup",
      title: "Send from the scanner you already use.",
      text: "No new hardware or software needed on your side. If you do not have a scanner, book a home intraoral scan in Lahore or Gujranwala.",
    })}
    <div class="grid grid-cols-1 gap-4 md:grid-cols-3">
      ${SUPPORTED_INPUTS.map(
        (group) => `<div class="reveal flex flex-col gap-4 rounded-8 border-1 border-neutral-250 bg-neutral-0 p-6">
          <div class="flex items-center gap-3">
            <span class="flex h-10 w-10 items-center justify-center rounded-3 bg-brand-50">${icon(group.icon, 20, "#0078F0")}</span>
            <h3 class="text-lg font-semibold text-neutral-900">${escapeHtml(group.title)}</h3>
          </div>
          <ul class="flex flex-wrap gap-2">
            ${group.items
              .map(
                (item) => `<li class="rounded-5 border-1 border-neutral-200 bg-neutral-50 px-3 py-1.5 text-sm text-neutral-700">${escapeHtml(item)}</li>`,
              )
              .join("")}
          </ul>
        </div>`,
      ).join("")}
    </div>
  </section>`;
}

function serviceFaqHTML() {
  const items = FAQ_SECTIONS.find((s) => s.id === "materials")?.items || [];
  if (!items.length) return "";
  return `<section id="service-faq" class="mx-auto w-full max-w-[800px] px-4 pb-20">
    ${sectionHeadingHTML({ eyebrow: "Service questions", title: "Before you send a case" })}
    ${faqHTML(items)}
    <p class="reveal pt-6 text-center text-sm text-neutral-500">More answers on turnaround, shipping and revisions in the <a href="/faq.html" class="font-semibold text-brand-600 underline-offset-4 hover:underline">full FAQ</a>.</p>
  </section>`;
}

export function render() {
  return `${pageHeroHTML({
    eyebrow: "Services",
    title: "One lab for aligners, crowns and digital planning.",
    subtitle:
      "Send a scan on WhatsApp and choose the service you need. Every design comes back for your approval, and you confirm the price and delivery time with us on WhatsApp.",
  })}
  <section class="mx-auto w-full max-w-[1200px] px-4 pb-20">
    ${groupOverviewHTML()}
    <div id="service-catalog" class="scroll-mt-28">
      <div id="service-filters" class="reveal flex flex-wrap items-center justify-center gap-2 pb-8" role="group" aria-label="Service groups"></div>
      <p id="service-status" class="sr-only" aria-live="polite"></p>
      <div id="service-grid" class="grid grid-cols-1 gap-5 md:grid-cols-2">
        ${SERVICES.map(serviceCardHTML).join("")}
      </div>
      <p id="service-empty" class="hidden pt-10 text-center text-body text-neutral-500">No services in this group yet.</p>
    </div>
  </section>
  ${processStripHTML()}
  ${materialGuideHTML()}
  ${supportedInputsHTML()}
  ${serviceFaqHTML()}
  ${ctaBandHTML()}`;
}

export function init({ lenis } = {}) {
  const filtersEl = document.getElementById("service-filters");
  const cards = [...document.querySelectorAll(".service-card")];
  const empty = document.getElementById("service-empty");
  const status = document.getElementById("service-status");
  const catalog = document.getElementById("service-catalog");
  let active = "all";

  const scrollToEl = (el) => {
    if (!el) return;
    if (lenis) lenis.scrollTo(el, { offset: -110, duration: 1.1 });
    else el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  function renderFilters() {
    filtersEl.innerHTML = SERVICE_GROUPS.map((g) => {
      const isActive = g.id === active;
      return `<button type="button" aria-pressed="${isActive}" data-filter="${g.id}" class="${isActive ? PILL_ACTIVE : PILL_INACTIVE}">
        <span class="text-sm font-medium ${isActive ? "text-brand-700" : "text-neutral-600"}">${g.label}</span>
        <span class="font-sf-mono text-[11px] ${isActive ? "text-brand-600" : "text-neutral-400"}">${groupCount(g.id)}</span>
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
    status.textContent = `Showing ${shown} ${shown === 1 ? "service" : "services"}: ${groupLabel(active)}`;
  }

  function setFilter(id) {
    if (id === active) return;
    active = id;
    renderFilters();
    applyFilter();
  }

  filtersEl.addEventListener("click", (event) => {
    const button = event.target.closest("[data-filter]");
    if (!button) return;
    setFilter(button.dataset.filter);
  });

  document.querySelectorAll("[data-group-jump]").forEach((button) => {
    button.addEventListener("click", () => {
      setFilter(button.dataset.groupJump);
      scrollToEl(catalog);
    });
  });

  // Material guide links point at cards that a group filter may be hiding.
  document.querySelectorAll("[data-service-link]").forEach((link) => {
    link.addEventListener("click", (event) => {
      const card = document.getElementById(link.dataset.serviceLink);
      if (!card) return;
      event.preventDefault();
      if (card.classList.contains("hidden")) setFilter("all");
      history.replaceState(null, "", `#${card.id}`);
      scrollToEl(card);
    });
  });

  renderFilters();
}
