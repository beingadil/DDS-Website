import { icon } from "../icons.js";
import { escapeHtml } from "../util.js";
import { heroHTML, initHero } from "../hero.js";
import { meetHTML, initMeet } from "../meet.js";
import { fluentHTML, initFluent } from "../fluent.js";
import { ctaBandHTML } from "../shell.js";
import { GALLERY_CASES, HOME_GALLERY_IDS, STATS, WHY_CARDS, img } from "../data/site.js";

function casesStripHTML() {
  const cards = HOME_GALLERY_IDS.map((id) => GALLERY_CASES[id]).filter(Boolean);
  return `<section class="mx-auto w-full max-w-[1200px] px-4 pb-16">
    <div class="flex items-end justify-between gap-4 pb-6 max-md:flex-col max-md:items-start">
      <div class="flex flex-col gap-2">
        <p class="reveal font-sf-mono text-xs uppercase tracking-wider text-brand-600">Real case work</p>
        <h2 class="reveal max-w-[560px] pb-0.5 font-ivy-pesto text-h2 font-normal leading-[1.3] MeetInstructGradient max-md:text-left">Designed in our lab, ready for your clinic.</h2>
      </div>
      <a href="/gallery.html" class="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-neutral-700 transition-colors hover:text-brand-600">
        <span>View full gallery</span>${icon("arrow-right", 16, "#0078F0")}
      </a>
    </div>
    <div class="no-scrollbar -mx-4 flex snap-x gap-4 overflow-x-auto px-4 pb-2" data-lenis-prevent>
      ${cards
        .map(
          (c) => `<a href="/gallery.html" class="case-card reveal group relative w-[280px] shrink-0 snap-start overflow-hidden rounded-7 border-1 border-neutral-250 bg-neutral-0">
            <div class="relative h-[210px] overflow-hidden bg-neutral-100">
              <img src="${img(c.image)}" alt="${escapeHtml(c.title)} - CAD dental lab case" loading="lazy" width="560" height="420" class="h-full w-full object-cover">
              <span class="absolute left-3 top-3 rounded-3 bg-white/90 px-2 py-1 font-sf-mono text-[10px] font-semibold uppercase tracking-wider text-brand-700">${escapeHtml(c.tagLabel)}</span>
            </div>
            <div class="flex flex-col gap-0.5 p-4">
              <p class="text-sm font-medium text-neutral-800">${escapeHtml(c.title)}</p>
              <p class="line-clamp-1 text-xs text-neutral-500">${escapeHtml(c.note)}</p>
            </div>
          </a>`,
        )
        .join("")}
    </div>
  </section>`;
}

function whyHTML() {
  return `<section class="mx-auto w-full max-w-[1200px] px-4 pb-20">
    <div class="reveal overflow-hidden rounded-8 border-1 border-neutral-250 bg-gradient-to-b from-neutral-50 to-neutral-0 p-6 md:p-10">
      <div class="flex flex-col gap-2 pb-8">
        <p class="font-sf-mono text-xs uppercase tracking-wider text-brand-600">Why clinics choose us</p>
        <h2 class="max-w-[560px] pb-0.5 font-ivy-pesto text-h2 font-normal leading-[1.3] MeetInstructGradient">A digital lab that finishes the case.</h2>
      </div>
      <div class="grid grid-cols-2 gap-6 border-b border-neutral-250 pb-8 md:grid-cols-4">
        ${STATS.map(
          (s) => `<div class="flex flex-col gap-1">
            <p class="font-ivy-pesto text-[38px] leading-[1.1] text-neutral-900 md:text-[46px]">${s.value}</p>
            <p class="text-sm text-neutral-500">${s.label}</p>
          </div>`,
        ).join("")}
      </div>
      <div class="grid grid-cols-1 gap-4 pt-8 md:grid-cols-3">
        ${WHY_CARDS.map(
          (c) => `<div class="flex flex-col gap-3 rounded-6 border-1 border-neutral-200 bg-neutral-0 p-5">
            <div class="flex h-9 w-9 items-center justify-center rounded-3 bg-brand-50">${icon(c.icon, 20, "#0078F0")}</div>
            <p class="text-base font-semibold text-neutral-800">${c.title}</p>
            <p class="text-sm leading-relaxed text-neutral-500">${c.text}</p>
          </div>`,
        ).join("")}
      </div>
    </div>
  </section>`;
}

export function render() {
  return `${heroHTML()}
    <div class="hero-continue">
      ${meetHTML()}
      ${fluentHTML()}
      ${casesStripHTML()}
      ${whyHTML()}
    </div>
    ${ctaBandHTML()}`;
}

export function init({ container, lenis }) {
  initHero({ container });
  initMeet({ container });
  initFluent();
}
