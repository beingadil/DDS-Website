// Home hero in the Aventura Dental Arts pattern:
// Stage 1 — pale paper panel on the left, our milling film on the right, and a
// three-line Instrument Serif headline ("Designed / in our lab. / Approved by
// you.") centred over the split with a difference blend: ink on paper, light on
// film. "Based in" sits bottom-left, a short note bottom-right, a round scroll
// button top-right on the film.
// Stage 2 — on scroll the headline lifts out, the panel slides away, the film
// widens to full bleed and the second headline, copy, WhatsApp action and proof
// rise in over a dark scrim.
// On phones and under reduced motion the hero is a static stack.
import { vid, waLink } from "./data/site.js";
import { picture } from "./home/picture.js";
import { whatsappGlyph } from "./whatsapp.js";
import { arrowNE, arrowR, scrollToY } from "./home/ui.js";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const START_CASE_MESSAGE =
  "Hello Digital Dental Solution, I would like to start a case. Here are the details:";

export function heroHTML() {
  return `<section class="hero" data-hero aria-labelledby="hero-title">
    <div class="hero-pin">
      <div class="hero-media" aria-hidden="true">
        <div class="hero-media-inner">
          <video class="hero-video" muted loop playsinline autoplay preload="metadata">
            <source src="${vid("milling.mp4")}" type="video/mp4">
          </video>
          <figure class="hero-poster" data-hero-poster aria-hidden="true">
            ${picture("home/hero-mill-poster.jpg", { alt: "", sizes: "(max-width: 1023px) 100vw, 60vw", loading: "eager", decoding: "async", fetchpriority: "high", ariaHidden: true })}
          </figure>
        </div>
      </div>
      <div class="hero-panel" aria-hidden="true"></div>
      <span class="hero-rule" aria-hidden="true"></span>
      <span class="hero-scrim" aria-hidden="true"></span>

      <h1 id="hero-title" class="hero-title">
        <span class="hero-line"><span class="hero-line-inner">Designed</span></span>
        <span class="hero-line"><span class="hero-line-inner">in our lab.</span></span>
        <span class="hero-line hero-line--italic"><span class="hero-line-inner">Approved by you.</span></span>
      </h1>

      <div class="hero-content">
        <div class="hero-stage1">
          <div class="hero-where">
            <p class="hero-label font-sf-mono">Based in</p>
            <p class="hero-places">Gujranwala<br>Lahore</p>
          </div>
          <p class="hero-note">A digital dental lab for clinics. Clear aligners, crowns, veneers and implant planning — designed, printed and finished in-house.</p>
        </div>

        <div class="hero-stage2">
          <p class="hero-eyebrow glass-dark font-sf-mono"><i aria-hidden="true"></i>Deliver · Approve, then we produce</p>
          <p class="hero-title2" aria-hidden="true">
            <span class="hero-line"><span class="hero-line-inner">From your scan</span></span>
            <span class="hero-line hero-line--italic"><span class="hero-line-inner">to a finished case.</span></span>
          </p>
          <p class="hero-lede">Download mill-ready files for your lab, or let us manufacture the clear aligners in-house and ship them to your clinic. No online payment: you confirm every case on WhatsApp first.</p>
          <div class="hero-actions">
            <a href="${waLink(START_CASE_MESSAGE)}" target="_blank" rel="noopener" class="hero-cta magnetic glass-btn glass-btn--green" data-cursor="Chat">
              <span class="hero-cta-icon" aria-hidden="true">${whatsappGlyph(18)}</span>
              <span class="hero-cta-label">Start a case on WhatsApp</span>
              <span class="hero-cta-arrow" aria-hidden="true">${arrowNE(16)}</span>
            </a>
            <a href="#work" class="hero-ghost glass-btn glass-btn--film" data-hero-goto="#work"><span>See casework</span>${arrowR(15)}</a>
          </div>
          <ul class="hero-proof font-sf-mono">
            <li>12–24h CAD turnaround</li>
            <li>~95% first-pass approval</li>
            <li>exocad · 3Shape · OnyxCeph</li>
          </ul>
        </div>
      </div>

    </div>
  </section>`;
}

export function initHero({ container, lenis } = {}) {
  const hero = document.querySelector("[data-hero]");
  if (!hero) return;

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const scroller = container || document.getElementById("instruct-main-container");

  // ---- Hero film: play only while the hero is on screen --------------------
  const video = hero.querySelector(".hero-video");
  const poster = hero.querySelector("[data-hero-poster]");
  if (video) {
    if (!reduce) {
      const hidePoster = () => poster?.classList.add("is-hidden");
      video.addEventListener("playing", hidePoster, { once: true });
      const tryPlay = () => video.play().catch(() => {});
      if ("IntersectionObserver" in window) {
        new IntersectionObserver(
          ([entry]) => {
            if (entry.isIntersecting) tryPlay();
            else video.pause();
          },
          { threshold: 0.02 },
        ).observe(hero);
      } else {
        tryPlay();
      }
    } else {
      video.autoplay = false;
      video.pause();
    }
  }

  // ---- In-page links --------------------------------------------------------
  hero.querySelectorAll("[data-hero-goto]").forEach((link) => {
    link.addEventListener("click", (e) => {
      const target = document.querySelector(link.dataset.heroGoto);
      if (!target) return;
      e.preventDefault();
      scrollToY(lenis, target);
    });
  });

  if (reduce) {
    hero.classList.add("is-static");
    return;
  }

  // ---- Stage 1 entrance (after the intro loader starts to lift) -----------
  const title1 = hero.querySelectorAll(".hero-title .hero-line-inner");
  const stage1 = hero.querySelector(".hero-stage1");
  const where = hero.querySelector(".hero-where");
  const note = hero.querySelector(".hero-note");
  const media = hero.querySelector(".hero-media");
  const mediaInner = hero.querySelector(".hero-media-inner");
  const panel = hero.querySelector(".hero-panel");
  const rule = hero.querySelector(".hero-rule");
  const scrim = hero.querySelector(".hero-scrim");
  const stage2 = hero.querySelector(".hero-stage2");
  const stage2Lines = hero.querySelectorAll(".hero-title2 .hero-line-inner");
  const eyebrow = hero.querySelector(".hero-stage2 .hero-eyebrow");
  const lede = hero.querySelector(".hero-lede");
  const actions = hero.querySelector(".hero-actions");
  const proof = hero.querySelector(".hero-proof");
  if (!title1.length || !media || !mediaInner || !stage2) return;

  gsap.set(title1, { yPercent: 112, filter: "blur(6px)" });
  gsap.set(mediaInner, { scale: 1.1 });
  let entrance = null;
  const runEntrance = () => {
    if (entrance) return;
    entrance = gsap
      .timeline({ defaults: { ease: "power4.out" } })
      .to(title1, { yPercent: 0, duration: 1.25, stagger: 0.1 }, 0)
      .to(title1, { filter: "blur(0px)", duration: 0.6, stagger: 0.09, ease: "power2.out" }, 0)
      .set(title1, { clearProps: "filter" }, 0.9)
      .to(mediaInner, { scale: 1, duration: 2.1, ease: "power3.out" }, 0)

  };

  if (document.documentElement.classList.contains("intro-open")) {
    const mo = new MutationObserver(() => {
      if (document.documentElement.classList.contains("intro-opening")) {
        mo.disconnect();
        window.setTimeout(runEntrance, 300);
      }
    });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    window.setTimeout(() => {
      mo.disconnect();
      runEntrance();
    }, 7000);
  } else {
    window.setTimeout(runEntrance, 80);
  }

  // ---- Stage 1 → stage 2 pinned scroll (desktop and phone, motion allowed) --
  // On phones the film is full bleed from the start, so only the headline,
  // caption and stage 2 move. On desktop the paper panel slides away first.
  const mm = gsap.matchMedia();
  const buildStage = (desktop) => {
    gsap.set(stage2, { autoAlpha: 0 });
    gsap.set(stage2Lines, { yPercent: 112 });
    gsap.set([eyebrow, lede, actions, proof], { autoAlpha: 0, y: 18 });

    const tl = gsap.timeline({
      defaults: { ease: "none" },
      scrollTrigger: {
        trigger: hero,
        scroller,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.5,
        onUpdate: (self) => {
          if (self.progress > 0.004 && entrance && entrance.isActive()) entrance.progress(1);
        },
      },
    });

    // Stage 1 leaves: title lifts, side notes and caption fade.
    tl.fromTo(title1, { yPercent: 0 }, { yPercent: -112, stagger: 0.03, duration: 0.24, immediateRender: false }, 0.01)
      .fromTo([where, note], { autoAlpha: 1, y: 0 }, { autoAlpha: 0, y: -16, duration: 0.16, stagger: 0.02, immediateRender: false }, 0)
      .fromTo(stage1, { filter: "blur(0px)" }, { filter: "blur(3px)", duration: 0.16, immediateRender: false }, 0)
      .to(rule, { autoAlpha: 0, duration: 0.1 }, 0.02);

    if (desktop) {
      // Paper panel slides off and the film widens to full bleed, pushing in.
      tl.fromTo(panel, { xPercent: 0 }, { xPercent: -102, duration: 0.5, ease: "power2.inOut", immediateRender: false }, 0.05)
        .fromTo(media, { left: "40%", width: "60%" }, { left: "0%", width: "100%", duration: 0.62, ease: "power2.inOut", immediateRender: false }, 0.07);
    }

    tl.fromTo(mediaInner, { scale: 1 }, { scale: 1.1, duration: 1, ease: "none", immediateRender: false }, 0)
      // Scrim darkens so the second headline reads on any frame.
      .fromTo(scrim, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.26, immediateRender: false }, 0.48)
      // Stage 2 enters.
      .to(eyebrow, { autoAlpha: 1, y: 0, duration: 0.12 }, 0.64)
      .to(stage2, { autoAlpha: 1, duration: 0.02 }, 0.64)
      .fromTo(stage2, { filter: "blur(6px)" }, { filter: "blur(0px)", duration: 0.24, immediateRender: false }, 0.64)
      .to(stage2Lines, { yPercent: 0, stagger: 0.07, duration: 0.22, ease: "power2.out" }, 0.66)
      .to(lede, { autoAlpha: 1, y: 0, duration: 0.16 }, 0.8)
      .to(actions, { autoAlpha: 1, y: 0, duration: 0.16 }, 0.84)
      .to(proof, { autoAlpha: 1, y: 0, duration: 0.14 }, 0.88);

    if (import.meta.env.DEV) {
      window.__hero = { tl, trigger: tl.scrollTrigger, scrollToStage: (p) => tl.scrollTrigger?.scroll(p * tl.scrollTrigger.end) };
    }

    return () => {
      gsap.set([title1, stage1, where, note, rule, panel, media, mediaInner, scrim, stage2, stage2Lines, eyebrow, lede, actions, proof], {
        clearProps: "all",
      });
      gsap.set(mediaInner, { clearProps: "transform" });
    };
  };
  mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => buildStage(true));
  mm.add("(max-width: 1023px) and (prefers-reduced-motion: no-preference)", () => buildStage(false));
}
