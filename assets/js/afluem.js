document.addEventListener("click", (event) => {
  const button = event.target.closest?.("button[data-copy]");
  if (!button || !navigator.clipboard) return;
  navigator.clipboard.writeText(button.dataset.copy).then(() => {
    button.dataset.text ??= button.textContent;
    button.dataset.name ??= button.getAttribute("aria-label") ?? "";
    button.textContent = "Copied";
    button.setAttribute("aria-label", "Copied");
    button.setAttribute("data-copied", "");
    clearTimeout(button.afluemReset);
    button.afluemReset = setTimeout(() => {
      button.textContent = button.dataset.text;
      if (button.dataset.name) button.setAttribute("aria-label", button.dataset.name);
      else button.removeAttribute("aria-label");
      button.removeAttribute("data-copied");
    }, 1500);
  });
});

const NAMED_BY_TITLE = ".hextra-theme-toggle[title], .hextra-page-context-menu-copy[title]";
const SCROLLABLE = ".content pre, .content table, .af-install code, .af-receipt pre";

const markScrollable = () => {
  for (const element of document.querySelectorAll(SCROLLABLE)) {
    if (element.scrollWidth > element.clientWidth) element.setAttribute("tabindex", "0");
    else element.removeAttribute("tabindex");
  }
};

for (const element of document.querySelectorAll(NAMED_BY_TITLE)) {
  element.removeAttribute("aria-label");
}
for (const element of document.querySelectorAll(".hextra-search-trigger")) {
  element.setAttribute("aria-label", element.textContent.replace(/\s+/g, " ").trim());
}

markScrollable();
window.addEventListener("resize", markScrollable);
document.fonts?.ready.then(markScrollable);
