import { icon } from "./icons.js";
import { logoHTML } from "./brand.js";
import { whatsappGlyph } from "./whatsapp.js";
import { NAV_LINKS, SITE, SERVICES, waLink, WHATSAPP_DEFAULT_MESSAGE } from "./data/site.js";

const HEADER_STATE_AT = 28;

function brandIcon(name) {
  const size = name === "whatsapp" ? 26 : 24;
  return `<img src="/icons/${name}.svg" alt="" width="${size}" height="${size}" style="display:block" />`;
}

export function headerHTML() {
  // Progressive enhancement: a complete static nav (logo, page links,
  // WhatsApp CTA) is prerendered into #site-header so navigation works
  // before — and even if — the React island (header.jsx, Astryx) never
  // loads. When React mounts it replaces this fallback wholesale
  // (createRoot.render). The <nav> wraps the header so Astryx's mega menu
  // can anchor its panel to the bar.
  const fallbackLinks = NAV_LINKS.map(
    (l) =>
      `<li><a class="whitespace-nowrap rounded-full px-3 py-1.5 text-sm font-medium text-neutral-800 transition-colors hover:bg-white/70 hover:text-neutral-950" href="${l.href}">${l.label}</a></li>`,
  ).join("");
  return `<a href="#page-main" class="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[120] focus:rounded-full focus:bg-neutral-900 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white">Skip to content</a>
  <nav aria-label="Main" class="pointer-events-none fixed top-0 left-0 z-99 flex w-full justify-center px-5 sm:px-8 lg:px-10 xl:px-16 FadeOpacityIn">
    <header id="site-header" data-state="top" data-refract class="pointer-events-auto">
      <div class="header-row flex items-center justify-between gap-3" data-header-fallback>
        <a href="/" class="header-logo shrink-0" aria-label="${SITE.name} home">${logoHTML({ size: 36 })}</a>
        <ul class="nav-capsule flex min-w-0 items-center justify-center gap-1 overflow-x-auto" aria-label="Site pages">
          ${fallbackLinks}
        </ul>
        <a href="${waLink(WHATSAPP_DEFAULT_MESSAGE)}" target="_blank" rel="noopener" class="lg-btn lg-btn--plain inline-flex shrink-0 items-center gap-2 px-4 py-2.5 text-sm font-medium" aria-label="Chat with us on WhatsApp">${whatsappGlyph(18)}<span class="hidden sm:inline">WhatsApp</span></a>
      </div>
    </header>
  </nav>`;
}

// Footer "Services" column: fixed shortlist resolved against SERVICES.
export const QUICK_SERVICE_IDS = [
  "clear-aligner-planning",
  "clear-aligner-manufacturing",
  "zirconia-crowns",
  "veneers",
  "implant-planning",
  "home-intraoral-scan",
];

export function footerHTML() {
  const company = [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services.html" },
    { label: "Gallery", href: "/gallery.html" },
    { label: "Workflow", href: "/workflow.html" },
    { label: "FAQ", href: "/faq.html" },
    { label: "Contact", href: "/contact.html" },
  ];
  const quickServices = QUICK_SERVICE_IDS.map((id) => SERVICES.find((s) => s.id === id)).filter(Boolean);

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
              <img src="/icons/whatsapp.svg" alt="" width="16" height="16" style="display:block" /><span>WhatsApp the lab</span>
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
        <p class="text-sm text-neutral-500">© ${new Date().getFullYear()} ${SITE.name}. All rights reserved.</p>
        <button id="cookie-settings-button" class="text-sm text-neutral-600 cursor-pointer hover:text-neutral-900 transition-colors">Cookie Settings</button>
      </div>
    </div>
  </footer>`;
}

export function floatHTML() {
  const socialBtn = (s) => {
    const bg = "bg-white hover:bg-neutral-100";
    return `<a href="${s.href}" target="_blank" rel="noopener" aria-label="${s.name}" class="float-social ${bg} flex h-12 w-12 items-center justify-center rounded-full text-white shadow-lg transition-transform hover:scale-105">${brandIcon(s.icon)}</a>`;
  };
  return `<div class="float-stack fixed bottom-5 right-5 z-90 flex flex-col items-end gap-3 max-md:bottom-4 max-md:right-4">
    ${SITE.socials.map(socialBtn).join("")}
    <a href="${waLink(WHATSAPP_DEFAULT_MESSAGE)}" target="_blank" rel="noopener" aria-label="Chat on WhatsApp" style="position: relative;" class="float-wa flex h-14 w-14 items-center justify-center rounded-full bg-white shadow-lg transition-transform hover:scale-105">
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
          <a href="${waLink("Hello Digital Dental Solutions, I would like to start a case. Here are the details:")}" target="_blank" rel="noopener" class="lg-btn lg-btn--prominent inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white">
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
  // The <noscript> style undoes the JS-driven reveal hiding (.reveal starts
  // at opacity 0 in CSS) so the prerendered content stays readable with
  // JavaScript disabled or failed.
  return `${headerHTML()}
    <main id="page-main" tabindex="-1" class="flex min-h-[90vh] flex-col pt-[58px] outline-none md:pt-[70px]"></main>
    ${footerHTML()}
    ${floatHTML()}
    <noscript><style>.reveal{opacity:1 !important;transform:none !important}</style></noscript>`;
}

/* ------------------------------------------------------------------------- */

export function initShell({ container, lenis }) {
  const header = document.getElementById("site-header");

  // Mark the current page in the static nav fallback (the React island
  // sets its own current-page state when it mounts).
  header?.querySelectorAll("[data-header-fallback] ul a[href]").forEach((a) => {
    if (a.getAttribute("href") === location.pathname) a.setAttribute("aria-current", "page");
  });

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
    // getElementById + try/catch: querySelector(location.hash) throws on
    // hashes that are not valid CSS identifiers (e.g. "#123"), which used
    // to abort the rest of boot. decodeURIComponent can also throw on "%".
    let target = null;
    try {
      target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    } catch {
      target = null;
    }
    if (target) {
      setTimeout(() => {
        lenis.scrollTo(target, { offset: -90, duration: 1.2 });
        target.classList.add("is-visible");
      }, 350);
    }
  }
}
