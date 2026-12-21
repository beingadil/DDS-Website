// Brand cursor: a small blue dot that tracks the pointer exactly, with a soft
// ring that trails behind and grows over anything interactive.
const FINE_POINTER = "(pointer: fine)";
const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

const INTERACTIVE =
  'a, button, [role="button"], summary, label, select, .usecase-card, [data-inner], canvas, [data-cursor="grow"]';
const TEXT_ENTRY = 'input:not([type="checkbox"]):not([type="radio"]):not([type="submit"]):not([type="button"]), textarea, [contenteditable="true"]';

export function initCursor() {
  const fine = window.matchMedia(FINE_POINTER);
  const reduce = window.matchMedia(REDUCED_MOTION);
  if (!fine.matches || reduce.matches) return;

  const dot = document.createElement("div");
  dot.className = "site-cursor site-cursor-dot";
  dot.setAttribute("aria-hidden", "true");

  const ring = document.createElement("div");
  ring.className = "site-cursor site-cursor-ring";
  ring.setAttribute("aria-hidden", "true");
  ring.dataset.state = "idle";

  document.body.append(ring, dot);

  const root = document.documentElement;
  let enabled = true;
  let visible = false;
  let x = -100;
  let y = -100;
  let ringX = -100;
  let ringY = -100;
  let lastTarget = null;

  function syncEnabled() {
    enabled = fine.matches && !reduce.matches;
    root.classList.toggle("has-custom-cursor", enabled);
    if (!enabled) root.classList.remove("cursor-visible");
  }

  function setVisible(next) {
    visible = next;
    root.classList.toggle("cursor-visible", next && enabled);
  }

  function onMove(event) {
    x = event.clientX;
    y = event.clientY;
    if (!visible) {
      ringX = x;
      ringY = y;
      setVisible(true);
    }
    dot.style.transform = `translate3d(${x}px, ${y}px, 0)`;

    const target = event.target instanceof Element ? event.target : null;
    if (target !== lastTarget) {
      lastTarget = target;
      if (target?.closest(TEXT_ENTRY)) ring.dataset.state = "text";
      else if (target?.closest(INTERACTIVE)) ring.dataset.state = "active";
      else ring.dataset.state = "idle";
    }
  }

  function onDown() {
    ring.dataset.pressed = "true";
  }

  function onUp() {
    delete ring.dataset.pressed;
  }

  function onLeave(event) {
    if (!event.relatedTarget) setVisible(false);
  }

  function tick() {
    if (enabled && visible) {
      // Ease the ring toward the pointer; the dot is already exact.
      ringX += (x - ringX) * 0.18;
      ringY += (y - ringY) * 0.18;
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
    }
    requestAnimationFrame(tick);
  }

  window.addEventListener("pointermove", onMove, { passive: true });
  window.addEventListener("pointerdown", onDown, { passive: true });
  window.addEventListener("pointerup", onUp, { passive: true });
  document.addEventListener("mouseleave", onLeave);
  fine.addEventListener("change", syncEnabled);
  reduce.addEventListener("change", syncEnabled);

  syncEnabled();
  requestAnimationFrame(tick);
}
