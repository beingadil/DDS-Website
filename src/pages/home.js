// Home page — Aventura order in one theme (paper, ink, mint):
// Hero → Our goal → Our solutions (pinned groups) → banner → Digital tools
// (pinned) → The founder → Case notes → FAQ → curved footer.
import { heroHTML, initHero } from "../hero.js";
import { goalHTML, initGoal } from "../home/goal.js";
import { servicesHTML, initServices } from "../home/services.js";
import { bannerHTML, initBanner } from "../home/banner.js";
import { techHTML, initTech } from "../home/tech.js";
import { founderHTML, initFounder } from "../home/founder.js";
import { casesHTML, initCases } from "../home/cases.js";
import { faqHTML, initFaq } from "../home/faq.js";
import { scrollStoryHTML, initScrollStory } from "../home/scrollstory.js";
import { initScenes } from "../home/scene.js";

export function render() {
  return `<div class="home">
    ${heroHTML()}
    ${scrollStoryHTML()}
    ${goalHTML()}
    ${servicesHTML()}
    ${bannerHTML()}
    ${techHTML()}
    ${founderHTML()}
    ${casesHTML()}
    ${faqHTML()}
  </div>`;
}

export function init({ container, lenis }) {
  initHero({ container, lenis });
  initScrollStory({ container });
  initGoal({ container });
  initServices({ container, lenis });
  initBanner({ container });
  initTech({ container, lenis });
  initFounder({ container });
  initCases({ container });
  initFaq();
  initScenes({ container });
}
