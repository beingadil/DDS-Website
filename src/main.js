import "./style.css";
import "./liquid-glass.css";
import "./home/tokens.css";
import "./home/base.css";
import "./home/hero.css";
import "./home/sections.css";
import "./home/sections2.css";
import "./home/glass.css";
import { renderShell } from "./shell.js";
import { mountHeader } from "./header.jsx";

const PAGES = {
  home: () => import("./pages/home.js"),
  services: () => import("./pages/services.js"),
  gallery: () => import("./pages/gallery.js"),
  workflow: () => import("./pages/workflow.js"),
  contact: () => import("./pages/contact.js"),
  faq: () => import("./pages/faq.js"),
  service: () => import("./pages/service.js"),
};

const rawPage = document.body.dataset.page || "home";
const [requested, variant] = rawPage.split(":");
const pageName = PAGES[requested] ? requested : "home";
const page = await PAGES[pageName]();

const container = document.getElementById("instruct-main-container");
const app = document.getElementById("app");

// 1. Shared shell: header, main slot, footer, floating WhatsApp button.
app.innerHTML = renderShell();

// 2. Page content into the main slot.
const mount = document.getElementById("page-main");
mount.innerHTML = page.render({ service: variant });

// 3. Everything below is not needed for the first paint. Load its code in
// lazy chunks, then start smooth scroll, the header island, and page scenes.
async function boot() {
  const lenisPromise = import("lenis");
  const behaviorsPromise = Promise.all([
    import("./intro.js"),
    import("./shell-init.js"),
    import("./reveal.js"),
    import("./cookie.js"),
  ]);

  const { default: Lenis } = await lenisPromise;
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

  mountHeader({ page: pageName === "service" ? "services" : pageName, lenis });

  const [{ initIntro }, { initShell }, { initReveal }, { initCookie }] = await behaviorsPromise;
  initIntro({ lenis });
  initShell({ container, lenis });
  page.init?.({ container, lenis });
  initReveal();
  initCookie();

  // Re-measure scroll triggers once images and fonts have settled (the home
  // page is image-heavy, so trigger start positions move after first paint).
  const [{ gsap }, { ScrollTrigger }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")]);
  gsap.registerPlugin(ScrollTrigger);
  window.addEventListener("load", () => ScrollTrigger.refresh());
  if (document.fonts?.ready) document.fonts.ready.then(() => ScrollTrigger.refresh());

  // Cursor, magnetic buttons and the lightbox are visual extras. Load them
  // after the page is interactive so they stay out of the first paint path.
  const idle =
    "requestIdleCallback" in window
      ? (fn) => window.requestIdleCallback(fn, { timeout: 1200 })
      : (fn) => window.setTimeout(fn, 120);
  idle(() => {
    Promise.all([import("./cursor.js"), import("./lightbox.js")])
      .then(([{ initCursor, initMagnetic }, { initLightbox }]) => {
        initCursor();
        initMagnetic();
        initLightbox({ lenis });
      })
      .catch(() => {});
  });

  // Liquid Glass refraction engine: progressive enhancement after the shell exists.
  import("./liquid-glass.js").catch(() => {});
}

boot().catch(() => {});
