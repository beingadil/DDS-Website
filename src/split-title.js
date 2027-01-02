// Scale a split serif title on wide screens so both halves fill the width on
// one line, with the first half at the left edge and the second at the right.
export function fitSplitTitle(root, titleSelector = "[data-sp-hero-title]") {
  const title = root.querySelector(titleSelector);
  if (!title || !root.isConnected) return;
  title.classList.remove("is-fit");
  title.style.removeProperty("font-size");
  if (!window.matchMedia("(min-width: 768px)").matches) return;
  const parts = [...title.querySelectorAll(".sp-tline")];
  if (!parts.length) return;
  title.style.fontSize = "100px";
  const cs = getComputedStyle(title);
  const gap = parseFloat(cs.columnGap) || 0;
  const pad = (parseFloat(cs.paddingLeft) || 0) + (parseFloat(cs.paddingRight) || 0);
  const natural = parts.reduce((sum, p) => sum + p.getBoundingClientRect().width, 0);
  const avail = title.clientWidth - pad;
  if (!natural || !avail) {
    title.style.removeProperty("font-size");
    return;
  }
  const size = Math.max(40, Math.min(232, ((avail - gap) / natural) * 100));
  title.style.fontSize = `${size.toFixed(1)}px`;
  title.classList.add("is-fit");
}
