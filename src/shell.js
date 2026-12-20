import { icon } from "./icons.js";
import { logoHTML } from "./brand.js";
import { whatsappGlyph } from "./whatsapp.js";
import { SITE, SERVICES, waLink, WHATSAPP_DEFAULT_MESSAGE } from "./data/site.js";

const HEADER_STATE_AT = 28;

function brandIcon(name) {
  if (name === "facebook") {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"/></svg>`;
  }
  if (name === "instagram") {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM5.838 12a6.162 6.162 0 1 0 12.324 0 6.162 6.162 0 0 0-12.324 0zM12 15.838a3.838 3.838 0 1 1 0-7.676 3.838 3.838 0 0 1 0 7.676zm4.968-6.04a1.44 1.44 0 1 1-2.88 0 1.44 1.44 0 0 1 2.88 0z"/></svg>`;
  }
  return "";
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

export function footerHTML() {
  const company = [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services.html" },
    { label: "Gallery", href: "/gallery.html" },
    { label: "Workflow", href: "/workflow.html" },
    { label: "Contact", href: "/contact.html" },
  ];
  const quickServices = ["clear-aligner-planning", "clear-aligner-manufacturing", "zirconia-crowns", "veneers", "implant-planning", "home-intraoral-scan"]
    .map((id) => SERVICES.find((s) => s.id === id))
    .filter(Boolean);

  return `<footer class="flex flex-col border-t border-neutral-200 bg-neutral-50 text-neutral-900">
    <div class="md:py-14 py-8">
      <div class="max-w-6xl px-4 mx-auto flex flex-col gap-10">
        <div class="flex justify-between items-start md:items-center gap-8 max-md:flex-col">
          <div class="flex flex-col gap-4">
            <a href="/" aria-label="${SITE.name} home" class="w-fit">${logoHTML({ size: 46 })}</a>
            <p class="text-sm text-neutral-600 max-w-md leading-relaxed">Digital dental lab for clear aligners, zirconia and E-max crowns, veneers, inlay/onlay, scan-based crowns and implant planning. Serving clinics and patients in Gujranwala, Lahore and across Pakistan.</p>
          </div>
          <div class="flex items-center gap-2">
            ${SITE.socials
              .map(
                (s) => `<a href="${s.href}" target="_blank" rel="noopener" aria-label="${s.name}" class="inline-flex h-10 w-10 items-center justify-center rounded-full bg-neutral-200 text-neutral-700 transition-colors hover:bg-neutral-300 hover:text-neutral-900">
              ${brandIcon(s.icon)}
            </a>`,
              )
              .join("")}
            <a href="${waLink(WHATSAPP_DEFAULT_MESSAGE)}" target="_blank" rel="noopener" class="lg-btn lg-btn--plain inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium">
              ${icon("chat-bubble-oval-left", 16, "#1d1d1f")}<span>WhatsApp the lab</span>
            </a>
          </div>
        </div>

        <div class="grid grid-cols-2 md:grid-cols-4 gap-8 text-sm">
          <div class="flex flex-col gap-3">
            <p class="font-sf-mono text-[11px] uppercase tracking-wider text-neutral-500">Company</p>
            ${company.map((l) => `<a class="text-neutral-700 hover:text-brand-600 transition-colors w-fit" href="${l.href}">${l.label}</a>`).join("")}
          </div>
          <div class="flex flex-col gap-3">
            <p class="font-sf-mono text-[11px] uppercase tracking-wider text-neutral-500">Services</p>
            ${quickServices.map((s) => `<a class="text-neutral-700 hover:text-brand-600 transition-colors w-fit" href="/services.html#${s.id}">${s.name}</a>`).join("")}
          </div>
          <div class="flex flex-col gap-3">
            <p class="font-sf-mono text-[11px] uppercase tracking-wider text-neutral-500">Contact</p>
            <a class="text-neutral-700 hover:text-brand-600 transition-colors w-fit" href="${waLink(WHATSAPP_DEFAULT_MESSAGE)}" target="_blank" rel="noopener">WhatsApp: ${SITE.phoneDisplay}</a>
            <a class="text-neutral-700 hover:text-brand-600 transition-colors w-fit" href="mailto:${SITE.email}">${SITE.email}</a>
            <p class="text-neutral-500">${SITE.hours}</p>
          </div>
          <div class="flex flex-col gap-3">
            <p class="font-sf-mono text-[11px] uppercase tracking-wider text-neutral-500">Where we work</p>
            ${SITE.locations.map((l) => `<p class="text-neutral-700"><span class="font-medium text-neutral-900">${l.city}</span><br><span class="text-neutral-500">${l.label}</span></p>`).join("")}
          </div>
        </div>
      </div>
    </div>
    <div class="flex gap-6 border-t border-neutral-200 py-6">
      <div class="flex gap-6 w-full max-w-6xl mx-auto md:justify-between justify-center items-center px-4 max-md:flex-wrap">
        <p class="text-sm text-neutral-500">© 2026 ${SITE.name}. All rights reserved.</p>
        <button id="cookie-settings-button" class="text-sm text-neutral-600 cursor-pointer hover:text-neutral-900 transition-colors">Cookie Settings</button>
      </div>
    </div>
  </footer>`;
}

export function floatHTML() {
  const socialBtn = (s) => {
    const bg =
      s.name === "Facebook"
        ? "bg-[#1877F2] hover:bg-[#166FE5]"
        : "bg-gradient-to-br from-[#f09433] via-[#dc2743] to-[#bc1888] hover:opacity-90";
    return `<a href="${s.href}" target="_blank" rel="noopener" aria-label="${s.name}" class="float-social ${bg} flex h-12 w-12 items-center justify-center rounded-full text-white shadow-lg transition-transform hover:scale-105">${brandIcon(s.icon)}</a>`;
  };
  return `<div class="float-stack fixed bottom-5 right-5 z-90 flex flex-col items-end gap-3 max-md:bottom-4 max-md:right-4">
    ${SITE.socials.map(socialBtn).join("")}
    <a href="${waLink(WHATSAPP_DEFAULT_MESSAGE)}" target="_blank" rel="noopener" aria-label="Chat on WhatsApp" style="position: relative;" class="float-wa wa-glass flex h-14 w-14 items-center justify-center rounded-full text-white shadow-lg transition-transform hover:scale-105">
      ${whatsappGlyph(26)}
    </a>
  </div>`;
}

export function ctaBandHTML() {
  return `<section class="w-full max-w-[1200px] mx-auto px-4 pb-20 reveal">
    <div class="relative overflow-hidden rounded-8 border border-neutral-200 bg-gradient-to-b from-brand-50 to-neutral-0 px-6 py-12 md:px-14 md:py-16 text-neutral-900">
      <div class="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand-500/10 blur-3xl"></div>
      <div class="pointer-events-none absolute -bottom-28 -left-16 h-72 w-72 rounded-full bg-brand-400/10 blur-3xl"></div>
      <div class="relative flex flex-col md:flex-row md:items-end justify-between gap-8">
        <div class="flex flex-col gap-3 max-w-xl">
          <p class="font-sf-mono text-xs uppercase tracking-wider text-brand-600">Start a case</p>
          <h2 class="text-h2 max-md:text-[32px] max-md:leading-[1.15] font-ivy-pesto font-normal leading-[1.2] MeetInstructGradient">Start your first case today.</h2>
          <p class="text-body text-neutral-600">Send the scans on WhatsApp. We confirm the price and the delivery time on WhatsApp — there is no online payment on this website.</p>
        </div>
        <div class="flex flex-wrap items-center gap-3">
          <a href="${waLink("Hello Digital Dental Solution, I would like to start a case. Here are the details:")}" target="_blank" rel="noopener" class="lg-btn lg-btn--prominent inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white">
            ${icon("chat-bubble-oval-left", 16, "#ffffff")}<span>WhatsApp us</span>
          </a>
          <a href="/contact.html" class="lg-btn lg-btn--plain inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold">
            <span>Contact the lab</span>${icon("arrow-right", 16, "#1d1d1f")}
          </a>
        </div>
      </div>
      <div class="relative mt-10 grid grid-cols-2 gap-3 text-sm md:grid-cols-4">
        ${["12–24h CAD turnaround", "~95% first-pass approval", "Gujranwala & Lahore", SITE.hours]
          .map(
            (t) => `<div class="flex items-center gap-2 rounded-5 bg-white px-3 py-2.5 ring-1 ring-neutral-200">
              ${icon("check-circle", 16, "#0078F0")}<span class="text-neutral-700">${t}</span>
            </div>`,
          )
          .join("")}
      </div>
    </div>
  </section>`;
}

export function pageHeroHTML({ eyebrow, title, subtitle }) {
  return `<section class="relative w-full overflow-hidden">
    <div class="pointer-events-none absolute inset-x-0 top-0 h-[70vh] bg-[radial-gradient(60%_60%_at_50%_0%,rgba(217,236,255,0.9),rgba(255,255,255,0)_70%)]"></div>
    <div class="pointer-events-none absolute -top-24 right-[10%] h-64 w-64 rounded-full bg-brand-100/70 blur-3xl"></div>
    <div class="relative mx-auto flex w-full max-w-[1200px] flex-col items-center gap-4 px-4 pb-10 pt-28 text-center md:pb-14 md:pt-36 FadeOpacityIn">
      <p class="font-sf-mono text-xs uppercase tracking-wider text-brand-600">${eyebrow}</p>
      <h1 class="max-w-4xl pb-0.5 text-center text-[44px] font-ivy-pesto font-normal leading-[1.15] tracking-[-0.02em] md:text-[58px] MeetInstructGradient">${title}</h1>
      <p class="max-w-2xl text-center text-t3 max-md:text-body text-neutral-500 font-regular">${subtitle}</p>
    </div>
  </section>`;
}

export function renderShell() {
  return `${headerHTML()}
    <main id="page-main" tabindex="-1" class="flex min-h-[90vh] flex-col pt-[58px] outline-none md:pt-[70px]"></main>
    ${footerHTML()}
    ${floatHTML()}`;
}

/* ------------------------------------------------------------------------- */

export function initShell({ container, lenis }) {
  const header = document.getElementById("site-header");

  /* ---------- Full-width header at the top, compact floating bar after scroll ---------- */
  let headerState = header.dataset.state || "top";
  function updateHeader() {
    const next = container.scrollTop > HEADER_STATE_AT ? "scrolled" : "top";
    if (next === headerState) return;
    headerState = next;
    header.dataset.state = next;
  }
  container.addEventListener("scroll", updateHeader, { passive: true });
  window.addEventListener("resize", updateHeader);
  updateHeader();

  /* ---------- Highlight a service card when arriving with a #hash ---------- */
  if (location.hash) {
    const target = document.querySelector(location.hash);
    if (target) {
      setTimeout(() => {
        lenis.scrollTo(target, { offset: -90, duration: 1.2 });
        target.classList.add("is-visible");
      }, 350);
    }
  }
}
