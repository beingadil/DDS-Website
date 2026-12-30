// "A lab that finishes the case" — Aventura Experts dark block: real numbers
// and six reasons in two columns, beside one free stock lab photo.
import { STATS, WHY_CARDS, img } from "../data/site.js";

export function numbersHTML() {
  return `<section class="num" id="why" data-header-dark aria-labelledby="num-title">
    <div class="num-in">
      <div class="num-head">
        <div>
          <p class="h-eyebrow h-eyebrow--light font-sf-mono"><i></i>Why clinics work with us</p>
          <h2 id="num-title" class="num-title">A lab that finishes<br><em>the case.</em></h2>
        </div>
        <p class="num-lede">No hand-offs between three vendors. Planning, CAD and aligner production stay in one lab, on one case file.</p>
      </div>

      <div class="num-grid">
        <figure class="num-photo reveal">
          <img src="${img("home/aligner-manufacturing.webp")}" alt="Gloved hand holding a tray of finished clear aligners" width="1024" height="684" loading="lazy" decoding="async">
          <figcaption class="font-sf-mono">Digital production · clear aligners</figcaption>
        </figure>

        <div class="num-right">
          <dl class="num-stats">
            ${STATS.map(
              (s, i) =>
                `<div class="num-stat reveal" style="--reveal-delay:${i * 70}ms"><dt class="font-sf-mono">${s.label}</dt><dd>${s.value}</dd></div>`,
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
