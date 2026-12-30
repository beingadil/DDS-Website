// "The founder" — Aventura Team of Experts block in our ink theme: a giant
// single-line serif title, the portrait framed in front of it (clip wipe +
// slow zoom + drift), name and role over the photo, a facts row, then an
// editorial row: bio that brightens word by word, facts, and a closing
// statement whose last word rotates in a loop.
import { img, waLink, WHATSAPP_DEFAULT_MESSAGE } from "../data/site.js";
import { arrowNE } from "./ui.js";
import { initLineReveal } from "./motion.js";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const TEXT =
  "Umar Irshad founded Digital Dental Solution in Gujranwala in 2018. He leads the lab's CAD and aligner work on exocad, 3Shape and OnyxCeph. Every case is checked for margins, contacts and bite before it goes back to the clinic. In Lahore and Gujranwala, his team also brings the intraoral scanner to your clinic or your patient's home.";

const ROTATE = ["checked.", "mill-ready.", "on time.", "approved."];

const FACTS = ["Est. 2018", "Gujranwala · Lahore", "exocad · 3Shape · OnyxCeph", "In-house aligner production"];

const wordsHTML = (text) =>
  text
    .split(" ")
    .map((w) => `<span class="fd-w">${w}</span>`)
    .join(" ");

export function founderHTML() {
  return `<section class="fd" id="founder" data-founder aria-labelledby="fd-title">
    <div class="fd-hero" data-fd-hero>
      <h2 id="fd-title" class="fd-title" data-lines>
        <span class="tline"><span class="tline-in">The <em>founder</em></span></span>
      </h2>
      <figure class="fd-figure bezel" data-fd-photo>
        <div class="fd-photo-in">
          <img src="${img("about/founder-umar-irshad.jpg")}" alt="Umar Irshad, founder of Digital Dental Solution" width="903" height="1600" loading="lazy" decoding="async">
        </div>
        <span class="fd-photo-shade" aria-hidden="true"></span>
        <figcaption><b>Umar Irshad</b><span>Founder · Digital Dental Solution</span></figcaption>
      </figure>
      <ul class="fd-facts-row font-sf-mono">
        ${FACTS.map((f) => `<li class="glass-3 glass-flat">${f}</li>`).join("")}
      </ul>
    </div>

    <div class="wrap fd-cols">
      <div class="fd-bio" data-fd-item>
        <p class="fd-role font-sf-mono">The person behind every case</p>
        <p class="fd-text" data-fd-text>${wordsHTML(TEXT)}</p>
      </div>

      <div class="fd-side" data-fd-item>
        <p class="fd-role font-sf-mono">At the lab</p>
        <ul class="fd-facts font-sf-mono glass-2 glass-flat">
          ${FACTS.map((f) => `<li>${f}</li>`).join("")}
        </ul>
      </div>

      <div class="fd-say" data-fd-item>
        <p class="fd-statement">Every case leaves the lab <span class="fd-rot" aria-hidden="true">${ROTATE.map((w) => `<span class="fd-rot-w">${w}</span>`).join("")}</span><span class="sr-only">${ROTATE.join(" ")}</span></p>
        <a class="pill pill--ink magnetic" href="${waLink(WHATSAPP_DEFAULT_MESSAGE)}" target="_blank" rel="noopener" data-cursor="Chat"><span class="hero-cta-label">Start a case on WhatsApp</span>${arrowNE(15)}</a>
      </div>
    </div>
  </section>`;
}

export function initFounder({ container } = {}) {
  const section = document.querySelector("[data-founder]");
  if (!section) return;
  const photo = section.querySelector("[data-fd-photo]");
  const photoIn = section.querySelector(".fd-photo-in");
  const photoImg = photoIn?.querySelector("img");
  const hero = section.querySelector("[data-fd-hero]");
  const items = [...section.querySelectorAll("[data-fd-item]")];
  const text = section.querySelector("[data-fd-text]");
  const words = text ? [...text.querySelectorAll(".fd-w")] : [];
  const rotWords = [...section.querySelectorAll(".fd-rot-w")];
  const scroller = container || undefined;

  initLineReveal(section, { scroller: container });

  const mm = gsap.matchMedia();
  mm.add("(prefers-reduced-motion: no-preference)", () => {
    // Portrait clip-wipes up while the photo settles from a slow zoom.
    const tl = gsap.timeline({
      scrollTrigger: { trigger: photo, scroller, start: "top 92%", end: "top 28%", scrub: 0.6 },
    });
    tl.fromTo(photoIn, { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", ease: "none" }, 0);
    if (photoImg) tl.fromTo(photoImg, { scale: 1.18 }, { scale: 1, ease: "none" }, 0);

    // Slow drift of the photo against the scroll, like Aventura's group shot.
    const drift = photoImg
      ? gsap.fromTo(
          photoImg,
          { yPercent: -3 },
          {
            yPercent: 3,
            ease: "none",
            scrollTrigger: { trigger: hero, scroller, start: "top bottom", end: "bottom top", scrub: 0.4 },
          },
        )
      : null;

    // Editorial row rises in one column after another.
    const rise = gsap.fromTo(
      items,
      { autoAlpha: 0, y: 28 },
      {
        autoAlpha: 1,
        y: 0,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: { trigger: section.querySelector(".fd-cols"), scroller, start: "top 86%", end: "top 52%", scrub: 0.5 },
      },
    );

    // Bio brightens word by word.
    const fill = gsap.fromTo(
      words,
      { opacity: 0.18 },
      {
        opacity: 1,
        stagger: 0.07,
        ease: "none",
        scrollTrigger: { trigger: text, scroller, start: "top 90%", end: "bottom 62%", scrub: 0.5 },
      },
    );

    // Closing statement rotates one word at a time.
    const rot = gsap.timeline({ repeat: -1 });
    if (rotWords.length) {
      gsap.set(rotWords, { autoAlpha: 0, yPercent: 105 });
      gsap.set(rotWords[0], { autoAlpha: 1, yPercent: 0 });
      const CYCLE = 2.2;
      rotWords.forEach((w, i) => {
        const t = i * CYCLE;
        rot.to(w, { autoAlpha: 1, yPercent: 0, duration: 0.45, ease: "power3.out" }, t);
        rot.to(w, { autoAlpha: 0, yPercent: -105, duration: 0.35, ease: "power2.in" }, t + 1.7);
      });
      rot.to({}, { duration: CYCLE });
    }

    return () => {
      [tl, drift, rise, fill].forEach((t) => {
        if (!t) return;
        t.scrollTrigger?.kill();
        t.kill();
      });
      rot.kill();
      gsap.set([photoIn, photoImg, ...items, ...words, ...rotWords], { clearProps: "all" });
    };
  });
}
