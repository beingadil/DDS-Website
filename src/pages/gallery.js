import "./gallery.css";
import "./service.css";
import { escapeHtml } from "../util.js";
import { ctaBandHTML } from "../shell.js";
import { GALLERY_CASES, GALLERY_FILTERS, img } from "../data/site.js";
import { createPicture } from "../data/picture.js";
import galleryManifest from "../data/image-manifest.gallery.json" with { type: "json" };
import { arrowL, arrowNE, arrowR } from "../home/ui.js";
import { initPageMotion, photoHeroHTML, wordsReveal } from "./page-hero.js";

const picture = createPicture(galleryManifest);

const HERO = {
  img: "lab/crown-check.jpg",
  alt: "Gloved technician checking a crown margin with tweezers in the lab",
};

function caseCardHTML(c, i) {
  return `<button type="button" data-case-tag="${c.tag}" data-lightbox-src="${img(c.image)}" data-lightbox-title="${escapeHtml(c.title)}" data-lightbox-note="${escapeHtml(c.note)}" class="gallery-card" data-cursor="Open">
    <figure class="gallery-fig">
      ${picture(c.image, { alt: c.title, sizes: "(max-width: 640px) 86vw, (max-width: 1024px) 50vw, 420px", loading: i < 4 ? "eager" : "lazy", decoding: "async" })}
      <span class="gallery-open" aria-hidden="true">${arrowNE(16)}</span>
    </figure>
    <span class="gallery-meta">
      <span class="gallery-tag font-sf-mono">${String(i + 1).padStart(2, "0")} · ${escapeHtml(c.tagLabel)}</span>
      <span class="gallery-name">${escapeHtml(c.title)}</span>
      <span class="gallery-note">${escapeHtml(c.note)}</span>
    </span>
  </button>`;
}

export function render() {
  const cards = GALLERY_CASES.map(caseCardHTML).join("");

  return `<div class="sp pg-gallery" data-gallery>
  ${photoHeroHTML({
    picture,
    img: HERO.img,
    alt: HERO.alt,
    stats: [
      ["12", "Case designs"],
      ["12–24h", "CAD turnaround"],
    ],
    lines: [
      ["Case", true],
      ["gallery", false],
    ],
    titleId: "gallery-title",
  })}
  <section class="gal">
    <div class="wrap gal-head">
      <div class="gal-head-main">
        <p class="sp-eyebrow"><i></i>CAD gallery</p>
        <h2 class="gal-title" data-pg-words>${wordsReveal("Real CAD cases")} <em>${wordsReveal("from our lab.")}</em></h2>
        <p class="gal-lede" data-pg-reveal>Crowns, bridges, implants, dentures and aligner setups designed by our technicians. Press any case to see it larger.</p>
      </div>
      <div class="gal-tools" data-pg-reveal>
        <div id="gallery-filters" class="gal-filters" role="tablist" aria-label="Case filters"></div>
        <div class="gal-arrows">
          <button type="button" class="gal-arrow" data-gallery-prev aria-label="Previous cases">${arrowL(18)}</button>
          <button type="button" class="gal-arrow" data-gallery-next aria-label="Next cases">${arrowR(18)}</button>
        </div>
      </div>
    </div>
    <div class="gallery-rail" data-gallery-rail data-pg-stagger data-lenis-prevent tabindex="0" role="group" aria-label="CAD cases, drag or scroll sideways">${cards}</div>
    <div class="wrap">
      <div class="gallery-progress" aria-hidden="true"><i data-gallery-bar></i></div>
      <p id="gallery-empty" class="hidden gallery-empty">No cases in this group yet.</p>
    </div>
  </section>
  ${ctaBandHTML()}
  <div id="lightbox-root"></div>
  </div>`;
}

export function init({ container } = {}) {
  const root = document.querySelector(".pg-gallery");
  const rail = document.querySelector("[data-gallery-rail]");
  const bar = document.querySelector("[data-gallery-bar]");
  const prev = document.querySelector("[data-gallery-prev]");
  const next = document.querySelector("[data-gallery-next]");
  const filtersEl = document.getElementById("gallery-filters");
  const empty = document.getElementById("gallery-empty");
  const cards = [...document.querySelectorAll(".gallery-card")];
  let active = "all";

  if (!rail) return;

  const motionCleanup = initPageMotion(root, container);

  function renderFilters() {
    filtersEl.innerHTML = GALLERY_FILTERS.map((f) => {
      const isActive = f.id === active;
      return `<button type="button" role="tab" aria-selected="${isActive}" data-filter="${f.id}" class="gal-pill${isActive ? " is-on" : ""}">${f.label}</button>`;
    }).join("");
  }

  function applyFilter() {
    let shown = 0;
    cards.forEach((card) => {
      const show = active === "all" || card.dataset.caseTag === active;
      card.classList.toggle("hidden", !show);
      if (show) shown += 1;
    });
    empty.classList.toggle("hidden", shown > 0);
    rail.scrollTo({ left: 0, behavior: "smooth" });
    window.setTimeout(progress, 320);
  }

  filtersEl.addEventListener("click", (event) => {
    const button = event.target.closest("[data-filter]");
    if (!button || button.dataset.filter === active) return;
    active = button.dataset.filter;
    renderFilters();
    applyFilter();
  });

  renderFilters();

  const step = () => {
    const card = rail.querySelector(".gallery-card:not(.hidden)");
    return card ? card.getBoundingClientRect().width + 20 : 360;
  };

  prev?.addEventListener("click", () => rail.scrollBy({ left: -step(), behavior: "smooth" }));
  next?.addEventListener("click", () => rail.scrollBy({ left: step(), behavior: "smooth" }));

  const progress = () => {
    if (!bar) return;
    const max = rail.scrollWidth - rail.clientWidth;
    bar.style.transform = `scaleX(${max > 0 ? (rail.scrollLeft / max).toFixed(4) : 0})`;
  };
  rail.addEventListener("scroll", progress, { passive: true });
  window.addEventListener("resize", progress);
  progress();

  // Drag to scroll with a mouse (touch scroll stays native).
  let down = false;
  let dragged = false;
  let startX = 0;
  let startLeft = 0;
  rail.addEventListener("pointerdown", (e) => {
    if (e.pointerType === "touch" || e.button !== 0) return;
    down = true;
    dragged = false;
    startX = e.clientX;
    startLeft = rail.scrollLeft;
    rail.classList.add("is-drag");
  });
  window.addEventListener("pointermove", (e) => {
    if (!down) return;
    const dx = e.clientX - startX;
    if (Math.abs(dx) > 5) dragged = true;
    if (dragged) rail.scrollLeft = startLeft - dx;
  });
  window.addEventListener("pointerup", () => {
    if (!down) return;
    down = false;
    rail.classList.remove("is-drag");
    window.setTimeout(() => {
      dragged = false;
    }, 30);
  });
  rail.addEventListener(
    "click",
    (e) => {
      if (dragged) {
        e.preventDefault();
        e.stopPropagation();
      }
    },
    true,
  );

  rail.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      rail.scrollBy({ left: step(), behavior: "smooth" });
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      rail.scrollBy({ left: -step(), behavior: "smooth" });
    }
  });

  return motionCleanup;
}
