const STORAGE_KEY = "dds-cookie-consent";

const BTN_REJECT =
  "lg-btn lg-btn--plain group flex w-full items-center justify-center p-2 text-xs font-medium cursor-pointer";
const BTN_ACCEPT =
  "lg-btn lg-btn--prominent group flex w-full items-center justify-center p-2 text-xs font-medium cursor-pointer";

function bannerMarkup() {
  return `<div class="fixed bottom-0 left-0 z-100 p-4">
    <div class="flex flex-col justify-start items-start gap-4 p-4 rounded-5 shadow-lg max-w-[300px] w-full bg-neutral-0 border border-neutral-200 cookie-banner" data-glass-scheme="light">
      <div class="flex flex-col gap-1.5 text-neutral-900">
        <h3 class="text-sm font-semibold">Cookie Settings</h3>
        <p class="text-xs text-neutral-500">We use cookies to remember your choice and to help us understand how this site is used. You can change your choice at any time from the footer.</p>
      </div>
      <div class="flex items-center gap-2 w-full">
        <button type="button" data-cookie-choice="reject" class="${BTN_REJECT}"><span class="text-xs font-medium">Reject</span></button>
        <button type="button" data-cookie-choice="accept" class="${BTN_ACCEPT}"><span class="text-xs font-medium">Accept</span></button>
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
          const secure = location.protocol === "https:" ? "; secure" : "";
          document.cookie = `dds_cookie_consent=${button.dataset.cookieChoice}; path=/; max-age=31536000; SameSite=Lax${secure}`;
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
