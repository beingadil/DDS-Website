// Central GSAP setup: import once, register the plugins the site uses.
// Only gsap core and ScrollTrigger are used (by the home hero), so the other
// club plugins are not imported here to keep the bundle small.
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export { gsap };
