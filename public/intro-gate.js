// Pre-intro gate: runs synchronously in <head> (parser-blocking) before
// the body is parsed or painted. When the brand intro will play on this
// visit, it flags <html> so CSS hides #app immediately — the prerendered
// hero can no longer flash on screen before intro.js mounts the overlay.
// src/intro.js removes the class as soon as the overlay exists.
// Fails open everywhere: no storage access, no flag, no hiding.
(function () {
  try {
    var force = /[?&]intro\b/.test(window.location.search);
    if (force || window.sessionStorage.getItem("dds-intro-seen") !== "1") {
      document.documentElement.classList.add("intro-pending");
      // Self-heal: if the main bundle somehow never starts the intro,
      // reveal the page instead of hiding it forever.
      window.setTimeout(function () {
        document.documentElement.classList.remove("intro-pending");
      }, 3000);
    }
  } catch (e) {
    /* storage blocked etc. — leave the page visible */
  }
})();
