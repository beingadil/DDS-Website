import { icon } from "../icons.js";

import { WORKFLOW_CHECKLIST, FAQS, waLink } from "../data/site.js";
import { scrollStoryHTML, initScrollStory } from "../home/scrollstory.js";

export function faqHTML(items) {
  return `<div class="flex w-full flex-col gap-3">
    ${items
      .map(
        (f, i) => `<details class="faq-item reveal rounded-6 border-1 border-neutral-250 bg-neutral-0 px-5 py-4" ${i === 0 ? "open" : ""}>
          <summary class="flex items-center justify-between gap-4 text-base font-medium text-neutral-800">
            <span>${f.q}</span>
            <span class="faq-plus flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-50">${icon("plus", 16, "#0078F0")}</span>
          </summary>
          <p class="pt-3 text-body text-neutral-500">${f.a}</p>
        </details>`,
      )
      .join("")}
  </div>`;
}

export function render() {
  return `<section class="mx-auto w-full max-w-[1100px] px-4 pt-12 pb-6">
    <p class="font-sf-mono text-xs uppercase tracking-wider text-brand-600">Workflow</p>
    <h1 class="mt-3 font-ivy-pesto text-[40px] leading-[1.05] text-neutral-900 md:text-[60px]">From scan on WhatsApp to a finished case.</h1>
    <p class="mt-4 max-w-2xl text-body text-neutral-500">One clear path for every case. You stay in control at each step, and nothing goes into production until you approve the design.</p>
    <div class="mt-6 flex flex-wrap gap-2">
      ${["Scan", "Design", "Make", "Finish", "Deliver"]
        .map((s, i) => `<span class="rounded-full border border-neutral-200 bg-white px-3 py-1.5 text-sm text-neutral-700">${i + 1}. ${s}</span>`)
        .join("")}
    </div>
  </section>
  ${scrollStoryHTML()}`;
}

export function init({ container }) {
  initScrollStory({ container });
}
