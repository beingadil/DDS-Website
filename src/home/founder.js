// "The founder" — Aventura Experts pattern on the dark surface: big portrait
// that rises into view, masked headline lines, name and role, and one short
// statement whose words fill in as you scroll.
import { img, waLink, WHATSAPP_DEFAULT_MESSAGE } from "../data/site.js";
import { arrowNE } from "./ui.js";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const TEXT =
  "Umar Irshad founded Digital Dental Solution in Gujranwala in 2018. He leads the lab's CAD and aligner work on exocad, 3Shape and OnyxCeph. Every case is checked for margins, contacts and bite before it goes back to the clinic. In Lahore and Gujranwala, his team also brings the intraoral scanner to your clinic or your patient's home.";

const wordsHTML = (text) =>
  text
    .split(" ")
    .map((w) => `<span class="fd-w">${w}</span>`)
    .join(" ");

export function founderHTML() {
  return `<section class="fd" id="founder" data-founder data-header-dark aria-labelledby="fd-title">
    <div class="fd-in">
      <div class="fd-head">
        <p class="h-eyebrow h-eyebrow--light font-sf-mono"><i></i>The founder</p>
        <h2 id="fd-title" class="fd-title">
          <span class="fd-line"><span class="fd-line-in">The person behind</span></span>
          <span class="fd-line"><span class="fd-line-in"><em>every case.</em></span></span>
        </h2>
      </div>

      <div class="fd-grid">
        <figure class="fd-photo" data-fd-photo>
          <div class="fd-photo-in">
            <img src="${img("about/founder-umar-irshad.jpg")}" alt="Umar Irshad, founder of Digital Dental Solution" width="903" height="1600" loading="lazy" decoding="async">
          </div>
          <figcaption class="font-sf-mono">Umar Irshad · Founder</figcaption>
        </figure>

        <div class="fd-body">
          <p class="fd-role font-sf-mono" data-fd-item>Founder · Digital Dental Solution</p>
          <h3 class="fd-name" data-fd-item>Umar Irshad</h3>
          <p class="fd-text" data-fd-text>${wordsHTML(TEXT)}</p>
          <ul class="fd-facts font-sf-mono" data-fd-item>
            <li>Est. 2018</li>
            <li>Gujranwala · Lahore</li>
            <li>exocad · 3Shape · OnyxCeph</li>
          </ul>
          <a class="pill pill--light" href="${waLink(WHATSAPP_DEFAULT_MESSAGE)}" target="_blank" rel="noopener" data-fd-item>Start a case on WhatsApp ${arrowNE(15)}</a>
        </div>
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
  const lines = [...section.querySelectorAll(".fd-line-in")];
  const items = [...section.querySelectorAll("[data-fd-item]")];
  const text = section.querySelector("[data-fd-text]");
  const words = text ? [...text.querySelectorAll(".fd-w")] : [];

  const mm = gsap.matchMedia();
  mm.add("(prefers-reduced-motion: no-preference)", () => {
    const scroller = container || undefined;

    // Portrait rises out of a mask; the photo inside settles from a slow zoom.
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: photo,
        scroller,
        start: "top 85%",
        end: "top 30%",
        scrub: 0.6,
      },
    });
    tl.fromTo(photoIn, { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", ease: "none" }, 0);
    if (photoImg) tl.fromTo(photoImg, { scale: 1.18, yPercent: 4 }, { scale: 1, yPercent: 0, ease: "none" }, 0);

    // Headline lines slide up out of their masks.
    const head = gsap.fromTo(
      lines,
      { yPercent: 110 },
      {
        yPercent: 0,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: { trigger: section.querySelector(".fd-title"), scroller, start: "top 88%", end: "top 52%", scrub: 0.5 },
      },
    );

    // Role, name, facts and button rise in one after another.
    const rise = gsap.fromTo(
      items,
      { opacity: 0, y: 26 },
      {
        opacity: 1,
        y: 0,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: { trigger: section.querySelector(".fd-body"), scroller, start: "top 82%", end: "top 48%", scrub: 0.5 },
      },
    );

    // Statement words brighten as the section moves up.
    const fill = gsap.fromTo(
      words,
      { opacity: 0.18 },
      {
        opacity: 1,
        stagger: 0.08,
        ease: "none",
        scrollTrigger: { trigger: text, scroller, start: "top 86%", end: "bottom 55%", scrub: 0.5 },
      },
    );

    return () => {
      [tl, head, rise, fill].forEach((t) => {
        t.scrollTrigger?.kill();
        t.kill();
      });
      gsap.set([photoIn, photoImg, ...lines, ...items, ...words], { clearProps: "all" });
    };
  });
}
