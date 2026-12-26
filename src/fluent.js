import { icon } from "./icons.js";
import { escapeHtml } from "./util.js";
import { USE_CASES, vid, waLink } from "./data/site.js";

const AUTO_ADVANCE_MS = 6000;
const HOVER_DELAY_MS = 150;
const SMALL_QUERY = "(max-width: 767px)";

function cardHTML(u) {
  return `<div class="usecase-card relative max-md:flex-none" data-usecase="${u.id}" style="flex:1 1 0%">
    <div data-inner class="relative h-[550px] max-md:h-[460px] overflow-hidden rounded-8 cursor-grabbing transition-colors duration-300 bg-gradient-to-br from-neutral-300 to-neutral-200">
      <div data-video-layer class="absolute inset-0 overflow-hidden transition-opacity duration-500" style="opacity:0">
        <video data-video class="PixelatedVideo absolute inset-0 h-full w-full object-cover" muted loop playsinline preload="none" aria-label="${escapeHtml(u.label)}"></video>
        <div class="absolute inset-0 bg-linear-to-br from-neutral-0/90 to-transparent"></div>
      </div>
      <div data-icon-wrap class="pointer-events-none absolute left-5 top-5 z-20 transition-all duration-300">${icon(u.icon, 16, "#9FA3A7")}</div>
      <div data-label class="pointer-events-none absolute inset-0 z-20 flex flex-col justify-end pb-4" style="transform: translateY(0); transition: transform 0.4s cubic-bezier(0.4, 0, 0.2, 1)">
        <p data-label-text class="px-5 text-[26px] font-ivy-pesto leading-[1.1] text-neutral-900">${escapeHtml(u.label)}</p>
      </div>
      <div data-prompt inert class="pointer-events-none absolute bottom-2 left-2 right-2 z-30 mix-blend-luminosity" style="opacity:0; transform: translateY(10px); transition: opacity 0.3s ease 0.1s, transform 0.3s ease 0.1s">
        <div class="pointer-events-auto flex flex-col gap-3 rounded-7 bg-neutral-0/70 p-3 backdrop-blur-xs">
          <p class="font-satoshi text-t3 font-medium text-neutral-600 max-md:text-base">${escapeHtml(u.prompt)}</p>
          <div class="flex items-center gap-2">
            <a href="${waLink(`Hello Digital Dental Solutions, ${u.prompt}`)}" target="_blank" rel="noopener" aria-label="Ask about ${escapeHtml(u.label)} on WhatsApp" class="rounded-5 p-2 text-neutral-900 bg-none transition-colors hover:bg-neutral-200">
              ${icon("plus", 20, "#9FA3A7")}
            </a>
            <a href="/gallery.html" aria-label="${escapeHtml(u.label)} case gallery" class="rounded-5 border-none bg-neutral-200 p-2 text-neutral-900 ring-1 ring-neutral-300 ring-inset transition-colors hover:bg-neutral-300">
              ${icon("arrow-turn-down-left", 20, "#9FA3A7")}
            </a>
          </div>
        </div>
      </div>
      <div data-ring class="pointer-events-none absolute inset-0 z-10 rounded-8 opacity-3 ring-1 ring-neutral-950 inset-ring-1"></div>
    </div>
    <span class="sr-only max-md:hidden">Hover to see the case</span>
  </div>`;
}

export function fluentHTML() {
  return `<section id="fluent-section" class="mx-auto w-full max-w-[1200px] px-4 py-16 max-md:pt-10">
    <div class="flex flex-col items-center gap-3 pb-8 max-md:items-start">
      <p class="reveal font-sf-mono text-xs uppercase tracking-wider text-brand-600">What we do</p>
      <h2 class="reveal max-w-[584px] pb-0.5 text-center text-h2 font-ivy-pesto font-normal leading-[1.3] MeetInstructGradient max-md:text-left">Every case, one digital lab.</h2>
      <p class="reveal max-w-[520px] text-center text-body text-neutral-500 max-md:text-left">Hover a card to see how a case moves through the lab. Tap the plus to ask about it on WhatsApp.</p>
    </div>
    <div id="fluent-cards" class="flex gap-4 max-md:flex-col">${USE_CASES.map(cardHTML).join("")}</div>
  </section>`;
}

export function initFluent() {
  const cards = [...document.querySelectorAll("#fluent-cards .usecase-card")];
  if (!cards.length) return;

  const mq = window.matchMedia(SMALL_QUERY);
  let isSmall = mq.matches;
  let current = 0;
  let autoTimer = null;
  let hoverTimer = null;
  let inView = false;
  let videoIO = null;

  const parts = cards.map((card) => ({
    card,
    inner: card.querySelector("[data-inner]"),
    videoLayer: card.querySelector("[data-video-layer]"),
    video: card.querySelector("[data-video]"),
    iconWrap: card.querySelector("[data-icon-wrap]"),
    label: card.querySelector("[data-label]"),
    labelText: card.querySelector("[data-label-text]"),
    prompt: card.querySelector("[data-prompt]"),
  }));

  function ensureVideo(part, id) {
    const v = part.video;
    if (v.dataset.loaded === "true") return;
    const u = USE_CASES.find((x) => x.id === id);
    if (!u) return;
    v.dataset.loaded = "true";
    v.src = isSmall ? `${vid(u.video)}#t=0.1` : vid(u.video);
    v.load();
  }

  function stylePart(part, active) {
    const { card, inner, videoLayer, iconWrap, label, labelText, prompt } = part;

    if (isSmall) {
      card.style.flexGrow = "0";
    } else {
      card.style.flexGrow = active ? "2" : "1";
    }

    inner.classList.toggle("bg-gradient-to-br", true);

    videoLayer.style.opacity = active ? "1" : "0";
    iconWrap.classList.toggle("mix-blend-luminosity", active);
    // Slide the label from the bottom edge up to the top-left of the card.
    // The shift is measured so one-line and two-line labels both land on 44px.
    const labelHeight = labelText.offsetHeight || 30;
    const innerHeight = inner.clientHeight || 550;
    const shift = 44 - (innerHeight - 16 - labelHeight);
    label.style.transform = active ? `translateY(${shift}px)` : "translateY(0)";
    label.classList.toggle("mix-blend-luminosity", active);

    if (active) {
      prompt.inert = false;
      prompt.style.opacity = "1";
      prompt.style.transform = "translateY(0)";
      prompt.style.transitionDelay = isSmall ? "0s, 0s" : "0.4s, 0.4s";
      prompt.style.transitionDuration = isSmall ? "0s, 0s" : "0.3s, 0.3s";
    } else {
      // Inert removes the hidden prompt links from tab order and AT,
      // instead of leaving invisible-but-focusable controls behind.
      prompt.inert = true;
      prompt.style.opacity = "0";
      prompt.style.transform = "translateY(10px)";
      prompt.style.transitionDelay = isSmall ? "0s, 0s" : "0.1s, 0.1s";
      prompt.style.transitionDuration = isSmall ? "0s, 0s" : "0.3s, 0.3s";
    }
  }

  function playOnly(activeId) {
    parts.forEach((part) => {
      const active = part.card.dataset.usecase === activeId;
      stylePart(part, active);
      const v = part.video;
      if (active) {
        ensureVideo(part, activeId);
        if (isSmall) {
          // On small screens the first frame acts as a poster image.
          v.pause();
        } else if (inView) {
          v.play().catch(() => {});
        }
      } else {
        v.pause();
      }
    });
  }

  function applyLayout() {
    parts.forEach((part) => {
      if (isSmall) stylePart(part, true);
      else stylePart(part, part.card.dataset.usecase === cards[current].dataset.usecase);
    });
    if (isSmall) {
      // Phones used to download every case video up front. Load each video
      // only as its card approaches the viewport (the first frame then
      // acts as the poster), instead of all of them on section layout.
      if (!videoIO && "IntersectionObserver" in window) {
        videoIO = new IntersectionObserver(
          (entries) => {
            for (const e of entries) {
              if (!e.isIntersecting) continue;
              const part = parts.find((p) => p.card === e.target);
              if (part) ensureVideo(part, part.card.dataset.usecase);
              videoIO.unobserve(e.target);
            }
          },
          { root: document.getElementById("instruct-main-container"), rootMargin: "600px 0px" },
        );
      }
      if (videoIO) parts.forEach((part) => videoIO.observe(part.card));
      else parts.forEach((part) => ensureVideo(part, part.card.dataset.usecase));
    } else {
      playOnly(cards[current].dataset.usecase);
    }
  }

  function activate(id, { auto = false } = {}) {
    const idx = cards.findIndex((c) => c.dataset.usecase === id);
    if (idx < 0 || isSmall) return;
    current = idx;
    playOnly(id);
    if (!auto) restartAuto();
  }

  function restartAuto() {
    clearInterval(autoTimer);
    if (isSmall || !inView) return;
    autoTimer = setInterval(() => {
      if (isSmall || !inView) return;
      current = (current + 1) % cards.length;
      playOnly(cards[current].dataset.usecase);
    }, AUTO_ADVANCE_MS);
  }

  parts.forEach((part, idx) => {
    const id = part.card.dataset.usecase;
    part.card.tabIndex = 0;
    part.card.addEventListener("focusin", () => activate(id));
    part.card.addEventListener("focusout", (e) => {
      if (!part.card.contains(e.relatedTarget)) restartAuto();
    });
    part.card.addEventListener("mouseenter", () => {
      if (isSmall) return;
      clearTimeout(hoverTimer);
      hoverTimer = setTimeout(() => activate(id), HOVER_DELAY_MS);
    });
    part.card.addEventListener("mouseleave", () => {
      if (isSmall) return;
      clearTimeout(hoverTimer);
      // Return to the timed rotation after a short pause.
      if (!autoTimer) {
        current = idx;
        restartAuto();
      }
    });
  });

  // Pause the auto rotation and the videos while the section is off screen.
  if ("IntersectionObserver" in window) {
    const section = document.getElementById("fluent-section");
    const io = new IntersectionObserver(
      (entries) => {
        inView = entries[0].isIntersecting;
        if (inView) {
          if (!isSmall) {
            ensureVideo(parts[current], cards[current].dataset.usecase);
            parts[current].video.play().catch(() => {});
          }
          restartAuto();
        } else {
          clearInterval(autoTimer);
          autoTimer = null;
          parts.forEach((p) => p.video.pause());
        }
      },
      { root: document.getElementById("instruct-main-container"), threshold: 0.15 },
    );
    io.observe(section);
  } else {
    inView = true;
  }

  mq.addEventListener("change", () => {
    isSmall = mq.matches;
    clearInterval(autoTimer);
    autoTimer = null;
    applyLayout();
    if (!isSmall) restartAuto();
  });

  applyLayout();
}
