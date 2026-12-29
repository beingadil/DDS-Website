// Classic brand intro in the Aventura pattern: a dark navy stage where a thin
// ivory ring draws around the centre while three service lines rise in at the
// bottom (left → centre → right, stacked on phones). The ring closes, the brand
// lockup (mark in an ivory disc + "Digital Dental / Solution") rises inside it,
// then the stage lifts away to show the hero.
// - Once per session (sessionStorage); force with ?intro=1
// - Click / Enter / Space / Escape skips
// - Never shows under prefers-reduced-motion
import { img } from "./data/site.js";
import { gsap } from "gsap";

const STORAGE_KEY = "dds-intro-seen";
const LEAVE_MS = 1100;

const LINES = ["Clear aligners", "Crown &amp; bridge", "Implant planning"];

export function initIntro({ lenis } = {}) {
  const force = new URLSearchParams(window.location.search).has("intro");
  try {
    if (sessionStorage.getItem(STORAGE_KEY) === "1" && !force) return;
  } catch {}
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    try {
      sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {}
    document.documentElement.classList.remove("intro-pending");
    return;
  }

  let el;
  try {
    el = document.createElement("div");
    el.id = "site-intro";
    el.className = "site-intro";
    el.setAttribute("aria-hidden", "true");
    el.innerHTML = `<div class="intro-ring" aria-hidden="true">
        <svg viewBox="0 0 200 200" fill="none">
          <circle class="intro-ring-arc" cx="100" cy="100" r="94" pathLength="100" stroke="#f2f0ea" stroke-width="1.3" stroke-linecap="round" />
        </svg>
      </div>
      <div class="intro-lockup">
        <span class="intro-mark"><img src="${img("brand/logo.png")}" alt="" width="62" height="62"></span>
        <span class="intro-line"><span>Digital Dental</span></span>
        <span class="intro-line intro-line--sub"><span>Solution</span></span>
      </div>
      <div class="intro-texts">
        ${LINES.map((line) => `<span class="c1">${line}</span>`).join("")}
      </div>`;
    document.body.appendChild(el);
    document.documentElement.classList.add("intro-open");
    document.documentElement.classList.remove("intro-pending");
    lenis?.stop();
  } catch (e) {
    console.error("intro create failed", e);
    return;
  }

  let done = false;
  let tl = null;

  const finish = () => {
    if (done) return;
    done = true;
    try {
      tl?.kill();
    } catch {}
    try {
      sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {}
    document.documentElement.classList.add("intro-opening");
    el.classList.add("is-out");
    lenis?.start();
    window.setTimeout(() => {
      el.remove();
      document.documentElement.classList.remove("intro-open", "intro-opening");
    }, LEAVE_MS);
  };

  const ring = el.querySelector(".intro-ring");
  const arc = el.querySelector(".intro-ring-arc");
  const lockup = el.querySelector(".intro-lockup");
  const lineInners = [...el.querySelectorAll(".intro-line > span")];
  const lines = [...el.querySelectorAll(".intro-texts .c1")];

  gsap.set(ring, { rotate: -38 });
  gsap.set(arc, { strokeDasharray: 100, strokeDashoffset: 100 });
  gsap.set(lockup, { autoAlpha: 0, scale: 0.92 });
  gsap.set(lineInners, { yPercent: 112 });
  gsap.set(lines, { autoAlpha: 0, y: 10 });

  tl = gsap.timeline({ onComplete: finish });
  tl.to(ring, { rotate: 0, duration: 1.7, ease: "power2.inOut" }, 0)
    .to(arc, { strokeDashoffset: 0, duration: 1.7, ease: "power2.inOut" }, 0)
    .to(lines, { autoAlpha: 1, y: 0, duration: 0.45, stagger: 0.4, ease: "power2.out" }, 0.35)
    .to(lockup, { autoAlpha: 1, scale: 1, duration: 0.6, ease: "power3.out" }, 1.62)
    .to(lineInners, { yPercent: 0, duration: 0.5, stagger: 0.08, ease: "power3.out" }, 1.72)
    .to({}, { duration: 0.5 });

  el.addEventListener("click", finish);
  window.addEventListener(
    "keydown",
    (e) => {
      if (e.key === "Escape" || e.key === "Enter" || e.key === " ") finish();
    },
    { once: true },
  );
}
