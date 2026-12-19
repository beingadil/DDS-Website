const STORAGE_KEY = "dds-cookie-consent";

const BTN_REJECT =
  "group button flex items-center justify-center text-center font-semibold transition-all duration-200 rounded-5 p-2 text-neutral-900 bg-none hover:bg-neutral-200 active:bg-neutral-200 active:text-neutral-950 dark:text-dark-neutral-200 dark:hover:bg-dark-neutral-700 dark:active:text-neutral-0 cursor-pointer w-full";
const BTN_ACCEPT =
  "group button flex items-center justify-center text-center font-semibold transition-all duration-200 rounded-5 p-2 bg-neutral-0 text-neutral-900 hover:bg-neutral-100 active:bg-neutral-200 cursor-pointer w-full";

function bannerMarkup() {
  return `<div class="fixed bottom-0 left-0 z-100 p-4">
    <div class="dark flex flex-col justify-start items-start gap-4 p-4 rounded-5 shadow-lg max-w-[300px] w-full bg-neutral-950 cookie-banner">
      <div class="flex flex-col gap-1.5 text-neutral-0">
        <h3 class="text-sm font-semibold">Cookie Settings</h3>
        <p class="text-xs text-neutral-400">We use cookies to remember your choice and to help us understand how this site is used. You can change your choice at any time from the footer.</p>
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
