// Shared motion helpers for the home sections.
// "Lines rise out of a mask" — the Aventura heading reveal. Every heading host
// carries data-lines and wraps each visual line in .tline > .tline-in.
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function initLineReveal(root, { scroller } = {}) {
  if (!root) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const hosts = [...root.querySelectorAll("[data-lines]")].filter((h) => h.querySelector(".tline-in"));
  if (!hosts.length) return;

  const mm = gsap.matchMedia();
  mm.add("(prefers-reduced-motion: no-preference)", () => {
    const tweens = hosts.map((host) => {
      const lines = [...host.querySelectorAll(".tline-in")];
      return gsap.fromTo(
        lines,
        { yPercent: 112 },
        {
          yPercent: 0,
          duration: 1.05,
          stagger: 0.1,
          ease: "power4.out",
          scrollTrigger: {
            trigger: host,
            scroller: scroller || undefined,
            start: "top 86%",
            once: true,
          },
        },
      );
    });
    return () => {
      tweens.forEach((t) => {
        t.scrollTrigger?.kill();
        t.kill();
      });
      gsap.set(root.querySelectorAll(".tline-in"), { clearProps: "transform" });
    };
  });
}
