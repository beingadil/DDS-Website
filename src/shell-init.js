// Shared shell behaviour, loaded after first paint (main.js imports this lazily).
import { initLineReveal } from "./home/motion.js";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const HEADER_STATE_AT = 28;
const WIPE_KEY = "dds-wipe";

export function initShell({ container, lenis }) {
  const header = document.getElementById("site-header");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Header state + tone over dark sections ---------- */
  let headerState = header.dataset.state || "top";
  let headerTone = header.dataset.tone || "light";
  const darkSections = [...document.querySelectorAll("[data-header-dark]")];
  function updateHeader() {
    const next = container.scrollTop > HEADER_STATE_AT ? "scrolled" : "top";
    if (next !== headerState) {
      headerState = next;
      header.dataset.state = next;
    }
    let dark = false;
    for (const s of darkSections) {
      const r = s.getBoundingClientRect();
      if (r.top <= 54 && r.bottom > 54) {
        dark = true;
        break;
      }
    }
    // The hero film: full-bleed dark on desktop stage 2, top film on phones.
    const hero = document.querySelector("[data-hero]");
    if (!dark && hero) {
      const media = hero.querySelector(".hero-media");
      if (window.innerWidth < 1024) {
        if (media && container.scrollTop < media.offsetHeight - 60) dark = true;
      } else {
        const hr = hero.getBoundingClientRect();
        const range = hr.height - window.innerHeight;
        if (hr.top <= 54 && hr.bottom > 54 && range > 0 && -hr.top / range > 0.42) dark = true;
      }
    }
    const tone = dark ? "dark" : "light";
    if (tone !== headerTone) {
      headerTone = tone;
      header.dataset.tone = tone;
    }
  }
  container.addEventListener("scroll", updateHeader, { passive: true });
  window.addEventListener("resize", updateHeader);
  updateHeader();

  /* ---------- Thin scroll progress bar (LAVA) ---------- */
  const progress = document.getElementById("scroll-progress");
  if (progress) {
    const updateProgress = () => {
      const max = container.scrollHeight - container.clientHeight;
      const p = max > 0 ? Math.min(Math.max(container.scrollTop / max, 0), 1) : 0;
      progress.style.transform = `scaleX(${p.toFixed(4)})`;
      progress.classList.toggle("is-on", container.scrollTop > 24);
    };
    container.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
    updateProgress();
  }

  /* ---------- Page transition wipe (Aventura between-pages overlay) ---------- */
  const wipe = document.getElementById("page-wipe");
  if (wipe) {
    try {
      if (sessionStorage.getItem(WIPE_KEY) === "1") {
        sessionStorage.removeItem(WIPE_KEY);
        wipe.classList.add("is-in");
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            wipe.classList.remove("is-in");
            wipe.classList.add("is-out");
            window.setTimeout(() => wipe.classList.remove("is-out"), 900);
          });
        });
      }
    } catch {}

    if (!reduce) {
      document.addEventListener("click", (e) => {
        if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        const a = e.target instanceof Element ? e.target.closest("a[href]") : null;
        if (!a || a.hasAttribute("download") || a.dataset.noWipe !== undefined) return;
        const target = (a.getAttribute("target") || "").toLowerCase();
        if (target && target !== "_self") return;
        const href = a.getAttribute("href") || "";
        if (!href || href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("tel:")) return;
        let url;
        try {
          url = new URL(a.href, location.href);
        } catch {
          return;
        }
        if (url.origin !== location.origin) return;
        if (url.href === location.href) return;
        if (url.pathname === location.pathname && url.search === location.search) return;
        e.preventDefault();
        try {
          sessionStorage.setItem(WIPE_KEY, "1");
        } catch {}
        wipe.classList.remove("is-out");
        wipe.classList.add("is-in");
        window.setTimeout(() => {
          window.location.href = url.href;
        }, 620);
      });
    }
  }

  /* ---------- Curved footer: the ink circle rises as the footer enters ---------- */
  const circle = document.querySelector("[data-sf-circle]");
  if (circle) {
    if (!reduce) {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tween = gsap.fromTo(
          circle,
          { scale: 0.62 },
          {
            scale: 1,
            ease: "none",
            scrollTrigger: {
              trigger: circle.closest(".sf-shell"),
              scroller: container || undefined,
              start: "top bottom",
              end: "top 40%",
              scrub: 0.4,
            },
          },
        );
        return () => {
          tween.scrollTrigger?.kill();
          tween.kill();
          gsap.set(circle, { clearProps: "transform" });
        };
      });
    }
    initLineReveal(document.querySelector(".sf-peek"), { scroller: container });
  }

  /* ---------- Footer content reveal ---------- */
  const footer = document.querySelector(".sf");
  if (footer && !reduce) {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const scroller = container || undefined;
      const targets = [
        ...footer.querySelectorAll(".sf-brandcol > *"),
        ...footer.querySelectorAll(".sf-col"),
        ...footer.querySelectorAll(".sf-bottom > *"),
      ];
      if (!targets.length) return;
      const tween = gsap.fromTo(
        targets,
        { y: 36, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: footer,
            scroller,
            start: "top 82%",
            once: true,
          },
        },
      );
      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
        gsap.set(targets, { clearProps: "transform,opacity" });
      };
    });
  }

  /* ---------- Highlight a service card when arriving with a #hash ---------- */
  if (location.hash) {
    const target = document.querySelector(location.hash);
    if (target) {
      setTimeout(() => {
        lenis.scrollTo(target, { offset: -90, duration: 1.2 });
        target.classList.add("is-visible");
      }, 350);
    }
  }
}
