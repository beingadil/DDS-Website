// "Precision, planned before the mill." — Aventura banner: one large lab photo
// with a slow parallax drift and a dark fade at the bottom, where a giant
// serif heading rises line by line as the banner scrolls in.
import { img } from "../data/site.js";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function bannerHTML() {
  return `<section class="banner" data-banner aria-labelledby="banner-title">
    <figure class="banner-bg" aria-hidden="true">
      <img src="${img("av/banner-cad.jpg")}" alt="" width="2400" height="1600" loading="lazy" decoding="async">
    </figure>
    <span class="banner-shade" aria-hidden="true"></span>
    <div class="wrap banner-in">
      <h2 id="banner-title" class="banner-title" data-banner-title>
        <span class="tline"><span class="tline-in">Precision, planned</span></span>
        <span class="tline"><span class="tline-in"><em>before the mill.</em></span></span>
      </h2>
    </div>
  </section>`;
}

export function initBanner({ container } = {}) {
  const banner = document.querySelector("[data-banner]");
  if (!banner) return;
  const bgImg = banner.querySelector(".banner-bg img");
  const lines = [...banner.querySelectorAll("[data-banner-title] .tline-in")];
  const scroller = container || document.getElementById("instruct-main-container");

  const mm = gsap.matchMedia();
  mm.add("(prefers-reduced-motion: no-preference)", () => {
    // Photo drifts slowly against the scroll.
    const drift = bgImg
      ? gsap.fromTo(
          bgImg,
          { yPercent: -4 },
          {
            yPercent: 4,
            ease: "none",
            scrollTrigger: { trigger: banner, scroller, start: "top bottom", end: "bottom top", scrub: 0.4 },
          },
        )
      : null;
    // Heading lines rise from their masks as the banner enters.
    const rise = gsap.fromTo(
      lines,
      { yPercent: 112 },
      {
        yPercent: 0,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: { trigger: banner.querySelector(".banner-in"), scroller, start: "top 96%", end: "top 58%", scrub: 0.6 },
      },
    );
    return () => {
      [drift, rise].forEach((t) => {
        if (!t) return;
        t.scrollTrigger?.kill();
        t.kill();
      });
      if (bgImg) gsap.set(bgImg, { clearProps: "transform" });
      gsap.set(lines, { clearProps: "transform" });
    };
  });
}
