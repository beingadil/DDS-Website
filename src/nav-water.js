// Liquid nav pill: a water-like drop slides behind the hovered/active item
// and ripples on press. Vanilla port of the visual layer of Nimbus UI's
// "Waterline" navbar (rounded pill + stretching drop + ripple), no WebGL.
const RIPPLE_MAX = 900;

export function initNavWater() {
  const nav = document.querySelector(".nav-capsule");
  if (!nav) return;

  const drop = document.createElement("span");
  drop.className = "nimbus-drop";
  drop.setAttribute("aria-hidden", "true");
  nav.prepend(drop);

  const items = Array.from(nav.querySelectorAll(".nav-link"));
  if (!items.length) return;

  const place = (el) => {
    if (!el) return;
    const r = el.getBoundingClientRect();
    const nr = nav.getBoundingClientRect();
    drop.style.width = `${r.width}px`;
    drop.style.height = `${r.height}px`;
    drop.style.top = `${r.top - nr.top}px`;
    drop.style.transform = `translateX(${r.left - nr.left}px)`;
  };

  let active = items.find((i) => i.getAttribute("aria-current") === "page") || items[0];
  place(active);

  items.forEach((item) => {
    item.addEventListener("pointerenter", () => place(item));
    item.addEventListener("focus", () => place(item));
    item.addEventListener("click", () => {
      active = item;
      place(item);
    });
  });
  nav.addEventListener("pointerleave", () => place(active));

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduce) {
    nav.addEventListener("pointerdown", (e) => {
      const nr = nav.getBoundingClientRect();
      const rip = document.createElement("span");
      rip.className = "nimbus-rip";
      rip.style.left = `${e.clientX - nr.left}px`;
      rip.style.top = `${e.clientY - nr.top}px`;
      nav.appendChild(rip);
      rip.addEventListener("animationend", () => rip.remove(), { once: true });
      window.setTimeout(() => rip.remove(), RIPPLE_MAX);
    });
  }

  window.addEventListener("resize", () => place(active));
}
