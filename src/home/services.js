// Services — Aventura pinned dark block: one category at a time. Left: photo
// with a huge italic serif category title. Right: copy, a real CAD screen and
// the service links. The bottom rail jumps between categories.
import { img, SERVICES } from "../data/site.js";
import { arrowNE } from "./ui.js";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const href = (id) => `/services.html#${id}`;
const svcName = (id) => SERVICES.find((s) => s.id === id)?.name || id;

const CATS = [
  {
    key: "aligners",
    n: "01",
    tab: "Aligners",
    big: ["Clear", "aligners"],
    img: "stock/sla-printer-photon.jpg",
    alt: "Anycubic Photon P1 MAX SLA resin 3D printer in the lab",
    small: "cad/crossbite-final.webp",
    smallAlt: "Aligner set-up in CAD, final position",
    title: "Clear aligners, planned and made in-house.",
    copy: "Send the scan and the prescription. We stage the tooth movement, send the set-up for approval, then print and finish every tray in our lab.",
    links: [
      ["clear-aligner-planning"],
      ["clear-aligner-manufacturing"],
      ["clear-aligner-manufacturing", "Refinement trays"],
      ["clear-aligner-manufacturing", "Retainers"],
    ],
  },
  {
    key: "crowns",
    n: "02",
    tab: "Crowns & veneers",
    big: ["Crowns &", "veneers"],
    img: "stock/milling-frame.jpg",
    alt: "CNC mill cutting a zirconia disc for a crown",
    small: "cad/crown-design.jpeg",
    smallAlt: "Anterior crown design with a checked margin line",
    title: "Crowns and veneers, designed for the mill.",
    copy: "Zirconia, E-max and veneers designed on exocad and 3Shape from your scan. Margins, contacts and occlusion are checked before the file is sent.",
    links: [
      ["zirconia-crowns"],
      ["emax-crowns"],
      ["veneers"],
      ["inlay-onlay"],
      ["endo-crowns"],
      ["scan-based-pfm"],
    ],
  },
  {
    key: "implants",
    n: "03",
    tab: "Implant planning",
    big: ["Implant", "planning"],
    img: "stock/dental-implants.jpg",
    alt: "Dental implant models on a dark surface",
    small: "cad/implant-crown-design.jpeg",
    smallAlt: "Implant crown designed on a digital model",
    title: "Implant plans, ready for surgery.",
    copy: "We plan position, angle and depth from CBCT and scans, then send the plan, a surgical guide STL and the matching crown design.",
    links: [
      ["implant-planning", "Implant planning"],
      ["implant-planning", "Surgical guide design"],
      ["implant-planning", "CBCT + scan alignment"],
      ["implant-planning", "Implant crowns"],
    ],
  },
  {
    key: "scan",
    n: "04",
    tab: "Scan service",
    big: ["Home", "scan service"],
    img: "about/lab-designer-exocad.jpeg",
    alt: "Digital dental scan overlay on a tablet at a clinic",
    small: "",
    smallAlt: "",
    title: "Scans at your clinic or your patient's home.",
    copy: "No scanner at your clinic? In Lahore and Gujranwala we visit with an intraoral scanner, capture both arches and send the files straight to the lab.",
    spec: "iTero · TRIOS · Medit · Primescan · open STL",
    links: [
      ["home-intraoral-scan"],
      ["scan-based-zirconia"],
      ["scan-based-pfm", "Scan intake checklist"],
    ],
  },
];

function linksHTML(cat) {
  return cat.links
    .map(([id, label]) => `<li><a class="svc-link" href="${href(id)}"><span>${label || svcName(id)}</span>${arrowNE(18)}</a></li>`)
    .join("");
}

function slideHTML(c, i) {
  return `<article class="svc-slide${i === 0 ? " is-active" : ""}" data-svc-slide="${i}">
    <figure class="svc-mimg"><img src="${img(c.img)}" alt="${c.alt}" loading="lazy" decoding="async"></figure>
    <p class="svc-kicker font-sf-mono">Our solutions:</p>
    <h3 class="svc-h">${c.title}</h3>
    <div class="svc-top">
      <p class="svc-copy">${c.copy}</p>
      ${c.small ? `<figure class="svc-small"><img src="${img(c.small)}" alt="${c.smallAlt}" loading="lazy" decoding="async"></figure>` : ""}
    </div>
    ${c.spec ? `<p class="svc-spec font-sf-mono">${c.spec}</p>` : ""}
    <ul class="svc-links">${linksHTML(c)}</ul>
  </article>`;
}

export function servicesHTML() {
  return `<section class="svc" id="services" data-svc data-header-dark aria-labelledby="svc-title-0">
    <div class="svc-pin">
      <div class="svc-left">
        <div class="svc-imgs">
          ${CATS.map(
            (c, i) =>
              `<figure class="svc-img${i === 0 ? " is-active" : ""}" data-svc-img="${i}"><img src="${img(c.img)}" alt="${c.alt}" loading="lazy" decoding="async"></figure>`,
          ).join("")}
        </div>
        <span class="svc-shade" aria-hidden="true"></span>
        <p class="svc-tag font-sf-mono"><i></i>What we make</p>
        <div class="svc-bigs" aria-hidden="true">
          ${CATS.map(
            (c, i) =>
              `<p class="svc-big${i === 0 ? " is-active" : ""}" data-svc-big="${i}">${c.big[0]}<br><em>${c.big[1]}</em></p>`,
          ).join("")}
        </div>
      </div>

      <div class="svc-right">
        <div class="svc-slides">${CATS.map(slideHTML).join("")}</div>
      </div>

      <div class="svc-foot">
        <div class="svc-index">
          <span class="svc-index-label font-sf-mono">Services:</span>
          <div class="svc-tabs" role="tablist" aria-label="Service categories">
            ${CATS.map(
              (c, i) =>
                `<button type="button" class="svc-tab font-sf-mono${i === 0 ? " is-active" : ""}" data-svc-jump="${i}" aria-label="${c.tab}"><span class="svc-tab-n">${c.n}</span><span>${c.tab}</span><i class="svc-tab-bar" data-svc-bar aria-hidden="true"></i></button>`,
            ).join("")}
          </div>
        </div>
        <a class="pill pill--light" href="/services.html">All services ${arrowNE(15)}</a>
      </div>
    </div>
  </section>`;
}

export function initServices({ container, lenis } = {}) {
  const section = document.querySelector("[data-svc]");
  if (!section) return;
  const slides = [...section.querySelectorAll("[data-svc-slide]")];
  const imgs = [...section.querySelectorAll("[data-svc-img]")];
  const bigs = [...section.querySelectorAll("[data-svc-big]")];
  const tabs = [...section.querySelectorAll("[data-svc-jump]")];
  const bars = [...section.querySelectorAll("[data-svc-bar]")];
  const total = slides.length;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const scroller = container || document.getElementById("instruct-main-container");

  let active = -1;
  let trigger = null;

  const paint = (p) => {
    const q = Math.min(Math.max(p, 0), 1);
    let idx;
    let u;
    if (q >= 1) {
      idx = total - 1;
      u = 1;
    } else {
      const f = q * total;
      idx = Math.min(total - 1, Math.floor(f));
      u = f - idx;
    }
    if (idx !== active) {
      active = idx;
      section.dataset.cat = String(idx);
      slides.forEach((el, i) => el.classList.toggle("is-active", i === idx));
      imgs.forEach((el, i) => el.classList.toggle("is-active", i === idx));
      bigs.forEach((el, i) => el.classList.toggle("is-active", i === idx));
      tabs.forEach((el, i) => {
        el.classList.toggle("is-active", i === idx);
        if (i === idx) el.setAttribute("aria-current", "true");
        else el.removeAttribute("aria-current");
      });
    }
    bars.forEach((bar, i) => {
      bar.style.transform = `scaleX(${i < idx ? 1 : i === idx ? u : 0})`;
    });
  };

  const jumpTo = (i) => {
    if (trigger) {
      const y = trigger.start + (trigger.end - trigger.start) * (i / total + 0.012);
      if (lenis) lenis.scrollTo(y, { duration: 1.25, easing: (t) => 1 - Math.pow(1 - t, 3) });
      else scroller.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  tabs.forEach((tab) => tab.addEventListener("click", () => jumpTo(Number(tab.dataset.svcJump))));

  if (reduce || !window.matchMedia("(min-width: 1024px)").matches) {
    section.classList.add("is-calm");
    paint(0);
    return;
  }

  trigger = ScrollTrigger.create({
    trigger: section,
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
    window.__svc = {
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
