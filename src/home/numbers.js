// "A lab that finishes the case" — Aventura Experts dark block: real numbers
// that count up on entry and six reasons in two columns, beside one toned lab
// photo on the shared ink surface.
import { STATS, WHY_CARDS } from "../data/site.js";
import { picture } from "./picture.js";

export function numbersHTML() {
  return `<section class="num" id="why" data-header-dark aria-labelledby="num-title">
    <div class="wrap num-in">
      <div class="num-head">
        <div>
          <p class="h-eyebrow h-eyebrow--light font-sf-mono"><i></i>Why clinics work with us</p>
          <h2 id="num-title" class="num-title" data-lines>
            <span class="tline"><span class="tline-in">A lab that finishes</span></span>
            <span class="tline"><span class="tline-in"><em>the case.</em></span></span>
          </h2>
        </div>
        <p class="num-lede">No hand-offs between three vendors. Planning, CAD and aligner production stay in one lab, on one case file.</p>
      </div>

      <div class="num-grid">
        <figure class="num-photo reveal">
          ${picture("stock/sla-printer-clean.jpg", { alt: "SLA resin 3D printer in the lab, lit from inside", sizes: "(max-width: 767px) 100vw, 40vw" })}
          <figcaption class="font-sf-mono">Digital production · SLA resin printing</figcaption>
        </figure>

        <div class="num-right">
          <dl class="num-stats">
            ${STATS.map(
              (s, i) =>
                `<div class="num-stat reveal" style="--reveal-delay:${i * 70}ms"><dt class="font-sf-mono">${s.label}</dt><dd><span class="num-val" data-count="${s.value}">${s.value}</span></dd></div>`,
            ).join("")}
          </dl>
          <ul class="num-why">
            ${WHY_CARDS.map(
              (c, i) =>
                `<li class="num-why-item reveal" style="--reveal-delay:${i * 50}ms">
                  <span class="num-why-n font-sf-mono" aria-hidden="true">${String(i + 1).padStart(2, "0")}</span>
                  <div><h3>${c.title}</h3><p>${c.text}</p></div>
                </li>`,
            ).join("")}
          </ul>
        </div>
      </div>
    </div>
  </section>`;
}

export function initNumbers({ container } = {}) {
  const vals = [...document.querySelectorAll("[data-count]")];
  if (!vals.length) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  if (!("IntersectionObserver" in window)) return;

  const scroller = container || document.getElementById("instruct-main-container");
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        io.unobserve(entry.target);
        const raw = entry.target.dataset.count || "";
        const m = raw.match(/^(\D*?)(\d+)(\D*)$/);
        // Ranges like "12–24h" stay as they are; plain numbers count up.
        if (!m || /\d/.test(m[3]) || /\d/.test(m[1])) return;
        const [, pre, numStr, suf] = m;
        const target = Number(numStr);
        const dur = 1300;
        const t0 = performance.now();
        const step = (now) => {
          const p = Math.min(1, (now - t0) / dur);
          const eased = 1 - Math.pow(1 - p, 3);
          entry.target.textContent = pre + Math.round(target * eased) + suf;
          if (p < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      });
    },
    { root: scroller, threshold: 0.35 },
  );
  vals.forEach((v) => io.observe(v));
}
