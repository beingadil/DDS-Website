// "Digital tools" — Aventura Technology block: a large centred three-line
// serif headline, then a pinned stage: counter left, image tile centre,
// numbered list right. Scroll steps through 6 tools; the active item turns ink
// and its photo crossfades. Phones and reduced motion get a calm list.
import { img } from "../data/site.js";
import { initLineReveal } from "./motion.js";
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
    pos: "center 45%",
  },
  {
    n: "02",
    name: "Crown & bridge CAD",
    desc: "Full-contour zirconia, E-max, veneers and inlays designed on exocad and 3Shape, with margins, contacts and occlusion checked before the file is sent.",
    img: "lab/cad-quality-check.webp",
    alt: "Lab technician checking a crown design on screen beside a desktop scanner",
    fit: "cover",
    pos: "center 40%",
  },
  {
    n: "03",
    name: "Aligner planning",
    desc: "Staging, attachments and IPR planned on 3Shape and exocad, or OnyxCeph for complex cases. The setup comes back for your approval in 12–24 hours.",
    img: "tech/aligner-planning.jpg",
    alt: "3D printed dental models on a reflective surface",
    fit: "cover",
    pos: "center 50%",
  },
  {
    n: "04",
    name: "Implant planning",
    desc: "Implant position, angle and depth planned from CBCT and scans, with a surgical guide design and the matching crown design.",
    img: "tech/implant-planning.jpg",
    alt: "Dental implant model and surgical guide held in a gloved hand",
    fit: "cover",
    pos: "center 50%",
  },
  {
    n: "05",
    name: "SLA 3D printing & milling",
    desc: "Models and aligner trays print on our SLA resin printers, including the Photon Cubic P1. Zirconia and E-max cases go to our mill. Send mill-ready cases to your lab, or we make the aligners in-house.",
    img: "lab/sla-printing.jpg",
    alt: "SLA resin printer with dental models on the build plate",
    fit: "cover",
    pos: "center 50%",
  },
  {
    n: "06",
    name: "Quality check & delivery",
    desc: "Every case is checked against the prescription before it is sent. Files arrive on WhatsApp or email; aligner cases ship to your clinic.",
    img: "tech/quality-check.jpg",
    alt: "Lab technician refining a 3D printed dental model",
    fit: "cover",
    pos: "center 40%",
  },
];

export function techHTML() {
  return `<section class="tech" id="technology" data-tech aria-labelledby="tech-title">
    <div class="wrap tech-head">
      <h2 id="tech-title" class="tech-title" data-lines>
        <span class="tline"><span class="tline-in">The right tools</span></span>
        <span class="tline"><span class="tline-in">for a case that fits</span></span>
        <span class="tline"><span class="tline-in"><em>the first time.</em></span></span>
      </h2>
    </div>
    <div class="tech-scroll" data-tech-scroll>
      <div class="tech-pin">
        <div class="wrap tech-stage">
          <div class="tech-count" aria-hidden="true">
            <p class="tech-num"><b data-tech-num>01</b><span>/ 06</span></p>
            <span class="tech-small font-sf-mono">Digital tools</span>
          </div>
          <div class="tech-tile bezel">
            ${ITEMS.map(
              (t, i) =>
                `<figure class="tech-fig${i === 0 ? " is-active" : ""}" data-tech-fig="${i}" data-fit="${t.fit}"><img src="${img(t.img)}" alt="${t.alt}" loading="${i === 0 ? "eager" : "lazy"}" decoding="async"${t.pos ? ` style="object-position:${t.pos}"` : ""}></figure>`,
            ).join("")}
          </div>
          <div class="tech-list-wrap">
            <span class="tech-small tech-small--list font-sf-mono" aria-hidden="true">Technology</span>
            <div class="tech-list" data-tech-list>
              <div class="tech-list-in" data-tech-list-in>
                ${ITEMS.map(
                  (t, i) =>
                    `<div class="tech-li"><button type="button" class="tech-item${i === 0 ? " is-active" : ""}" data-tech-jump="${i}">
                      <span class="tech-thumb" aria-hidden="true"><img src="${img(t.img)}" alt="" loading="lazy" decoding="async"></span>
                      <span class="tech-item-n font-sf-mono">${t.n}</span>
                      <span class="tech-item-name">${t.name}</span>
                      <span class="tech-desc">${t.desc}</span>
                    </button></div>`,
                ).join("")}
              </div>
            </div>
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
  const listIn = section.querySelector("[data-tech-list-in]");
  const scrollEl = section.querySelector("[data-tech-scroll]");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const scroller = container || document.getElementById("instruct-main-container");
  const total = items.length;

  initLineReveal(section, { scroller: container });

  const paintAll = (idx) => {
    figs.forEach((el, i) => el.classList.toggle("is-active", i === idx));
    items.forEach((el, i) => {
      el.classList.toggle("is-active", i === idx);
      if (i === idx) el.setAttribute("aria-current", "true");
      else el.removeAttribute("aria-current");
    });
    if (num) num.textContent = String(idx + 1).padStart(2, "0");
  };

  // Phones and reduced motion: static list with thumbnails and full text.
  if (reduce || window.innerWidth < 1024) {
    section.classList.add("is-calm");
    paintAll(0);
    return;
  }


  let active = -1;
  let trigger = null;
  let itemH = 0;
  const measure = () => {
    const first = section.querySelector(".tech-li");
    itemH = first ? first.offsetHeight : 0;
  };
  measure();

  const paint = (p) => {
    const q = Math.min(Math.max(p, 0), 1);
    const idx = Math.min(total - 1, Math.floor(q * total));
    if (idx === active) return;
    const prev = active;
    active = idx;
    figs.forEach((el, i) => el.classList.toggle("is-active", i === idx));
    items.forEach((el, i) => {
      el.classList.toggle("is-active", i === idx);
      if (i === idx) el.setAttribute("aria-current", "true");
      else el.removeAttribute("aria-current");
    });
    if (num && prev !== -1) {
      num.textContent = String(idx + 1).padStart(2, "0");
      gsap.fromTo(num, { yPercent: 60, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 0.4, ease: "power3.out", overwrite: true });
    } else if (num) {
      num.textContent = String(idx + 1).padStart(2, "0");
    }
    if (listIn && itemH) {
      // Keep the active row in the middle of the list window (3rd row).
      const rowsVisible = 3;
      const shift = Math.min(Math.max(idx - 1, 0), Math.max(total - rowsVisible, 0));
      gsap.to(listIn, { y: -shift * itemH, duration: 0.65, ease: "power3.out", overwrite: "auto" });
    }
  };

  const jumpTo = (i) => {
    if (!trigger) return;
    const y = trigger.start + (trigger.end - trigger.start) * ((i + 0.02) / total);
    if (lenis) lenis.scrollTo(y, { duration: 1.2, easing: (t) => 1 - Math.pow(1 - t, 3) });
    else scroller.scrollTo({ top: y, behavior: "smooth" });
  };
  items.forEach((item) => item.addEventListener("click", () => jumpTo(Number(item.dataset.techJump))));

  trigger = ScrollTrigger.create({
    trigger: scrollEl,
    scroller,
    start: "top top",
    end: "bottom bottom",
    scrub: true,
    invalidateOnRefresh: true,
    onRefresh: (self) => {
      measure();
      active = -1;
      paint(self.progress);
    },
    onUpdate: (self) => paint(self.progress),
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
