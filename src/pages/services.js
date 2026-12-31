// Services page — Aventura editorial service groups in our theme.
// Page hero, an ink index of the four groups, then each group as a two-column
// block (photo left, large serif title + lede right) followed by hairline
// service rows: number, serif name, description, what you get, and one
// "Ask on WhatsApp" action per service. All 12 services stay in order with
// their anchor ids.
import "./services.css";
import { escapeHtml } from "../util.js";
import { ctaBandHTML, pageHeroHTML } from "../shell.js";
import { SERVICES, SERVICE_GROUPS, waLink } from "../data/site.js";
import { createPicture } from "../data/picture.js";
import servicesManifest from "../data/image-manifest.services.json" with { type: "json" };

const picture = createPicture(servicesManifest);
import { arrowNE } from "../home/ui.js";

const META = {
  aligners: {
    nav: "Aligners planning",
    t1: "Aligners",
    t2: "planning",
    img: "lab/aligners-planning.jpg",
    lede: "Planning and manufacturing under one roof. We stage the movement, check it with you, then print and finish the trays in our lab.",
  },
  restorative: {
    nav: "Crowns & veneers",
    t1: "Crowns",
    t2: "& veneers",
    img: "lab/crowns-arch.jpg",
    lede: "Zirconia, E-max, lithium disilicate, veneers, inlays, endo crowns and scan-based PFM. Each design is checked for margins, contacts and occlusion.",
  },
  planning: {
    nav: "Implant planning",
    t1: "Implant",
    t2: "planning",
    img: "lab/implant-planning.jpg",
    lede: "CBCT and scan alignment, implant position and angle, and a surgical guide design that comes back to you for review.",
  },
  scan: {
    nav: "Home scan",
    t1: "Home",
    t2: "scan",
    img: "svc/home-scan-dentist.jpg",
    lede: "No scanner at your clinic? We bring the intraoral scanner to your clinic or your patient's home in Lahore and Gujranwala.",
  },
};

const GROUPS = SERVICE_GROUPS.filter((g) => g.id !== "all" && META[g.id]).map((g) => ({ ...g, ...META[g.id] }));
const numberOf = (id) => String(SERVICES.findIndex((s) => s.id === id) + 1).padStart(2, "0");

function serviceHTML(s) {
  return `<article id="${escapeHtml(s.id)}" class="svcp-item service-card reveal" data-service-group="${escapeHtml(s.group)}">
    <div class="svcp-item-head">
      <span class="svcp-n font-sf-mono" aria-hidden="true">${numberOf(s.id)}</span>
      <h3 class="svcp-name">${escapeHtml(s.name)}</h3>
      <a class="svcp-ask" href="${waLink(`Hello Digital Dental Solutions, I would like to ask about ${s.name}.`)}" target="_blank" rel="noopener">Ask on WhatsApp ${arrowNE(14)}</a>
    </div>
    <div class="svcp-item-body">
      <p class="svcp-desc">${escapeHtml(s.description)}</p>
      <ul class="svcp-points">${s.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join("")}</ul>
    </div>
  </article>`;
}

function groupHTML(g, i) {
  const items = SERVICES.filter((s) => s.group === g.id);
  return `<section class="svcp-group" id="group-${g.id}" aria-labelledby="svcp-t-${g.id}">
    <div class="wrap svcp-head">
      <figure class="svcp-fig">
        ${picture(g.img, { alt: `${g.nav} at Digital Dental Solution`, sizes: "(max-width: 900px) 100vw, 40vw" })}
      </figure>
      <div class="svcp-head-text">
        <p class="svcp-kicker font-sf-mono">${String(i + 1).padStart(2, "0")} / ${String(GROUPS.length).padStart(2, "0")} · ${items.length} ${items.length === 1 ? "service" : "services"}</p>
        <h2 id="svcp-t-${g.id}" class="svcp-title" data-lines><span class="tline"><span class="tline-in"><em>${g.t1}</em></span></span><span class="tline"><span class="tline-in">${g.t2}</span></span></h2>
        <p class="svcp-lede">${g.lede}</p>
      </div>
    </div>
    <div class="wrap svcp-list">${items.map(serviceHTML).join("")}</div>
  </section>`;
}

export function render() {
  return `${pageHeroHTML({
    eyebrow: "Services",
    title: "One lab for aligners, crowns and digital planning.",
    subtitle:
      "Send a scan on WhatsApp and choose the service you need. Every design comes back for your approval, and you confirm the price and delivery time with us on WhatsApp.",
  })}
  <div class="svcp">
    <nav class="svcp-index" aria-label="Service groups">
      <div class="wrap svcp-index-in">
        ${SERVICE_GROUPS.map(
          (g, i) => {
            const label = g.id === "all" ? "All services" : GROUPS.find((item) => item.id === g.id)?.nav;
            return `<button type="button" data-filter="${g.id}" aria-pressed="${g.id === "all"}">
              <span class="font-sf-mono">${g.id === "all" ? "00" : String(GROUPS.findIndex((item) => item.id === g.id) + 1).padStart(2, "0")}</span>
              <span>${label}</span>${arrowNE(16)}
            </button>`;
          },
        ).join("")}
      </div>
    </nav>
    ${GROUPS.map(groupHTML).join("")}
  </div>
  ${ctaBandHTML()}`;
}

export function init() {
  const filters = [...document.querySelectorAll(".svcp-index [data-filter]")];
  const cards = [...document.querySelectorAll(".service-card")];
  const groups = [...document.querySelectorAll(".svcp-group")];
  let active = "all";

  function applyFilter() {
    cards.forEach((card) => {
      card.classList.toggle("hidden", active !== "all" && card.dataset.serviceGroup !== active);
    });
    groups.forEach((group) => {
      group.classList.toggle("hidden", active !== "all" && group.id !== `group-${active}`);
    });
  }

  filters.forEach((button) => {
    button.addEventListener("click", () => {
      active = button.dataset.filter;
      filters.forEach((item) => item.setAttribute("aria-pressed", String(item === button)));
      applyFilter();
    });
  });
}
