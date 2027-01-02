// Shared Aventura-style photo hero and scroll motion for the inner pages
// (gallery, workflow, FAQ, contact). Same hero shape as the services and
// service pages: full-bleed lab photo, stats, split serif title.
import "./page-kit.css";
import { fitSplitTitle } from "../split-title.js";
import { escapeHtml } from "../util.js";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function photoHeroHTML({ picture, img, alt, stats, lines, titleId = "pg-hero-title" }) {
  return `<section class="sp-hero" data-ph-hero aria-labelledby="${titleId}">
    <figure class="sp-hero-media" data-ph-hero-media aria-hidden="true">
      ${picture(img, { alt, sizes: "100vw", loading: "eager", fetchpriority: "high", decoding: "sync" })}
    </figure>
    <span class="sp-hero-shade" aria-hidden="true"></span>
    <div class="sp-hero-in">
      <div class="sp-hero-stats" data-ph-hero-fade>
        ${stats.map(([b, s]) => `<p class="sp-stat"><b>${escapeHtml(b)}</b><span>${escapeHtml(s)}</span></p>`).join("")}
      </div>
      <h1 class="sp-hero-title" id="${titleId}" data-ph-hero-title>
        ${lines
          .map(
            ([t, italic]) =>
              `<span class="sp-tmask"><span class="sp-tline">${italic ? `<em>${escapeHtml(t)}</em>` : escapeHtml(t)}</span></span>`,
          )
          .join("")}
      </h1>
    </div>
  </section>`;
}

export function wordsReveal(text) {
  return text
    .split(/\s+/)
    .filter(Boolean)
    .map((word) => `<span class="sp-w"><span class="sp-w-in">${escapeHtml(word)}</span></span>`)
    .join(" ");
}

export function initPageMotion(root, container) {
  if (!root) return () => {};
  const scroller = container || document.getElementById("instruct-main-container");

  const fitTitle = () => fitSplitTitle(root, "[data-ph-hero-title]");
  fitTitle();
  window.addEventListener("resize", fitTitle);
  if (document.fonts?.ready) document.fonts.ready.then(fitTitle).catch(() => {});

  const mm = gsap.matchMedia();
  mm.add("(prefers-reduced-motion: no-preference)", () => {
    const kills = [];
    const track = (t) => {
      kills.push(t);
      return t;
    };

    // Hero: photo settles from a zoom, title lines rise, stats fade in.
    const hero = root.querySelector("[data-ph-hero]");
    if (hero) {
      const media = hero.querySelector("[data-ph-hero-media] img");
      const lines = [...hero.querySelectorAll(".sp-tline")];
      const fades = [...hero.querySelectorAll("[data-ph-hero-fade]")];
      const title = hero.querySelector("[data-ph-hero-title]");
      const tl = gsap.timeline({ defaults: { ease: "power3.out" }, delay: 0.15 });
      if (media) tl.fromTo(media, { scale: 1.14 }, { scale: 1, duration: 1.7 }, 0);
      if (lines.length) tl.fromTo(lines, { yPercent: 112 }, { yPercent: 0, duration: 1.05, stagger: 0.12 }, 0.1);
      if (fades.length) tl.fromTo(fades, { y: 22, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, stagger: 0.08 }, 0.45);
      kills.push(tl);
      if (media) {
        track(
          gsap.to(media, {
            yPercent: 10,
            ease: "none",
            scrollTrigger: { trigger: hero, scroller, start: "top top", end: "bottom top", scrub: true },
          }),
        );
      }
      if (title) {
        track(
          gsap.to(title, {
            yPercent: -8,
            opacity: 0.35,
            ease: "none",
            scrollTrigger: { trigger: hero, scroller, start: "top top", end: "bottom top", scrub: true },
          }),
        );
      }
    }

    // Word-by-word heading reveals.
    root.querySelectorAll("[data-pg-words]").forEach((el) => {
      const words = el.querySelectorAll(".sp-w-in");
      if (!words.length) return;
      track(
        gsap.fromTo(
          words,
          { yPercent: 115 },
          {
            yPercent: 0,
            duration: 0.85,
            stagger: 0.035,
            ease: "power3.out",
            scrollTrigger: { trigger: el, scroller, start: "top 88%" },
          },
        ),
      );
    });

    // Copy and small blocks fade up.
    root.querySelectorAll("[data-pg-reveal]").forEach((el) => {
      track(
        gsap.fromTo(
          el,
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            ease: "power3.out",
            scrollTrigger: { trigger: el, scroller, start: "top 92%" },
          },
        ),
      );
    });

    // Lists and rails: children rise in a stagger.
    root.querySelectorAll("[data-pg-stagger]").forEach((el) => {
      const kids = [...el.children];
      if (!kids.length) return;
      track(
        gsap.fromTo(
          kids,
          { y: 44, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.06,
            ease: "power3.out",
            scrollTrigger: { trigger: el, scroller, start: "top 88%" },
          },
        ),
      );
    });

    return () => {
      kills.forEach((t) => {
        t.scrollTrigger?.kill();
        t.kill?.();
      });
      gsap.set(
        [
          ...root.querySelectorAll(".sp-tline, .sp-w-in, [data-pg-reveal]"),
          ...root.querySelectorAll("[data-pg-stagger] > *"),
        ],
        { clearProps: "transform,opacity" },
      );
    };
  });

  return () => {
    mm.revert();
    window.removeEventListener("resize", fitTitle);
  };
}
