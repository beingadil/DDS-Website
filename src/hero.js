import { icon } from "./icons.js";
import { asset, img, waLink } from "./data/site.js";
import { whatsappGlyph } from "./whatsapp.js";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const START_CASE_MESSAGE =
  "Hello Digital Dental Solutions, I would like to start a case. Here are the details:";

// 3D looks in the hero switcher. Each look names the service it shows.
const HERO_LOOKS = [
  { id: "gold", look: "Gold glass", service: "Zirconia Crowns" },
  { id: "aligner", look: "Clear aligner", service: "Clear Aligners" },
  { id: "ivory", look: "Ivory scan", service: "Scan-based Zirconia" },
];

// Full-bleed kinetic headline wall. Every phrase is existing site copy or a
// real service of the lab, so the moving type stays factual. Rows alternate
// direction; solid and outline rows alternate too. `speed` is px/s at desktop.
const HERO_ROWS = [
  {
    dir: "left",
    style: "solid",
    speed: 96,
    phrases: [
      "Every smile starts with a design that fits.",
      "Designed in one lab, approved by you.",
      "Digital Dental Solutions",
    ],
  },
  {
    dir: "right",
    style: "outline",
    speed: 88,
    phrases: ["Clear Aligner Planning", "Implant Planning", "Clear Aligner Manufacturing"],
  },
  {
    dir: "left",
    style: "solid",
    speed: 92,
    phrases: ["Zirconia Crowns", "E-max Crowns", "Lithium Disilicate", "Veneers"],
  },
  {
    dir: "right",
    style: "outline",
    speed: 86,
    phrases: ["12-24h CAD turnaround", "~95% first-pass approval", "Gujranwala & Lahore"],
  },
  {
    dir: "left",
    style: "solid",
    speed: 100,
    phrases: ["Veneers", "Inlay / Onlay", "Endo Crowns", "Scan-based Zirconia Crowns"],
  },
  {
    dir: "right",
    style: "outline",
    speed: 90,
    phrases: ["Home Intraoral Scan", "Scan-based PFM Crowns", "Clear Aligner Planning"],
  },
  // Extra rows only shown on phones so nine shorter rows fill the stage.
  {
    dir: "left",
    style: "solid",
    speed: 94,
    extra: true,
    phrases: ["E-max Crowns", "Veneers", "Inlay / Onlay", "Endo Crowns"],
  },
  {
    dir: "right",
    style: "outline",
    speed: 90,
    extra: true,
    phrases: ["Clear Aligner Manufacturing", "Implant Planning", "Clear Aligner Planning"],
  },
  {
    dir: "left",
    style: "solid",
    speed: 98,
    extra: true,
    phrases: ["Every smile starts with a design that fits.", "12-24h CAD turnaround", "Gujranwala & Lahore"],
  },
];

gsap.registerPlugin(ScrollTrigger);

const escapeText = (value) => value.replace(/&/g, "&amp;").replace(/</g, "&lt;");

function rowHTML(row) {
  // One "unit" is the phrase list with a blue dot after every phrase; the
  // track holds two identical units, so sliding it by 50% loops seamlessly.
  const unit = row.phrases
    .map((phrase) => `<span class="hero-item">${escapeText(phrase)}</span><i class="hero-dot"></i>`)
    .join("");
  return `<div class="hero-row hero-row--${row.style}${row.extra ? " hero-row--extra" : ""}" data-dir="${row.dir}" data-speed="${row.speed}">
    <div class="hero-track font-ivy-pesto"><div class="hero-unit">${unit}</div><div class="hero-unit">${unit}</div></div>
  </div>`;
}

// Home hero: a full-bleed wall of headline type streaming left and right across
// the whole stage, with the real upper-arch scan centred above it on a soft
// white halo so the rows flow behind the object without colliding with it. The
// mesh is the public-domain NIH scan already in the project - no AI-generated
// image or model.
export function heroHTML() {
  return `<section class="hero-stage relative isolate w-full overflow-hidden">
    <h1 class="sr-only">Digital Dental Solutions: clear aligners, crowns and implant planning in one dental lab.</h1>

    <!-- Full-bleed kinetic headline wall -->
    <div class="hero-kinetic" aria-hidden="true">${HERO_ROWS.map(rowHTML).join("")}</div>

    <!-- The real upper-arch scan, centred above the rows -->
    <div class="hero-object-wrap">
      <div class="hero-object">
        <canvas id="hero-glass" class="hero-glass-canvas hidden" tabindex="0" role="img" aria-label="Real 3D scan of upper and lower dental arches in gold glass, a full set of teeth in a closed bite - drag, or use the left and right arrow keys, to rotate"></canvas>
        <div id="hero-fallback" class="absolute inset-0 flex items-center justify-center">
          <img src="${img("hero/arch-fallback.webp")}" alt="Gold glass 3D model of the upper and lower dental arches" fetchpriority="high" decoding="async" class="h-[80%] max-h-[460px] w-auto max-w-[80%] object-contain drop-shadow-[0_30px_50px_rgba(9,10,12,0.16)]">
        </div>
      </div>
    </div>

    <!-- One bottom rail: existing copy on the left, actions on the right -->
    <div class="hero-front">
      <div class="hero-front-inner">
        <div class="hero-looks" role="group" aria-label="Change the 3D teeth look">
          <span class="hero-looks-thumb" aria-hidden="true"></span>
          ${HERO_LOOKS.map(
            (l) => `<button type="button" data-hero-look="${l.id}" class="hero-look" aria-pressed="false">
              <span class="hero-look-dot hero-look-dot--${l.id}" aria-hidden="true"></span>
              <span class="hero-look-text">
                <span class="hero-look-name">${l.look}</span>
                <span class="hero-look-service">${l.service}</span>
              </span>
            </button>`,
          ).join("")}
        </div>
        <div class="hero-front-row">
          <div class="hero-front-copy">
            <p class="hero-lede m-0 text-[13.5px] leading-relaxed text-neutral-600">
              Digital Dental Solutions is a digital dental lab for clear aligners, zirconia and E-max crowns, veneers and implant planning - designed in one lab, approved by you.
            </p>
            <p class="hero-trust m-0 text-[11px] tracking-[0.02em] text-neutral-500">12-24h CAD turnaround - ~95% first-pass approval - Gujranwala &amp; Lahore</p>
          </div>
          <div class="hero-front-actions">
            <a href="${waLink(START_CASE_MESSAGE)}" target="_blank" rel="noopener" class="hero-cta-primary group inline-flex items-center gap-3 rounded-full bg-brand-500 py-1.5 pl-1.5 pr-6 text-white shadow-[0_18px_36px_-14px_rgba(0,120,240,0.65)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-600 active:translate-y-0">
              <span class="flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white">${whatsappGlyph(18)}</span>
              <span class="text-[15px] font-semibold">Start a case</span>
              <span class="transition-transform duration-200 group-hover:translate-x-0.5">${icon("arrow-right", 16, "#ffffff")}</span>
            </a>
            <a href="/services.html" class="hero-cta-ghost inline-flex items-center gap-2 rounded-full border border-neutral-300 bg-white/70 px-5 py-3 text-[14px] font-semibold text-neutral-800 transition-colors hover:border-brand-400 hover:text-brand-600">
              See services${icon("arrow-right", 15, "#0078F0")}
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>`;
}

export function initHero({ container } = {}) {
  const canvas = document.getElementById("hero-glass");
  const fallback = document.getElementById("hero-fallback");
  const heroObject = document.querySelector(".hero-object");
  if (!canvas) return;

  // Scroll progress of the hero section (0 at rest, 1 once it has scrolled
  // out). Lenis moves the real scroll position, so this stays smooth.
  const hero = document.querySelector(".hero-stage");
  const getProgress = () => {
    if (!hero) return 0;
    const rect = hero.getBoundingClientRect();
    const height = rect.height || window.innerHeight || 1;
    return Math.min(Math.max(-rect.top / height, 0), 1);
  };

  const showFallback = () => {
    canvas.classList.add("hidden");
    if (fallback) fallback.hidden = false;
    if (heroObject) heroObject.dataset.fallbackOnly = "1";
    // The look switcher changes a 3D model that is not running.
    document.querySelector(".hero-looks")?.setAttribute("hidden", "");
  };

  // The 3D model is ready: swap the static image for the live canvas with a
  // short fade so the change does not pop.
  const show3D = () => {
    if (fallback) fallback.hidden = true;
    if (heroObject) delete heroObject.dataset.fallbackOnly;
    canvas.classList.remove("hidden");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    try {
      canvas.animate([{ opacity: 0 }, { opacity: 1 }], {
        duration: 420,
        easing: "cubic-bezier(.16,1,.3,1)",
        fill: "both",
      });
    } catch {}
  };

  let arch = null;
  // Free the WebGL renderer/context on real navigation away. Skipped when
  // the page enters the back/forward cache (persisted), where the viewer
  // must survive for the restore.
  window.addEventListener(
    "pagehide",
    (e) => {
      if (!e.persisted) arch?.dispose?.();
    },
    { once: true },
  );

  // Look switcher: gold glass, clear aligner, ivory scan. Hidden when the 3D
  // model cannot load, so the buttons never point at nothing.
  const lookButtons = [...document.querySelectorAll("[data-hero-look]")];
  const lookThumb = document.querySelector(".hero-looks-thumb");
  const hideLooks = () => document.querySelector(".hero-looks")?.setAttribute("hidden", "");
  const moveThumb = (button) => {
    if (!lookThumb || !button) return;
    lookThumb.style.width = `${button.offsetWidth}px`;
    lookThumb.style.transform = `translateX(${button.offsetLeft}px)`;
  };

  // Load the 3D engine in the background. The hero text and rows start at once
  // and never wait for this chunk, so the animation keeps running on slow laptops.
  // On a first visit the chunk waits for the brand intro to finish, so the big
  // 3D library stays off the first-paint path. Without an intro it loads after
  // the page load event.
  const start3D = () => {
    import("./three/glass-arch.js")
      .then(({ initGlassArch }) => {
        arch = initGlassArch(canvas, { url: asset("models/upper-arch-scan.glb"), onError: showFallback, onReady: show3D, getProgress });
        if (!arch) {
          showFallback();
          hideLooks();
          return;
        }
        const applyLook = (id) => {
          arch.setLook(id);
          lookButtons.forEach((b) => {
            const on = b.dataset.heroLook === id;
            b.classList.toggle("is-active", on);
            b.setAttribute("aria-pressed", String(on));
            if (on) moveThumb(b);
          });
        };
        lookButtons.forEach((b) => b.addEventListener("click", () => applyLook(b.dataset.heroLook)));
        applyLook(HERO_LOOKS[0].id);
        // Widths settle once the webfonts are in, and change again on resize.
        document.fonts?.ready.then(() => moveThumb(document.querySelector("[data-hero-look].is-active")));
        window.addEventListener("resize", () => moveThumb(document.querySelector("[data-hero-look].is-active")));
      })
      .catch((error) => {
        console.warn("Hero 3D preview could not start.", error);
        showFallback();
        hideLooks();
      });
  };
  if (document.documentElement.classList.contains("intro-open")) {
    window.addEventListener("dds:intro-finish", start3D, { once: true });
  } else if (document.readyState === "complete") {
    start3D();
  } else {
    window.addEventListener("load", start3D, { once: true });
  }

  // GSAP: entrance once, kinetic rows, then depth parallax tied to the Lenis
  // scroll position. Reduced motion gets the static wall, arch and rail.
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  // ---- Kinetic rows ------------------------------------------------------
  // Each track holds two identical units. Sliding xPercent 0 -> -50 loops
  // seamlessly for rows going left; -50 -> 0 for rows going right. Tracks are
  // rebuilt per breakpoint with gsap.matchMedia so hidden phone-only rows
  // measure correctly when they appear.
  let marqueeTweens = [];
  let heroVisible = true;

  const buildMarquees = () => {
    marqueeTweens = [];
    gsap.utils.toArray(".hero-track").forEach((track) => {
      if (!track.offsetParent) return;
      const row = track.parentElement;
      const goesLeft = row.dataset.dir !== "right";
      const speed = Number(row.dataset.speed) || 90;
      const distance = track.scrollWidth / 2;
      if (!distance) return;
      const tween = gsap.fromTo(
        track,
        { xPercent: goesLeft ? 0 : -50 },
        {
          xPercent: goesLeft ? -50 : 0,
          duration: Math.max(distance / speed, 8),
          ease: "none",
          repeat: -1,
        },
      );
      if (!heroVisible) tween.pause();
      marqueeTweens.push(tween);
    });
  };

  const mm = gsap.matchMedia();
  mm.add("(min-width: 640px)", buildMarquees);
  mm.add("(max-width: 639px)", buildMarquees);

  // Pause the rows while the hero is off-screen.
  if ("IntersectionObserver" in window && hero) {
    new IntersectionObserver(
      ([entry]) => {
        heroVisible = entry.isIntersecting;
        marqueeTweens.forEach((tween) => (heroVisible ? tween.resume() : tween.pause()));
      },
      { threshold: 0.02 },
    ).observe(hero);
  }

  // ---- Entrance ----------------------------------------------------------
  gsap.from(".hero-row", {
    opacity: 0,
    yPercent: 16,
    duration: 1.05,
    ease: "power3.out",
    stagger: 0.055,
    delay: 0.05,
  });
  gsap.from(".hero-object", { opacity: 0, scale: 0.92, duration: 1.5, ease: "expo.out", delay: 0.18 });
  // Rail copy and buttons slide up only; they never start from opacity 0, so
  // they stay readable even if the animation is paused or interrupted.
  gsap.from(".hero-front-copy > *, .hero-front-actions", {
    y: 18,
    duration: 0.8,
    ease: "power3.out",
    stagger: 0.08,
    delay: 0.3,
  });

  // ---- Scroll parallax ---------------------------------------------------
  if (!container) return;
  ScrollTrigger.create({
    trigger: ".hero-stage",
    scroller: container,
    start: "top top",
    end: "bottom top",
    scrub: true,
    onUpdate: (self) => {
      const p = self.progress;
      gsap.set(".hero-kinetic", { y: -24 * p });
      gsap.set(".hero-object", { y: 34 * p });
      // Keep the white scrim in place and the rail copy fully readable;
      // the rail only drifts a little as the hero scrolls out.
      gsap.set(".hero-front-inner", { y: 14 * p });
    },
  });
}
