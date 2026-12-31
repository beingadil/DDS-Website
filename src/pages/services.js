// Services page — rebuilt on the Aventura + Lava preset.
// Page hero → pinned dark services block (crossfade categories) → mint
// numbered service rows (all 12) → CTA band. Footer is shared.
import "./services.css";
import { escapeHtml } from "../util.js";
import { ctaBandHTML, pageHeroHTML } from "../shell.js";
import { SERVICES, waLink } from "../data/site.js";
import { arrowNE } from "../home/ui.js";
import { servicesHTML, initServices } from "../home/services.js";

export function render() {
  const rows = SERVICES.map(
    (s, i) => `<li id="${escapeHtml(s.id)}" class="svc-row reveal">
      <span class="svc-row-n font-sf-mono" aria-hidden="true">${String(i + 1).padStart(2, "0")}</span>
      <div class="svc-row-body">
        <h3 class="svc-row-name">${escapeHtml(s.name)}</h3>
        <p class="svc-row-desc">${escapeHtml(s.description)}</p>
      </div>
      <a class="svc-row-ask glass-btn glass-btn--ink glass-flat" href="${waLink(`Hello Digital Dental Solutions, I would like to ask about ${s.name}.`)}" target="_blank" rel="noopener">Ask on WhatsApp ${arrowNE(14)}</a>
    </li>`,
  ).join("");

  return `${pageHeroHTML({
    eyebrow: "Services",
    title: "One lab for aligners, crowns and digital planning.",
    subtitle:
      "Send a scan on WhatsApp and choose the service you need. Every design comes back for your approval, and you confirm the price and delivery time with us on WhatsApp.",
  })}
  ${servicesHTML({ learnMoreHref: "#svc-all" })}
  <section class="svc-mint" id="svc-all">
    <div class="wrap svc-mint-in">
      <p class="h-eyebrow font-sf-mono"><i></i>All services</p>
      <h2 class="svc-mint-title">Twelve services, from scan to finished case.</h2>
      <p class="svc-mint-lede">Pick a service, or send the case on WhatsApp and we will guide you.</p>
      <ol class="svc-rows">${rows}</ol>
    </div>
  </section>
  ${ctaBandHTML()}`;
}

export function init({ container, lenis }) {
  initServices({ container, lenis });
}