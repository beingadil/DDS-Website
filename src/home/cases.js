// "Case notes" — Aventura Testimonials block in our ink theme: a small label
// and a list of case names on the left, one note at a time on the right behind
// a hairline. Scroll moves through the four notes; the list can also click.
// Phones and reduced motion show all four notes as a stacked list.
// Only confirmed lab facts are used — these are notes about how a case moves
// through the lab, not patient quotes.
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const NOTES = [
  {
    label: "Clear aligner case",
    text: "The clinic sends the scan and prescription on WhatsApp. We send back the staged plan with attachments and IPR for approval within 12–24 hours. Only after approval do we print the models and finish the trays in our lab.",
    meta: "Clear aligner planning · 12–24h CAD turnaround",
  },
  {
    label: "Zirconia crown",
    text: "A full-contour zirconia design built from the intraoral scan on exocad or 3Shape. Margins, contacts and occlusion are checked before the mill-ready STL and design report go back to the clinic.",
    meta: "Zirconia crowns · Mill-ready STL",
  },
  {
    label: "E-max and veneers",
    text: "Anterior work planned for natural translucency. Shape, thickness and surface texture are designed from the scans and photos, and every unit is checked for fit before production.",
    meta: "E-max crowns · Lithium disilicate · Veneers",
  },
  {
    label: "Implant planning",
    text: "Implant position, angle and size are planned from CBCT and intraoral scans. The surgical guide design comes back for your review before anything is ground or printed.",
    meta: "Implant planning · Surgical guide design",
  },
];

export function casesHTML() {
  return `<section class="cn" id="cases" data-cases aria-labelledby="cn-heading">
    <div class="wrap cn-in">
      <div class="cn-left">
        <h2 id="cn-heading" class="cn-heading">Case notes</h2>
        <div class="cn-tabs" role="tablist" aria-label="Case notes">
          ${NOTES.map(
            (n, i) =>
              `<button type="button" role="tab" class="cn-tab${i === 0 ? " is-active" : ""}" data-cn-go="${i}" id="cn-tab-${i}" aria-controls="cn-panel-${i}" aria-selected="${i === 0}">${n.label}</button>`,
          ).join("")}
        </div>
      </div>
      <div class="cn-right glass-2 glass-flat">
        ${NOTES.map(
          (n, i) =>
            `<figure class="cn-slide${i === 0 ? " is-active" : ""}" data-cn-idx="${i}" id="cn-panel-${i}" role="tabpanel" aria-labelledby="cn-tab-${i}" aria-hidden="${i === 0 ? "false" : "true"}"><blockquote class="cn-text">${n.text}</blockquote><figcaption class="cn-meta">${n.meta}</figcaption></figure>`,
        ).join("")}
      </div>
    </div>
  </section>`;
}

export function initCases({ container } = {}) {
  const section = document.querySelector("[data-cases]");
  if (!section) return;
  const tabs = [...section.querySelectorAll("[data-cn-go]")];
  const slides = [...section.querySelectorAll("[data-cn-idx]")];
  const scroller = container || document.getElementById("instruct-main-container");
  const last = NOTES.length - 1;
  let current = 0;

  const setActive = (i, focus) => {
    i = Math.max(0, Math.min(last, i));
    if (i === current) return;
    current = i;
    slides.forEach((el, k) => {
      el.classList.toggle("is-active", k === i);
      el.setAttribute("aria-hidden", k === i ? "false" : "true");
    });
    tabs.forEach((t, k) => {
      t.classList.toggle("is-active", k === i);
      t.setAttribute("aria-selected", k === i ? "true" : "false");
      if (focus && k === i) t.focus();
    });
  };

  const onTab = (event) => {
    const btn = event.target.closest("[data-cn-go]");
    if (!btn) return;
    setActive(Number(btn.dataset.cnGo), false);
  };
  const onKey = (event) => {
    if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
    event.preventDefault();
    setActive(current + (event.key === "ArrowDown" ? 1 : -1), true);
  };
  const tablist = section.querySelector(".cn-tabs");
  tablist?.addEventListener("click", onTab);
  tablist?.addEventListener("keydown", onKey);

  const mm = gsap.matchMedia();
  // Desktop with motion: scroll through the section moves through the notes.
  mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
    section.classList.remove("is-calm");
    const st = ScrollTrigger.create({
      trigger: section,
      scroller,
      start: "top 62%",
      end: "bottom 42%",
      onUpdate: (self) => {
        if (self.isActive) setActive(Math.min(last, Math.floor(self.progress * NOTES.length)));
      },
      onEnterBack: (self) => setActive(Math.min(last, Math.floor(self.progress * NOTES.length))),
    });
    return () => {
      st.kill();
      setActive(0);
    };
  });
  // Phones and reduced motion: calm stacked list.
  mm.add("(max-width: 1023px), (prefers-reduced-motion: reduce)", () => {
    section.classList.add("is-calm");
    return () => section.classList.remove("is-calm");
  });
}
