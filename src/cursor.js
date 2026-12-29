// Pointer layer for fine pointers only:
// - cursor follower ring that grows on links and shows a label ("Chat", "Drag")
// - magnetic buttons that lean toward the pointer
// Off on touch screens and under prefers-reduced-motion. The system cursor
// stays visible; the ring is an addition, not a replacement.
import { gsap } from "gsap";

const INTERACTIVE = "a, button, [role='button'], input, textarea, select, summary, .magnetic";

function finePointer() {
  return window.matchMedia("(hover: hover) and (pointer: fine)").matches;
}

function reducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function initCursor() {
  if (!finePointer() || reducedMotion()) return;

  const ring = document.createElement("div");
  ring.className = "cursor-ring";
  ring.setAttribute("aria-hidden", "true");
  ring.innerHTML = '<span class="cursor-ring-inner"><span class="cursor-ring-label"></span></span>';
  document.body.appendChild(ring);
  const label = ring.querySelector(".cursor-ring-label");

  const xTo = gsap.quickTo(ring, "x", { duration: 0.3, ease: "power3" });
  const yTo = gsap.quickTo(ring, "y", { duration: 0.3, ease: "power3" });

  window.addEventListener(
    "pointermove",
    (e) => {
      if (e.pointerType === "touch") return;
      xTo(e.clientX);
      yTo(e.clientY);
      ring.classList.add("is-on");
    },
    { passive: true },
  );
  document.addEventListener("pointerleave", () => ring.classList.remove("is-on"));
  window.addEventListener("blur", () => ring.classList.remove("is-on"));

  document.addEventListener("pointerover", (e) => {
    const target = e.target instanceof Element ? e.target.closest(INTERACTIVE) : null;
    if (!target) return;
    const text = target.dataset.cursor || "";
    label.textContent = text;
    ring.classList.toggle("has-label", Boolean(text));
    ring.classList.add("is-active");
  });
  document.addEventListener("pointerout", (e) => {
    const from = e.target instanceof Element ? e.target.closest(INTERACTIVE) : null;
    if (!from) return;
    const to = e.relatedTarget instanceof Element ? e.relatedTarget.closest(INTERACTIVE) : null;
    if (to) return;
    ring.classList.remove("is-active", "has-label");
  });
  document.addEventListener("pointerdown", () => ring.classList.add("is-down"));
  document.addEventListener("pointerup", () => ring.classList.remove("is-down"));
}

export function initMagnetic() {
  if (!finePointer() || reducedMotion()) return;
  const STRENGTH = 0.26;

  document.querySelectorAll(".magnetic").forEach((el) => {
    const label = el.querySelector(".hero-cta-label");
    const xTo = gsap.quickTo(el, "x", { duration: 0.5, ease: "power3" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.5, ease: "power3" });
    const lx = label ? gsap.quickTo(label, "x", { duration: 0.7, ease: "power3" }) : null;
    const ly = label ? gsap.quickTo(label, "y", { duration: 0.7, ease: "power3" }) : null;

    el.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      xTo(dx * STRENGTH);
      yTo(dy * STRENGTH);
      lx?.(dx * STRENGTH * 0.35);
      ly?.(dy * STRENGTH * 0.35);
    });
    const reset = () => {
      xTo(0);
      yTo(0);
      lx?.(0);
      ly?.(0);
    };
    el.addEventListener("pointerleave", reset);
    el.addEventListener("blur", reset);
  });
}
