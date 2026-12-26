import { icon } from "./icons.js";
import { asset, img, vid } from "./data/site.js";
import { MEET_STEPS } from "./data/site.js";

const SMALL_QUERY = "(max-width: 767px)";
const clamp01 = (v) => Math.min(Math.max(v, 0), 1);

const MOBILE_IMAGES = {
  scan: "cad/all-on-6-design.jpeg",
  design: "cad/bridge-design.jpeg",
  deliver: "home/aligner-manufacturing.webp",
};

function stepHTML(step, i) {
  const active = i === 0;
  const innerPos = active ? "translate-y-0" : i < 0 ? "-translate-y-2" : "translate-y-2";
  return `<div class="flex flex-col max-md:max-w-[320px] max-md:mx-auto" data-step="${step.id}" data-active="${active}">
    <div class="flex gap-3 items-center py-4">
      <div data-step-icon class="transition-opacity duration-300 ${active ? "opacity-100" : "opacity-55"}">${icon(step.icon, 16, "#0078F0")}</div>
      <span data-step-label class="uppercase tracking-wider text-xs font-semibold font-sf-mono transition-colors duration-300 ${active ? "text-brand-600" : "text-neutral-400"}">${step.label}</span>
    </div>
    <div data-step-collapse class="grid transition-[grid-template-rows,opacity] duration-500 ease-out ${active ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}">
      <div class="overflow-hidden min-h-0">
        <div data-step-inner class="flex flex-col gap-2 pb-4 transition-transform duration-500 ease-out ${innerPos}">
          <h3 class="font-ivy-pesto text-[52px] leading-[1.1] pb-2 transition-colors duration-500 StickyTitleGradient">
            ${step.title.map((line) => `<span class="block">${line}</span>`).join("")}
          </h3>
          <p data-step-desc class="text-body leading-relaxed transition-colors duration-500 text-neutral-500">${step.description}</p>
        </div>
      </div>
    </div>
    <div class="h-px w-full bg-neutral-250"></div>
  </div>`;
}

function scanCardHTML() {
  return `<div data-meet-card="scan">
    <div class="relative flex h-[780px] w-[821px] max-w-full items-center justify-center overflow-hidden rounded-8 bg-gradient-to-b from-brand-50 to-brand-100 max-md:h-[560px]">
      <div class="pointer-events-none absolute inset-x-0 top-0 z-10 h-44 bg-gradient-to-b from-white/80 to-transparent"></div>
      <div class="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-44 bg-gradient-to-t from-white/60 to-transparent"></div>
      <canvas id="arch-canvas" class="arch-canvas absolute inset-0 z-[5] hidden" tabindex="0" aria-label="Interactive 3D scan of real upper and lower dental arches — drag, or use the left and right arrow keys, to rotate"></canvas>
      <img id="arch-fallback" alt="Digital dental arch model" class="absolute inset-0 h-full w-full object-cover" src="${img("cad/all-on-6-design.jpeg")}">
      <div class="pointer-events-none absolute left-5 top-5 z-20 flex items-center gap-2 rounded-6 bg-white/80 px-3 py-2 ring-1 ring-white/70 backdrop-blur">
        ${icon("cube-transparent", 16, "#0078F0")}<span class="font-sf-mono text-[11px] font-semibold uppercase tracking-wider text-neutral-600">Real-time 3D scan</span>
      </div>
      <div class="pointer-events-none absolute bottom-5 left-5 z-20 flex items-center gap-2 rounded-6 bg-white/80 px-3 py-2 ring-1 ring-white/70 backdrop-blur">
        <span class="text-xs font-medium text-neutral-600">Drag to rotate the real scan</span>
      </div>
      <div class="pointer-events-none absolute inset-0 z-20 rounded-8 opacity-3 ring-1 ring-neutral-950 inset-ring-1"></div>
    </div>
  </div>`;
}

function designCardHTML() {
  const items = [
    { src: "cad/posterior-crown-design.jpeg", alt: "Posterior zirconia crown CAD design", rot: -5, cls: "left-[7%] top-[11%] w-[50%]" },
    { src: "cad/bridge-design.jpeg", alt: "Bridge CAD design", rot: 4, cls: "right-[6%] top-[30%] w-[48%]" },
    { src: "cad/implant-crown-design.jpeg", alt: "Implant crown CAD design", rot: 2, cls: "left-[27%] bottom-[6%] w-[44%]" },
  ];
  return `<div data-meet-card="design">
    <div class="relative flex h-[780px] w-[821px] max-w-full items-center justify-center overflow-hidden rounded-8 bg-neutral-100 max-md:h-[560px]">
      <div class="absolute inset-0 bg-gradient-to-br from-brand-50 via-white to-neutral-100"></div>
      <div class="absolute bottom-0 left-8 right-8 top-8 rounded-[28px] border border-white/70 bg-white/40 backdrop-blur-xs"></div>
      <div class="relative z-10 h-full w-full" data-cad-stack>
        ${items
          .map(
            (it) => `<figure data-cad-item data-rot="${it.rot}" class="absolute ${it.cls} overflow-hidden rounded-6 bg-neutral-950 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.45)] ring-1 ring-white/10">
              <img src="${img(it.src)}" alt="${it.alt}" loading="lazy" class="h-auto w-full">
            </figure>`,
          )
          .join("")}
      </div>
      <div class="pointer-events-none absolute left-5 top-5 z-20 flex items-center gap-2 rounded-6 bg-white/80 px-3 py-2 ring-1 ring-white/70 backdrop-blur">
        ${icon("paint-brush", 16, "#0078F0")}<span class="font-sf-mono text-[11px] font-semibold uppercase tracking-wider text-neutral-600">exocad · 3Shape</span>
      </div>
      <div class="pointer-events-none absolute bottom-5 right-5 z-20 flex items-center gap-2 rounded-6 bg-white/80 px-3 py-2 ring-1 ring-white/70 backdrop-blur">
        <span class="text-xs font-medium text-neutral-600">Real CAD cases from our lab</span>
      </div>
      <div class="pointer-events-none absolute inset-0 z-20 rounded-8 opacity-3 ring-1 ring-neutral-950 inset-ring-1"></div>
    </div>
  </div>`;
}

function deliverCardHTML() {
  return `<div data-meet-card="deliver">
    <div class="relative flex h-[780px] w-[821px] max-w-full items-center justify-center overflow-hidden rounded-8 bg-neutral-100 max-md:h-[560px]">
      <video data-deliver-video class="absolute inset-0 h-full w-full object-cover opacity-80" muted loop playsinline preload="metadata" aria-label="Milling machine making a dental restoration">
        <source src="${vid("dental-milling-lab.mp4")}" type="video/mp4">
      </video>
      <div class="absolute inset-0 bg-gradient-to-b from-white/80 via-white/15 to-white/85"></div>
      <div class="absolute left-5 top-5 z-20 flex items-center gap-2 rounded-6 bg-white/85 px-3 py-2 ring-1 ring-neutral-200 backdrop-blur">
        ${icon("play", 16, "#0078F0")}<span class="font-sf-mono text-[11px] font-semibold uppercase tracking-wider text-neutral-700">Milling · production</span>
      </div>
      <div class="absolute bottom-5 left-5 right-5 z-20">
        <div class="max-w-[420px] rounded-6 bg-white/90 p-4 ring-1 ring-neutral-200 backdrop-blur">
          <p class="text-base font-semibold text-neutral-900">Milled in-house</p>
          <p class="mt-1 text-sm text-neutral-600">Approve the design, then we mill, finish and ship the restoration to your clinic.</p>
        </div>
      </div>
      <div class="pointer-events-none absolute inset-0 z-20 rounded-8 opacity-3 ring-1 ring-neutral-950 inset-ring-1"></div>
    </div>
  </div>`;
}

export function meetHTML() {
  return `<div id="meet-section" class="mx-auto flex w-full max-w-[1200px] flex-col items-center justify-center gap-12 pb-16 pt-8 max-md:pb-4">
    <div class="flex flex-col items-center justify-center gap-5 max-md:items-start max-md:px-4">
      <p class="reveal font-sf-mono text-xs uppercase tracking-wider text-brand-600">How it works</p>
      <h2 class="reveal max-w-workflow text-balance pb-0.5 text-h2 font-ivy-pesto font-normal leading-[1.3] MeetInstructGradient max-md:px-0 max-md:text-left">
        <span class="block text-center">From scan to smile,</span>
        <span class="block text-center">inside one digital lab.</span>
      </h2>
    </div>

    <div id="meet-desktop" class="mx-auto flex w-full max-w-[1200px] items-start gap-8 px-4 max-md:hidden">
      <div class="sticky top-[30vh] w-full shrink-0 py-6 md:w-[315px]">
        <div class="flex flex-col" id="meet-steps">${MEET_STEPS.map(stepHTML).join("")}</div>
      </div>
      <div class="flex flex-1 flex-col gap-6" id="meet-cards">
        ${scanCardHTML()}
        ${designCardHTML()}
        ${deliverCardHTML()}
      </div>
    </div>

    <div id="meet-mobile" class="flex w-full max-w-[480px] flex-col gap-10 px-4 md:hidden">
      ${MEET_STEPS.map(
        (s) => `<div class="reveal flex flex-col gap-3">
          <p class="font-sf-mono text-xs uppercase tracking-wider text-brand-600">${s.label}</p>
          <h3 class="pb-1 font-ivy-pesto text-4xl leading-[1.1] StickyTitleGradient">${s.title.map((l) => `<span class="block">${l}</span>`).join("")}</h3>
          <p class="max-w-[360px] text-body leading-relaxed text-neutral-500">${s.description}</p>
          <img src="${img(MOBILE_IMAGES[s.id])}" alt="${s.label}" width="640" height="420" loading="lazy" class="mt-2 w-full rounded-7 border border-neutral-250 object-cover">
        </div>`,
      ).join("")}
    </div>
  </div>`;
}

export function initMeet({ container }) {
  const section = document.getElementById("meet-section");
  const steps = [...document.querySelectorAll("#meet-steps [data-step]")];
  const cards = [...document.querySelectorAll("#meet-cards [data-meet-card]")];
  if (!section || !steps.length || !cards.length) return;

  const mq = window.matchMedia(SMALL_QUERY);
  let isSmall = mq.matches;
  let active = "scan";

  /* ---------- Real-time 3D scan of a real upper arch (card 1) ---------- */
  const canvas = document.getElementById("arch-canvas");
  const poster = document.getElementById("arch-fallback");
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
  function showPoster() {
    canvas?.classList.add("hidden");
    poster?.classList.remove("hidden");
  }
  if (!isSmall && canvas) {
    // Load the 3D engine in the background so the steps and scroll effects
    // start at once, without waiting for the chunk.
    import("./three/tooth-arch.js")
      .then(({ initToothArch }) => {
        arch = initToothArch(canvas, {
          url: asset("models/upper-arch-scan.glb"),
          onReady: () => {
            poster?.classList.add("hidden");
            canvas.classList.remove("hidden");
            arch?.resize();
            applySteps();
          },
          onError: showPoster,
        });
        if (!arch) showPoster();
      })
      .catch((error) => {
        console.warn("3D scan failed to start.", error);
        showPoster();
      });
  } else {
    showPoster();
  }

  /* ---------- Which step is active (scroll spy) ---------- */
  function applySteps() {
    const activeIndex = MEET_STEPS.findIndex((s) => s.id === active);
    steps.forEach((step, i) => {
      const isActive = i === activeIndex;
      const isPast = i < activeIndex;

      const iconWrap = step.querySelector("[data-step-icon]");
      const label = step.querySelector("[data-step-label]");
      const collapse = step.querySelector("[data-step-collapse]");
      const inner = step.querySelector("[data-step-inner]");
      const title = step.querySelector("h3");
      const desc = step.querySelector("[data-step-desc]");

      iconWrap.classList.toggle("opacity-100", isActive);
      iconWrap.classList.toggle("opacity-55", !isActive);

      label.classList.toggle("text-brand-600", isActive);
      label.classList.toggle("text-neutral-400", !isActive);

      collapse.classList.toggle("grid-rows-[1fr]", isActive);
      collapse.classList.toggle("opacity-100", isActive);
      collapse.classList.toggle("grid-rows-[0fr]", !isActive);
      collapse.classList.toggle("opacity-0", !isActive);

      inner.classList.toggle("translate-y-0", isActive);
      inner.classList.toggle("-translate-y-2", isPast);
      inner.classList.toggle("translate-y-2", !isActive && !isPast);

      title.classList.toggle("StickyTitleGradient", !isPast);
      title.classList.toggle("text-neutral-100", isPast);

      desc.classList.toggle("text-neutral-500", !isPast);
      desc.classList.toggle("text-neutral-100", isPast);
    });

    // The 3D arch shows the raw scan mesh and the sweeping light plane during the "Scan" step.
    arch?.setWireframe(active === "scan");
  }

  /* ---------- Scroll-linked cards ---------- */
  function updateScroll() {
    if (isSmall) return;
    const vh = window.innerHeight;

    for (const step of MEET_STEPS) {
      const wrapper = document.querySelector(`[data-meet-card="${step.id}"]`);
      if (!wrapper) continue;
      const rect = wrapper.getBoundingClientRect();
      const cardH = rect.height;

      // Fade in and slide left as the card enters (same curve as the instruct clone).
      const d = clamp01((vh - rect.top) / cardH);
      wrapper.style.opacity = String(d);
      wrapper.style.transform = `translateX(${300 * (1 - d)}px)`;

      // Progress: 0 when the card centre is at the bottom edge, 1 at viewport centre.
      const p = clamp01((vh - rect.top - cardH / 2) / (vh / 2));

      if (step.id === "scan") {
        arch?.setProgress(p);
      } else if (step.id === "design") {
        // Gentle parallax fan on the real CAD screenshots.
        wrapper.querySelectorAll("[data-cad-item]").forEach((el, i) => {
          const rot = Number(el.dataset.rot || 0);
          const y = (0.5 - p) * (70 + i * 34);
          el.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0) rotate(${(rot + (0.5 - p) * (i - 1) * 3).toFixed(2)}deg)`;
        });
      }
    }
  }

  function updateSpy() {
    if (isSmall) return;
    const vh = window.innerHeight;
    let next = "scan";

    for (const card of cards) {
      const rect = card.getBoundingClientRect();
      const centerY = rect.top + rect.height / 2;
      if (centerY < vh && centerY > 0) next = card.dataset.meetCard;
    }
    // While the heading is still low in the viewport, keep the first step active.
    if (section.getBoundingClientRect().top > 0.3 * vh) next = "scan";

    if (next !== active) {
      active = next;
      applySteps();
    }
  }

  function onScroll() {
    if (isSmall) return;
    updateScroll();
    updateSpy();
  }

  /* ---------- Milling video: play only when the third card is on screen ---------- */
  const deliverVideo = document.querySelector("[data-deliver-video]");
  if (deliverVideo && "IntersectionObserver" in window) {
    const vio = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry.isIntersecting && !isSmall) {
          deliverVideo.play().catch(() => {});
        } else {
          deliverVideo.pause();
        }
      },
      { root: container, threshold: 0.25 },
    );
    vio.observe(deliverVideo);
  }

  container.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", () => {
    isSmall = mq.matches;
    if (!isSmall) arch?.resize();
    onScroll();
  });

  applySteps();
  onScroll();
}
