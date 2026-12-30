// FAQ accordion — LAVA FAQ block on a pale mint canvas. One item open at a time,
// height eases open through a grid-row transition.
import { FAQS, waLink } from "../data/site.js";
import { arrowNE } from "./ui.js";

export function faqHTML() {
  return `<section class="hfaq" id="faq" data-hfaq aria-labelledby="hfaq-title">
    <div class="hfaq-in">
      <div class="hfaq-head">
        <p class="h-eyebrow font-sf-mono"><i></i>FAQ</p>
        <h2 id="hfaq-title" class="hfaq-title">Before you send a case,<br><em>you may want to know.</em></h2>
        <p class="hfaq-note">More questions? Send them on WhatsApp. We reply the same day.</p>
        <a class="pill pill--ink" href="${waLink("Hello Digital Dental Solution, I have a question about sending a case.")}" target="_blank" rel="noopener">Ask on WhatsApp ${arrowNE(15)}</a>
      </div>
      <div class="hfaq-list" data-hfaq-list>
        ${FAQS.map(
          (f, i) => `<div class="faq2-item glass-2 glass-flat${i === 0 ? " is-open" : ""}">
            <button type="button" class="faq2-q" aria-expanded="${i === 0 ? "true" : "false"}" aria-controls="faq2-a-${i}">
              <span class="faq2-n font-sf-mono" aria-hidden="true">${String(i + 1).padStart(2, "0")}</span>
              <span class="faq2-q-text">${f.q}</span>
              <span class="faq2-sign" aria-hidden="true"></span>
            </button>
            <div class="faq2-a" id="faq2-a-${i}" role="region">
              <div class="faq2-a-in"><p>${f.a}</p></div>
            </div>
          </div>`,
        ).join("")}
      </div>
    </div>
  </section>`;
}

export function initFaq() {
  const root = document.querySelector("[data-hfaq]");
  if (!root) return;
  const items = [...root.querySelectorAll(".faq2-item")];
  items.forEach((item) => {
    const btn = item.querySelector(".faq2-q");
    btn?.addEventListener("click", () => {
      const open = item.classList.contains("is-open");
      items.forEach((other) => {
        other.classList.remove("is-open");
        other.querySelector(".faq2-q")?.setAttribute("aria-expanded", "false");
      });
      if (!open) {
        item.classList.add("is-open");
        btn.setAttribute("aria-expanded", "true");
      }
    });
  });
}
