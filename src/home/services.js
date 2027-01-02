// "Our solutions" — Aventura Services pinned stage in our theme.
//
// Desktop: one sticky stage (100vh) with three 75vh scroll parts below it.
// When a part reaches the middle of the viewport, the next group turns on:
//   - its photo wipes UP from beneath the current photo (clip-path + zoom 1.4→1)
//   - its big serif title, description, thumb, service list and nav switch (1s)
// The big photo sits on the left half, the title is centred on the seam,
// "Our solutions:" + copy + thumb + service list sit on the right half,
// "Services:" nav bottom-left, "Learn more" pill bottom-right.
// The groups and pictures here are the ones used before the redesign:
// Clear aligners, Crowns & veneers, Implant planning, Home scan service.
// Phones and reduced motion get a calm stacked list.
import { picture } from "./picture.js";
import { SERVICES, serviceHref, waLink, WHATSAPP_DEFAULT_MESSAGE } from "../data/site.js";
import { arrowNE } from "./ui.js";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const href = (id) => serviceHref(id);
const svcName = (id) => SERVICES.find((s) => s.id === id)?.name || id;

export const SVC_GROUPS = [
  {
    key: "aligners",
    nav: "Aligners",
    title: ["Clear", "aligners"],
    img: "svc/aligners-1.jpg",
    imgAlt: "Hands holding clear dental aligners",
    thumb: "svc/aligners-2.jpg",
    thumbAlt: "Gloved hands holding a clear aligner tray",
    fit: "cover",
    desc: "Clear aligners, planned and made in-house. Send the scan and the prescription. We stage the tooth movement, send the set-up for approval, then print and finish every tray in our lab.",
    items: [
      { name: svcName("clear-aligner-planning"), href: href("clear-aligner-planning") },
      { name: svcName("clear-aligner-manufacturing"), href: href("clear-aligner-manufacturing") },
      { name: "Refinement trays", href: href("clear-aligner-manufacturing") },
      { name: "Retainers", href: href("clear-aligner-manufacturing") },
    ],
  },
  {
    key: "crowns",
    nav: "Crowns & veneers",
    title: ["Crowns &", "veneers"],
    img: "svc/crowns-1.jpg",
    imgAlt: "Gloved hands holding a printed crown and bridge",
    thumb: "svc/crowns-2.jpg",
    thumbAlt: "Dental veneers on a dark reflective surface",
    fit: "cover",
    desc: "Crowns and veneers, designed for the mill. Zirconia, E-max and veneers designed on exocad and 3Shape from your scan. Margins, contacts and occlusion are checked before the file is sent.",
    items: [
      { name: svcName("zirconia-crowns"), href: href("zirconia-crowns") },
      { name: svcName("emax-crowns"), href: href("emax-crowns") },
      { name: svcName("veneers"), href: href("veneers") },
      { name: "Inlay / Onlay", href: href("inlay-onlay") },
      { name: svcName("endo-crowns"), href: href("endo-crowns") },
      { name: "Scan-based PFM Crowns", href: href("scan-based-pfm") },
    ],
  },
  {
    key: "implants",
    nav: "Implant planning",
    title: ["Implant", "planning"],
    img: "svc/implant-1.jpg",
    imgAlt: "Dental surgical guide held in a gloved hand",
    thumb: "svc/implant-2.jpg",
    thumbAlt: "Dental implant model with a crown on a model",
    fit: "cover",
    desc: "Implant plans, ready for surgery. We plan position, angle and depth from CBCT and scans, then send the plan, a surgical guide STL and the matching crown design.",
    items: [
      { name: "Implant Planning", href: href("implant-planning") },
      { name: "Surgical guide design", href: href("implant-planning") },
      { name: "CBCT + scan alignment", href: href("implant-planning") },
      { name: "Implant crowns", href: href("implant-planning") },
    ],
  },
  {
    key: "scan",
    nav: "Scan service",
    title: ["Home", "scan service"],
    img: "svc/home-scan-dentist.jpg",
    imgAlt: "Dentist showing a 3D scan of teeth on a computer monitor",
    thumb: "svc/scan-2.jpg",
    thumbAlt: "Dental scan shown on a tablet",
    fit: "cover",
    desc: "Scans at your clinic or your patient's home. No scanner at your clinic? In Lahore and Gujranwala we visit with an intraoral scanner, capture both arches and send the files straight to the lab. iTero · TRIOS · Medit · Primescan · open STL",
    items: [
      { name: svcName("home-intraoral-scan"), href: href("home-intraoral-scan") },
      { name: "Scan-based Zirconia Crowns", href: href("scan-based-zirconia") },
      { name: "Scan intake checklist", href: href("scan-based-pfm") },
    ],
  },
];

export function servicesHTML({ learnMoreHref = "/services.html" } = {}) {
  return `<section class="svc" id="services" data-svc aria-labelledby="svc-title">
    <h2 class="sr-only" id="svc-title">Our solutions: digital dental lab services in four groups</h2>
    <div class="svc-scroll">
      <div class="svc-pin">
        <div class="svc-left" aria-hidden="true">
          ${SVC_GROUPS.map(
            (g, i) =>
              `<figure class="svc-layer" data-svc-layer="${i}" data-fit="${g.fit}">${picture(g.img, { alt: "", sizes: "(max-width: 1023px) 100vw, 55vw", loading: i ? "lazy" : "eager" })}</figure>`,
          ).join("")}
        </div>
        <div class="svc-titles" aria-hidden="true">
          ${SVC_GROUPS.map(
            (g, i) =>
              `<p class="svc-title${i === 0 ? " is-active" : ""}" data-svc-idx="${i}"><em>${g.title[0]}</em><br>${g.title[1]}</p>`,
          ).join("")}
        </div>
        <div class="svc-right">
          <div class="svc-col">
            <p class="svc-label"><span class="svc-count glass-3 glass-flat font-sf-mono" data-svc-count>01 / 04</span>Our solutions:</p>
            <div class="svc-desc-wrap">
              ${SVC_GROUPS.map(
                (g, i) =>
                  `<p class="svc-desc${i === 0 ? " is-active" : ""}" data-svc-idx="${i}">${g.desc}</p>`,
              ).join("")}
            </div>
            <div class="svc-slider">
              <div class="svc-thumbs" aria-hidden="true">
                ${SVC_GROUPS.map(
                  (g, i) =>
                    `<figure class="svc-thumb bezel bezel--sm glass-2 glass-flat${i === 0 ? " is-active" : ""}" data-svc-idx="${i}" data-fit="${g.fit}">${picture(g.thumb, { alt: g.thumbAlt, sizes: "180px" })}</figure>`,
                ).join("")}
              </div>
              <div class="svc-lists">
                ${SVC_GROUPS.map(
                  (g, i) =>
                    `<ul class="svc-list${i === 0 ? " is-active" : ""}" data-svc-idx="${i}">${g.items
                      .map(
                        (it) =>
                          `<li><a class="svc-item" href="${it.href}"><span>${it.name}</span><span class="svc-arrow" aria-hidden="true">${arrowNE(16)}</span></a></li>`,
                      )
                      .join("")}</ul>`,
                ).join("")}
              </div>
            </div>
          </div>
          <a class="svc-more glass-btn glass-btn--ink glass-flat" href="${learnMoreHref}">Learn more ${arrowNE(15)}</a>
        </div>
        <nav class="svc-nav glass-2" aria-label="Solution groups">
          <span class="svc-nav-name">Services:</span>
          ${SVC_GROUPS.map(
            (g, i) =>
              `<button type="button" class="svc-nav-btn${i === 0 ? " is-active" : ""}" data-svc-go="${i}"${i === 0 ? ' aria-current="true"' : ""}>${g.nav}</button>`,
          ).join("")}
        </nav>
      </div>
      <div class="svc-plash" aria-hidden="true">
        <div class="svc-part n1"></div>
        <div class="svc-part n2"></div>
        <div class="svc-part n3"></div>
      </div>
    </div>

    <div class="svc-calm">
      <div class="wrap svc-calm-head">
        <p class="h-eyebrow font-sf-mono"><i></i>Our solutions</p>
        <p class="svc-calm-h">Digital lab services, grouped from scan to finished case.</p>
      </div>
      ${SVC_GROUPS.map(
        (g, i) => `<article class="wrap svc-calm-group">
        <figure class="svc-calm-img bezel bezel--sm glass-2 glass-flat" data-fit="${g.fit}">${picture(g.img, { alt: g.imgAlt || g.thumbAlt, sizes: "(max-width: 1023px) 100vw, 50vw" })}</figure>
        <div class="svc-calm-body">
          <p class="svc-calm-n font-sf-mono">${String(i + 1).padStart(2, "0")} / 04</p>
          <h3 class="svc-calm-title"><em>${g.title[0]}</em> ${g.title[1]}</h3>
          <p class="svc-calm-desc">${g.desc}</p>
          <ul class="svc-calm-list">${g.items
            .map(
              (it) =>
                `<li><a href="${it.href}"><span>${it.name}</span>${arrowNE(16)}</a></li>`,
            )
            .join("")}</ul>
        </div>
      </article>`,
      ).join("")}
      <div class="wrap svc-calm-cta">
        <a class="pill pill--green glass-btn glass-btn--green glass-flat" href="${waLink(WHATSAPP_DEFAULT_MESSAGE)}" target="_blank" rel="noopener">Start a case on WhatsApp ${arrowNE(15)}</a>
      </div>
    </div>
  </section>`;
}

export function initServices({ container, lenis } = {}) {
  const section = document.querySelector("[data-svc]");
  if (!section) return;
  const scroller = container || document.getElementById("instruct-main-container");
  const layers = [...section.querySelectorAll("[data-svc-layer]")];
  const items = [...section.querySelectorAll("[data-svc-idx]")];
  const navBtns = [...section.querySelectorAll("[data-svc-go]")];
  const parts = [...section.querySelectorAll(".svc-part")];
  const imgs = layers.map((l) => l.querySelector("img"));
  const last = SVC_GROUPS.length - 1;

  const mm = gsap.matchMedia();

  // Desktop, motion allowed: the pinned stage.
  mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
    section.classList.remove("is-calm");
    let current = -1;
    const setActive = (i) => {
      i = Math.max(0, Math.min(last, i));
      if (i === current) return;
      current = i;
      items.forEach((el) => el.classList.toggle("is-active", Number(el.dataset.svcIdx) === i));
      const count = section.querySelector("[data-svc-count]");
      if (count) count.textContent = `${String(i + 1).padStart(2, "0")} / ${String(SVC_GROUPS.length).padStart(2, "0")}`;
      navBtns.forEach((b, k) => {
        b.classList.toggle("is-active", k === i);
        if (k === i) b.setAttribute("aria-current", "true");
        else b.removeAttribute("aria-current");
      });
    };
    setActive(0);

    const kills = [];
    // Each new photo slides up over the last one. A full-frame slide keeps
    // the photo edge clean; a clip reveal left a thin sliver at the bottom.
    gsap.set(layers.slice(1), { yPercent: 101 });
    const switches = [];
    layers.slice(1).forEach((layer, k) => {
      const part = parts[k];
      const imgEl = imgs[k + 1];
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: part,
          scroller,
          start: "top bottom",
          end: "bottom bottom",
          scrub: 0.4,
          invalidateOnRefresh: true,
        },
      });
      tl.fromTo(layer, { yPercent: 101 }, { yPercent: 0, ease: "none" }, 0);
      if (imgEl) tl.fromTo(imgEl, { scale: 1.4 }, { scale: 1, ease: "none" }, 0);
      kills.push(tl);
      const sw = ScrollTrigger.create({
        trigger: part,
        scroller,
        start: "center bottom",
        end: "center bottom",
        onEnter: () => setActive(k + 1),
        onEnterBack: () => setActive(k),
      });
      switches.push(sw);
      kills.push(sw);
    });
    const base = ScrollTrigger.create({ trigger: section, scroller, start: "top top", end: "bottom bottom" });
    kills.push(base);

    // Nav buttons jump to the matching point of the stage.
    const onNav = (event) => {
      const btn = event.target.closest("[data-svc-go]");
      if (!btn) return;
      const i = Number(btn.dataset.svcGo);
      const target = i === 0 ? base.start : switches[i - 1]?.start ?? base.start;
      if (lenis) lenis.scrollTo(target + 2, { duration: 1.1, easing: (t) => 1 - Math.pow(1 - t, 3) });
      else scroller.scrollTo({ top: target + 2, behavior: "smooth" });
    };
    section.querySelector(".svc-nav")?.addEventListener("click", onNav);

    if (import.meta.env.DEV) {
      window.__svc = { setActive, switches, base };
    }

    return () => {
      section.querySelector(".svc-nav")?.removeEventListener("click", onNav);
      kills.forEach((t) => {
        t.scrollTrigger?.kill();
        t.kill?.();
      });
      gsap.set(layers, { clearProps: "transform" });
      imgs.forEach((im) => im && gsap.set(im, { clearProps: "transform" }));
      setActive(0);
    };
  });

  // Phones and reduced motion: calm stacked list.
  mm.add("(max-width: 1023px), (prefers-reduced-motion: reduce)", () => {
    section.classList.add("is-calm");
    return () => section.classList.remove("is-calm");
  });
}

