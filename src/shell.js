import { logoHTML } from "./brand.js";
import { whatsappGlyph } from "./whatsapp.js";
import { SITE, SERVICES, waLink, WHATSAPP_DEFAULT_MESSAGE } from "./data/site.js";
import { arrowNE } from "./home/ui.js";

export const QUICK_SERVICE_IDS = [
  "clear-aligner-planning",
  "clear-aligner-manufacturing",
  "zirconia-crowns",
  "veneers",
  "implant-planning",
  "home-intraoral-scan",
];

function brandIcon(name) {
  const size = name === "whatsapp" ? 26 : 24;
  return `<img src="/icons/${name}.svg" alt="" width="${size}" height="${size}" style="display:block" />`;
}

export function headerHTML() {
  // The bar itself is a React island (header.jsx) built from Astryx
  // components; this keeps the skip link and the fixed nav shell. The <nav>
  // wraps the header so Astryx's mega menu can anchor its panel to the bar.
  return `<a href="#page-main" class="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[120] focus:rounded-full focus:bg-neutral-900 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white">Skip to content</a>
  <nav aria-label="Main" class="pointer-events-none fixed top-0 left-0 z-99 flex w-full justify-center px-5 sm:px-8 lg:px-10 xl:px-16 FadeOpacityIn">
    <header id="site-header" data-state="top" data-refract class="pointer-events-auto"></header>
  </nav>`;
}

/* Shared pre-footer CTA, used by inner pages (the home footer has its own). */
export function ctaBandHTML() {
  return `<section class="cta-band">
    <div class="cta-band-in">
      <p class="h-eyebrow h-eyebrow--light font-sf-mono"><i></i>Start a case</p>
      <h2 class="cta-band-title">Send your first case.<br><em>We take it from there.</em></h2>
      <div class="cta-band-actions">
        <a href="${waLink("Hello Digital Dental Solution, I would like to start a case. Here are the details:")}" target="_blank" rel="noopener" class="pill pill--green glass-btn glass-btn--green glass-flat">
          <span class="pill-ico">${whatsappGlyph(16)}</span><span>WhatsApp the lab</span>${arrowNE(15)}
        </a>
        <a href="/contact.html" class="pill pill--light glass-btn glass-btn--film glass-flat">Contact the lab ${arrowNE(15)}</a>
      </div>
    </div>
  </section>`;
}

export function footerHTML() {
  const explore = [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services.html" },
    { label: "Gallery", href: "/gallery.html" },
    { label: "Workflow", href: "/workflow.html" },
    { label: "FAQ", href: "/faq.html" },
    { label: "Contact", href: "/contact.html" },
  ];
  const quickServices = QUICK_SERVICE_IDS
    .map((id) => SERVICES.find((s) => s.id === id))
    .filter(Boolean);
  return `<footer class="sf" id="contact">
    <div class="sf-peek">
      <div class="wrap">
        <p class="h-eyebrow font-sf-mono"><i></i>Start a case</p>
        <p class="sf-peek-title" data-lines>
          <span class="tline"><span class="tline-in">Designed in our lab.</span></span>
          <span class="tline"><span class="tline-in"><em>Approved by you.</em></span></span>
        </p>
      </div>
    </div>

    <div class="sf-shell">
      <span class="sf-fill" aria-hidden="true"></span>
      <span class="sf-circle" data-sf-circle aria-hidden="true"></span>
      <div class="wrap sf-in">
        <div class="sf-top">
          <div class="sf-brandcol">
            <a href="/" aria-label="${SITE.name} home" class="sf-logo">${logoHTML({ dark: false, size: 46 })}</a>
            <h2 class="sf-title">Ready to send a case?<br><em>Start on WhatsApp.</em></h2>
            <p class="sf-note">Send the scans and prescription on WhatsApp. We confirm the price and the delivery time there. No online payment on this website.</p>
            <div class="sf-actions">
              <a href="${waLink("Hello Digital Dental Solution, I would like to start a case. Here are the details:")}" target="_blank" rel="noopener" class="pill pill--green pill--lg magnetic glass-btn glass-btn--green glass-flat" data-cursor="Chat">
                <span class="pill-ico">${whatsappGlyph(16)}</span><span class="hero-cta-label">Start a case on WhatsApp</span>${arrowNE(15)}
              </a>
              <a href="/contact.html" class="pill pill--ink glass-btn glass-btn--ink glass-flat">Contact the lab ${arrowNE(15)}</a>
            </div>
            <div class="sf-socials">
              ${[{ name: "WhatsApp", icon: "whatsapp", href: waLink(WHATSAPP_DEFAULT_MESSAGE) }, ...[...SITE.socials].reverse()]
                .map((s) => `<a href="${s.href}" target="_blank" rel="noopener" class="sf-social glass-3 glass-flat" aria-label="${s.name}" title="${s.name}">${brandIcon(s.icon)}</a>`)
                .join("")}
            </div>
            <p class="sf-hours font-sf-mono">${SITE.hours} · ${SITE.phoneDisplay}</p>
          </div>

          <div class="sf-cols">
            <div class="sf-col">
              <p class="sf-h font-sf-mono">Explore</p>
              ${explore.map((l) => `<a class="sf-link sf-link--roll" href="${l.href}"><span class="sf-link-roll"><span>${l.label}</span><span>${l.label}</span></span></a>`).join("")}
            </div>
            <div class="sf-col">
              <p class="sf-h font-sf-mono">Services</p>
              ${quickServices.map((s) => `<a class="sf-link sf-link--roll" href="/services.html#${s.id}"><span class="sf-link-roll"><span>${s.name}</span><span>${s.name}</span></span></a>`).join("")}
              <a class="sf-link sf-link--accent sf-link--roll" href="/services.html"><span class="sf-link-roll"><span>All 12 services</span><span>All 12 services</span></span> ${arrowNE(13)}</a>
            </div>
            <div class="sf-col sf-col--where">
              <p class="sf-h font-sf-mono">Where we work</p>
              ${SITE.locations
                .map(
                  (l) =>
                    `<p class="sf-place"><span class="sf-city">${l.city}</span><span class="sf-place-label">${l.label}</span><span class="sf-address">${l.address}</span></p>`,
                )
                .join("")}
              <a class="sf-link sf-link--roll" href="mailto:${SITE.email}"><span class="sf-link-roll"><span>${SITE.email}</span><span>${SITE.email}</span></span></a>
            </div>
          </div>
        </div>

        <div class="sf-bottom">
          <p>© 2026 ${SITE.name}. All rights reserved.</p>
          <button id="cookie-settings-button" type="button" class="sf-cookie">Cookie Settings</button>
        </div>
      </div>
    </div>
  </footer>`;
}

export function floatHTML() {
  const glassStyle =
    "background:rgba(255,255,255,.18);-webkit-backdrop-filter:blur(40px) saturate(1.8);backdrop-filter:blur(40px) saturate(1.8);box-shadow:inset 0 0 0 1px rgba(255,255,255,.45),0 12px 30px -18px rgba(6,10,14,.3);";
  const socialBtn = (s) =>
    `<a href="${s.href}" target="_blank" rel="noopener" aria-label="${s.name}" title="${s.name}" class="float-social flex h-12 w-12 items-center justify-center rounded-full transition-transform hover:scale-105" style="${glassStyle}">${brandIcon(s.icon)}</a>`;
  return `<div class="float-stack fixed bottom-5 right-5 z-90 flex flex-col items-end gap-3 max-md:bottom-4 max-md:right-4">
    ${SITE.socials.map(socialBtn).join("")}
    <a href="${waLink(WHATSAPP_DEFAULT_MESSAGE)}" target="_blank" rel="noopener" aria-label="Chat on WhatsApp" title="Chat on WhatsApp" class="float-wa flex h-12 w-12 items-center justify-center rounded-full transition-transform hover:scale-105" style="${glassStyle}">
      ${whatsappGlyph(22)}
    </a>
  </div>`;
}

/* Inner-page compact CTA is no longer bundled with the route links? Kept simple. */
export function pageHeroHTML({ eyebrow, title, subtitle }) {
  return `<section class="phero">
    <div class="phero-in">
      <p class="h-eyebrow font-sf-mono"><i></i>${eyebrow}</p>
      <h1 class="phero-title">${title}</h1>
      <p class="phero-sub">${subtitle}</p>
    </div>
  </section>`;
}

export function renderShell() {
  return `${headerHTML()}
    <main id="page-main" tabindex="-1" class="flex min-h-[90vh] flex-col pt-[58px] outline-none md:pt-[70px]"></main>
    ${footerHTML()}
    ${floatHTML()}
    <div class="scroll-progress" id="scroll-progress" aria-hidden="true"></div>
    <div class="page-wipe" id="page-wipe" aria-hidden="true"><span class="page-wipe-mark">Digital Dental Solution</span></div>`;
}
