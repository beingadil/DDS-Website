// Five dental-lab workflow scenes (scroll story).
// Uses generated stills and the existing milling film as a placeholder.
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import workflowManifest from "../data/image-manifest.workflow.json" with { type: "json" };
import { createPicture } from "../data/picture.js";

gsap.registerPlugin(ScrollTrigger);

const picture = createPicture(workflowManifest);

const scenes = [
  { id: "scan", title: "Scan", text: "We start from your clinic scan and turn it into a clean 3D model.", img: "scroll/scene-scan.jpg" },
  { id: "design", title: "Design", text: "Our team designs crowns, veneers and aligners in exocad and 3Shape.", img: "scroll/scene-design.jpg" },
  { id: "print", title: "Make", text: "We print and mill in-house, then check every detail by hand.", img: "scroll/scene-print.jpg" },
  { id: "finish", title: "Finish", text: "Glazing, polishing and quality control before the case ships.", img: "scroll/scene-finish.jpg" },
  { id: "deliver", title: "Deliver", text: "Packed and sent to your clinic, ready to seat.", img: "scroll/scene-deliver.jpg" },
];

export function scrollStoryHTML() {
  const items = scenes
    .map(
      (s, i) => `<article class="scroll-scene" data-scene="${s.id}">
  <div class="scroll-scene-media">
    ${picture(s.img, { alt: `${s.title} scene`, sizes: "(max-width: 767px) 100vw, 50vw", loading: "lazy", decoding: "async" })}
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
