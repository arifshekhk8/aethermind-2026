import { preferredLanguage, saveLanguage } from "./portal/session.js";

const control = document.querySelector("[data-public-language]");
const labels = Array.from(document.querySelectorAll("[data-bn]"), (element) =>
  ({ element, english: element.textContent }));
const descriptions = ["aria-label", "alt"].flatMap((attribute) =>
  Array.from(document.querySelectorAll(`[data-bn-${attribute}]`), (element) => ({
    element, attribute, english: element.getAttribute(attribute),
    bangla: element.getAttribute(`data-bn-${attribute}`),
  })));
let language = preferredLanguage();

function applyLanguage() {
  const bangla = language === "bn";
  document.documentElement.lang = language;
  for (const { element, english } of labels) {
    element.textContent = bangla ? element.dataset.bn : english;
  }
  for (const item of descriptions) {
    item.element.setAttribute(item.attribute, bangla ? item.bangla : item.english);
  }
  control.textContent = bangla ? "English" : "বাংলা";
  control.lang = bangla ? "en" : "bn";
  document.dispatchEvent(new Event("terraproof-language"));
}

control.addEventListener("click", () => {
  language = language === "bn" ? "en" : "bn";
  saveLanguage(language);
  applyLanguage();
});
applyLanguage();
