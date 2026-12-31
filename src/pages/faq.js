import "./faq.css";
import { icon } from "../icons.js";
import { escapeHtml } from "../util.js";
import { pageHeroHTML, ctaBandHTML } from "../shell.js";
import { waLink } from "../data/site.js";
import { FAQ_SECTIONS } from "../data/site.js";

const GROUP_ICONS = {
  turnaround: "clock",
  shipping: "truck",
  revisions: "arrow-path-rounded-square",
  materials: "beaker",
};

function groupHTML(section, i) {
  const iconName = GROUP_ICONS[section.id] || "chat-bubble-left-right";
  return `<div class="faq-group" data-faq-group="${section.id}">
    <div class="faq-group-head">
      <span class="faq-group-icon glass-3 glass-flat">${icon(iconName, 20, "#0078F0")}</span>
      <div>
        <h3 class="faq-group-title">${escapeHtml(section.label)}</h3>
        <p class="faq-group-intro">${escapeHtml(section.intro)}</p>
      </div>
    </div>
    <div class="faq-group-list">
      ${section.items
        .map(
          (item, j) => `<div class="faq-card glass-2 glass-flat${i === 0 && j === 0 ? " is-open" : ""}" data-faq-card>
            <button type="button" class="faq-card-q" aria-expanded="${i === 0 && j === 0 ? "true" : "false"}">
              <span class="faq-card-q-text">${escapeHtml(item.q)}</span>
              <span class="faq-card-sign" aria-hidden="true"></span>
            </button>
            <div class="faq-card-a">
              <div class="faq-card-a-in"><p>${escapeHtml(item.a)}</p></div>
            </div>
          </div>`,
        )
        .join("")}
    </div>
  </div>`;
}

export function render() {
  return `${pageHeroHTML({
    eyebrow: "FAQ",
    title: "Answers before you send a case.",
    subtitle:
      "Turnaround, shipping, revisions and materials — the questions we hear most on WhatsApp. If your question is not here, message us and we will reply.",
  })}
  <section class="faq-page" data-faq-page>
    <div class="wrap faq-page-in">
      <div class="faq-page-head">
        <p class="h-eyebrow font-sf-mono"><i></i>FAQ</p>
        <h2 class="faq-page-title">Answers before<br><em>you send a case.</em></h2>
        <p class="faq-page-note">More questions? Send them on WhatsApp. We reply the same day.</p>
        <a href="${waLink("Hello Digital Dental Solution, I have a question about a case.")}" target="_blank" rel="noopener" class="glass-btn glass-btn--green inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold">
          ${icon("chat-bubble-oval-left", 16, "#ffffff")}<span>Ask on WhatsApp</span>
        </a>
      </div>
      <div class="faq-page-groups">
        ${FAQ_SECTIONS.map(groupHTML).join("")}
      </div>
    </div>
  </section>
  ${ctaBandHTML()}
  `;
}

export function init() {
  const root = document.querySelector("[data-faq-page]");
  if (!root) return;
  const cards = [...root.querySelectorAll("[data-faq-card]")];

  function closeAll() {
    cards.forEach((card) => {
      card.classList.remove("is-open");
      card.querySelector(".faq-card-q")?.setAttribute("aria-expanded", "false");
    });
  }

  cards.forEach((card) => {
    const btn = card.querySelector(".faq-card-q");
    btn?.addEventListener("click", () => {
      const open = card.classList.contains("is-open");
      closeAll();
      if (!open) {
        card.classList.add("is-open");
        btn.setAttribute("aria-expanded", "true");
      }
    });
  });
}