import { preferredLanguage, saveLanguage } from "./portal/session.js";

const control = document.querySelector("[data-public-language]");
const labels = Array.from(document.querySelectorAll("[data-bn]"), (element) =>
  ({ element, english: element.textContent }));
let language = preferredLanguage();

function applyLanguage() {
  const bangla = language === "bn";
  document.documentElement.lang = language;
  for (const { element, english } of labels) {
    element.textContent = bangla ? element.dataset.bn : english;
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
