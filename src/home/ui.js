// Small shared bits for the rebuilt home page.

export const arrowNE = (size = 16) =>
  `<svg width="${size}" height="${size}" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.5 11.5 11.5 4.5M5.5 4.5h6v6"/></svg>`;

export const arrowR = (size = 16) =>
  `<svg width="${size}" height="${size}" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 8h11M9 3.5 13.5 8 9 12.5"/></svg>`;

export const arrowL = (size = 16) =>
  `<svg width="${size}" height="${size}" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13.5 8h-11M7 3.5 2.5 8 7 12.5"/></svg>`;

export const scrollToY = (lenis, target, offset = 0) => {
  if (!target) return;
  if (lenis) lenis.scrollTo(target, { offset, duration: 1.25, easing: (t) => 1 - Math.pow(1 - t, 3) });
  else target.scrollIntoView({ behavior: "smooth", block: "start" });
};
