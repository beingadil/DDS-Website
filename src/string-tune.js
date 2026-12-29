// StringTune setup: attribute-driven effect modules for the motion-graphics layer.
// Effects are switched on in HTML with attributes such as
// string="parallax" string-factor="0.8" or string="magnetic".
import {
  StringAnchor,
  StringAttractor,
  StringCircularText,
  StringCorner,
  StringForm,
  StringGlide,
  StringImpulse,
  StringLazy,
  StringLoading,
  StringMagnetic,
  StringMarquee,
  StringMasonry,
  StringParallax,
  StringProgress,
  StringRandom,
  StringSequence,
  StringSignal,
  StringSplit,
  StringSpotlight,
  StringStickyShift,
  StringTilt,
  StringTune,
  StringVelocity,
  StringVideoAutoplay,
} from "@fiddle-digital/string-tune";

export function initStringTune({ container, fps = 60 } = {}) {
  const stringTune = StringTune.getInstance();

  // The site scrolls inside #instruct-main-container with Lenis.
  // Point StringTune at the same box and keep scroll native, so the two
  // smooth-scroll engines do not fight each other.
  if (container) stringTune.scrollContainer = container;
  stringTune.scrollDesktopMode = "default";
  stringTune.scrollMobileMode = "default";

  for (const module of [
    StringParallax,
    StringProgress,
    StringMagnetic,
    StringTilt,
    StringSpotlight,
    StringAttractor,
    StringImpulse,
    StringVelocity,
    StringSplit,
    StringCircularText,
    StringMarquee,
    StringMasonry,
    StringCorner,
    StringStickyShift,
    StringAnchor,
    StringGlide,
    StringSequence,
    StringSignal,
    StringRandom,
    StringForm,
    StringLazy,
    StringLoading,
    StringVideoAutoplay,
  ]) {
    stringTune.use(module);
  }

  stringTune.start(fps);

  return stringTune;
}
