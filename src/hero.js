import { icon } from "./icons.js";
import { asset, img, waLink } from "./data/site.js";
import { initGlassArch } from "./three/glass-arch.js";

const START_CASE_MESSAGE =
  "Hello Digital Dental Solution, I would like to start a case. Here are the details:";

const WHATSAPP_GLYPH = `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" width="18" height="18"><path d="M19.05 4.91A9.82 9.82 0 0 0 12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.004c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01Zm-7.01 15.24h-.004a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.24 8.23Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.25-.64.81-.78.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.015-.39.11-.51.11-.11.25-.29.37-.44.12-.14.16-.25.25-.41.08-.17.04-.31-.02-.44-.06-.12-.56-1.35-.77-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.44.06-.66.31-.23.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.11-.22-.17-.47-.29Z"/></svg>`;

// Home hero: layout cloned from the supplied Celestia Smiles screenshot —
// big blue statement on the left, a large glass tooth in the centre, a short
// statement + pill button on the right, and a huge ghost watermark at the
// bottom. The centrepiece is the real 3D upper-arch scan mesh in blue glass
// (no AI-generated image is used).
export function heroHTML() {
  return `<section class="hero-stage relative isolate w-full overflow-hidden">
    <div class="relative mx-auto w-full max-w-[1600px] px-5 sm:px-8 lg:px-10 xl:px-16">
      <div class="relative flex min-h-[calc(100vh-96px)] flex-col max-lg:pb-12 lg:block lg:pb-16">
        <!-- Left statement -->
        <div class="relative z-20 flex flex-col items-start gap-4 pt-6 sm:gap-5 sm:pt-8 lg:absolute lg:left-0 lg:top-0 lg:w-[40%] lg:pt-12 xl:pt-16">
          <h1 class="hero-blue-text font-ivy-pesto text-[40px] font-normal leading-[1.04] tracking-[-0.03em] sm:text-[50px] lg:text-[52px] xl:text-[66px]">
            <span class="block">Every smile starts</span>
            <span class="block">with a design</span>
            <span class="block">that fits.</span>
          </h1>
          <p class="max-w-[320px] text-base leading-relaxed text-neutral-600">
            Digital Dental Solution is a digital dental lab for clear aligners, zirconia and E-max crowns, veneers and implant planning — designed in one lab, approved by you.
          </p>
        </div>

        <!-- Real 3D glass arch (real NIH scan mesh) -->
        <div class="relative z-10 -mx-5 h-[270px] w-[calc(100%+2.5rem)] sm:-mx-8 sm:h-[400px] sm:w-[calc(100%+4rem)] lg:absolute lg:inset-0 lg:mx-0 lg:h-auto lg:w-auto">
          <canvas id="hero-glass" class="hero-glass-canvas" aria-label="Real 3D scan of an upper dental arch in blue glass — drag to rotate"></canvas>
          <div id="hero-fallback" style="display:none" class="absolute inset-0 items-center justify-center">
            <img src="${img("cad/crown-design.jpeg")}" alt="Zirconia crown CAD design" class="h-[80%] max-h-[460px] w-auto max-w-[90%] rounded-8 object-contain shadow-[0_30px_60px_-30px_rgba(9,10,12,0.45)] ring-1 ring-neutral-950/10">
          </div>
        </div>

        <!-- Right statement + CTA -->
        <div class="relative z-20 mt-3 flex flex-col items-start gap-4 sm:gap-5 lg:absolute lg:right-0 lg:top-[50%] lg:mt-0 lg:w-[32%] lg:-translate-y-1/2">
          <h2 class="hero-blue-text font-ivy-pesto text-[32px] font-normal leading-[1.05] tracking-[-0.03em] sm:text-[42px] lg:text-[40px] xl:text-[54px]">
            <span class="block">Digital dentistry</span>
            <span class="block">made personal.</span>
          </h2>
          <a href="${waLink(START_CASE_MESSAGE)}" target="_blank" rel="noopener" class="group inline-flex items-center gap-3 rounded-full bg-brand-500 py-1.5 pl-1.5 pr-6 text-white shadow-[0_18px_36px_-14px_rgba(0,120,240,0.65)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-600 active:translate-y-0">
            <span class="flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white">${WHATSAPP_GLYPH}</span>
            <span class="text-[15px] font-semibold">Start a case</span>
            <span class="transition-transform duration-200 group-hover:translate-x-0.5">${icon("arrow-right", 16, "#ffffff")}</span>
          </a>
        </div>

        <!-- Ghost watermark -->
        <div class="hero-watermark pointer-events-none absolute inset-x-0 bottom-[-0.02em] z-10 text-center" aria-hidden="true">Digital Dental Solution</div>
      </div>
    </div>
  </section>`;
}

export function initHero() {
  const canvas = document.getElementById("hero-glass");
  const fallback = document.getElementById("hero-fallback");
  if (!canvas) return;

  const showFallback = () => {
    canvas.classList.add("hidden");
    if (fallback) fallback.style.display = "flex";
  };

  let arch = null;
  try {
    arch = initGlassArch(canvas, {
      url: asset("models/upper-arch-scan.glb"),
      onError: showFallback,
    });
  } catch (error) {
    console.warn("Hero 3D preview could not start.", error);
  }
  if (!arch) showFallback();
}
