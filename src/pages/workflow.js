import { icon } from "../icons.js";
import { pageHeroHTML } from "../shell.js";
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
  return `${pageHeroHTML({
    eyebrow: "Workflow",
    title: "From scan on WhatsApp to finished case.",
    subtitle:
      "One clear path for every case. You stay in control at each step, and nothing goes into production until you approve the design.",
  })}
  ${scrollStoryHTML()}`;
}

export function init({ container }) {
  initScrollStory({ container });
}
