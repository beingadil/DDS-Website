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
      // Inline hide rule so the hero stays hidden even before the CSS bundle
      // arrives (the dev bundle injects styles from JS).
      var style = document.createElement("style");
      style.id = "intro-gate-style";
      style.textContent =
        "html.intro-pending #app{visibility:hidden!important}html.intro-pending,html.intro-pending body{background:#0d141c}";
      document.head.appendChild(style);
      // Self-heal: if the main bundle somehow never starts the intro,
      // reveal the page instead of hiding it forever.
      window.setTimeout(function () {
        document.documentElement.classList.remove("intro-pending");
        var n = document.getElementById("intro-gate-style");
        if (n) n.remove();
      }, 3000);
    }
  } catch (e) {
    /* storage blocked etc. — leave the page visible */
  }
})();
