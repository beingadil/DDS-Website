// Digital Dental Solutions brand mark + logo lockup.
// Uses the client's real logo (gold tooth + implant mark, grey ring).
//   brand/logo.png       – full-colour mark for light backgrounds
//   brand/logo-dark.png  – same mark with the grey ring and black screw in white, for dark backgrounds
//   brand/favicon.png    – dark rounded tile for browser tabs
import { img } from "./data/site.js";

export function markHTML(size = 36, className = "") {
  return `<img src="${img("brand/logo.png")}" alt="" width="${size}" height="${size}" aria-hidden="true"
    class="brand-mark shrink-0 object-contain ${className}" style="--mark-size:${size}px">`;
}

export function logoHTML({ dark = false, size = 36, className = "" } = {}) {
  const src = img(dark ? "brand/logo-dark.png" : "brand/logo.png");
  return `<span class="inline-flex items-center gap-2.5 ${className}">
    <img src="${src}" alt="" width="${size}" height="${size}" aria-hidden="true"
      class="brand-mark shrink-0 object-contain" style="--mark-size:${size}px">
    <span class="flex flex-col leading-none">
      <span class="brand-word text-[17px] font-semibold tracking-[-0.01em] ${dark ? "text-white" : "text-neutral-900"}">Digital Dental</span>
      <span class="brand-sub mt-1 text-[9px] font-semibold uppercase tracking-[0.24em] ${dark ? "text-neutral-400" : "text-neutral-500"}">Solutions</span>
    </span>
  </span>`;
}
