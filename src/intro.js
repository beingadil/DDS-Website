// Brand intro: the logo lockup shows, masks in, grows, then the stage lifts
// away to reveal the site.
// - Once per session (sessionStorage); force with ?intro=1
// - Click / Enter / Space / Escape skips
// - Never shows under prefers-reduced-motion
import { img } from "./data/site.js";

const STORAGE_KEY = "dds-intro-seen";
const HOLD_MS = 2700;
const LEAVE_MS = 1100;

export function initIntro({ lenis } = {}) {
  const force = new URLSearchParams(window.location.search).has("intro");
  try {
    if (sessionStorage.getItem(STORAGE_KEY) === "1" && !force) return;
  } catch {}
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    try {
      sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {}
    return;
  }

  const el = document.createElement("div");
  el.id = "site-intro";
  el.className = "site-intro";
  el.setAttribute("aria-hidden", "true");
  el.innerHTML = `<div class="site-intro-lockup">
      <img class="site-intro-mark" src="${img("brand/logo.png")}" alt="" width="58" height="58">
      <div class="site-intro-word">
        <span class="site-intro-line"><span>Digital Dental</span></span>
        <span class="site-intro-line site-intro-sub"><span>Solution</span></span>
      </div>
    </div>`;
  document.body.appendChild(el);
  document.documentElement.classList.add("intro-open");
  lenis?.stop();

  let done = false;
  const finish = () => {
    if (done) return;
    done = true;
    try {
      sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {}
    // The website opens out of the logo: the page un-clips from the logo
    // centre while the lockup grows and dissolves.
    document.documentElement.classList.add("intro-opening");
    el.classList.add("is-out");
    lenis?.start();
    window.setTimeout(() => {
      el.remove();
      document.documentElement.classList.remove("intro-open", "intro-opening");
    }, LEAVE_MS);
    // The opening logo lands in the header.
    window.setTimeout(() => {
      const logo = document.querySelector(".header-logo");
      if (!logo) return;
      logo.classList.add("logo-pulse");
      window.setTimeout(() => logo.classList.remove("logo-pulse"), 900);
    }, 550);
  };

  const timer = window.setTimeout(finish, HOLD_MS);
  el.addEventListener("click", () => {
    window.clearTimeout(timer);
    finish();
  });
  window.addEventListener(
    "keydown",
    (e) => {
      if (e.key === "Escape" || e.key === "Enter" || e.key === " ") {
        window.clearTimeout(timer);
        finish();
      }
    },
    { once: true },
  );
}
