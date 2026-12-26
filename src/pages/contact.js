import { icon } from "../icons.js";
import { escapeHtml } from "../util.js";
import { pageHeroHTML } from "../shell.js";
import { faqHTML } from "./workflow.js";
import { SITE, SERVICES, FAQS, waLink, WHATSAPP_DEFAULT_MESSAGE } from "../data/site.js";

const FIELD =
  "w-full rounded-5 border border-neutral-250 bg-neutral-50 px-3.5 py-2.5 text-sm text-neutral-900 placeholder:text-neutral-400 outline-none transition focus:border-brand-400 focus:bg-white focus:ring-2 focus:ring-brand-100";
const LABEL = "text-sm font-medium text-neutral-700";

function contactRowHTML({ iconName, label, value, href, note }) {
  const inner = `<div class="flex h-10 w-10 shrink-0 items-center justify-center rounded-3 bg-brand-50">${icon(iconName, 18, "#0078F0")}</div>
    <div class="flex min-w-0 flex-col">
      <p class="font-sf-mono text-[10px] font-semibold uppercase tracking-wider text-neutral-400">${label}</p>
      <p class="truncate text-sm font-medium text-neutral-800">${value}</p>
      ${note ? `<p class="text-xs text-neutral-500">${note}</p>` : ""}
    </div>`;
  return href
    ? `<a href="${href}" ${href.startsWith("http") ? 'target="_blank" rel="noopener"' : ""} class="flex items-center gap-3 rounded-6 p-2 transition-colors hover:bg-neutral-50">${inner}</a>`
    : `<div class="flex items-center gap-3 p-2">${inner}</div>`;
}

export function render() {
  return `${pageHeroHTML({
    eyebrow: "Contact",
    title: "Talk to the lab on WhatsApp.",
    subtitle:
      "Send your case, ask about a service or book a home intraoral scan in Lahore or Gujranwala. There is no online payment on this website — we confirm price and delivery time on WhatsApp.",
  })}
  <section class="mx-auto w-full max-w-[1200px] px-4 pb-16">
    <div class="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_1.05fr]">
      <div class="flex flex-col gap-5">
        <div class="reveal relative overflow-hidden rounded-8 border-1 border-neutral-250 bg-neutral-50 p-6 text-neutral-900">
          <div class="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-brand-500/15 blur-3xl"></div>
          <div class="relative flex flex-col gap-3">
            <div class="flex h-11 w-11 items-center justify-center rounded-3 bg-brand-50 ring-1 ring-brand-100">${icon("chat-bubble-oval-left", 20, "#0078F0")}</div>
            <h2 class="font-ivy-pesto text-[32px] leading-[1.15]">WhatsApp is the fastest way</h2>
            <p class="text-sm leading-relaxed text-neutral-600">Send scans, photos, prescriptions or a simple question. We reply during working hours and confirm every case before work starts.</p>
            <div class="flex flex-wrap items-center gap-3 pt-2">
              <a href="${waLink(WHATSAPP_DEFAULT_MESSAGE)}" target="_blank" rel="noopener" class="inline-flex items-center gap-2 rounded-5 bg-brand-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-700">
                ${icon("chat-bubble-oval-left", 16, "#ffffff")}<span>WhatsApp us</span>
              </a>
              <span class="font-sf-mono text-xs text-neutral-500">${SITE.phoneDisplay}</span>
            </div>
          </div>
        </div>

        <div class="reveal flex flex-col rounded-8 border-1 border-neutral-250 bg-neutral-0 p-3">
          ${contactRowHTML({ iconName: "phone", label: "Phone / WhatsApp", value: SITE.phoneDisplay, href: waLink(WHATSAPP_DEFAULT_MESSAGE), note: "Fastest way to send scans and case details" })}
          ${contactRowHTML({ iconName: "envelope", label: "Email", value: SITE.email, href: `mailto:${SITE.email}`, note: "For scan links and large files" })}
          ${contactRowHTML({ iconName: "clock", label: "Working hours", value: SITE.hours })}
        </div>

      </div>

      <form id="enquiry-form" class="reveal flex flex-col gap-4 self-start rounded-8 border-1 border-neutral-250 bg-neutral-0 p-6 shadow-card md:p-8" novalidate>
        <div class="flex flex-col gap-1">
          <h2 class="font-ivy-pesto text-[32px] leading-[1.15] text-neutral-900">Send a case enquiry</h2>
          <p class="text-sm text-neutral-500">Fill this short form, then press the button. WhatsApp opens with your message ready to send.</p>
        </div>
        <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div class="flex flex-col gap-1.5">
            <label class="${LABEL}" for="enq-name">Your name <span class="text-brand-600">*</span></label>
            <input id="enq-name" name="name" type="text" required maxlength="100" autocomplete="name" placeholder="Dr. Ayesha Khan" class="${FIELD}">
          </div>
          <div class="flex flex-col gap-1.5">
            <label class="${LABEL}" for="enq-clinic">Clinic or patient</label>
            <input id="enq-clinic" name="clinic" type="text" autocomplete="organization" placeholder="Smile Dental Studio, Lahore" class="${FIELD}">
          </div>
        </div>
        <div class="flex flex-col gap-1.5">
          <label class="${LABEL}" for="enq-service">Service <span class="text-brand-600">*</span></label>
          <select id="enq-service" name="service" required class="${FIELD} appearance-none">
            <option value="" disabled selected>Choose a service</option>
            ${SERVICES.map((s) => `<option value="${escapeHtml(s.name)}">${escapeHtml(s.name)}</option>`).join("")}
            <option value="Other / not sure yet">Other / not sure yet</option>
          </select>
        </div>
        <div class="flex flex-col gap-1.5">
          <label class="${LABEL}" for="enq-message">Case details <span class="text-brand-600">*</span></label>
          <textarea id="enq-message" name="message" rows="4" required maxlength="1200" placeholder="Tooth numbers, shade, scan type, city for a home visit, and when you need the case." class="${FIELD} resize-y"></textarea>
        </div>
        <p id="enq-error" class="hidden text-sm text-red-600" role="alert">Please add your name, a service and the case details.</p>
        <button type="submit" class="lg-btn lg-btn--prominent inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white">
          ${icon("chat-bubble-oval-left", 16, "#ffffff")}<span>Send on WhatsApp</span>
        </button>
        <p id="enq-status" class="hidden text-sm text-neutral-500" role="status"></p>
        <p class="text-xs text-neutral-400">No online payment. We reply on WhatsApp to confirm the price and the delivery time.</p>
      </form>
    </div>
  </section>

  <section class="mx-auto w-full max-w-[1200px] px-4 pb-16">
    <div class="flex flex-col items-center gap-2 pb-8 text-center">
      <p class="reveal font-sf-mono text-xs uppercase tracking-wider text-brand-600">Our locations</p>
      <h2 class="reveal pb-0.5 text-center font-ivy-pesto text-h2 font-normal leading-[1.3] MeetInstructGradient">Find the lab</h2>
      <p class="reveal text-sm text-neutral-500">Directions, parking and a map for each location.</p>
    </div>
    <div class="grid grid-cols-1 gap-6 lg:grid-cols-2">
      ${SITE.locations
        .map(
          (l) => `<div class="reveal flex flex-col gap-4 rounded-8 border-1 border-neutral-250 bg-neutral-0 p-5 shadow-card">
            <div class="flex items-center gap-2">
              ${icon("map-pin", 16, "#0078F0")}
              <span class="font-sf-mono text-[10px] font-semibold uppercase tracking-wider text-brand-700">${l.label}</span>
            </div>
            <p class="font-ivy-pesto text-[28px] leading-[1.1] text-neutral-900">${l.city}</p>
            <p class="text-sm text-neutral-600">${l.address}</p>
            <p class="text-xs leading-relaxed text-neutral-500">${l.note}</p>
            <div class="overflow-hidden rounded-6 border border-neutral-200" data-map-facade>
              <div class="flex h-[240px] flex-col items-center justify-center gap-3 bg-neutral-100 p-4 text-center">
                <p class="text-sm font-medium text-neutral-800">Map of ${escapeHtml(l.city)}</p>
                <p class="max-w-xs text-xs leading-relaxed text-neutral-500">The interactive map is loaded from Google Maps only when you ask for it — nothing is sent to Google before that.</p>
                <button type="button" class="lg-btn lg-btn--plain inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold" data-map-load data-map-src="${escapeHtml(l.mapEmbed)}" data-map-title="Map of ${escapeHtml(l.city)}">Load map</button>
              </div>
            </div>
            <div class="flex flex-col gap-2 text-sm text-neutral-600">
              <p><span class="font-medium text-neutral-800">Directions:</span> ${l.directions}</p>
              <p><span class="font-medium text-neutral-800">Parking:</span> ${l.parking}</p>
            </div>
            <div class="flex flex-wrap gap-3">
              <a href="${escapeHtml(l.mapLink)}" target="_blank" rel="noopener" class="lg-btn lg-btn--plain inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold">Open in Google Maps</a>
            </div>
          </div>`,
        )
        .join("")}
    </div>
    ${
      SITE.googleBusinessProfile
        ? `<div class="mt-6 flex justify-center"><a href="${SITE.googleBusinessProfile}" target="_blank" rel="noopener" class="lg-btn lg-btn--plain inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold">View our Google Business Profile</a></div>`
        : ""
    }
  </section>

  <section class="mx-auto w-full max-w-[800px] px-4 pb-20">
    <div class="flex flex-col items-center gap-2 pb-8 text-center">
      <p class="reveal font-sf-mono text-xs uppercase tracking-wider text-brand-600">FAQ</p>
      <h2 class="reveal pb-0.5 text-center font-ivy-pesto text-h2 font-normal leading-[1.3] MeetInstructGradient">Before you message us</h2>
    </div>
    ${faqHTML(FAQS.slice(0, 4))}
  </section>`;
}

export function init() {
  // Map facades: swap the placeholder for the real Google embed on click.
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
    // Stay well inside practical wa.me URL limits; longer details can
    // follow in a second WhatsApp message.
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
}
