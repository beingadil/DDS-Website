// Scroll scene engine — Phase 2 of the home design plan.
// Desktop with motion allowed: a virtual camera cranes through each scene while
// depth layers drift at their own rate (parallax by z) and sharpen as they enter
// the focal plane (depth of field). Type sits in the scene: labels and counters
// are in front (z > 0), statements and headings near the plane, slow layers behind.
// Phones, tablets and reduced motion: nothing is registered; the page stays static.
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const QUERY = "(min-width: 1024px) and (prefers-reduced-motion: no-preference)";
const MAX_BLUR = 6; // px — matches --dof-max
const FOCAL = 480; // px — parallax falloff distance

const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
const lerp = (a, b, t) => a + (b - a) * t;
// 0 at the focal plane, 1 at 160 px of depth or more.
const depthWeight = (z) => Math.min(1, Math.abs(z) / 160);

const SCENES = [
  {
    // Our goal — note and badge float over the film; the statement sits near the plane.
    root: "[data-goal]",
    trigger: "[data-goal-scroll]",
    start: "top top",
    end: "bottom bottom",
    enter: ["top 92%", "top top"],
    cam: { y0: 20, y1: -20 },
    layers: [
      { sel: ".goal-note-text", z: 96, dof: true, range: [0.05, 0.7] },
      { sel: ".goal-badge", z: 96, dof: true, range: [0.05, 0.65] },
      { sel: ".goal-main", z: 24, dof: true },
    ],
  },
  {
    // Our solutions — type in the scene: title floats over the seam, nav and pill lead the frame.
    root: "[data-svc]",
    trigger: ".svc-scroll",
    start: "top top",
    end: "bottom bottom",
    enter: ["top 92%", "top top"],
    cam: { y0: 20, y1: -20 },
    layers: [
      { sel: ".svc-titles", z: 64, dof: true, range: [0.1, 0.9] },
      { sel: ".svc-col", z: 40, dof: true },
      { sel: ".svc-nav", z: 120 },
      { sel: ".svc-more", z: 96, dof: true },
    ],
  },
  {
    // Banner — the heading drifts in front of the photo; the photo blurs as it leaves the plane.
    root: "[data-banner]",
    trigger: "[data-banner]",
    start: "top bottom",
    end: "bottom top",
    enter: "auto",
    enterSpan: 0.3,
    cam: { y0: 24, y1: -24 },
    media: ".banner-bg",
    mediaBlur: [0, 2.5, 0.72, 1],
    layers: [{ sel: ".banner-title", z: 48, dof: true, range: [0.04, 0.35] }],
  },
  {
    // Digital tools — counter floats in front, list near the plane.
    root: "[data-tech]",
    trigger: "[data-tech-scroll]",
    start: "top top",
    end: "bottom bottom",
    enter: ["top 92%", "top top"],
    cam: { y0: 16, y1: -16 },
    layers: [
      { sel: ".tech-count", z: 120, dof: true, range: [0.1, 0.85] },
      { sel: ".tech-list-wrap", z: 40, dof: true, range: [0.1, 0.9] },
    ],
  },
  {
    // Founder — the portrait floats over the title and sharpens into the plane.
    root: "[data-founder]",
    trigger: "[data-fd-hero]",
    start: "top bottom",
    end: "bottom top",
    enter: "auto",
    enterSpan: 0.4,
    cam: { y0: 20, y1: -20 },
    layers: [
      { sel: ".fd-title", z: -24 },
      { sel: ".fd-figure", z: 80, dof: true, range: [0.06, 0.5] },
      { sel: ".fd-facts-row", z: 120, dof: true, range: [0.1, 0.6] },
    ],
  },
  {
    // Case notes — tabs float a little in front of the panel.
    root: "[data-cases]",
    trigger: "[data-cases]",
    start: "top 85%",
    end: "bottom 25%",
    enter: "auto",
    enterSpan: 0.3,
    cam: { y0: 16, y1: -16 },
    layers: [
      { sel: ".cn-tabs", z: 48, dof: true, range: [0.05, 0.4] },
      { sel: ".cn-right", z: 16 },
    ],
  },
];

function makeScene(def, scroller) {
  const root = document.querySelector(def.root);
  if (!root) return null;
  const trigger = def.trigger ? (root.matches(def.trigger) ? root : root.querySelector(def.trigger)) : root;
  if (!trigger) return null;

  const layers = def.layers.map((l) => ({ ...l, el: root.querySelector(l.sel) })).filter((l) => l.el);
  if (!layers.length) return null;
  const media = def.media ? root.querySelector(def.media) : null;
  const cam = { y0: 20, y1: -20, ...def.cam };

  let st = null;
  let enterSt = null;
  let arrived = 1;

  const apply = () => {
    const t = clamp01(st ? st.progress : 0);
    const e = def.enter === "auto" ? clamp01(t / (def.enterSpan || 0.35)) : clamp01(arrived);
    const camY = lerp(cam.y0, cam.y1, t);

    for (const l of layers) {
      const z = l.z || 0;
      const f = 1 - Math.min(1, Math.abs(z) / FOCAL);
      let blur = 0;
      if (l.dof) {
        const [a, b] = l.range || [0.08, 0.85];
        const sharp = clamp01((e - a) / Math.max(0.0001, b - a));
        blur = MAX_BLUR * depthWeight(z) * (1 - sharp);
      }
      l.el.style.transform = `translate3d(0,${(camY * f).toFixed(2)}px,0)`;
      l.el.style.filter = blur > 0.08 ? `blur(${blur.toFixed(2)}px)` : "";
    }

    if (media && def.mediaBlur) {
      const [from, to, a, b] = def.mediaBlur;
      const k = clamp01((t - a) / Math.max(0.0001, b - a));
      const mb = lerp(from, to, k);
      media.style.filter = mb > 0.08 ? `blur(${mb.toFixed(2)}px)` : "";
    }
  };

  const clear = () => {
    for (const l of layers) {
      l.el.style.transform = "";
      l.el.style.filter = "";
      l.el.style.willChange = "";
    }
    if (media) media.style.filter = "";
  };

  for (const l of layers) l.el.style.willChange = "transform, filter";

  st = ScrollTrigger.create({
    trigger,
    scroller,
    start: def.start || "top bottom",
    end: def.end || "bottom top",
    invalidateOnRefresh: true,
    onUpdate: apply,
    onRefresh: apply,
  });

  if (Array.isArray(def.enter)) {
    enterSt = ScrollTrigger.create({
      trigger: root,
      scroller,
      start: def.enter[0] || "top 92%",
      end: def.enter[1] || "top top",
      invalidateOnRefresh: true,
      onUpdate: (self) => {
        arrived = self.progress;
        apply();
      },
      onRefresh: (self) => {
        arrived = self.progress;
        apply();
      },
    });
    arrived = enterSt.progress;
  }
  apply();
  return { st, enterSt, clear, layers, apply };
}

export function initScenes({ container } = {}) {
  const scroller = container || document.getElementById("instruct-main-container");
  if (!scroller) return;
  const mm = gsap.matchMedia();
  mm.add(QUERY, () => {
    const built = SCENES.map((def) => makeScene(def, scroller)).filter(Boolean);
    if (import.meta.env.DEV) window.__scene = { scenes: built };
    return () => {
      for (const s of built) {
        s.enterSt?.kill();
        s.st?.kill();
        s.clear();
      }
      if (import.meta.env.DEV) delete window.__scene;
    };
  });
}
