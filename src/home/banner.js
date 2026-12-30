// "Inside the lab" banner: a full-bleed film between Services and Digital
// tools. Scroll drives the film frame by frame (milling, firing, finishing,
// delivered); there is no overlay copy, no ad and no baked-in text.
// On phones it is the same pinned full-screen film.
// Under reduced motion it stays a still poster.
import { img, vid } from "../data/site.js";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const FALLBACK_DURATION = 9.79;

export function bannerHTML() {
  return `<section class="banner" data-banner data-header-dark aria-label="Inside the lab: a crown goes from milling to delivery">
    <div class="banner-scroll">
      <div class="banner-pin">
        <figure class="banner-media">
          <video class="banner-video" muted playsinline preload="auto" poster="${img("home/lab-flythrough-poster.jpg")}" aria-hidden="true" tabindex="-1">
            <source src="${vid("lab-flythrough.mp4")}" type="video/mp4">
          </video>
          <span class="banner-shade" aria-hidden="true"></span>
        </figure>
      </div>
    </div>
  </section>`;
}

export function initBanner({ container, lenis } = {}) {
  const banner = document.querySelector("[data-banner]");
  if (!banner) return;
  const video = banner.querySelector(".banner-video");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const scroller = container || document.getElementById("instruct-main-container");

  let duration = FALLBACK_DURATION;
  let trigger = null;
  let targetTime = 0;

  const useRealDuration = () => {
    if (video && Number.isFinite(video.duration) && video.duration > 0) duration = video.duration;
    if (trigger) targetTime = trigger.progress * duration;
  };
  if (video) {
    useRealDuration();
    video.addEventListener("loadedmetadata", useRealDuration);
    video.addEventListener("durationchange", useRealDuration);
  }

  if (reduce) {
    banner.classList.add("is-calm");
    if (video) {
      video.autoplay = false;
      video.pause();
    }
    return;
  }

  trigger = ScrollTrigger.create({
    trigger: banner.querySelector(".banner-scroll"),
    scroller,
    start: "top top",
    end: "bottom bottom",
    scrub: true,
    invalidateOnRefresh: true,
    onUpdate: (self) => {
      targetTime = self.progress * duration;
    },
    onRefresh: (self) => {
      targetTime = self.progress * duration;
    },
  });
  targetTime = trigger.progress * duration;

  // Ease the film towards the scroll position. The file is all keyframes, so
  // every seek lands on the exact frame.
  const tick = () => {
    if (!video || video.seeking || video.readyState < 2) return;
    const diff = targetTime - video.currentTime;
    if (Math.abs(diff) < 0.02) return;
    video.currentTime = Math.max(0, Math.min(duration - 0.04, video.currentTime + diff * 0.4));
  };
  gsap.ticker.add(tick);

  if (import.meta.env.DEV) {
    window.__banner = {
      get time() {
        return video ? video.currentTime : 0;
      },
      scrollToQ: (q) => {
        const y = trigger.start + (trigger.end - trigger.start) * Math.min(Math.max(q, 0), 1);
        if (lenis) lenis.scrollTo(y, { immediate: true });
        else scroller.scrollTop = y;
      },
    };
  }
}
