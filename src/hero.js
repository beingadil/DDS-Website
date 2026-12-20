import { icon } from "./icons.js";
import { asset, img, waLink } from "./data/site.js";
import { whatsappGlyph } from "./whatsapp.js";
import { initGlassArch } from "./three/glass-arch.js";

const START_CASE_MESSAGE =
  "Hello Digital Dental Solution, I would like to start a case. Here are the details:";

// Home hero, one statement / one object / one action:
// left column carries the single h1, copy and the CTA pair; the centrepiece is
// the real 3D upper-arch scan mesh in blue glass (no AI-generated image or model
// is used); the ghost watermark sits behind everything.
export function heroHTML() {
  return `<section class="hero-stage relative isolate w-full overflow-hidden">
    <div class="relative mx-auto w-full max-w-[1600px] px-5 sm:px-8 lg:px-10 xl:px-16">
      <div class="relative flex min-h-[calc(100vh-96px)] flex-col max-lg:pb-12 lg:block lg:pb-16">
        <!-- Single statement -->
        <div class="hero-copy relative z-20 flex flex-col items-start gap-4 pt-6 sm:gap-5 sm:pt-8 xl:absolute xl:left-0 xl:top-0 xl:w-[40%] xl:pt-16">
          <p class="hero-eyebrow font-sf-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-brand-600">Digital dental lab · Gujranwala</p>
          <div class="hero-h-mask">
            <h1 class="hero-blue-text font-ivy-pesto text-[40px] font-normal leading-[1.04] tracking-[-0.03em] sm:text-[50px] lg:text-[52px] xl:text-[66px]">
              Every smile starts<br>with a design<br>that fits.
            </h1>
          </div>
          <p class="hero-lede max-w-[320px] text-base leading-relaxed text-neutral-600">
            Digital Dental Solution is a digital dental lab for clear aligners, zirconia and E-max crowns, veneers and implant planning - designed in one lab, approved by you.
          </p>
          <div class="flex flex-wrap items-center gap-3">
            <a href="${waLink(START_CASE_MESSAGE)}" target="_blank" rel="noopener" class="hero-cta-primary group inline-flex items-center gap-3 rounded-full bg-brand-500 py-1.5 pl-1.5 pr-6 text-white shadow-[0_18px_36px_-14px_rgba(0,120,240,0.65)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-600 active:translate-y-0">
              <span class="flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white">${whatsappGlyph(18)}</span>
              <span class="text-[15px] font-semibold">Start a case</span>
              <span class="transition-transform duration-200 group-hover:translate-x-0.5">${icon("arrow-right", 16, "#ffffff")}</span>
            </a>
            <a href="/services.html" class="hero-cta-ghost inline-flex items-center gap-2 rounded-full border border-neutral-300 bg-white/70 px-5 py-3 text-[14px] font-semibold text-neutral-800 transition-colors hover:border-brand-400 hover:text-brand-600">
              See services${icon("arrow-right", 15, "#0078F0")}
            </a>
          </div>
          <p class="hero-trust font-sf-mono text-[10.5px] uppercase tracking-[0.16em] text-neutral-500">12-24h CAD turnaround · ~95% first-pass approval</p>
        </div>

        <!-- Real 3D glass arch (real NIH scan mesh) -->
        <div class="relative z-10 -mx-5 h-[270px] w-[calc(100%+2.5rem)] sm:-mx-8 sm:h-[400px] sm:w-[calc(100%+4rem)] xl:absolute xl:inset-0 xl:mx-0 xl:h-auto xl:w-auto">
          <canvas id="hero-glass" class="hero-glass-canvas" role="img" aria-label="Real 3D scan of an upper dental arch in blue glass - drag to rotate"></canvas>
          <div id="hero-fallback" hidden class="absolute inset-0 flex items-center justify-center">
            <img src="${img("cad/crown-design.jpeg")}" alt="Zirconia crown CAD design" class="h-[80%] max-h-[460px] w-auto max-w-[90%] rounded-8 object-contain shadow-[0_30px_60px_-30px_rgba(9,10,12,0.45)] ring-1 ring-neutral-950/10">
          </div>
          <p class="hero-drag-hint font-sf-mono pointer-events-none absolute bottom-2 left-1/2 z-20 -translate-x-1/2 text-[9.5px] uppercase tracking-[0.24em] text-neutral-400 max-lg:hidden">Drag to rotate</p>
        </div>

        <!-- Ghost watermark behind everything -->
        <div class="hero-watermark pointer-events-none absolute inset-x-0 bottom-[-0.02em] z-0 text-center" aria-hidden="true">Digital Dental Solution</div>
      </div>
    </div>
  </section>`;
}

export function initHero() {
  const canvas = document.getElementById("hero-glass");
  const fallback = document.getElementById("hero-fallback");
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
  };

  let arch = null;
  try {
    arch = initGlassArch(canvas, { url: asset("models/upper-arch-scan.glb"), onError: showFallback, getProgress });
  } catch (error) {
    console.warn("Hero 3D preview could not start.", error);
  }
  if (!arch) showFallback();
}
