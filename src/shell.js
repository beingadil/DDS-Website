import { icon } from "./icons.js";
import { setIcon } from "./icons-hydrate.js";
import { logoHTML } from "./brand.js";
import {
  SITE,
  NAV_LINKS,
  SERVICES,
  SERVICE_GROUPS,
  waLink,
  WHATSAPP_DEFAULT_MESSAGE,
} from "./data/site.js";

const HEADER_STATE_AT = 28;
const MOBILE_BREAKPOINT = 768;

const BTN_NAV =
  "group button flex items-center justify-center text-center font-semibold transition-all duration-200 rounded-5 px-3 py-2 text-neutral-900 bg-none hover:bg-neutral-200 active:bg-neutral-200 active:text-neutral-950 cursor-pointer w-fit";
const MOBILE_TOP_LINK =
  "flex items-center py-4 px-6 border-b border-neutral-200 text-base font-medium text-neutral-800 hover:bg-neutral-50";

const WHATSAPP_GLYPH = `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" width="26" height="26"><path d="M19.05 4.91A9.82 9.82 0 0 0 12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.004c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01Zm-7.01 15.24h-.004a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.24 8.23Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.25-.64.81-.78.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.015-.39.11-.51.11-.11.25-.29.37-.44.12-.14.16-.25.25-.41.08-.17.04-.31-.02-.44-.06-.12-.56-1.35-.77-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.44.06-.66.31-.23.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.11-.22-.17-.47-.29Z"/></svg>`;

function isActive(page, href) {
  const map = { home: "/", services: "/services.html", gallery: "/gallery.html", workflow: "/workflow.html", contact: "/contact.html" };
  return map[page] === href;
}

export function headerHTML(page = "home") {
  const links = NAV_LINKS.map((l) => {
    if (l.dropdown) {
      return `<div class="relative" id="services-menu">
        <button id="services-button" aria-expanded="false" aria-haspopup="true" class="${BTN_NAV}">
          <div class="relative flex"><div class="flex flex-row items-center gap-2 whitespace-nowrap justify-center">
            <span class="max-w-full truncate text-sm font-medium">${l.label}</span>
          </div></div>
        </button>
        <div id="services-dropdown" class="hidden"></div>
      </div>`;
    }
    return `<a class="${BTN_NAV} ${isActive(page, l.href) ? "bg-neutral-200/70" : ""}" href="${l.href}">
      <div class="relative flex"><div class="flex flex-row items-center gap-2 whitespace-nowrap justify-center">
        <span class="max-w-full truncate text-sm font-medium">${l.label}</span>
      </div></div>
    </a>`;
  }).join("");

  return `<nav>
    <div class="pointer-events-none fixed top-0 left-0 z-99 flex w-full justify-center FadeOpacityInWithLongDelay">
      <header id="site-header" data-state="top" class="pointer-events-auto">
        <span class="header-accent" aria-hidden="true"></span>
        <div class="header-row mx-auto flex w-full flex-row items-center justify-between gap-3 px-4 sm:px-6 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:px-10">
          <a href="/" aria-label="${SITE.name} home" class="header-logo flex w-fit items-center lg:justify-self-start">${logoHTML({ size: 46 })}</a>
          <div class="hidden flex-row items-center gap-1 md:flex lg:justify-self-center">${links}</div>
          <div class="flex flex-row items-center gap-2 lg:justify-self-end">
            <div class="header-only-full mr-3 hidden flex-col items-end leading-tight xl:flex">
              <span class="font-sf-mono text-[10px] font-semibold uppercase tracking-wider text-neutral-400">Digital dental lab</span>
              <span class="text-xs font-medium text-neutral-700">Gujranwala · Lahore</span>
            </div>
            <a href="${waLink(WHATSAPP_DEFAULT_MESSAGE)}" target="_blank" rel="noopener" class="max-md:hidden group inline-flex items-center gap-2 rounded-5 bg-brand-500 px-4 py-2.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-brand-600 active:bg-brand-700 shadow-[0_8px_20px_-8px_rgba(0,120,240,0.7)]">
              ${icon("chat-bubble-oval-left", 16, "#ffffff")}<span>WhatsApp us</span>
            </a>
            <button id="menu-toggle" aria-label="Open menu" aria-expanded="false" class="group button flex items-center justify-center rounded-5 bg-none p-2 text-center font-semibold text-neutral-900 transition-all duration-200 hover:bg-neutral-200 active:bg-neutral-200 active:text-neutral-950 cursor-pointer md:hidden">
              ${icon("bars-3", 20, "#14181b")}
            </button>
          </div>
        </div>
      </header>
    </div>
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

  return `<footer class="flex flex-col">
    <div class="bg-neutral-800 text-white md:py-14 py-8">
      <div class="max-w-6xl px-4 mx-auto flex flex-col gap-10">
        <div class="flex justify-between items-start md:items-center gap-8 max-md:flex-col">
          <div class="flex flex-col gap-4">
            <a href="/" aria-label="${SITE.name} home" class="w-fit">${logoHTML({ dark: true, size: 46 })}</a>
            <p class="text-sm text-neutral-400 max-w-md leading-relaxed">Digital dental lab for clear aligners, zirconia and E-max crowns, veneers, inlay/onlay, scan-based crowns and implant planning. Serving clinics and patients in Gujranwala, Lahore and across Pakistan.</p>
          </div>
          <div class="flex gap-2">
            <a href="${waLink(WHATSAPP_DEFAULT_MESSAGE)}" target="_blank" rel="noopener" class="inline-flex items-center gap-2 rounded-5 bg-white/10 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-white/15">
              ${icon("chat-bubble-oval-left", 16, "#ffffff")}<span>WhatsApp the lab</span>
            </a>
          </div>
        </div>

        <div class="grid grid-cols-2 md:grid-cols-4 gap-8 text-sm">
          <div class="flex flex-col gap-3">
            <p class="font-sf-mono text-[11px] uppercase tracking-wider text-neutral-500">Company</p>
            ${company.map((l) => `<a class="text-neutral-300 hover:text-white transition-colors w-fit" href="${l.href}">${l.label}</a>`).join("")}
          </div>
          <div class="flex flex-col gap-3">
            <p class="font-sf-mono text-[11px] uppercase tracking-wider text-neutral-500">Services</p>
            ${quickServices.map((s) => `<a class="text-neutral-300 hover:text-white transition-colors w-fit" href="/services.html#${s.id}">${s.name}</a>`).join("")}
          </div>
          <div class="flex flex-col gap-3">
            <p class="font-sf-mono text-[11px] uppercase tracking-wider text-neutral-500">Contact</p>
            <a class="text-neutral-300 hover:text-white transition-colors w-fit" href="${waLink(WHATSAPP_DEFAULT_MESSAGE)}" target="_blank" rel="noopener">WhatsApp: ${SITE.phoneDisplay}</a>
            <a class="text-neutral-300 hover:text-white transition-colors w-fit" href="mailto:${SITE.email}">${SITE.email}</a>
            <p class="text-neutral-400">${SITE.hours}</p>
          </div>
          <div class="flex flex-col gap-3">
            <p class="font-sf-mono text-[11px] uppercase tracking-wider text-neutral-500">Where we work</p>
            ${SITE.locations.map((l) => `<p class="text-neutral-300"><span class="font-medium text-white">${l.city}</span><br><span class="text-neutral-400">${l.label}</span></p>`).join("")}
          </div>
        </div>
      </div>
    </div>
    <div class="flex gap-6 bg-neutral-900 text-white py-6">
      <div class="flex gap-6 w-full max-w-6xl mx-auto md:justify-between justify-center items-center px-4 max-md:flex-wrap">
        <p class="text-sm text-neutral-500">© 2026 ${SITE.name}. All rights reserved.</p>
        <button id="cookie-settings-button" class="text-sm text-neutral-400 cursor-pointer hover:text-white transition-colors">Cookie Settings</button>
      </div>
    </div>
  </footer>`;
}

export function floatHTML() {
  return `<a href="${waLink(WHATSAPP_DEFAULT_MESSAGE)}" target="_blank" rel="noopener" aria-label="Chat on WhatsApp" class="float-wa fixed bottom-5 right-5 z-90 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white transition-transform duration-200 hover:scale-105 max-md:bottom-4 max-md:right-4">
    ${WHATSAPP_GLYPH}
  </a>`;
}

export function ctaBandHTML() {
  return `<section class="w-full max-w-[1200px] mx-auto px-4 pb-20 reveal">
    <div class="relative overflow-hidden rounded-8 bg-neutral-950 px-6 py-12 md:px-14 md:py-16 text-white">
      <div class="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand-500/30 blur-3xl"></div>
      <div class="pointer-events-none absolute -bottom-28 -left-16 h-72 w-72 rounded-full bg-brand-400/15 blur-3xl"></div>
      <div class="relative flex flex-col md:flex-row md:items-end justify-between gap-8">
        <div class="flex flex-col gap-3 max-w-xl">
          <p class="font-sf-mono text-xs uppercase tracking-wider text-brand-300">Start a case</p>
          <h2 class="text-h2 max-md:text-[32px] max-md:leading-[1.15] font-ivy-pesto font-normal leading-[1.2]">Start your first case today.</h2>
          <p class="text-body text-neutral-400">Send the scans on WhatsApp. We confirm the price and the delivery time on WhatsApp — there is no online payment on this website.</p>
        </div>
        <div class="flex flex-wrap items-center gap-3">
          <a href="${waLink("Hello Digital Dental Solution, I would like to start a case. Here are the details:")}" target="_blank" rel="noopener" class="inline-flex items-center gap-2 rounded-5 bg-brand-500 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-600">
            ${icon("chat-bubble-oval-left", 16, "#ffffff")}<span>WhatsApp us</span>
          </a>
          <a href="/contact.html" class="inline-flex items-center gap-2 rounded-5 px-5 py-3 text-sm font-semibold text-white ring-1 ring-white/15 transition-colors hover:bg-white/10">
            <span>Contact the lab</span>${icon("arrow-right", 16, "#ffffff")}
          </a>
        </div>
      </div>
      <div class="relative mt-10 grid grid-cols-2 gap-3 text-sm md:grid-cols-4">
        ${["12–24h CAD turnaround", "~95% first-pass approval", "Gujranwala & Lahore", SITE.hours]
          .map(
            (t) => `<div class="flex items-center gap-2 rounded-5 bg-white/[0.06] px-3 py-2.5 ring-1 ring-white/10">
              ${icon("check-circle", 16, "#86c5ff")}<span class="text-neutral-200">${t}</span>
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

export function renderShell(page) {
  return `${headerHTML(page)}
    <main id="page-main" class="flex min-h-[90vh] flex-col pt-[68px] md:pt-[82px]"></main>
    ${footerHTML()}
    ${floatHTML()}`;
}

/* ------------------------------------------------------------------------- */

function serviceIconBox(f) {
  return `<div class="flex h-8 w-8 shrink-0 items-center justify-center rounded-3 bg-brand-50">${icon(f.icon, 16, "#0078F0")}</div>`;
}

export function initShell({ container, lenis, page }) {
  const header = document.getElementById("site-header");
  const servicesMenu = document.getElementById("services-menu");
  const servicesButton = document.getElementById("services-button");
  const servicesDropdown = document.getElementById("services-dropdown");
  const menuToggle = document.getElementById("menu-toggle");
  const mobileRoot = document.getElementById("mobile-menu-root");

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

  /* ---------- Services dropdown ---------- */
  let dropdownOpen = false;
  const groups = SERVICE_GROUPS.filter((g) => g.id !== "all");
  const dropdownMarkup = `
    <div class="dropdown-enter absolute left-0 top-full z-50 mt-2 w-[640px] overflow-hidden rounded-5 border-1 border-neutral-200 bg-neutral-0 shadow-lg">
      <div class="columns-2 gap-x-3 p-3">
        ${groups
          .map(
            (g) => `<div class="mb-2 flex break-inside-avoid flex-col gap-0.5">
              <p class="px-3 pb-1 pt-2 font-sf-mono text-[10px] font-semibold uppercase tracking-wider text-neutral-400">${g.label}</p>
              ${SERVICES.filter((s) => s.group === g.id)
                .map(
                  (s) => `<a href="/services.html#${s.id}" class="flex items-start gap-3 rounded-3 px-3 py-2.5 transition-colors hover:bg-neutral-100">
                    ${serviceIconBox(s)}
                    <div class="flex flex-col">
                      <span class="text-sm font-medium text-neutral-800">${s.name}</span>
                      <span class="line-clamp-1 text-xs text-neutral-500">${s.short}</span>
                    </div>
                  </a>`,
                )
                .join("")}
            </div>`,
          )
          .join("")}
      </div>
      <a href="/services.html" class="flex items-center justify-between border-t border-neutral-200 bg-neutral-50 px-5 py-3 text-sm font-medium text-neutral-800 transition-colors hover:bg-neutral-100">
        <span>Explore all services</span>
        ${icon("arrow-right", 16, "#4C5257")}
      </a>
    </div>`;

  function setDropdown(open) {
    dropdownOpen = open;
    servicesButton.setAttribute("aria-expanded", String(open));
    if (open) {
      servicesDropdown.innerHTML = dropdownMarkup;
      servicesDropdown.classList.remove("hidden");
    } else {
      servicesDropdown.classList.add("hidden");
      servicesDropdown.innerHTML = "";
    }
  }
  servicesButton.addEventListener("click", (e) => {
    e.stopPropagation();
    setDropdown(!dropdownOpen);
  });
  document.addEventListener("click", (e) => {
    if (dropdownOpen && !servicesMenu.contains(e.target)) setDropdown(false);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && dropdownOpen) setDropdown(false);
  });

  /* ---------- Mobile menu ---------- */
  function mobileMenuMarkup() {
    const accGroups = groups
      .map(
        (g) => `<div class="mb-4 last:mb-0">
          <p class="mb-2 text-xs font-medium uppercase tracking-wider text-neutral-400">${g.label}</p>
          <div class="flex flex-col gap-1">
            ${SERVICES.filter((s) => s.group === g.id)
              .map(
                (s) => `<a href="/services.html#${s.id}" class="flex items-center gap-3 rounded-3 py-2.5 transition-colors hover:bg-neutral-50">
                  ${serviceIconBox(s)}
                  <div class="flex flex-col">
                    <span class="text-sm font-medium text-neutral-800">${s.name}</span>
                    <span class="text-xs text-neutral-500">${s.short}</span>
                  </div>
                </a>`,
              )
              .join("")}
          </div>
        </div>`,
      )
      .join("");

    return `<div class="fixed inset-0 z-60 flex h-dvh max-w-full flex-col overflow-hidden bg-white mobile-menu md:hidden" role="dialog" aria-modal="true" aria-label="Menu">
      <div class="flex flex-1 flex-col overflow-auto pb-8 pt-20" data-lenis-prevent>
        <a href="/" class="${MOBILE_TOP_LINK}">Home</a>
        <div>
          <button type="button" data-services-accordion aria-expanded="false" class="${MOBILE_TOP_LINK} w-full">
            <span>Services</span>
            <span data-chevron>${icon("chevron-down", 16, "#0078F0")}</span>
          </button>
          <div class="mobile-menu-collapse" data-open="false">
            <div><div class="px-6 py-4">${accGroups}</div></div>
          </div>
        </div>
        <a href="/gallery.html" class="${MOBILE_TOP_LINK}">Gallery</a>
        <a href="/workflow.html" class="${MOBILE_TOP_LINK}">Workflow</a>
        <a href="/contact.html" class="${MOBILE_TOP_LINK}">Contact</a>
        <div class="px-6 py-6">
          <a href="${waLink(WHATSAPP_DEFAULT_MESSAGE)}" target="_blank" rel="noopener" class="inline-flex w-full items-center justify-center gap-2 rounded-5 bg-brand-500 px-5 py-3 text-sm font-semibold text-white">
            ${icon("chat-bubble-oval-left", 16, "#ffffff")}<span>WhatsApp us</span>
          </a>
        </div>
      </div>
    </div>`;
  }

  let menuOpen = false;

  function setToggleIcon(open) {
    setIcon(menuToggle, open ? "x-mark" : "bars-3", 20, "#14181b");
    menuToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    menuToggle.setAttribute("aria-expanded", String(open));
  }

  function setMenu(open) {
    menuOpen = open;
    setToggleIcon(open);
    if (open) {
      mobileRoot.innerHTML = mobileMenuMarkup();
      lenis.stop();
      const accordion = mobileRoot.querySelector("[data-services-accordion]");
      const collapse = mobileRoot.querySelector(".mobile-menu-collapse");
      const iconSlot = accordion.querySelector("[data-chevron]");
      accordion.addEventListener("click", () => {
        const next = collapse.dataset.open !== "true";
        collapse.dataset.open = String(next);
        accordion.setAttribute("aria-expanded", String(next));
        iconSlot.innerHTML = icon(next ? "chevron-up" : "chevron-down", 16, "#0078F0");
      });
      mobileRoot.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => setMenu(false)));
    } else {
      mobileRoot.innerHTML = "";
      lenis.start();
    }
  }

  menuToggle.addEventListener("click", () => setMenu(!menuOpen));
  window.addEventListener("resize", () => {
    if (menuOpen && window.innerWidth >= MOBILE_BREAKPOINT) setMenu(false);
  });
  setToggleIcon(false);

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
