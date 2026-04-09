const radios = document.querySelectorAll('input[name="provider"]');
const status = document.getElementById("status");

chrome.storage.sync.get({ provider: "github" }, ({ provider }) => {
  const radio = document.querySelector(`input[value="${provider}"]`);
  if (radio) radio.checked = true;
});

for (const radio of radios) {
  radio.addEventListener("change", () => {
    chrome.storage.sync.set({ provider: radio.value }, () => {
      status.textContent = "Saved!";
      setTimeout(() => { status.textContent = ""; }, 1200);
    });
  });
}
