import { icon } from "../icons.js";
import { escapeHtml } from "../util.js";
import { ctaBandHTML, pageHeroHTML } from "../shell.js";
import { WORKFLOW_STEPS, WORKFLOW_CHECKLIST, FAQS, waLink, asset, img } from "../data/site.js";

// Numbers come from WORKFLOW_STEPS so the two lists stay in sync.
const VIEWER_STAGES = [
  { id: "intake", label: "Intake", caption: "The ivory model shows the case as we receive it: upper and lower arches in a closed bite." },
  { id: "scan", label: "Scan review", caption: "The blue wireframe is the raw scan surface. We check the margins, bite and scan quality." },
  { id: "design", label: "CAD design", caption: "Gold shows the design stage: aligner staging or crown CAD, checked before we send it for approval." },
  { id: "production", label: "Production", caption: "Polished and ready. After you approve, we release the files or manufacture the case in-house." },
];

const STAGE_BTN = "flex cursor-pointer items-center gap-3 rounded-5 border-1 px-4 py-3 text-left text-sm font-medium transition-colors";
const STAGE_BTN_ON = "border-neutral-900 bg-neutral-900 text-white";
const STAGE_BTN_OFF = "border-neutral-200 bg-white text-neutral-700 hover:border-brand-400 hover:text-brand-600";

function viewerHTML() {
  // The fallback image sits over the canvas and hides when the model is ready.
  return `<div id="workflow-3d" class="reveal mt-10 grid items-center gap-6 rounded-8 border-1 border-neutral-250 bg-neutral-50 p-5 md:grid-cols-[minmax(0,340px)_1fr] md:p-8">
    <div>
      <p class="font-sf-mono text-xs uppercase tracking-wider text-brand-600">Interactive 3D</p>
      <h2 class="mt-2 pb-0.5 font-ivy-pesto text-[30px] leading-[1.2] text-neutral-900 md:text-[36px]">See each step in 3D.</h2>
      <p class="mt-2 text-body text-neutral-500">A real upper and lower dental scan. Pick a step to change the view, and drag the arches to turn them.</p>
      <div class="mt-5 flex flex-col gap-2" role="group" aria-label="Workflow 3D steps">
        ${VIEWER_STAGES.map(
          (s, i) => `<button type="button" data-wf-stage="${s.id}" class="${STAGE_BTN}">
            <span class="font-sf-mono text-xs opacity-70">${WORKFLOW_STEPS[i].n}</span><span>${s.label}</span>
          </button>`,
        ).join("")}
      </div>
      <p data-wf-caption class="mt-4 text-sm text-neutral-500"></p>
    </div>
    <div class="relative h-[400px] overflow-hidden rounded-7 bg-gradient-to-b from-brand-50 to-brand-100 md:h-[520px]">
      <canvas id="workflow-arch" class="arch-canvas absolute inset-0" tabindex="0" aria-label="Interactive 3D scan of real upper and lower dental arches — pick a step, drag, or use the left and right arrow keys to rotate"></canvas>
      <img id="workflow-arch-fallback" alt="Digital dental arch model" class="absolute inset-0 h-full w-full object-cover" src="${img("cad/all-on-6-design.jpeg")}">
      <div class="pointer-events-none absolute left-5 top-5 flex items-center gap-2 rounded-6 bg-white/80 px-3 py-2 ring-1 ring-white/70 backdrop-blur">
        ${icon("cube-transparent", 16, "#0078F0")}<span class="font-sf-mono text-[11px] font-semibold uppercase tracking-wider text-neutral-600">Real 3D scan</span>
      </div>
    </div>
  </div>`;
}

function initWorkflow3D() {
  const canvas = document.getElementById("workflow-arch");
  const fallback = document.getElementById("workflow-arch-fallback");
  const caption = document.querySelector("[data-wf-caption]");
  const buttons = [...document.querySelectorAll("[data-wf-stage]")];
  if (!canvas) return;

  const showFallback = () => {
    canvas.style.display = "none";
    fallback.hidden = false;
  };

  // Show only the fallback image until the 3D model is ready.
  canvas.style.display = "none";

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
  let stageId = VIEWER_STAGES[0].id;

  function setStage(id) {
    const stage = VIEWER_STAGES.find((s) => s.id === id) || VIEWER_STAGES[0];
    stageId = stage.id;
    arch?.setStage(stage.id);
    caption.textContent = stage.caption;
    buttons.forEach((b) => {
      const on = b.dataset.wfStage === stage.id;
      b.className = `${STAGE_BTN} ${on ? STAGE_BTN_ON : STAGE_BTN_OFF}`;
      b.setAttribute("aria-pressed", String(on));
    });
  }

  buttons.forEach((b) => b.addEventListener("click", () => setStage(b.dataset.wfStage)));
  setStage("intake");

  // Load the 3D engine only when the viewer is near the screen. The fallback
  // image shows meanwhile, so the big 3D library stays off the first-paint path.
  let started = false;
  const load3D = async () => {
    if (started) return;
    started = true;
    try {
      const { initToothArch } = await import("../three/tooth-arch.js");
      arch = initToothArch(canvas, {
        url: asset("models/upper-arch-scan.glb"),
        onReady: () => {
          fallback.hidden = true;
          canvas.style.display = "";
          arch?.resize?.();
        },
        onError: showFallback,
      });
      if (arch) arch.setStage(stageId);
    } catch (error) {
      console.warn("Workflow 3D preview could not start.", error);
    }
    if (!arch) showFallback();
  };

  const viewer = document.getElementById("workflow-3d");
  if (viewer && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        load3D();
      },
      { rootMargin: "400px 0px" },
    );
    observer.observe(viewer);
  } else {
    load3D();
  }
}

export function faqHTML(items) {
  return `<div class="flex w-full flex-col gap-3">
    ${items
      .map(
        (f, i) => `<details class="faq-item reveal rounded-6 border-1 border-neutral-250 bg-neutral-0 px-5 py-4" ${i === 0 ? "open" : ""}>
          <summary class="flex items-center justify-between gap-4 text-base font-medium text-neutral-800">
            <span>${escapeHtml(f.q)}</span>
            <span class="faq-plus flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-50">${icon("plus", 16, "#0078F0")}</span>
          </summary>
          <p class="pt-3 text-body text-neutral-500">${escapeHtml(f.a)}</p>
        </details>`,
      )
      .join("")}
  </div>`;
}

export function render() {
  return `${pageHeroHTML({
    eyebrow: "Workflow",
    title: "From scan on WhatsApp to finished case.",
    subtitle:
      "One clear path for every case. You stay in control at each step, and nothing goes into production until you approve the design.",
  })}
  <section class="mx-auto w-full max-w-[1100px] px-4 pb-16">
    <div class="workflow-layout">
      <aside class="workflow-rail" aria-label="Workflow steps">
        ${WORKFLOW_STEPS.map(
          (s, i) => `<button type="button" class="workflow-rail-item" data-rail-step="${i}" aria-current="false">
            <span class="workflow-rail-num">${s.n}</span>
            <span class="workflow-rail-label">${s.short}</span>
          </button>`,
        ).join("")}
      </aside>
      <div class="flex flex-col gap-4">
        ${WORKFLOW_STEPS.map(
          (s, i) => `<div class="workflow-step reveal flex gap-5 md:gap-8" data-workflow-step="${i}">
            <div class="flex flex-col items-center">
              <div class="workflow-chip flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-600 font-sf-mono text-sm font-semibold text-white shadow-[0_8px_20px_-8px_rgba(0,120,240,0.7)]" data-step-chip>${s.n}</div>
              ${i < WORKFLOW_STEPS.length - 1 ? `<div class="workflow-line mt-2 w-px flex-1" data-step-line></div>` : ""}
            </div>
            <div class="workflow-card mb-4 flex-1 rounded-8 border-1 border-neutral-250 bg-neutral-50 p-5 md:p-7">
              <div class="flex items-center gap-3">
                <div class="flex h-9 w-9 shrink-0 items-center justify-center rounded-3 bg-white ring-1 ring-neutral-200">${icon(s.icon, 18, "#0078F0")}</div>
                <h2 class="font-ivy-pesto text-[26px] leading-[1.15] text-neutral-900 md:text-[32px]">${s.title}</h2>
              </div>
              <p class="mt-3 text-body text-neutral-500">${s.text}</p>
              <ul class="mt-4 flex flex-col gap-2">
                ${s.points
                  .map(
                    (p) => `<li class="flex items-start gap-2 text-sm text-neutral-700">
                      <span class="mt-0.5 shrink-0">${icon("check", 16, "#0078F0")}</span><span>${p}</span>
                    </li>`,
                  )
                  .join("")}
              </ul>
            </div>
          </div>`,
        ).join("")}
      </div>
    </div>

    ${viewerHTML()}

    <div class="reveal relative mt-8 overflow-hidden rounded-8 border-1 border-neutral-250 bg-neutral-50 p-6 text-neutral-900 md:p-10">
      <div class="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-brand-500/15 blur-3xl"></div>
      <div class="relative flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
        <div class="max-w-md">
          <p class="font-sf-mono text-xs uppercase tracking-wider text-brand-600">Case checklist</p>
          <h2 class="mt-2 pb-0.5 font-ivy-pesto text-[32px] font-normal leading-[1.2]">What to send with a case</h2>
          <p class="mt-2 text-body text-neutral-600">A complete case comes back faster. Send these items on WhatsApp and we check them before design starts.</p>
          <a href="${waLink("Hello Digital Dental Solutions, I would like to send a case. Here are my scans and prescription:")}" target="_blank" rel="noopener" class="lg-btn lg-btn--prominent mt-5 inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white">
            ${icon("chat-bubble-oval-left", 16, "#ffffff")}<span>Send a case on WhatsApp</span>
          </a>
        </div>
        <ul class="grid flex-1 grid-cols-1 gap-3 md:max-w-[440px]">
          ${WORKFLOW_CHECKLIST.map(
            (item) => `<li class="flex items-start gap-3 rounded-5 border-1 border-neutral-200 bg-white px-4 py-3 text-sm text-neutral-700">
              <span class="mt-0.5 shrink-0">${icon("check-circle", 16, "#0078F0")}</span><span>${item}</span>
            </li>`,
          ).join("")}
        </ul>
      </div>
    </div>
  </section>

  <section id="faq" class="mx-auto w-full max-w-[800px] px-4 pb-20">
    <div class="flex flex-col items-center gap-2 pb-8 text-center">
      <p class="reveal font-sf-mono text-xs uppercase tracking-wider text-brand-600">FAQ</p>
      <h2 class="reveal pb-0.5 text-center font-ivy-pesto text-h2 font-normal leading-[1.3] MeetInstructGradient">Common questions</h2>
    </div>
    ${faqHTML(FAQS)}
  </section>
  ${ctaBandHTML()}`;
}

// Scroll-driven timeline: the step crossing the middle band of the viewport
// becomes active; reached steps stay lit. The rail mirrors the states and
// jumps to a step on click.
export function init({ container, lenis } = {}) {
  initWorkflow3D();

  const steps = [...document.querySelectorAll("[data-workflow-step]")];
  const rail = [...document.querySelectorAll("[data-rail-step]")];
  if (!steps.length || !("IntersectionObserver" in window)) return;

  let reached = -1;
  let active = -1;

  const apply = () => {
    steps.forEach((step, i) => {
      step.classList.toggle("is-active", i === active);
      step.classList.toggle("is-done", i !== active && i <= reached);
    });
    rail.forEach((item, i) => {
      item.classList.toggle("is-active", i === active);
      item.classList.toggle("is-done", i !== active && i <= reached);
      item.setAttribute("aria-current", i === active ? "step" : "false");
    });
  };

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const index = Number(entry.target.dataset.workflowStep);
        reached = Math.max(reached, index);
        active = index;
        apply();
      }
    },
    { root: container || null, rootMargin: "-35% 0px -45% 0px", threshold: 0 },
  );
  steps.forEach((step) => observer.observe(step));

  rail.forEach((item, i) => {
    item.addEventListener("click", () => {
      const target = steps[i];
      if (!target) return;
      if (lenis) lenis.scrollTo(target, { offset: -110, duration: 1.2 });
      else target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });
}
