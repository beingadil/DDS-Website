import "./style.css";
import "./liquid-glass.css";
import "./cursor.css";
import Lenis from "lenis";
import { renderShell, initShell } from "./shell.js";
import { initCookie } from "./cookie.js";
import { initCursor } from "./cursor.js";
import { initIntro } from "./intro.js";
import { initReveal } from "./reveal.js";
import { initLightbox } from "./lightbox.js";

// Each page is its own chunk, so a page only downloads the code it uses.
const PAGE_LOADERS = {
  home: () => import("./pages/home.js"),
  services: () => import("./pages/services.js"),
  gallery: () => import("./pages/gallery.js"),
  workflow: () => import("./pages/workflow.js"),
  contact: () => import("./pages/contact.js"),
  faq: () => import("./pages/faq.js"),
};

const requested = document.body.dataset.page || "home";
const pageName = PAGE_LOADERS[requested] ? requested : "home";

async function boot() {
  const page = await PAGE_LOADERS[pageName]();

  const container = document.getElementById("instruct-main-container");
  const app = document.getElementById("app");

  // The build prerenders the shell and page markup into #app. Reuse it when
  // present so crawlers and first paint keep the static HTML; otherwise render
  // it here as before.
  if (app.dataset.prerender !== "1") {
    // 1. Shared shell: header, main slot, footer, floating WhatsApp button.
    app.innerHTML = renderShell();

    // 2. Page content into the main slot.
    const mount = document.getElementById("page-main");
    mount.innerHTML = page.render();
  }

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

  const introPlaying = initIntro({ lenis });
  initShell({ container, lenis });
  initCursor();
  page.init?.({ container, lenis });
  initReveal();
  initLightbox({ lenis });
  initCookie();

  // 4. Header island (Astryx) and the Liquid Glass engine load in their own
  // chunks. On a first visit they wait for the intro to finish, so React, its
  // CSS and fonts stay off the first-paint path.
  const startDeferred = () => {
    import("./header.jsx")
      .then(({ mountHeader }) => {
        mountHeader({ page: pageName, lenis });
        if (introPlaying) {
          const logo = document.querySelector(".header-logo");
          if (logo) {
            logo.classList.add("logo-pulse");
            window.setTimeout(() => logo.classList.remove("logo-pulse"), 700);
          }
        }
      })
      .catch((error) => console.warn("Header could not start.", error));
    import("./liquid-glass.js").catch(() => {});
  };
  if (introPlaying) {
    window.addEventListener("dds:intro-finish", startDeferred, { once: true });
  } else {
    startDeferred();
  }
}

boot().catch((error) => console.error("App could not start.", error));
