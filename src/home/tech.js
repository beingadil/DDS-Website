// "Digital tools" — Aventura Technology block: big serif headline, then a
// pinned numbered list (01 / 06) where the active step fills in and its real
// screen or photo shows in the tile.
import { img } from "../data/site.js";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const ITEMS = [
  {
    n: "01",
    name: "Intraoral scan",
    desc: "We scan with Panda P3 and Shining 3D scanners. Send STL, PLY or a scanner link from your own scanner, or book our home scan in Lahore and Gujranwala. We check the data, trim the model and set the case up.",
    img: "home/why-clinics-choose-us.webp",
    alt: "Intraoral scanner cart with a digital scan on screen",
    fit: "cover",
  },
  {
    n: "02",
    name: "Crown & bridge CAD",
    desc: "Full-contour zirconia, E-max, veneers and inlays designed on exocad and 3Shape, with margins, contacts and occlusion checked.",
    img: "cad/posterior-crown-design.jpeg",
    alt: "Posterior crown designed on a digital arch scan with contacts and occlusion checked",
    fit: "contain",
  },
  {
    n: "03",
    name: "Aligner planning",
    desc: "Staging, attachments and IPR planned on 3Shape and exocad, or OnyxCeph for complex cases. Sent back for approval in 12–24 hours.",
    img: "home/hero-aligner.jpg",
    alt: "Patient holding a clear aligner up before fitting",
    fit: "cover",
  },
  {
    n: "04",
    name: "Implant planning",
    desc: "Implant position, angle and depth planned from CBCT and scans, with a surgical guide design and the matching crown design.",
    img: "cad/all-on-6-design.jpeg",
    alt: "All-on-6 implant plan with implant positions and the prosthetic design",
    fit: "contain",
  },
  {
    n: "05",
    name: "SLA 3D printing & milling",
    desc: "Models and aligner trays print on our SLA resin printers, including the Photon Cubic P1. Zirconia and E-max cases go to our mill. Mill-ready STL files for your lab, or we make the aligners in-house.",
    img: "stock/printer-models.jpg",
    alt: "SLA resin printer beside 3D-printed dental models on the lab bench",
    fit: "cover",
    pos: "30% 50%",
  },
  {
    n: "06",
    name: "Quality check & delivery",
    desc: "Every case is checked against the prescription before it is sent. Files arrive on WhatsApp or email; aligner cases ship to your clinic.",
    img: "stock/quality-check-glazing.jpg",
    alt: "Milling spindle cutting a zirconia crown",
    fit: "cover",
  },
];

export function techHTML() {
  return `<section class="tech" id="technology" data-tech aria-labelledby="tech-title">
    <div class="tech-head">
      <p class="h-eyebrow font-sf-mono"><i></i>Inside the workflow</p>
      <h2 id="tech-title" class="tech-title">Digital tools for<br><em>a predictable case.</em></h2>
    </div>
    <div class="tech-scroll" data-tech-scroll>
      <div class="tech-pin">
        <div class="tech-stage">
          <div class="tech-count" aria-hidden="true"><b data-tech-num>01</b><span class="font-sf-mono">/ ${String(ITEMS.length).padStart(2, "0")}</span></div>
          <div class="tech-tile">
            ${ITEMS.map(
              (t, i) =>
                `<figure class="tech-fig${i === 0 ? " is-active" : ""}" data-tech-fig="${i}" data-fit="${t.fit}"><img src="${img(t.img)}" alt="${t.alt}" loading="lazy" decoding="async"${t.pos ? ` style="object-position:${t.pos}"` : ""}></figure>`,
            ).join("")}
          </div>
          <div class="tech-list" role="list">
            ${ITEMS.map(
              (t, i) =>
                `<button type="button" class="tech-item${i === 0 ? " is-active" : ""}" data-tech-jump="${i}" role="listitem">
                  <span class="tech-thumb"><img src="${img(t.img)}" alt="" loading="lazy" decoding="async"></span>
                  <span class="tech-item-row"><span class="tech-item-n font-sf-mono">${t.n}</span><span class="tech-item-name">${t.name}</span></span>
                  <span class="tech-desc">${t.desc}</span>
                </button>`,
            ).join("")}
          </div>
        </div>
      </div>
    </div>
  </section>`;
}

export function initTech({ container, lenis } = {}) {
  const section = document.querySelector("[data-tech]");
  if (!section) return;
  const figs = [...section.querySelectorAll("[data-tech-fig]")];
  const items = [...section.querySelectorAll("[data-tech-jump]")];
  const num = section.querySelector("[data-tech-num]");
  const total = items.length;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const scroller = container || document.getElementById("instruct-main-container");

  let active = -1;
  let trigger = null;

  const paint = (p) => {
    const q = Math.min(Math.max(p, 0), 1);
    const idx = Math.min(total - 1, Math.floor(q * total));
    if (idx === active) return;
    active = idx;
    figs.forEach((el, i) => el.classList.toggle("is-active", i === idx));
    items.forEach((el, i) => {
      el.classList.toggle("is-active", i === idx);
      if (i === idx) el.setAttribute("aria-current", "true");
      else el.removeAttribute("aria-current");
    });
    if (num) num.textContent = String(idx + 1).padStart(2, "0");
  };

  const jumpTo = (i) => {
    if (!trigger) return;
    const y = trigger.start + (trigger.end - trigger.start) * ((i + 0.02) / total);
    if (lenis) lenis.scrollTo(y, { duration: 1.2, easing: (t) => 1 - Math.pow(1 - t, 3) });
    else scroller.scrollTo({ top: y, behavior: "smooth" });
  };
  items.forEach((item) => item.addEventListener("click", () => jumpTo(Number(item.dataset.techJump))));

  if (reduce) {
    section.classList.add("is-calm");
    paint(0);
    return;
  }

  trigger = ScrollTrigger.create({
    trigger: section.querySelector("[data-tech-scroll]"),
    scroller,
    start: "top top",
    end: "bottom bottom",
    scrub: true,
    invalidateOnRefresh: true,
    onUpdate: (self) => paint(self.progress),
    onRefresh: (self) => paint(self.progress),
  });
  paint(trigger.progress);

  if (import.meta.env.DEV) {
    window.__tech = {
      paint,
      jumpTo,
      scrollToQ: (q) => {
        const y = trigger.start + (trigger.end - trigger.start) * Math.min(Math.max(q, 0), 1);
        if (lenis) lenis.scrollTo(y, { immediate: true });
        else scroller.scrollTop = y;
      },
    };
  }
}
