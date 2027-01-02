// Services page — rebuilt on the Aventura + Lava preset.
// Photo hero (same shape as the Aventura service page hero: stats + split
// serif title) → pinned light services stage (crossfade categories) → mint
// numbered service rows (all 12) → CTA band. Footer is shared.
import "./services.css";
import "./service.css";
import { escapeHtml } from "../util.js";
import { ctaBandHTML } from "../shell.js";
import { SERVICES, serviceHref, waLink } from "../data/site.js";
import { arrowNE, arrowR } from "../home/ui.js";
import { servicesHTML, initServices } from "../home/services.js";
import { createPicture } from "../data/picture.js";
import { fitSplitTitle } from "../split-title.js";
import serviceManifest from "../data/image-manifest.service.json" with { type: "json" };
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const picture = createPicture(serviceManifest);

const HERO = {
  img: "lab/cad-station.jpg",
  alt: "Technician reviewing a 3D arch scan on a monitor in a bright dental lab",
};

function heroHTML() {
  return `<section class="sp-hero" data-sv-hero aria-labelledby="sv-hero-title">
    <figure class="sp-hero-media" data-sv-hero-media aria-hidden="true">
      ${picture(HERO.img, { alt: HERO.alt, sizes: "100vw", loading: "eager", fetchpriority: "high", decoding: "sync" })}
    </figure>
    <span class="sp-hero-shade" aria-hidden="true"></span>
    <div class="sp-hero-in">
      <div class="sp-hero-stats" data-sv-hero-fade>
        <p class="sp-stat"><b>12</b><span>Lab services</span></p>
        <p class="sp-stat"><b>12–24h</b><span>CAD turnaround</span></p>
      </div>
      <h1 class="sp-hero-title" id="sv-hero-title" data-sv-hero-title>
        <span class="sp-tmask"><span class="sp-tline"><em>Our</em></span></span>
        <span class="sp-tmask"><span class="sp-tline">services</span></span>
      </h1>
    </div>
  </section>`;
}

export function render() {
  const rows = SERVICES.map(
    (s, i) => `<li id="${escapeHtml(s.id)}" class="svc-row reveal">
      <span class="svc-row-n font-sf-mono" aria-hidden="true">${String(i + 1).padStart(2, "0")}</span>
      <div class="svc-row-body">
        <h3 class="svc-row-name">${escapeHtml(s.name)}</h3>
        <p class="svc-row-desc">${escapeHtml(s.description)}</p>
      </div>
      <div class="svc-row-actions">
        <a class="svc-row-view glass-btn glass-flat" href="${serviceHref(s.id)}">View service ${arrowR(14)}</a>
        <a class="svc-row-ask glass-btn glass-btn--ink glass-flat" href="${waLink(`Hello Digital Dental Solutions, I would like to ask about ${s.name}.`)}" target="_blank" rel="noopener">Ask on WhatsApp ${arrowNE(14)}</a>
      </div>
    </li>`,
  ).join("");

  return `${heroHTML()}
  ${servicesHTML({ learnMoreHref: "#svc-all" })}
  <section class="svc-mint" id="svc-all">
    <div class="wrap svc-mint-in">
      <p class="h-eyebrow font-sf-mono"><i></i>All services</p>
      <h2 class="svc-mint-title">Twelve services, from scan to finished case.</h2>
      <p class="svc-mint-lede">Pick a service, or send the case on WhatsApp and we will guide you.</p>
      <ol class="svc-rows">${rows}</ol>
    </div>
  </section>
  ${ctaBandHTML()}`;
}

export function init({ container, lenis } = {}) {
  initServices({ container, lenis });

  const page = document.getElementById("page-main");
  const hero = page?.querySelector("[data-sv-hero]");
  if (!page || !hero) return undefined;
  const scroller = container || document.getElementById("instruct-main-container");

  const fitTitle = () => fitSplitTitle(page, "[data-sv-hero-title]");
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
    const media = hero.querySelector("[data-sv-hero-media] img");
    const lines = [...hero.querySelectorAll(".sp-tline")];
    const fades = [...hero.querySelectorAll("[data-sv-hero-fade]")];
    const title = hero.querySelector("[data-sv-hero-title]");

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

    return () => {
      kills.forEach((t) => {
        t.scrollTrigger?.kill();
        t.kill?.();
      });
      gsap.set([media, title, ...lines, ...fades].filter(Boolean), { clearProps: "transform,opacity" });
    };
  });

  // Mint service rows: rise in one by one as the list enters view.
  const mint = document.querySelector(".svc-mint");
  const mintRows = [...document.querySelectorAll(".svc-row")];
  const mintTitle = document.querySelector(".svc-mint-title");
  const mintLede = document.querySelector(".svc-mint-lede");
  if (mint && mintRows.length) {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduce) {
      const mmMint = gsap.matchMedia();
      mmMint.add("(prefers-reduced-motion: no-preference)", () => {
        const kills = [];
        kills.push(
          gsap.fromTo(
            mintRows,
            { y: 48, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.75,
              stagger: 0.08,
              ease: "power3.out",
              scrollTrigger: { trigger: mint, scroller, start: "top 84%" },
            },
          ),
        );
        if (mintTitle) {
          kills.push(
            gsap.to(mintTitle, {
              yPercent: -6,
              ease: "none",
              scrollTrigger: { trigger: mint, scroller, start: "top 80%", end: "bottom 40%", scrub: 0.6 },
            }),
          );
        }
        if (mintLede) {
          kills.push(
            gsap.fromTo(
              mintLede,
              { y: 24, opacity: 0 },
              { y: 0, opacity: 1, duration: 0.7, ease: "power3.out", scrollTrigger: { trigger: mint, scroller, start: "top 84%" } },
            ),
          );
        }
        return () => kills.forEach((t) => {
          t.scrollTrigger?.kill();
          t.kill?.();
        });
      });
    }
  }

  return () => {
    mm.revert();
    window.removeEventListener("resize", fitTitle);
  };
}
