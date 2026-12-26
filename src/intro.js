// Brand intro: the logo lockup shows, masks in, grows, then the stage lifts
// away to reveal the site - or, on the home hero, the logo's ring expands onto
// the 3D arch and hands the stage over to it (composite handoff).
// - Once per session (sessionStorage); force with ?intro=1
// - Click / Escape skips (Enter/Space left alone so they can't also
//   activate whatever sits behind the overlay)
// - Reduced motion gets a short, non-moving variant
import { img } from "./data/site.js";

const STORAGE_KEY = "dds-intro-seen";
const HOLD_MS = 1950;
const LEAVE_MS = 900;

const prefersReduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const rectStyle = (r) => ({
  left: `${r.left}px`,
  top: `${r.top}px`,
  width: `${r.width}px`,
  height: `${r.height}px`,
});

export function initIntro({ lenis } = {}) {
  const clearGate = () => document.documentElement.classList.remove("intro-pending");
  const force = new URLSearchParams(window.location.search).has("intro");
  try {
    if (sessionStorage.getItem(STORAGE_KEY) === "1" && !force) {
      clearGate();
      return false;
    }
  } catch {}

  let el;
  try {
    el = document.createElement("div");
    el.id = "site-intro";
    el.className = "site-intro";
    el.setAttribute("aria-hidden", "true");
    el.innerHTML = `<div class="site-intro-lockup">
      <img class="site-intro-mark" src="${img("brand/logo.png")}" alt="" width="64" height="64">
      <div class="site-intro-word">
        <span class="site-intro-line"><span>Digital Dental</span></span>
        <span class="site-intro-line site-intro-sub"><span>Solutions</span></span>
      </div>
    </div>
    <span class="site-intro-ring" aria-hidden="true"></span>`;
    document.body.appendChild(el);
    clearGate();
    document.documentElement.classList.add("intro-open");
    // The handoff opens the page behind the ring instead of un-clipping it.
    if (document.getElementById("hero-glass")) document.documentElement.classList.add("intro-handoff");
    lenis?.stop();
  } catch (e) {
    console.error("intro create failed", e);
    clearGate();
    return false;
  }

  let done = false;
  const finish = () => {
    if (done) return;
    done = true;
    // Let heavy background work (the hero 3D scene) start now that the intro is leaving.
    window.removeEventListener("keydown", onIntroKey);
    window.dispatchEvent(new Event("dds:intro-finish"));
    try {
      sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {}
    lenis?.start();

    const canvas = document.getElementById("hero-glass");
    const heroObject = document.querySelector(".hero-object");
    const canHandoff = !!canvas && !!heroObject && !heroObject.dataset.fallbackOnly;

    if (canHandoff) {
      runHandoff({ el, canvas, heroObject });
    } else {
      document.documentElement.classList.remove("intro-handoff");
      document.documentElement.classList.add("intro-opening");
      el.classList.add(prefersReduced() ? "is-out is-quiet" : "is-out");
      window.setTimeout(() => {
        el.remove();
        document.documentElement.classList.remove("intro-open", "intro-opening");
      }, LEAVE_MS);
    }
  };

  const timer = window.setTimeout(finish, prefersReduced() ? 1100 : HOLD_MS);
  el.addEventListener("click", () => {
    window.clearTimeout(timer);
    finish();
  });
  const onIntroKey = (e) => {
    if (e.key === "Escape") {
      e.preventDefault();
      window.clearTimeout(timer);
      finish();
    }
  };
  window.addEventListener("keydown", onIntroKey);
  return true;
}

// The ring starts on the logo mark's circle, expands to the arch's on-screen
// footprint, and the hero canvas settles in inside it while the intro fades.
function runHandoff({ el, canvas, heroObject }) {
  const html = document.documentElement;
  const reduced = prefersReduced();
  const mark = el.querySelector(".site-intro-mark");
  const word = el.querySelector(".site-intro-word");
  const ring = el.querySelector(".site-intro-ring");
  if (!ring || !mark || !word) return;

  const start = mark.getBoundingClientRect();
  const target = heroObject.getBoundingClientRect();
  // Hug the circle inside the logo png rather than its image box.
  const inset = start.width * 0.07;
  const from = {
    left: start.left + inset,
    top: start.top + inset,
    width: start.width - inset * 2,
    height: start.height - inset * 2,
  };

  Object.assign(ring.style, rectStyle(from));
  el.classList.add("is-handoff");

  const ringMs = reduced ? 280 : 680;
  const ease = "cubic-bezier(.22,.68,.18,1)";

  // Move and scale the ring with transforms only (no layout animation), so it
  // stays on the GPU and does not stutter on weak laptops.
  const dx = target.left + target.width / 2 - (from.left + from.width / 2);
  const dy = target.top + target.height / 2 - (from.top + from.height / 2);
  const sx = target.width / from.width;
  const sy = target.height / from.height;

  try {
    ring.animate(
      [
        { transform: "translate(0px, 0px) scale(1, 1)", opacity: 0 },
        { opacity: 1, offset: 0.15 },
        { transform: `translate(${dx}px, ${dy}px) scale(${sx}, ${sy})`, opacity: 1 },
      ],
      { duration: ringMs, easing: ease, fill: "forwards" },
    );
    const fadeMs = reduced ? 100 : 170;
    for (const node of [word, mark]) {
      node.animate([{ opacity: 1 }, { opacity: 0 }], { duration: fadeMs, easing: "ease", fill: "forwards" });
    }
    canvas.animate(
      [
        { opacity: 0, transform: reduced ? "none" : "scale(.94)" },
        { opacity: 1, transform: "scale(1)" },
      ],
      {
        duration: reduced ? 220 : 560,
        delay: reduced ? 0 : 110,
        easing: "cubic-bezier(.16,1,.3,1)",
        fill: "both",
      },
    );
  } catch (e) {
    console.warn("intro handoff animation failed", e);
  }

  window.setTimeout(() => {
    try {
      ring.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 260, easing: "ease", fill: "forwards" });
    } catch {}
  }, ringMs - 120);

  window.setTimeout(() => {
    el.remove();
    html.classList.remove("intro-open", "intro-handoff");
  }, ringMs + 240);
}
