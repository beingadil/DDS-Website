import { icon } from "../icons.js";
import { ctaBandHTML, pageHeroHTML } from "../shell.js";
import { WORKFLOW_STEPS, WORKFLOW_CHECKLIST, FAQS, waLink } from "../data/site.js";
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
  <section class="mx-auto w-full max-w-[1100px] px-4 pb-16">
    <div class="flex flex-col gap-4">
      ${WORKFLOW_STEPS.map(
        (s, i) => `<div class="reveal flex gap-5 md:gap-8">
          <div class="flex flex-col items-center">
            <div class="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-500 font-sf-mono text-sm font-semibold text-white shadow-[0_8px_20px_-8px_rgba(208,144,0,0.7)]">${s.n}</div>
            ${i < WORKFLOW_STEPS.length - 1 ? `<div class="workflow-line mt-2 w-px flex-1"></div>` : ""}
          </div>
          <div class="mb-4 flex-1 rounded-8 border-1 border-neutral-250 bg-neutral-50 p-5 md:p-7">
            <div class="flex items-center gap-3">
              <div class="flex h-9 w-9 shrink-0 items-center justify-center rounded-3 bg-white ring-1 ring-neutral-200">${icon(s.icon, 18, "#0078F0")}</div>
              <h2 class="font-ivy-pesto text-[26px] leading-[1.15] text-neutral-900 md:text-[32px]">${s.title}</h2>
            </div>
            <p class="mt-3 text-body text-neutral-500">${s.text}</p>
            <ul class="mt-4 flex flex-col gap-2">
              ${s.points
                .map(
                  (p) => `<li class="flex items-start gap-2 text-sm text-neutral-700">
                    <span class="mt-0.5 shrink-0">${icon("check", 16, "#0078F0")}</span><span>${p}</span>
                  </li>`,
                )
                .join("")}
            </ul>
          </div>
        </div>`,
      ).join("")}
    </div>

    <div class="reveal relative mt-8 overflow-hidden rounded-8 bg-neutral-950 p-6 text-white md:p-10">
      <div class="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-brand-500/25 blur-3xl"></div>
      <div class="relative flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
        <div class="max-w-md">
          <p class="font-sf-mono text-xs uppercase tracking-wider text-brand-300">Case checklist</p>
          <h2 class="mt-2 pb-0.5 font-ivy-pesto text-[32px] font-normal leading-[1.2] text-white">What to send with a case</h2>
          <p class="mt-2 text-body text-neutral-400">A complete case comes back faster. Send these items on WhatsApp and we check them before design starts.</p>
          <a href="${waLink("Hello Digital Dental Solution, I would like to send a case. Here are my scans and prescription:")}" target="_blank" rel="noopener" class="lg-btn lg-btn--prominent mt-5 inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white">
            ${icon("chat-bubble-oval-left", 16, "#ffffff")}<span>Send a case on WhatsApp</span>
          </a>
        </div>
        <ul class="grid flex-1 grid-cols-1 gap-3 md:max-w-[440px]">
          ${WORKFLOW_CHECKLIST.map(
            (item) => `<li class="flex items-start gap-3 rounded-5 bg-white/[0.06] px-4 py-3 text-sm text-neutral-200 ring-1 ring-white/10">
              <span class="mt-0.5 shrink-0">${icon("check-circle", 16, "#86c5ff")}</span><span>${item}</span>
            </li>`,
          ).join("")}
        </ul>
      </div>
    </div>
  </section>

  ${scrollStoryHTML()}

  <section id="faq" class="mx-auto w-full max-w-[800px] px-4 pb-20">
    <div class="flex flex-col items-center gap-2 pb-8 text-center">
      <p class="reveal font-sf-mono text-xs uppercase tracking-wider text-brand-600">FAQ</p>
      <h2 class="reveal pb-0.5 text-center font-ivy-pesto text-h2 font-normal leading-[1.3] MeetInstructGradient">Common questions</h2>
    </div>
    ${faqHTML(FAQS)}
  </section>
  ${ctaBandHTML()}`;
}

export function init({ container }) {
  initScrollStory({ container });
}
