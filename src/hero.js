import { icon } from "./icons.js";
import { asset, img, waLink } from "./data/site.js";
import { whatsappGlyph } from "./whatsapp.js";
import { initGlassArch } from "./three/glass-arch.js";

const START_CASE_MESSAGE =
  "Hello Digital Dental Solution, I would like to start a case. Here are the details:";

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
          <canvas id="hero-glass" class="hero-glass-canvas" role="img" aria-label="Real 3D scan of an upper dental arch in blue glass — drag to rotate"></canvas>
          <div id="hero-fallback" hidden class="absolute inset-0 flex items-center justify-center">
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
            <span class="flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white">${whatsappGlyph(18)}</span>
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
    if (fallback) fallback.hidden = false;
  };

  let arch = null;
  try {
    arch = initGlassArch(canvas, { url: asset("models/upper-arch-scan.glb"), onError: showFallback });
  } catch (error) {
    console.warn("Hero 3D preview could not start.", error);
  }
  if (!arch) showFallback();
}
