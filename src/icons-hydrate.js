import { icon } from "./icons.js";

// Replaces every <span data-icon="name" data-size="16" data-color="#6D7378"> placeholder
// in the static HTML with the matching heroicon SVG.
export function hydrateIcons(root = document) {
  root.querySelectorAll("[data-icon]").forEach((el) => {
    const name = el.dataset.icon;
    const size = Number(el.dataset.size || 16);
    const color = el.dataset.color || "#6D7378";
    el.innerHTML = icon(name, size, color);
    const svg = el.firstElementChild;
    if (svg && el.dataset.class) svg.setAttribute("class", el.dataset.class);
    el.removeAttribute("data-icon");
  });
}

export function setIcon(el, name, size = 20, color = "#003428") {
  el.innerHTML = icon(name, size, color);
}
