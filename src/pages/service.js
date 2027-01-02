// /service/<id>.html — one page per service, built from Aventura's service
// page shape in our light theme: full-photo hero with oversized serif title
// and stats, light intro with scroll-revealed words, "Key points" bubbles and
// a clip-revealed photo, Solutions cards row, CTA with background parallax,
// and a gallery with a slow photo marquee.
import "./service.css";
import manifest from "../data/image-manifest.service.json" with { type: "json" };
import { createPicture } from "../data/picture.js";
import {
  CHIP_LABELS,
  SERVICES,
  serviceHref,
  waLink,
  WHATSAPP_DEFAULT_MESSAGE,
} from "../data/site.js";
import {
  SERVICE_GALLERY,
  SERVICE_PAGE_MEDIA,
  SERVICE_POINT,
  SERVICE_PROCESS_SCAN,
  SERVICE_PROCESS_SHARED,
} from "../data/service-pages.js";
import { fitSplitTitle } from "../split-title.js";
import { escapeHtml } from "../util.js";
import { arrowNE, arrowR } from "../home/ui.js";
import { whatsappGlyph } from "../whatsapp.js";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const picture = createPicture(manifest);
const byId = (id) => SERVICES.find((s) => s.id === id);

function titleLines(name) {
  const words = name.split(" ");
  if (words.length === 1) return [name, ""];
  const cut = Math.ceil(words.length / 2);
  return [words.slice(0, cut).join(" "), words.slice(cut).join(" ")];
}

function wordsReveal(text) {
  return text
    .split(/\s+/)
    .filter(Boolean)
    .map((word) => `<span class="sp-w"><span class="sp-w-in">${escapeHtml(word)}</span></span>`)
    .join(" ");
}

function relatedFor(s) {
  const sameGroup = SERVICES.filter((x) => x.group === s.group && x.id !== s.id);
  const others = SERVICES.filter((x) => x.group !== s.group && x.id !== s.id);
  return [...sameGroup, ...others].slice(0, 4);
}

function heroHTML(s) {
  const media = SERVICE_PAGE_MEDIA[s.id] || { hero: s.image, alt: `${s.name} at Digital Dental Solutions` };
  const [partA, partB] = titleLines(s.name);
  return `<section class="sp-hero" data-sp-hero aria-labelledby="sp-title">
    <figure class="sp-hero-media" data-sp-hero-media aria-hidden="true">
      ${picture(media.hero, { alt: media.alt, sizes: "100vw", loading: "eager", fetchpriority: "high", decoding: "sync" })}
    </figure>
    <span class="sp-hero-shade" aria-hidden="true"></span>
    <div class="sp-hero-in">
      <div class="sp-hero-stats" data-sp-hero-fade>
        <p class="sp-stat"><b>12–24h</b><span>CAD turnaround</span></p>
        <p class="sp-stat"><b>~95%</b><span>First-pass approval</span></p>
      </div>
      <h1 class="sp-hero-title" id="sp-title" data-sp-hero-title>
        <span class="sp-tmask"><span class="sp-tline"><em>${escapeHtml(partA)}</em></span></span>
        ${partB ? `<span class="sp-tmask"><span class="sp-tline">${escapeHtml(partB)}</span></span>` : ""}
      </h1>
    </div>
  </section>`;
}

function introHTML(s) {
  const shot = SERVICE_POINT[s.id] || { img: SERVICE_PAGE_MEDIA[s.id].hero, alt: SERVICE_PAGE_MEDIA[s.id].alt };
  const process = s.group === "scan" ? SERVICE_PROCESS_SCAN : SERVICE_PROCESS_SHARED;
  const chips = s.chips
    .map((c) => `<span class="sp-chip sp-chip--light">${escapeHtml(CHIP_LABELS[c] || c)}</span>`)
    .join("");
  const bubbles = s.bullets
    .map((b, i) => `<span class="sp-bubble" data-sp-bubble style="--b:${["176px", "238px", "214px", "168px"][i % 4]}">${escapeHtml(b)}</span>`)
    .join("");
  return `<section class="sp-intro" data-sp-intro>
    <div class="wrap">
      <h2 class="sp-intro-title" data-sp-words>${wordsReveal(s.short)}</h2>
      <div class="sp-intro-cols">
        <p class="sp-intro-label font-sf-mono" data-sp-fade><i></i>${escapeHtml(s.name)}</p>
        <div class="sp-intro-copy">
          <p data-sp-fade>${escapeHtml(s.description)}</p>
          <p data-sp-fade>${escapeHtml(process)}</p>
          <p class="sp-intro-platforms" data-sp-fade><span class="font-sf-mono">Platforms</span> ${chips}</p>
        </div>
      </div>
      <div class="sp-points">
        <h3 class="sp-points-title" data-sp-words>${wordsReveal(`Key points to consider`)} <em>${wordsReveal(s.name)}</em></h3>
        <div class="sp-bubbles" data-sp-bubbles>${bubbles}</div>
        <figure class="sp-points-media" data-sp-points-media>
          ${picture(shot.img, {
            alt: shot.alt,
            sizes: "(max-width: 1023px) 92vw, 80vw",
            loading: "lazy",
            decoding: "async",
          })}
          <figcaption class="glass-3 glass-flat font-sf-mono">Designed in our lab · checked by hand</figcaption>
        </figure>
      </div>
    </div>
  </section>`;
}

function solutionsHTML(s) {
  const related = relatedFor(s);
  const cards = related
    .map((r) => {
      const media = SERVICE_PAGE_MEDIA[r.id] || { hero: r.image, alt: `${r.name} at Digital Dental Solutions` };
      return `<a class="sp-sol-card" data-sp-card href="${serviceHref(r.id)}">
        <span class="sp-sol-name">${escapeHtml(r.name)}</span>
        <span class="sp-sol-fig">${picture(media.hero, {
          alt: media.alt,
          sizes: "(max-width: 767px) 72vw, (max-width: 1279px) 40vw, 24vw",
          loading: "lazy",
          decoding: "async",
        })}</span>
        <span class="sp-sol-desc">${escapeHtml(r.short)}</span>
        <span class="sp-sol-more">Learn more ${arrowR(14)}</span>
      </a>`;
    })
    .join("");
  return `<section class="sp-solutions" data-sp-sol aria-labelledby="sp-sol-title">
    <div class="wrap sp-sol-in">
      <p class="sp-eyebrow font-sf-mono"><i></i>DDS Solutions</p>
      <h2 class="sp-sol-title" id="sp-sol-title" data-sp-words><span>DDS</span> <em>Solutions</em></h2>
      <div class="sp-sol-row" data-sp-sol-row>${cards}</div>
      <p class="sp-sol-foot" data-sp-fade><a href="/services.html">All 12 services ${arrowNE(14)}</a></p>
    </div>
  </section>`;
}

function ctaHTML(s) {
  const msg = `Hello Digital Dental Solution, I would like to start a ${s.name} case. Here are the details:`;
  return `<section class="sp-cta" data-sp-cta aria-labelledby="sp-cta-title">
    <div class="wrap sp-cta-in">
      <p class="sp-eyebrow font-sf-mono"><i></i>Start a case</p>
      <h2 class="sp-cta-title" id="sp-cta-title" data-sp-words>${wordsReveal("Send the case.")} <em>${wordsReveal("We take it from there.")}</em></h2>
      <p class="sp-cta-note" data-sp-fade>Send your ${escapeHtml(s.name.toLowerCase())} case on WhatsApp. We confirm the price and delivery time there. No online payment on this website.</p>
      <div class="sp-cta-actions" data-sp-fade>
        <a class="pill pill--green glass-btn glass-btn--green glass-flat magnetic" href="${waLink(msg)}" target="_blank" rel="noopener">
          <span class="pill-ico">${whatsappGlyph(16)}</span><span>WhatsApp the lab</span>${arrowNE(15)}
        </a>
        <a class="pill sp-btn-ghost glass-btn glass-flat" href="/contact.html">Contact the lab ${arrowNE(15)}</a>
      </div>
      <p class="sp-cta-place font-sf-mono" data-sp-fade>Gujranwala lab · Lahore home scan · Monday–Saturday</p>
    </div>
  </section>`;
}

function galleryHTML(s) {
  const skip = new Set([SERVICE_PAGE_MEDIA[s.id]?.hero, SERVICE_POINT[s.id]?.img]);
  const photos = SERVICE_GALLERY.filter((g) => !skip.has(g.img)).slice(0, 10);
  const figures = (hidden) =>
    photos.map(
      (g) => `<figure class="sp-gal-fig"${hidden ? ' aria-hidden="true"' : ""}>${picture(g.img, {
        alt: hidden ? "" : g.alt,
        sizes: "(max-width: 767px) 62vw, 30vw",
        loading: "lazy",
        decoding: "async",
      })}</figure>`,
    ).join("");
  return `<section class="sp-gallery" data-sp-gal aria-labelledby="sp-gal-title">
    <div class="wrap sp-gal-head">
      <h2 class="sp-gal-title" id="sp-gal-title" data-sp-words>${wordsReveal("Designed in our lab.")} <em>${wordsReveal("Checked by hand.")}</em></h2>
      <p class="sp-gal-ann" data-sp-fade>The impact of expert design, from scan to finished case.</p>
    </div>
    <div class="sp-marquee" data-sp-marquee>
      <div class="sp-marquee-track">
        <div class="sp-marquee-group">${figures(false)}</div>
        <div class="sp-marquee-group" aria-hidden="true">${figures(true)}</div>
      </div>
    </div>
  </section>`;
}

export function render({ service } = {}) {
  const s = byId(service);
  if (!s) return "";
  return `<div class="sp" data-sp data-service="${escapeHtml(s.id)}">
    ${heroHTML(s)}
    ${introHTML(s)}
    ${solutionsHTML(s)}
    ${ctaHTML(s)}
    ${galleryHTML(s)}
  </div>`;
}

export function init({ container } = {}) {
  const root = document.querySelector("[data-sp]");
  if (!root) return;
  const scroller = container || document.getElementById("instruct-main-container");

  const fitTitle = () => fitSplitTitle(root);
  fitTitle();
  window.addEventListener("resize", fitTitle);
  if (document.fonts?.ready) document.fonts.ready.then(fitTitle).catch(() => {});

  // Drag-to-scroll for the Solutions cards on narrow screens.
  const row = root.querySelector("[data-sp-sol-row]");
  let dragCleanup = () => {};
  if (row) {
    let down = false;
    let startX = 0;
    let startLeft = 0;
    let moved = 0;
    const onDown = (e) => {
      if (row.scrollWidth <= row.clientWidth + 4) return;
      if (e.pointerType === "mouse" && e.button !== 0) return;
      down = true;
      moved = 0;
      startX = e.clientX;
      startLeft = row.scrollLeft;
      row.classList.add("is-drag");
    };
    const onMove = (e) => {
      if (!down) return;
      const dx = e.clientX - startX;
      moved = Math.max(moved, Math.abs(dx));
      row.scrollLeft = startLeft - dx;
      if (moved > 6) e.preventDefault();
    };
    const onUp = () => {
      down = false;
      row.classList.remove("is-drag");
    };
    const onClick = (e) => {
      if (moved > 6) {
        e.preventDefault();
        moved = 0;
      }
    };
    row.addEventListener("pointerdown", onDown);
    row.addEventListener("pointermove", onMove);
    row.addEventListener("pointerup", onUp);
    row.addEventListener("pointercancel", onUp);
    row.addEventListener("pointerleave", onUp);
    row.addEventListener("click", onClick, true);
    dragCleanup = () => {
      row.removeEventListener("pointerdown", onDown);
      row.removeEventListener("pointermove", onMove);
      row.removeEventListener("pointerup", onUp);
      row.removeEventListener("pointercancel", onUp);
      row.removeEventListener("pointerleave", onUp);
      row.removeEventListener("click", onClick, true);
    };
  }

  const mm = gsap.matchMedia();
  mm.add("(prefers-reduced-motion: no-preference)", () => {
    const kills = [];
    const track = (t) => {
      kills.push(t);
      return t;
    };

    // Hero: photo settles from a zoom, title lines rise, meta fades in.
    const hero = root.querySelector("[data-sp-hero]");
    const heroMedia = hero?.querySelector("[data-sp-hero-media] img");
    const heroLines = [...(hero?.querySelectorAll(".sp-tline") || [])];
    const heroFades = [...(hero?.querySelectorAll("[data-sp-hero-fade]") || [])];
    if (hero) {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" }, delay: 0.15 });
      if (heroMedia) tl.fromTo(heroMedia, { scale: 1.14 }, { scale: 1, duration: 1.7 }, 0);
      if (heroLines.length) tl.fromTo(heroLines, { yPercent: 112 }, { yPercent: 0, duration: 1.05, stagger: 0.12 }, 0.1);
      if (heroFades.length) tl.fromTo(heroFades, { y: 22, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, stagger: 0.08 }, 0.45);
      kills.push(tl);

      if (heroMedia) {
        track(
          gsap.to(heroMedia, {
            yPercent: 10,
            ease: "none",
            scrollTrigger: { trigger: hero, scroller, start: "top top", end: "bottom top", scrub: true },
          }),
        );
      }
      const heroTitle = hero.querySelector("[data-sp-hero-title]");
      if (heroTitle) {
        track(
          gsap.to(heroTitle, {
            yPercent: -8,
            opacity: 0.35,
            ease: "none",
            scrollTrigger: { trigger: hero, scroller, start: "top top", end: "bottom top", scrub: true },
          }),
        );
      }
    }

    // Word-by-word heading reveals.
    root.querySelectorAll("[data-sp-words]").forEach((el) => {
      if (el.closest("[data-sp-hero]")) return;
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

    // Paragraph and small copy fades.
    root.querySelectorAll("[data-sp-intro] [data-sp-fade], [data-sp-cta] [data-sp-fade], [data-sp-gal] [data-sp-fade], [data-sp-sol] [data-sp-fade]").forEach((el) => {
      track(
        gsap.fromTo(
          el,
          { y: 26, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            ease: "power3.out",
            scrollTrigger: { trigger: el, scroller, start: "top 90%" },
          },
        ),
      );
    });

    // Key points: circles pop in one by one.
    const bubbles = [...root.querySelectorAll("[data-sp-bubble]")];
    if (bubbles.length) {
      track(
        gsap.fromTo(
          bubbles,
          { scale: 0.62, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.8,
            stagger: 0.09,
            ease: "back.out(1.5)",
            scrollTrigger: { trigger: root.querySelector("[data-sp-bubbles]"), scroller, start: "top 84%" },
          },
        ),
      );
    }

    // Intro photo wipes up while settling from a slight zoom.
    const pointsMedia = root.querySelector("[data-sp-points-media]");
    const pointsImg = pointsMedia?.querySelector("img");
    if (pointsMedia) {
      track(
        gsap.fromTo(
          pointsMedia,
          { clipPath: "inset(16% 8% 16% 8% round 28px)" },
          {
            clipPath: "inset(0% 0% 0% 0% round 28px)",
            ease: "none",
            scrollTrigger: { trigger: pointsMedia, scroller, start: "top 88%", end: "top 42%", scrub: 0.6 },
          },
        ),
      );
      if (pointsImg) {
        track(
          gsap.fromTo(
            pointsImg,
            { scale: 1.16 },
            {
              scale: 1,
              ease: "none",
              scrollTrigger: { trigger: pointsMedia, scroller, start: "top 88%", end: "top 30%", scrub: 0.6 },
            },
          ),
        );
      }
    }

    // Solutions: cards rise in a stagger, heading slides in.
    const sol = root.querySelector("[data-sp-sol]");
    const solCards = [...(sol?.querySelectorAll("[data-sp-card]") || [])];
    if (sol) {
      const solTitle = sol.querySelector(".sp-sol-title");
      if (solTitle) {
        track(
          gsap.fromTo(
            solTitle,
            { yPercent: 14 },
            {
              yPercent: -10,
              ease: "none",
              scrollTrigger: { trigger: sol, scroller, start: "top 80%", end: "bottom 30%", scrub: 0.6 },
            },
          ),
        );
      }
      if (solCards.length) {
        track(
          gsap.fromTo(
            solCards,
            { y: 70, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.85,
              stagger: 0.1,
              ease: "power3.out",
              scrollTrigger: { trigger: sol.querySelector("[data-sp-sol-row]"), scroller, start: "top 86%" },
            },
          ),
        );
        // Hover: the card lifts a little (CSS) and its photo scales (CSS).
      }
    }

    // Gallery: photos drift up slightly while the marquee runs.
    const gal = root.querySelector("[data-sp-gal]");
    const galFigs = [...(gal?.querySelectorAll(".sp-gal-fig") || [])];
    if (gal && galFigs.length) {
      track(
        gsap.fromTo(
          galFigs,
          { y: 26 },
          {
            y: -14,
            ease: "none",
            scrollTrigger: { trigger: gal, scroller, start: "top bottom", end: "bottom top", scrub: 0.8 },
          },
        ),
      );
    }

    return () => {
      kills.forEach((t) => {
        t.scrollTrigger?.kill();
        t.kill?.();
      });
      gsap.set(
        [
          ...root.querySelectorAll(".sp-tline, .sp-w-in, [data-sp-fade], [data-sp-bubble]"),
          ...(heroMedia ? [heroMedia] : []),
          ...(pointsMedia ? [pointsMedia] : []),
          ...(pointsImg ? [pointsImg] : []),
          ...(sol?.querySelector(".sp-sol-title") ? [sol.querySelector(".sp-sol-title")] : []),
          ...solCards,
          ...galFigs,
        ],
        { clearProps: "transform,opacity,clipPath" },
      );
    };
  });

  // Extra Aventura-style motion: titles drift upward, points photo drifts
  // sideways and the CTA/gallery headings settle as they enter view.
  const cta = root.querySelector("[data-sp-cta]");
  const ctaTitle = cta?.querySelector(".sp-cta-title");
  const gal = root.querySelector("[data-sp-gal]");
  const galTitle = gal?.querySelector(".sp-gal-title");
  const pointsMedia = root.querySelector("[data-sp-points-media]");
  const pointsImg = pointsMedia?.querySelector("img");
  const sol = root.querySelector("[data-sp-sol]");
  const solFigs = [...(sol?.querySelectorAll(".sp-sol-fig img") || [])];

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduce) {
    const mmExtra = gsap.matchMedia();
    mmExtra.add("(prefers-reduced-motion: no-preference)", () => {
      const kills = [];
      const track = (t) => { kills.push(t); return t; };
      if (ctaTitle && cta) {
        track(gsap.to(ctaTitle, { yPercent: -6, opacity: 0.85, ease: "none", scrollTrigger: { trigger: cta, scroller, start: "top 80%", end: "bottom 40%", scrub: 0.6 } }));
      }
      if (galTitle && gal) {
        track(gsap.to(galTitle, { yPercent: -6, ease: "none", scrollTrigger: { trigger: gal, scroller, start: "top 80%", end: "bottom 40%", scrub: 0.6 } }));
      }
      if (pointsImg && pointsMedia) {
        track(gsap.to(pointsImg, { xPercent: -4, ease: "none", scrollTrigger: { trigger: pointsMedia, scroller, start: "top bottom", end: "bottom top", scrub: 0.8 } }));
      }
      if (solFigs.length && sol) {
        track(gsap.fromTo(solFigs, { scale: 1.08 }, { scale: 1, ease: "none", scrollTrigger: { trigger: sol, scroller, start: "top bottom", end: "top 30%", scrub: 0.7 } }));
      }
      return () => kills.forEach((t) => { t.scrollTrigger?.kill(); t.kill?.(); });
    });
  }

  return () => {
    mm.revert();
    dragCleanup();
    window.removeEventListener("resize", fitTitle);
  };
}
