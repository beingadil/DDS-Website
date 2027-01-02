import "./faq.css";
import "./service.css";
import { escapeHtml } from "../util.js";
import { pageHeroHTML, ctaBandHTML } from "../shell.js";
import { FAQ_SECTIONS, waLink } from "../data/site.js";
import { createPicture } from "../data/picture.js";
import faqManifest from "../data/image-manifest.faq.json" with { type: "json" };
import { arrowNE } from "../home/ui.js";
import { initPageMotion, photoHeroHTML, wordsReveal } from "./page-hero.js";

const picture = createPicture(faqManifest);

const HERO = {
  img: "lab/aligner-trays.jpg",
  alt: "Rows of clear aligner trays on the lab bench",
};

function groupHTML(section, i) {
  const items = section.items
    .map((item, j) => {
      const open = i === 0 && j === 0;
      return `<div class="faq-card${open ? " is-open" : ""}" data-faq-card>
        <button type="button" class="faq-card-q" aria-expanded="${open}">
          <span class="faq-card-q-text">${escapeHtml(item.q)}</span>
          <span class="faq-card-sign" aria-hidden="true"></span>
        </button>
        <div class="faq-card-a">
          <div class="faq-card-a-in"><p>${escapeHtml(item.a)}</p></div>
        </div>
      </div>`;
    })
    .join("");

  return `<div class="faq-group" data-faq-group="${section.id}" data-pg-reveal>
    <div class="faq-group-head">
      <span class="faq-group-n font-sf-mono" aria-hidden="true">${String(i + 1).padStart(2, "0")}</span>
      <div class="faq-group-copy">
        <h3 class="faq-group-title">${escapeHtml(section.label)}</h3>
        <p class="faq-group-intro">${escapeHtml(section.intro)}</p>
      </div>
    </div>
    <div class="faq-group-list">${items}</div>
  </div>`;
}

export function render() {
  return `<div class="sp pg-faq" data-faq-page>
  ${photoHeroHTML({
    picture,
    img: HERO.img,
    alt: HERO.alt,
    stats: [
      ["Same day", "Reply on WhatsApp"],
      ["12–24h", "CAD turnaround"],
    ],
    lines: [
      ["Common", true],
      ["questions", false],
    ],
    titleId: "faq-title",
  })}
  <section class="faq-page">
    <div class="wrap faq-in">
      <aside class="faq-side">
        <p class="sp-eyebrow"><i></i>FAQ</p>
        <h2 class="faq-title" data-pg-words>${wordsReveal("Answers before")} <em>${wordsReveal("you send a case.")}</em></h2>
        <p class="faq-note" data-pg-reveal>Turnaround, shipping, revisions and materials — the questions we hear most on WhatsApp. If your question is not here, message us and we reply the same day.</p>
        <a href="${waLink("Hello Digital Dental Solution, I have a question about a case.")}" target="_blank" rel="noopener" class="pg-btn pg-btn--ink faq-ask" data-pg-reveal>
          <span>Ask on WhatsApp</span>${arrowNE(15)}
        </a>
      </aside>
      <div class="faq-groups">
        ${FAQ_SECTIONS.map(groupHTML).join("")}
      </div>
    </div>
  </section>
  ${ctaBandHTML()}
  </div>`;
}

export function init({ container } = {}) {
  const root = document.querySelector("[data-faq-page]");
  if (!root) return undefined;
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

  return initPageMotion(root, container);
}
