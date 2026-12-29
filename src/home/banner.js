// Full-width statement banner (Aventura banner + LAVA intro statement):
// the lab's milling film behind a huge serif line that fills in word by word.
import { img, vid } from "../data/site.js";
import { arrowNE } from "./ui.js";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const words = (text) =>
  text
    .split(" ")
    .map((w) => `<span class="bw">${w}</span>`)
    .join(" ");

export function bannerHTML() {
  return `<section class="banner" data-banner aria-labelledby="banner-title">
    <div class="banner-pin">
      <video class="banner-video" muted loop playsinline preload="metadata" poster="${img("home/hero-mill-poster.jpg")}" aria-hidden="true" tabindex="-1">
        <source src="${vid("milling.mp4")}" type="video/mp4">
      </video>
      <span class="banner-scrim" aria-hidden="true"></span>
      <div class="banner-in">
        <p class="banner-eyebrow font-sf-mono"><i></i>The lab behind the case</p>
        <h2 id="banner-title" class="banner-title" data-banner-text>
          <span class="banner-line">${words("Send the scan.")}</span>
          <span class="banner-line banner-line--italic">${words("Get the case back.")}</span>
        </h2>
        <div class="banner-foot">
          <p class="font-sf-mono">12–24h CAD turnaround · ~95% first-pass approval</p>
          <a class="pill pill--light" href="/workflow.html">See the workflow ${arrowNE(15)}</a>
          <p class="font-sf-mono">Gujranwala · Lahore</p>
        </div>
      </div>
    </div>
  </section>`;
}

export function initBanner({ container } = {}) {
  const banner = document.querySelector("[data-banner]");
  if (!banner) return;
  const video = banner.querySelector(".banner-video");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Play the milling film a bit faster in this banner.
  if (video) {
    video.defaultPlaybackRate = 2;
    video.playbackRate = 2;
  }
  // Play the film only while the banner is on screen.
  if (video) {
    if (!reduce && "IntersectionObserver" in window) {
      new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) video.play().catch(() => {});
          else video.pause();
        },
        { threshold: 0.12 },
      ).observe(banner);
    } else {
      video.autoplay = false;
      video.pause();
    }
  }

  if (reduce) return;
  const text = banner.querySelector("[data-banner-text]");
  if (!text) return;

  const mm = gsap.matchMedia();
  mm.add("(min-width: 768px)", () => {
    const tw = gsap.fromTo(
      text.querySelectorAll(".bw"),
      { opacity: 0.16 },
      {
        opacity: 1,
        stagger: 0.14,
        ease: "none",
        scrollTrigger: {
          trigger: banner,
          scroller: container || undefined,
          start: "top 78%",
          end: "center 46%",
          scrub: 0.5,
        },
      },
    );
    const pv = gsap.fromTo(
      video,
      { scale: 1.14, yPercent: -3 },
      {
        scale: 1.02,
        yPercent: 2,
        ease: "none",
        scrollTrigger: {
          trigger: banner,
          scroller: container || undefined,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      },
    );
    return () => {
      tw.scrollTrigger?.kill();
      tw.kill();
      pv.scrollTrigger?.kill();
      pv.kill();
      gsap.set(text.querySelectorAll(".bw"), { clearProps: "opacity" });
      gsap.set(video, { clearProps: "transform" });
    };
  });
}
