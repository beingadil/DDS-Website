import "./contact.css";
import "./service.css";
import { icon } from "../icons.js";
import { escapeHtml } from "../util.js";
import { ctaBandHTML } from "../shell.js";
import { faqHTML } from "./workflow.js";
import { SITE, SERVICES, FAQS, waLink } from "../data/site.js";
import { createPicture } from "../data/picture.js";
import contactManifest from "../data/image-manifest.contact.json" with { type: "json" };
import { arrowNE } from "../home/ui.js";
import { initPageMotion, photoHeroHTML, wordsReveal } from "./page-hero.js";

const picture = createPicture(contactManifest);

const HERO = {
  img: "service/implant-planning.jpg",
  alt: "Technician planning an implant case on a monitor in the lab",
};

function contactRowHTML({ iconName, label, value, href, note }) {
  const inner = `<span class="contact-row-ico">${icon(iconName, 18, "#0078F0")}</span>
    <span class="contact-row-body">
      <span class="contact-row-label font-sf-mono">${label}</span>
      <span class="contact-row-value">${value}</span>
      ${note ? `<span class="contact-row-note">${note}</span>` : ""}
    </span>`;
  return href
    ? `<a href="${href}" ${href.startsWith("http") ? 'target="_blank" rel="noopener"' : ""} class="contact-row">${inner}</a>`
    : `<div class="contact-row">${inner}</div>`;
}

export function render() {
  return `<div class="sp pg-contact">
  ${photoHeroHTML({
    picture,
    img: HERO.img,
    alt: HERO.alt,
    stats: [
      ["Mon–Sat", "Lab hours"],
      ["12–24h", "CAD turnaround"],
    ],
    lines: [
      ["Talk to", true],
      ["the lab", false],
    ],
    titleId: "contact-title",
  })}
  <section class="contact-sec">
    <div class="wrap contact-grid">
      <div class="contact-info">
        <p class="sp-eyebrow"><i></i>Contact</p>
        <h2 class="contact-title" data-pg-words>${wordsReveal("Send scans.")} <em>${wordsReveal("Ask anything.")}</em></h2>
        <p class="contact-lede" data-pg-reveal>WhatsApp is the fastest way. Send scans, photos, prescriptions or a simple question. We reply during working hours and confirm every case before work starts.</p>
        <div class="contact-rows" data-pg-reveal>
          ${contactRowHTML({ iconName: "phone", label: "Phone / WhatsApp", value: SITE.phoneDisplay, href: waLink("Hello Digital Dental Solution, I would like to ask about a case."), note: "Fastest way to send scans and case details" })}
          ${contactRowHTML({ iconName: "envelope", label: "Email", value: SITE.email, href: `mailto:${SITE.email}`, note: "For scan links and large files" })}
          ${contactRowHTML({ iconName: "clock", label: "Working hours", value: SITE.hours })}
        </div>
        <div class="contact-cta" data-pg-reveal>
          <a href="${waLink("Hello Digital Dental Solution, I would like to ask about a case.")}" target="_blank" rel="noopener" class="pg-btn pg-btn--ink">
            ${icon("chat-bubble-oval-left", 16, "#ffffff")}<span>WhatsApp us</span>${arrowNE(15)}
          </a>
          <span class="contact-phone font-sf-mono">${SITE.phoneDisplay}</span>
        </div>
      </div>

      <form id="enquiry-form" class="contact-form" data-pg-reveal novalidate>
        <div class="contact-form-head">
          <h2 class="contact-form-title">Send a case enquiry</h2>
          <p class="contact-form-sub">Fill this short form, then press the button. WhatsApp opens with your message ready to send.</p>
        </div>
        <div class="cf-grid">
          <div class="cf-row">
            <label class="cf-label" for="enq-name">Your name <span class="cf-req">*</span></label>
            <input id="enq-name" name="name" type="text" required maxlength="100" autocomplete="name" placeholder="Dr. Ayesha Khan" class="cf-field">
          </div>
          <div class="cf-row">
            <label class="cf-label" for="enq-clinic">Clinic or patient</label>
            <input id="enq-clinic" name="clinic" type="text" autocomplete="organization" placeholder="Smile Dental Studio, Lahore" class="cf-field">
          </div>
        </div>
        <div class="cf-row">
          <label class="cf-label" for="enq-service">Service <span class="cf-req">*</span></label>
          <select id="enq-service" name="service" required class="cf-field">
            <option value="" disabled selected>Choose a service</option>
            ${SERVICES.map((s) => `<option value="${escapeHtml(s.name)}">${escapeHtml(s.name)}</option>`).join("")}
            <option value="Other / not sure yet">Other / not sure yet</option>
          </select>
        </div>
        <div class="cf-row">
          <label class="cf-label" for="enq-message">Case details <span class="cf-req">*</span></label>
          <textarea id="enq-message" name="message" rows="4" required maxlength="1200" placeholder="Tooth numbers, shade, scan type, city for a home visit, and when you need the case." class="cf-field"></textarea>
        </div>
        <p id="enq-error" class="hidden cf-error" role="alert">Please add your name, a service and the case details.</p>
        <button type="submit" class="pg-btn pg-btn--ink contact-submit">
          ${icon("chat-bubble-oval-left", 16, "#ffffff")}<span>Send on WhatsApp</span>
        </button>
        <p id="enq-status" class="hidden cf-status" role="status"></p>
        <p class="cf-note">No online payment. We reply on WhatsApp to confirm the price and the delivery time.</p>
      </form>
    </div>
  </section>

  <section class="contact-locations">
    <div class="wrap">
      <div class="contact-sec-head">
        <div>
          <p class="sp-eyebrow"><i></i>Our locations</p>
          <h2 class="contact-sec-title" data-pg-words>${wordsReveal("Find")} <em>${wordsReveal("the lab.")}</em></h2>
          <p class="contact-sec-lede" data-pg-reveal>Directions, parking and a map for each location.</p>
        </div>
      </div>
      <div class="contact-locs">
        ${SITE.locations
          .map(
            (l) => `<article class="contact-loc" data-pg-reveal>
              <div class="contact-loc-head">
                <span class="contact-loc-label">
                  ${icon("map-pin", 16, "#0078F0")} ${l.label}
                </span>
                <h3 class="contact-loc-city">${l.city}</h3>
              </div>
              <p class="contact-loc-address">${l.address}</p>
              <p class="contact-loc-note">${l.note}</p>
              <div class="contact-map" data-map-facade>
                <div class="contact-map-facade">
                  <p class="contact-map-title">Map of ${escapeHtml(l.city)}</p>
                  <p class="contact-map-copy">The interactive map is loaded from Google Maps only when you ask for it — nothing is sent to Google before that.</p>
                  <button type="button" class="pg-btn pg-btn--ink" data-map-load data-map-src="${escapeHtml(l.mapEmbed)}" data-map-title="Map of ${escapeHtml(l.city)}">Load map</button>
                </div>
              </div>
              <dl class="contact-loc-facts">
                <div>
                  <dt>Directions</dt>
                  <dd>${l.directions}</dd>
                </div>
                <div>
                  <dt>Parking</dt>
                  <dd>${l.parking}</dd>
                </div>
              </dl>
              <div class="contact-loc-actions">
                <a href="${escapeHtml(l.mapLink)}" target="_blank" rel="noopener" class="pg-btn pg-btn--ghost">
                  Open in Google Maps ${arrowNE(14)}
                </a>
              </div>
            </article>`,
          )
          .join("")}
      </div>
      ${
        SITE.googleBusinessProfile
          ? `<div class="contact-gbp"><a href="${SITE.googleBusinessProfile}" target="_blank" rel="noopener" class="pg-btn pg-btn--ink">View our Google Business Profile ${arrowNE(15)}</a></div>`
          : ""
      }
    </div>
  </section>

  <section class="contact-faq">
    <div class="wrap">
      <div class="contact-sec-head contact-sec-head--center">
        <div>
          <p class="sp-eyebrow"><i></i>FAQ</p>
          <h2 class="contact-sec-title" data-pg-words>${wordsReveal("Before you")} <em>${wordsReveal("message us.")}</em></h2>
        </div>
      </div>
      ${faqHTML(FAQS.slice(0, 4))}
    </div>
  </section>

  ${ctaBandHTML()}
  </div>`;
}

export function init({ container } = {}) {
  document.querySelectorAll("[data-map-load]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const wrap = btn.closest("[data-map-facade]");
      if (!wrap) return;
      const iframe = document.createElement("iframe");
      iframe.src = btn.dataset.mapSrc;
      iframe.title = btn.dataset.mapTitle;
      iframe.width = "100%";
      iframe.height = "240";
      iframe.loading = "lazy";
      iframe.referrerPolicy = "no-referrer-when-downgrade";
      iframe.style.border = "0";
      wrap.replaceChildren(iframe);
    });
  });

  const form = document.getElementById("enquiry-form");
  const error = document.getElementById("enq-error");
  const status = document.getElementById("enq-status");

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const clinic = String(data.get("clinic") || "").trim();
    const service = String(data.get("service") || "").trim();
    const details = String(data.get("message") || "").trim();

    if (!name || !service || !details) {
      error.textContent = "Please add your name, a service and the case details.";
      error.classList.remove("hidden");
      status.classList.add("hidden");
      const firstEmpty = !name ? "#enq-name" : !details ? "#enq-message" : "#enq-service";
      form.querySelector(firstEmpty)?.focus();
      return;
    }
    if (details.length > 1200) {
      error.textContent = "Please shorten the case details (max 1200 characters), or send the rest as a follow-up WhatsApp message.";
      error.classList.remove("hidden");
      status.classList.add("hidden");
      form.querySelector("#enq-message")?.focus();
      return;
    }
    error.classList.add("hidden");

    const lines = [
      "Hello Digital Dental Solutions, I would like to send a case enquiry.",
      `Name: ${name}`,
      clinic ? `Clinic / patient: ${clinic}` : null,
      `Service: ${service}`,
      `Case details: ${details}`,
    ].filter(Boolean);

    window.open(waLink(lines.join("\n")), "_blank", "noopener");
    status.textContent = "WhatsApp is opening in a new tab. Press send there to finish your message.";
    status.classList.remove("hidden");
  });

  const root = document.querySelector(".pg-contact");
  return initPageMotion(root, container);
}
