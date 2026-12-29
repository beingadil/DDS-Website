const STORAGE_KEY = "dds-cookie-consent";

function bannerMarkup() {
  return `<div class="cookie-wrap">
    <div class="cookie-card cookie-banner" role="dialog" aria-label="Cookie settings">
      <p class="cookie-kicker font-sf-mono">Cookies</p>
      <p class="cookie-text">We use cookies to remember your choice and to understand how this site is used. You can change your choice at any time from the footer.</p>
      <div class="cookie-actions">
        <button type="button" data-cookie-choice="reject" class="cookie-btn"><span>Reject</span></button>
        <button type="button" data-cookie-choice="accept" class="cookie-btn cookie-btn--ink"><span>Accept</span></button>
      </div>
    </div>
  </div>`;
}

export function initCookie() {
  const root = document.getElementById("cookie-root");
  if (!root) return;
  let open = false;

  function hide() {
    open = false;
    root.innerHTML = "";
  }

  function show() {
    if (open) return;
    open = true;
    root.innerHTML = bannerMarkup();
    root.querySelectorAll("[data-cookie-choice]").forEach((button) => {
      button.addEventListener("click", () => {
        try {
          localStorage.setItem(STORAGE_KEY, button.dataset.cookieChoice);
          document.cookie = `dds_cookie_consent=${button.dataset.cookieChoice}; path=/; max-age=31536000; samesite=lax`;
        } catch {
          /* storage can be blocked; the banner still closes */
        }
        hide();
      });
    });
  }

  document.getElementById("cookie-settings-button")?.addEventListener("click", show);

  let stored = null;
  try {
    stored = localStorage.getItem(STORAGE_KEY);
  } catch {
    stored = null;
  }
  if (!stored) show();
}
