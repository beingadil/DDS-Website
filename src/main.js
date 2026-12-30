import "./style.css";
import "./liquid-glass.css";
import "./home/tokens.css";
import "./home/base.css";
import "./home/hero.css";
import "./home/sections.css";
import "./home/sections2.css";
import "./home/glass.css";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { renderShell, initShell } from "./shell.js";
import { mountHeader } from "./header.jsx";
import { initCookie } from "./cookie.js";
import { initIntro } from "./intro.js";
import { initReveal } from "./reveal.js";
import { initCursor, initMagnetic } from "./cursor.js";
import { initLightbox } from "./lightbox.js";
import * as home from "./pages/home.js";
import * as services from "./pages/services.js";
import * as gallery from "./pages/gallery.js";
import * as workflow from "./pages/workflow.js";
import * as contact from "./pages/contact.js";
import * as faq from "./pages/faq.js";

const PAGES = { home, services, gallery, workflow, contact, faq };
const requested = document.body.dataset.page || "home";
const pageName = PAGES[requested] ? requested : "home";
const page = PAGES[pageName];

const container = document.getElementById("instruct-main-container");
const app = document.getElementById("app");

// 1. Shared shell: header, main slot, footer, floating WhatsApp button.
app.innerHTML = renderShell();

// 2. Page content into the main slot.
const mount = document.getElementById("page-main");
mount.innerHTML = page.render();

// 3. Lenis smooth scroll on the app container (same setup as the source).
const lenis = new Lenis({
  wrapper: container,
  content: container.firstElementChild,
  lerp: 0.1,
  smoothWheel: true,
});

function raf(time) {
  lenis.raf(time);
  requestAnimationFrame(raf);
}
requestAnimationFrame(raf);

// 4. Header island (Astryx), brand intro, then behaviours (scroll is held while the intro plays).
mountHeader({ page: pageName, lenis });
initIntro({ lenis });
initShell({ container, lenis });
page.init?.({ container, lenis });
initReveal();
initCursor();
initMagnetic();
initLightbox();
initCookie();

// Re-measure scroll triggers once images and fonts have settled (the home page
// is image-heavy, so trigger start positions move after first paint).
gsap.registerPlugin(ScrollTrigger);
window.addEventListener("load", () => ScrollTrigger.refresh());
if (document.fonts?.ready) document.fonts.ready.then(() => ScrollTrigger.refresh());

// Liquid Glass refraction engine: progressive enhancement after the shell exists.
import("./liquid-glass.js").catch(() => {});
