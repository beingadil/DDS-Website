import { icon } from "../icons.js";
import { escapeHtml } from "../util.js";
import { ctaBandHTML, pageHeroHTML } from "../shell.js";
import { faqHTML } from "./workflow.js";
import { FAQ_SECTIONS } from "../data/site.js";

export function render() {
  return `${pageHeroHTML({
    eyebrow: "FAQ",
    title: "Answers before you send a case.",
    subtitle:
      "Turnaround, shipping, revisions and materials — the questions we hear most on WhatsApp. If your question is not here, message us and we will reply.",
  })}
  <section class="mx-auto w-full max-w-[900px] px-4 pb-16">
    <div class="reveal flex flex-wrap justify-center gap-2 pb-10">
      ${FAQ_SECTIONS.map(
        (s) =>
          `<a href="#${escapeHtml(s.id)}" class="lg-seg flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-neutral-600 transition-colors hover:text-brand-700">${escapeHtml(s.label)}</a>`,
      ).join("")}
    </div>
    <div class="flex flex-col gap-12">
      ${FAQ_SECTIONS.map(
        (s) => `<div id="${escapeHtml(s.id)}" class="flex scroll-mt-28 flex-col gap-3">
          <div class="flex items-center gap-3">
            <span class="flex h-10 w-10 shrink-0 items-center justify-center rounded-3 bg-brand-50">${icon("chat-bubble-left-right", 18, "#0078F0")}</span>
            <h2 class="font-ivy-pesto text-[32px] leading-[1.15] text-neutral-900">${escapeHtml(s.label)}</h2>
          </div>
          <p class="text-sm text-neutral-500">${escapeHtml(s.intro)}</p>
          ${faqHTML(s.items)}
        </div>`,
      ).join("")}
    </div>
  </section>
  ${ctaBandHTML()}`;
}
