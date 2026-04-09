if (window.location.pathname.startsWith("/auth/callback")) {
  setTimeout(() => {
    chrome.runtime.sendMessage({ action: "closeTab" });
  }, 1000);
}
