const PROVIDERS = {
  github: { href: "github.com", text: "Log in with GitHub" },
  google: { href: "accounts.google.com", text: "Log in with Google" },
  microsoft: { href: "login.microsoftonline.com", text: "Log in with Microsoft" },
};

function findAndClick(provider) {
  const p = PROVIDERS[provider];
  if (!p) return false;

  // Primary: match by href containing provider domain
  let target = document.querySelector(`a[href*="${p.href}"]`);

  // Fallback: match by visible text
  if (!target) {
    for (const link of document.querySelectorAll("a")) {
      if (link.textContent.trim().includes(p.text)) {
        target = link;
        break;
      }
    }
  }

  if (target) {
    target.click();
    return true;
  }
  return false;
}

chrome.storage.sync.get({ provider: "github" }, ({ provider }) => {
  if (findAndClick(provider)) return;

  // Buttons may load dynamically — observe DOM until found or timeout
  const observer = new MutationObserver(() => {
    if (findAndClick(provider)) observer.disconnect();
  });
  observer.observe(document.body, { childList: true, subtree: true });
  setTimeout(() => observer.disconnect(), 5000);
});
