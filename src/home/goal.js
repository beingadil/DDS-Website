// "Our goal" — Aventura goal block + LAVA statement: a big serif statement
// whose words fill in as you scroll, with the lab photo and a link on the left.
import { img } from "../data/site.js";
import { arrowNE } from "./ui.js";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const TEXT =
  "Our goal is simple: give clinics CAD that fits the first time. We check every margin, contact and bite before the file reaches your mill.";

const wordsHTML = (text) =>
  text
    .split(" ")
    .map((w) => `<span class="goal-w">${w}</span>`)
    .join(" ");

export function goalHTML() {
  return `<section class="goal" id="goal" data-goal aria-labelledby="goal-title">
    <div class="goal-in">
      <div class="goal-side">
        <p class="h-eyebrow font-sf-mono"><i></i>Our goal</p>
        <figure class="goal-photo">
          <img src="${img("stock/lab-team.jpg")}" alt="Dental lab team working at CAD workstations" width="1024" height="683" loading="lazy" decoding="async">
        </figure>
        <a class="pill pill--ink" href="/workflow.html">How we work ${arrowNE(15)}</a>
      </div>
      <div class="goal-main">
        <h2 id="goal-title" class="goal-text" data-goal-text>${wordsHTML(TEXT)}</h2>
        <p class="goal-sub">Digital Dental Solution is a lab for clinics. Established 2018 in Gujranwala, with a home and clinic scan service in Lahore. We design on exocad, 3Shape and OnyxCeph, and finish aligner cases in-house.</p>
        <ul class="goal-facts font-sf-mono">
          <li>Est. 2018</li>
          <li>Gujranwala · Lahore</li>
          <li>exocad · 3Shape · OnyxCeph</li>
        </ul>
      </div>
    </div>
  </section>`;
}

export function initGoal({ container } = {}) {
  const text = document.querySelector("[data-goal-text]");
  if (!text) return;
  const words = [...text.querySelectorAll(".goal-w")];

  const mm = gsap.matchMedia();
  mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
    const tw = gsap.fromTo(
      words,
      { opacity: 0.16 },
      {
        opacity: 1,
        stagger: 0.12,
        ease: "none",
        scrollTrigger: {
          trigger: text,
          scroller: container || undefined,
          start: "top 82%",
          end: "bottom 58%",
          scrub: 0.5,
        },
      },
    );
    return () => {
      tw.scrollTrigger?.kill();
      tw.kill();
      gsap.set(words, { clearProps: "opacity" });
    };
  });
}
