// "Our goal" — the block after the hero. An Aventura-style scroll stage: one
// lab film starts as a rounded frame on the ink surface, grows to full bleed
// as the page scrolls (clip-path inset + slow zoom out), and the "Our goal is"
// statement fills in word by word over the film, with the lab note, the
// Est. 2018 badge and the workflow pill beside it.
// The film itself is scrubbed frame by frame by the same scroll, as the first
// "Inside the lab" film worked: no autoplay, no loop, no sound.
// Phones and tablets (motion allowed) get the film as a muted loop on a calm
// full-screen stage. Reduced motion keeps the poster frame.
import { vid } from "../data/site.js";
import { picture } from "./picture.js";
import { arrowNE } from "./ui.js";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const TEXT =
  "to give clinics CAD that fits the first time. We check every margin, contact and bite before the file reaches your mill. Send the scan on WhatsApp, and the design is back within 12–24 hours for your approval.";

// Length of the "Inside the lab" film used for the goal stage (milling, firing,
// finishing, delivered). No baked-in promo title or ad card.
const FALLBACK_DURATION = 9.79;

const wordsHTML = (text) =>
  text
    .split(" ")
    .map((w) => `<span class="goal-w">${w}</span>`)
    .join(" ");

export function goalHTML() {
  return `<section class="goal" id="goal" data-goal data-header-dark aria-labelledby="goal-title">
    <div class="goal-scroll" data-goal-scroll>
      <div class="goal-pin">
        <figure class="goal-media" data-goal-media aria-hidden="true">
          <div class="goal-media-in" data-goal-media-in>
            <video class="goal-video" data-goal-video data-src="${vid("lab-flythrough.mp4")}" muted playsinline preload="none" tabindex="-1"></video>
            <figure class="goal-poster" data-goal-poster aria-hidden="true">
              ${picture("home/lab-flythrough-poster.jpg", { alt: "", sizes: "100vw", loading: "lazy", decoding: "async", ariaHidden: true })}
            </figure>
          </div>
          <span class="goal-shade"></span>
        </figure>
        <div class="goal-in">
          <div class="goal-top">
            <p class="goal-note-text glass-1">Digital Dental Solution is a lab for clinics. Established 2018 in Gujranwala, with home and clinic scans in Lahore. We design on exocad, 3Shape and OnyxCeph, and make aligners in-house.</p>
            <div class="goal-side">
              <div class="goal-badge" aria-label="Established 2018, Gujranwala and Lahore">
                <span class="goal-badge-round glass-2 glass-flat"><b>2018</b><span>Est.</span></span>
                <span class="goal-badge-note">Gujranwala · Lahore</span>
              </div>
              <a class="pill pill--light goal-pill glass-1 glass-flat" href="/workflow.html">How we work ${arrowNE(15)}</a>
            </div>
          </div>
          <div class="goal-main">
            <p class="goal-label">Our goal is</p>
            <h2 id="goal-title" class="goal-text" data-goal-text>${wordsHTML(TEXT)}</h2>
          </div>
        </div>
      </div>
    </div>
  </section>`;
}

export function initGoal({ container } = {}) {
  const section = document.querySelector("[data-goal]");
  if (!section) return;
  const text = section.querySelector("[data-goal-text]");
  if (!text) return;
  const words = [...text.querySelectorAll(".goal-w")];
  const scroll = section.querySelector("[data-goal-scroll]");
  const media = section.querySelector("[data-goal-media]");
  const mediaIn = section.querySelector("[data-goal-media-in]");
  const video = section.querySelector("[data-goal-video]");
  const poster = section.querySelector("[data-goal-poster]");
  const filmSrc = video?.dataset.src || "";
  const scroller = container || undefined;
  let filmRequested = false;

  const loadFilm = () => {
    if (filmRequested || !video || !filmSrc) return;
    filmRequested = true;
    video.preload = "auto";
    video.src = filmSrc;
    video.load();
  };

  if (video && poster) {
    const hidePoster = () => {
      if (video.readyState >= 2) poster.classList.add("is-hidden");
    };
    video.addEventListener("loadeddata", hidePoster, { once: true });
    video.addEventListener("canplay", hidePoster, { once: true });
  }

  const observeNear = (onNear) => {
    if (!("IntersectionObserver" in window)) {
      onNear();
      return null;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        onNear();
        io.disconnect();
      },
      { root: scroller || null, rootMargin: "300px 0px", threshold: 0.01 },
    );
    io.observe(section);
    return io;
  };

  const mm = gsap.matchMedia();

  // Reduced motion (any width): the film stays on the poster frame.
  mm.add("(prefers-reduced-motion: reduce)", () => {
    if (!video) return;
    video.autoplay = false;
    video.removeAttribute("autoplay");
    video.pause();
  });

  // Phones and tablets, motion allowed: the film loops muted as a calm
  // background when it is near and on screen. It never plays with sound.
  mm.add("(max-width: 1023px) and (prefers-reduced-motion: no-preference)", () => {
    if (!video) return;
    video.loop = true;
    let visible = false;
    const tryPlay = () => {
      if (!visible) return;
      video.play().catch(() => {});
    };
    let io = null;
    if ("IntersectionObserver" in window) {
      io = new IntersectionObserver(
        ([entry]) => {
          visible = entry.isIntersecting;
          if (entry.isIntersecting) {
            loadFilm();
            if (video.readyState >= 2) tryPlay();
          } else {
            video.pause();
          }
        },
        { root: scroller || null, rootMargin: "300px 0px", threshold: 0.01 },
      );
      io.observe(section);
      video.addEventListener("canplay", tryPlay);
    } else {
      visible = true;
      loadFilm();
      tryPlay();
    }
    return () => {
      io?.disconnect();
      visible = false;
      video.removeEventListener("canplay", tryPlay);
      video.pause();
      video.loop = false;
      try {
        video.currentTime = 0;
      } catch {
        /* not loaded yet */
      }
    };
  });

  // Desktop, motion allowed: the pinned stage. The film grows from a rounded
  // frame to full bleed, the scroll scrubs the film (currentTime follows the
  // scroll progress, eased), then the statement fills in word by word.
  mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
    section.classList.add("is-scrub");
    const near = observeNear(loadFilm);
    const FRAME = "inset(6% 4.5% 6% 4.5% round 30px)";
    const FULL = "inset(0% 0% 0% 0% round 0px)";
    gsap.set(media, { clipPath: FRAME });
    gsap.set(mediaIn, { scale: 1.14 });
    gsap.set(words, { opacity: 0.22 });

    let duration = FALLBACK_DURATION;
    let targetTime = 0;
    const useRealDuration = () => {
      if (video && Number.isFinite(video.duration) && video.duration > 0) duration = video.duration;
    };
    if (video) {
      useRealDuration();
      video.loop = false;
      video.pause();
      video.addEventListener("loadedmetadata", useRealDuration);
      video.addEventListener("durationchange", useRealDuration);
    }

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: scroll,
        scroller,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.5,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          targetTime = self.progress * duration;
        },
        onRefresh: (self) => {
          targetTime = self.progress * duration;
        },
      },
    });
    const n = words.length;
    const wordStart = 0.46;
    const wordDur = 0.1;
    const stagger = n > 1 ? (0.94 - wordStart - wordDur) / (n - 1) : 0;
    tl.fromTo(media, { clipPath: FRAME }, { clipPath: FULL, ease: "none", duration: 0.56 }, 0)
      .fromTo(mediaIn, { scale: 1.14 }, { scale: 1, ease: "none", duration: 0.8 }, 0)
      .fromTo(words, { opacity: 0.22 }, { opacity: 1, stagger, duration: wordDur, ease: "none" }, wordStart);

    targetTime = tl.scrollTrigger.progress * duration;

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
      window.__goal = {
        tl,
        trigger: tl.scrollTrigger,
        get time() {
          return video ? video.currentTime : 0;
        },
      };
    }

    return () => {
      near?.disconnect();
      gsap.ticker.remove(tick);
      section.classList.remove("is-scrub");
      tl.scrollTrigger?.kill();
      tl.kill();
      gsap.set([media, mediaIn, words], { clearProps: "clipPath,transform,opacity" });
      if (video) {
        video.removeEventListener("loadedmetadata", useRealDuration);
        video.removeEventListener("durationchange", useRealDuration);
        video.pause();
      }
    };
  });
}
