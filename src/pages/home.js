// Home page — complete rebuild in the LAVA + Aventura pattern.
// Hero → goal → pinned services → statement banner → pinned tools list →
// numbers/why → selected work rail → FAQ → CTA footer (from shell.js).
import { heroHTML, initHero } from "../hero.js";
import { goalHTML, initGoal } from "../home/goal.js";
import { servicesHTML, initServices } from "../home/services.js";
import { bannerHTML, initBanner } from "../home/banner.js";
import { techHTML, initTech } from "../home/tech.js";
import { numbersHTML } from "../home/numbers.js";
import { founderHTML, initFounder } from "../home/founder.js";
import { workHTML, initWork } from "../home/work.js";
import { faqHTML, initFaq } from "../home/faq.js";

export function render() {
  return `<div class="home">
    ${heroHTML()}
    ${goalHTML()}
    ${servicesHTML()}
    ${bannerHTML()}
    ${techHTML()}
    ${numbersHTML()}
    ${founderHTML()}
    ${workHTML()}
    ${faqHTML()}
  </div>`;
}

export function init({ container, lenis }) {
  initHero({ container, lenis });
  initGoal({ container });
  initServices({ container, lenis });
  initBanner({ container });
  initTech({ container, lenis });
  initFounder({ container });
  initWork();
  initFaq();
}
