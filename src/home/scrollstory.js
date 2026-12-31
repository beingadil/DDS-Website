// Five dental-lab workflow scenes (scroll story).
// Uses generated stills and the existing milling film as a placeholder.
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const scenes = [
  { id: "scan", title: "Scan", text: "We start from your clinic scan and turn it into a clean 3D model.", img: "scene-scan.jpg" },
  { id: "design", title: "Design", text: "Our team designs crowns, veneers and aligners in exocad and 3Shape.", img: "scene-design.jpg" },
  { id: "print", title: "Make", text: "We print and mill in-house, then check every detail by hand.", img: "scene-print.jpg" },
  { id: "finish", title: "Finish", text: "Glazing, polishing and quality control before the case ships.", img: "scene-finish.jpg" },
  { id: "deliver", title: "Deliver", text: "Packed and sent to your clinic, ready to seat.", img: "scene-deliver.jpg" },
];

const BASE = "/sites/digital-dental-solution/images/scroll/";

export function scrollStoryHTML() {
  const items = scenes
    .map(
      (s, i) => `<article class="scroll-scene" data-scene="${s.id}">
  <div class="scroll-scene-media">
    <img src="${BASE}${s.img}" alt="${s.title} scene" loading="lazy" decoding="async">
  </div>
  <div class="scroll-scene-body">
    <p class="scroll-scene-step font-sf-mono">0${i + 1}</p>
    <h3 class="scroll-scene-title">${s.title}</h3>
    <p class="scroll-scene-text">${s.text}</p>
  </div>
</article>`,
    )
    .join("");
  return `<section class="scroll-story" aria-labelledby="scroll-story-title">
  <div class="scroll-story-head">
    <p class="font-sf-mono scroll-story-eyebrow">Workflow</p>
    <h2 id="scroll-story-title" class="scroll-story-title">From your scan to a finished case</h2>
  </div>
  <div class="scroll-story-list">${items}</div>
</section>`;
}

export function initScrollStory({ container } = {}) {
  const root = document.querySelector(".scroll-story");
  if (!root) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce) return;

  const scroller = container || document.getElementById("instruct-main-container");
  root.querySelectorAll(".scroll-scene").forEach((el) => {
    gsap.fromTo(
      el,
      { autoAlpha: 0, y: 40 },
      {
        autoAlpha: 1,
        y: 0,
        duration: 0.7,
        ease: "power2.out",
        scrollTrigger: {
          trigger: el,
          scroller,
          start: "top 82%",
          once: true,
        },
      },
    );
  });
}
