import "./workflow.css";
import "./service.css";
import { escapeHtml } from "../util.js";
import { ctaBandHTML } from "../shell.js";
import { faqHTML as homeFaqHTML, initFaq } from "../home/faq.js";
import { img, vid, waLink } from "../data/site.js";
import { createPicture } from "../data/picture.js";
import workflowManifest from "../data/image-manifest.workflow.json" with { type: "json" };
import { arrowNE } from "../home/ui.js";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { initPageMotion, photoHeroHTML, wordsReveal } from "./page-hero.js";

gsap.registerPlugin(ScrollTrigger);

const picture = createPicture(workflowManifest);

const STEPS = [
  { id: "scan", title: "Scan", note: "We start from your clinic scan and turn it into a clean 3D model.", img: "scroll/scene-scan.jpg" },
  { id: "design", title: "Design", note: "Our team designs crowns, veneers and aligners in exocad and 3Shape.", img: "scroll/scene-design.jpg" },
  { id: "make", title: "Make", note: "We print and mill in-house, then check every detail by hand.", img: "scroll/scene-print.jpg" },
  { id: "finish", title: "Finish", note: "Glazing, polishing and quality control before the case ships.", img: "scroll/scene-finish.jpg" },
  { id: "deliver", title: "Deliver", note: "Packed and sent to your clinic, ready to seat.", img: "scroll/scene-deliver.jpg" },
];

const ARC_X = [5, 27.5, 50, 72.5, 95];
const ARC_Y = [86.7, 49.2, 36.7, 49.2, 86.7];

function arcStepHTML(s, i) {
  return `<button type="button" class="wf-step${i === 0 ? " is-active" : ""}" data-wf-step="${i}" style="left:${ARC_X[i]}%;top:${ARC_Y[i]}%">${escapeHtml(s.title)}</button>`;
}

function arcImageHTML(s, i) {
  return `<div class="wf-arc-img${i === 0 ? " is-active" : ""}" data-wf-img="${i}">
    ${picture(s.img, { alt: `${s.title} step`, sizes: "(max-width: 767px) 100vw, 40vw", loading: i === 0 ? "eager" : "lazy", decoding: "async", className: "h-full w-full object-cover" })}
  </div>`;
}

function calmStepHTML(s, i) {
  return `<article class="wf-calm-step" data-pg-reveal>
    <figure class="wf-calm-fig">${picture(s.img, { alt: `${s.title} step`, sizes: "(max-width: 767px) 100vw, 50vw", loading: "lazy", decoding: "async", className: "h-full w-full object-cover" })}</figure>
    <div class="wf-calm-body">
      <p class="wf-calm-n font-sf-mono">${String(i + 1).padStart(2, "0")}</p>
      <h3 class="wf-calm-title">${escapeHtml(s.title)}</h3>
      <p class="wf-calm-note">${escapeHtml(s.note)}</p>
    </div>
  </article>`;
}

const HERO = {
  img: "lab/milling-unit.jpg",
  alt: "Technician loading a ceramic crown into a milling machine in the lab",
};

export function render() {
  return `<div class="sp pg-workflow">
  ${photoHeroHTML({
    picture,
    img: HERO.img,
    alt: HERO.alt,
    stats: [
      ["5", "Steps, scan to seat"],
      ["12–24h", "CAD turnaround"],
    ],
    lines: [
      ["Our", true],
      ["workflow", false],
    ],
    titleId: "workflow-title",
  })}
  <section class="wf-arc" data-wf-arc>
    <div class="wf-arc-scroll">
      <div class="wf-arc-pin">
        <div class="wrap wf-arc-head">
          <p class="sp-eyebrow"><i></i>How a case moves</p>
          <h2 class="wf-arc-title" data-pg-words>${wordsReveal("From scan to")} <em>${wordsReveal("finished case.")}</em></h2>
        </div>
        <div class="wf-arc-stage">
          <div class="wf-arc-path" aria-hidden="true">
            <svg class="wf-arc-svg" viewBox="0 0 1000 300" preserveAspectRatio="none">
              <path d="M 50 260 Q 500 -40 950 260" fill="none" stroke="rgba(13,20,28,.18)" stroke-width="1.5" />
            </svg>
            <div class="wf-arc-steps">
              ${STEPS.map(arcStepHTML).join("")}
            </div>
          </div>
          <figure class="wf-arc-screen">
            ${STEPS.map(arcImageHTML).join("")}
          </figure>
          <p class="wf-arc-note" data-wf-note>${escapeHtml(STEPS[0].note)}</p>
        </div>
      </div>
      <div class="wf-arc-parts" aria-hidden="true">
        ${STEPS.slice(1).map(() => `<div class="wf-arc-part"></div>`).join("")}
      </div>
    </div>
    <div class="wf-arc-calm">
      <div class="wrap wf-arc-calm-head">
        <p class="sp-eyebrow"><i></i>How a case moves</p>
        <h2 class="wf-arc-calm-title" data-pg-words>${wordsReveal("From scan to")} <em>${wordsReveal("finished case.")}</em></h2>
      </div>
      <div class="wrap wf-arc-calm-list">
        ${STEPS.map(calmStepHTML).join("")}
      </div>
    </div>
  </section>
  <section class="wf-stmt" data-wf-stmt>
    <div class="wrap wf-stmt-in">
      <p class="sp-eyebrow" data-pg-reveal><i></i>Start a case</p>
      <h2 class="wf-stmt-title" data-wf-stmt-title>
        <span class="tline"><span class="tline-in">Send the scan.</span></span>
        <span class="tline"><span class="tline-in"><em>Get the case back.</em></span></span>
      </h2>
      <p class="wf-stmt-note" data-pg-reveal>Most CAD designs return within 12–24 hours for your approval. Nothing goes into production until you say yes.</p>
      <div class="pg-actions" data-pg-reveal>
        <a class="pg-btn pg-btn--ink" href="${waLink("Hello Digital Dental Solution, I would like to start a case. Here are the details:")}" target="_blank" rel="noopener">WhatsApp the lab ${arrowNE(15)}</a>
        <a class="pg-btn pg-btn--ghost" href="/services.html">See all services</a>
      </div>
    </div>
  </section>
  <div class="wf-faq">
    ${homeFaqHTML()}
  </div>
  ${ctaBandHTML()}
  </div>`;
}

export function init({ container, lenis } = {}) {
  const section = document.querySelector("[data-wf-arc]");
  if (section) {
    const scroller = container || document.getElementById("instruct-main-container");
    const imgs = [...section.querySelectorAll("[data-wf-img]")];
    const steps = [...section.querySelectorAll("[data-wf-step]")];
    const note = section.querySelector("[data-wf-note]");
    const parts = [...section.querySelectorAll(".wf-arc-part")];
    const last = STEPS.length - 1;
    let current = -1;

    const setActive = (i) => {
      i = Math.max(0, Math.min(last, i));
      if (i === current) return;
      current = i;
      imgs.forEach((el, k) => el.classList.toggle("is-active", k === i));
      steps.forEach((el, k) => el.classList.toggle("is-active", k === i));
      if (note) note.textContent = STEPS[i].note;
    };

    setActive(0);

    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      section.classList.remove("is-calm");
      const kills = [];
      const st = ScrollTrigger.create({
        trigger: section,
        scroller,
        start: "top top",
        end: "bottom bottom",
        onUpdate: (self) => setActive(Math.min(last, Math.floor(self.progress * STEPS.length))),
      });
      kills.push(st);

      const onStep = (event) => {
        const btn = event.target.closest("[data-wf-step]");
        if (!btn) return;
        const i = Number(btn.dataset.wfStep);
        const range = st.end - st.start;
        const target = st.start + (i / last) * range;
        if (lenis) lenis.scrollTo(target + 2, { duration: 1.1, easing: (t) => 1 - Math.pow(1 - t, 3) });
        else scroller.scrollTo({ top: target + 2, behavior: "smooth" });
      };
      section.querySelector(".wf-arc-steps")?.addEventListener("click", onStep);

      return () => {
        section.querySelector(".wf-arc-steps")?.removeEventListener("click", onStep);
        kills.forEach((t) => {
          t.scrollTrigger?.kill();
          t.kill?.();
        });
        setActive(0);
      };
    });

    mm.add("(max-width: 1023px), (prefers-reduced-motion: reduce)", () => {
      section.classList.add("is-calm");
      return () => section.classList.remove("is-calm");
    });
  }

  // Statement block: word reveal only (no video).
  const stmt = document.querySelector("[data-wf-stmt]");
  if (stmt) {
    const lines = [...stmt.querySelectorAll("[data-wf-stmt-title] .tline-in")];
    const scroller = container || document.getElementById("instruct-main-container");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduce) {
      const mm2 = gsap.matchMedia();
      mm2.add("(prefers-reduced-motion: no-preference)", () => {
        const rise = gsap.fromTo(
          lines,
          { yPercent: 112 },
          {
            yPercent: 0,
            stagger: 0.1,
            ease: "power3.out",
            scrollTrigger: { trigger: stmt, scroller, start: "top 80%", end: "top 40%", scrub: 0.6 },
          },
        );
        return () => {
          rise.scrollTrigger?.kill();
          rise.kill();
          gsap.set(lines, { clearProps: "transform" });
        };
      });
    }
  }

  const root = document.querySelector(".pg-workflow");
  const motionCleanup = initPageMotion(root, container);
  initFaq();

  return () => {
    motionCleanup?.();
  };
}

export function faqHTML(items) {
  return `<div class="cfaq">
    ${items
      .map(
        (f, i) =>
          `<details class="cfaq-item"${i === 0 ? " open" : ""}>
            <summary class="cfaq-q"><span>${escapeHtml(f.q)}</span><span class="cfaq-plus" aria-hidden="true"></span></summary>
            <p class="cfaq-a">${escapeHtml(f.a)}</p>
          </details>`,
      )
      .join("")}
  </div>`;
}
