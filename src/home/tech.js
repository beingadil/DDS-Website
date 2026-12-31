// "Digital tools" — Aventura Technology block: a large centred three-line
// serif headline, then a pinned stage: counter left, image tile centre,
// numbered list right. Scroll steps through 6 tools; the active item turns ink
// and its photo crossfades. The tile is a three-plate stack that splits along Z
// on each step: photo back, glass spec plate, index chip. Phones and reduced
// motion get a calm list.
import { picture } from "./picture.js";
import { initLineReveal } from "./motion.js";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const ITEMS = [
  {
    n: "01",
    name: "Intraoral scan",
    desc: "We scan with Panda P3 and Shining 3D scanners. Send STL, PLY or a scanner link from your own scanner, or book our home scan in Lahore and Gujranwala. We check the data, trim the model and set the case up.",
    short: "Panda P3 and Shining 3D scans. Home scans in Lahore and Gujranwala.",
    img: "home/why-clinics-choose-us.webp",
    alt: "Intraoral scanner cart with a digital scan on screen",
    fit: "cover",
    pos: "center 45%",
  },
  {
    n: "02",
    name: "Crown & bridge CAD",
    desc: "Full-contour zirconia, E-max, veneers and inlays designed on exocad and 3Shape, with margins, contacts and occlusion checked before the file is sent.",
    short: "Full-contour zirconia, E-max, veneers and inlays on exocad and 3Shape.",
    img: "lab/cad-quality-check.webp",
    alt: "Lab technician checking a crown design on screen beside a desktop scanner",
    fit: "cover",
    pos: "center 40%",
  },
  {
    n: "03",
    name: "Aligner planning",
    desc: "Staging, attachments and IPR planned on 3Shape and exocad, or OnyxCeph for complex cases. The setup comes back for your approval in 12–24 hours.",
    short: "Staging, attachments and IPR. The setup comes back for approval in 12–24 hours.",
    img: "tech/aligner-planning.jpg",
    alt: "3D printed dental models on a reflective surface",
    fit: "cover",
    pos: "center 50%",
  },
  {
    n: "04",
    name: "Implant planning",
    desc: "Implant position, angle and depth planned from CBCT and scans, with a surgical guide design and the matching crown design.",
    short: "Position, angle and depth from CBCT and scans. Guide and crown design.",
    img: "tech/implant-planning.jpg",
    alt: "Dental implant model and surgical guide held in a gloved hand",
    fit: "cover",
    pos: "center 50%",
  },
  {
    n: "05",
    name: "SLA 3D printing & milling",
    desc: "Models and aligner trays print on our SLA resin printers, including the Photon Cubic P1. Zirconia and E-max cases go to our mill. Send mill-ready cases to your lab, or we make the aligners in-house.",
    short: "Models and trays on SLA printers. Zirconia and E-max on our mill.",
    img: "lab/sla-printing.jpg",
    alt: "SLA resin printer with dental models on the build plate",
    fit: "cover",
    pos: "center 50%",
  },
  {
    n: "06",
    name: "Quality check & delivery",
    desc: "Every case is checked against the prescription before it is sent. Files arrive on WhatsApp or email; aligner cases ship to your clinic.",
    short: "Each case checked against the prescription. Files on WhatsApp or email.",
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
          <div class="tech-tile bezel" data-tech-tile>
            <div class="tech-plate tech-plate--back" data-tech-plate="back">
              ${ITEMS.map(
                (t, i) =>
                  `<figure class="tech-fig${i === 0 ? " is-active" : ""}" data-tech-fig="${i}" data-fit="${t.fit}">${picture(t.img, { alt: t.alt, sizes: "(max-width: 1023px) 92vw, 46vw", loading: i === 0 ? "eager" : "lazy", style: t.pos ? `object-position:${t.pos}` : "" })}</figure>`,
              ).join("")}
            </div>
            <div class="tech-plate tech-plate--mid glass-2" data-tech-plate="mid">
              <p class="tech-plate-kicker font-sf-mono">Tool</p>
              <p class="tech-plate-name" data-tech-name>${ITEMS[0].name}</p>
              <p class="tech-plate-desc" data-tech-desc>${ITEMS[0].short}</p>
            </div>
            <div class="tech-plate tech-plate--front glass-3" data-tech-plate="front">
              <p class="tech-plate-count font-sf-mono"><b data-tech-chip-num>01</b><span>/ 06</span></p>
              <span class="tech-plate-label font-sf-mono">Digital tools</span>
            </div>
          </div>
          <div class="tech-list-wrap">
            <span class="tech-small tech-small--list font-sf-mono" aria-hidden="true">Technology</span>
            <div class="tech-list" data-tech-list>
              <div class="tech-list-in" data-tech-list-in>
                ${ITEMS.map(
                  (t, i) =>
                    `<div class="tech-li"><button type="button" class="tech-item${i === 0 ? " is-active" : ""}" data-tech-jump="${i}">
                      <span class="tech-thumb" aria-hidden="true">${picture(t.img, { alt: "", sizes: "96px", ariaHidden: true })}</span>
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
  const chipNum = section.querySelector("[data-tech-chip-num]");
  const nameEl = section.querySelector("[data-tech-name]");
  const descEl = section.querySelector("[data-tech-desc]");
  const listIn = section.querySelector("[data-tech-list-in]");
  const scrollEl = section.querySelector("[data-tech-scroll]");
  const backPlate = section.querySelector('[data-tech-plate="back"]');
  const midPlate = section.querySelector('[data-tech-plate="mid"]');
  const frontPlate = section.querySelector('[data-tech-plate="front"]');
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const scroller = container || document.getElementById("instruct-main-container");
  const total = items.length;

  initLineReveal(section, { scroller: container });

  const label = (idx) => String(idx + 1).padStart(2, "0");
  const paintMeta = (idx) => {
    const item = ITEMS[idx];
    if (chipNum) chipNum.textContent = label(idx);
    if (nameEl && item) nameEl.textContent = item.name;
    if (descEl && item) descEl.textContent = item.short;
  };

  const paintAll = (idx) => {
    figs.forEach((el, i) => el.classList.toggle("is-active", i === idx));
    items.forEach((el, i) => {
      el.classList.toggle("is-active", i === idx);
      if (i === idx) el.setAttribute("aria-current", "true");
      else el.removeAttribute("aria-current");
    });
    if (num) num.textContent = label(idx);
    paintMeta(idx);
  };

  // Phones and reduced motion: static list with thumbnails and full text.
  if (reduce || window.innerWidth < 1024) {
    section.classList.add("is-calm");
    paintAll(0);
    return;
  }

  // Exploded tile plates: photo at 0, glass spec at +8, index chip at +16 at rest.
  const plates = backPlate && midPlate && frontPlate ? true : false;
  const restPlates = () => {
    if (!plates) return;
    gsap.set(backPlate, { z: 0 });
    gsap.set(midPlate, { z: 8, rotationX: 0, transformOrigin: "50% 100%" });
    gsap.set(frontPlate, { z: 16 });
  };
  restPlates();

  let active = -1;
  let trigger = null;
  let itemH = 0;
  let explodeTl = null;
  const measure = () => {
    const first = section.querySelector(".tech-li");
    itemH = first ? first.offsetHeight : 0;
  };
  measure();

  const apply = (idx, animateNum) => {
    figs.forEach((el, i) => el.classList.toggle("is-active", i === idx));
    items.forEach((el, i) => {
      el.classList.toggle("is-active", i === idx);
      if (i === idx) el.setAttribute("aria-current", "true");
      else el.removeAttribute("aria-current");
    });
    if (num) {
      num.textContent = label(idx);
      if (animateNum) gsap.fromTo(num, { yPercent: 60, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 0.4, ease: "power3.out", overwrite: true });
    }
    paintMeta(idx);
    if (listIn && itemH) {
      // Keep the active row in the middle of the list window (3rd row).
      const rowsVisible = 3;
      const shift = Math.min(Math.max(idx - 1, 0), Math.max(total - rowsVisible, 0));
      gsap.to(listIn, { y: -shift * itemH, duration: 0.65, ease: "power3.out", overwrite: "auto" });
    }
  };

  // One tool step: plates split (240 ms), swap at the peak, then close (280 ms).
  const explode = (idx) => {
    if (!plates) {
      apply(idx, true);
      return;
    }
    if (explodeTl) explodeTl.kill();
    explodeTl = gsap
      .timeline()
      .to(backPlate, { z: -40, duration: 0.24, ease: "power3.out" }, 0)
      .to(midPlate, { z: 72, rotationX: 8, duration: 0.24, ease: "power3.out" }, 0)
      .to(frontPlate, { z: 144, duration: 0.24, ease: "power3.out" }, 0)
      .add(() => apply(idx, true), 0.24)
      .to(backPlate, { z: 0, duration: 0.28, ease: "power2.inOut" }, 0.24)
      .to(midPlate, { z: 8, rotationX: 0, duration: 0.28, ease: "power2.inOut" }, 0.24)
      .to(frontPlate, { z: 16, duration: 0.28, ease: "power2.inOut" }, 0.24);
  };

  const paint = (p) => {
    const q = Math.min(Math.max(p, 0), 1);
    const idx = Math.min(total - 1, Math.floor(q * total));
    if (idx === active) return;
    const prev = active;
    active = idx;
    if (prev === -1) apply(idx, false);
    else explode(idx);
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
      if (explodeTl) {
        explodeTl.kill();
        explodeTl = null;
      }
      restPlates();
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
