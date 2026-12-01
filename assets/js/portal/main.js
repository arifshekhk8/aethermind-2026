import { groups, routes } from "./routes.js";
import { recordDialog, showDialog } from "./dialogs.js";
import { preferredLanguage, readSession, saveLanguage, saveSession } from "./session.js";
import { currentLanguage, escape, path, select, setLanguage, t } from "./ui.js";

const app = document.querySelector("#app");
const skip = document.querySelector(".skip-link");
const state = readSession();
const homeRoute = "officer/dashboard";
const context = { state, step: 0, replayIndex: 1, readingIndex: null };
let active;
let notice = "";
setLanguage(preferredLanguage());

const inLanguage = (text) => text[currentLanguage()];

function render(focusSelector = "") {
  const { screen, group } = active;
  const heading = inLanguage(screen.heading || screen.name);
  document.documentElement.lang = currentLanguage();
  document.title = `${heading} | TerraProof AI`;
  skip.textContent = t("Skip to content", "মূল বিষয়বস্তুতে যান");
  app.innerHTML = `<p class="demo-banner on-dark"><strong>${t("Round 1 mockup.", "প্রথম পর্বের মকআপ।")}</strong>
    ${t("Illustrative records and simulated outcomes.", "উদাহরণ রেকর্ড ও সিমুলেটেড ফল।")}</p>
    <div class="app-layout workspace${group.sms ? " sms-workspace" : ""}">
      <aside class="sidebar on-dark" id="workspace-nav">
        <a class="brand" href="./index.html"><span class="brand-mark" aria-hidden="true"></span>TerraProof</a>
        <div class="sidebar-group">${select(t("Switch demo role", "ডেমো রোল বদলান"), "role",
          groups.map((item) => [item.screens[0].route, inLanguage(item.name)]), group.screens[0].route)}</div>
        <div class="sidebar-group"><small>${inLanguage(group.name)}</small>
          <nav aria-label="${t("Workspace navigation", "ওয়ার্কস্পেস নেভিগেশন")}">
            ${group.screens.map((item) => `<a href="${path(item.route)}"${item === screen ? ' aria-current="page"' : ""}>${inLanguage(item.name)}</a>`).join("")}
          </nav></div>
        <div class="sidebar-group sidebar-end"><nav aria-label="${t("Public pages", "সবার পেজ")}">
          <a href="./index.html">${t("Home", "হোম")}</a><a href="./signin.html">${t("Demo roles", "ডেমো রোল")}</a>
        </nav></div>
      </aside>
      <div class="app-main">
        <header class="portal-header"><div><p>${inLanguage(group.name)}</p><h1 id="workspace-title" tabindex="-1">${heading}</h1></div>
          <div class="toolbar">
            <button type="button" class="button utility mobile-menu" data-action="menu" aria-controls="workspace-nav" aria-expanded="false">${t("Menu", "মেনু")}</button>
            <button type="button" class="button utility" data-action="language" lang="${t("bn", "en")}">${t("বাংলা", "English")}</button>
          </div>
        </header>
        <main id="workspace" class="workspace-content" aria-labelledby="workspace-title" tabindex="-1">
          <p class="portal-notice callout callout--ok" role="status">${escape(notice)}</p>
          ${screen.render(context)}
        </main>
        <footer class="portal-footer">TerraProof AI · ${t("Aethermind 2026 preliminary prototype", "এথারমাইন্ড ২০২৬ প্রাথমিক প্রোটোটাইপ")}</footer>
      </div>
    </div><dialog class="portal-dialog" aria-labelledby="dialog-title"></dialog>`;
  if (focusSelector) app.querySelector(focusSelector)?.focus({ preventScroll: true });
}

function navigate(focus = true) {
  const route = location.hash.slice(2);
  active = routes.get(route) || routes.get(homeRoute);
  if (!routes.has(route)) history.replaceState(null, "", path(homeRoute));
  notice = "";
  context.step = state.application ? 3 : 0;
  context.replayIndex = 1;
  context.readingIndex = null;
  render(focus ? "#workspace-title" : "");
  window.scrollTo(0, 0);
}

function activateTab(list, next) {
  for (const tab of list.querySelectorAll("[role=tab]")) {
    const selected = tab === next;
    tab.tabIndex = selected ? 0 : -1;
    tab.setAttribute("aria-selected", String(selected));
    document.getElementById(tab.getAttribute("aria-controls")).hidden = !selected;
  }
  next.focus();
}

function filterRecords(group) {
  const query = group.querySelector("[data-search]").value.trim().toLocaleLowerCase();
  const status = group.querySelector("[data-filter]")?.value;
  let hasMatch = false;
  for (const row of group.querySelectorAll("[data-record]")) {
    const matchesStatus = !status || row.dataset.category === status;
    row.hidden = !(matchesStatus && row.textContent.toLocaleLowerCase().includes(query));
    if (!row.hidden) hasMatch = true;
  }
  group.querySelector(".empty-records").hidden = hasMatch;
}

function handleAction(button) {
  const action = button.dataset.action;
  switch (action) {
    case "language": {
      const language = currentLanguage() === "en" ? "bn" : "en";
      setLanguage(language);
      saveLanguage(language);
      notice = "";
      render('[data-action="language"]');
      break;
    }
    case "menu": {
      const expanded = button.getAttribute("aria-expanded") === "true";
      app.querySelector(".sidebar").toggleAttribute("data-open", !expanded);
      button.setAttribute("aria-expanded", String(!expanded));
      if (!expanded) app.querySelector(".sidebar select").focus();
      break;
    }
    case "previous-step":
      context.step -= 1;
      render("#workspace-title");
      window.scrollTo(0, 0);
      break;
    case "dialog":
      showDialog(app.querySelector("dialog"), button.dataset.value, state);
      break;
    case "cancel-dialog":
      app.querySelector("dialog").close();
      break;
  }
}

function recordApplication(data) {
  switch (context.step) {
    case 0: state.draft.purpose = data.get("purpose"); break;
    case 1: state.draft.consent = data.has("consent"); break;
    case 2: state.draft.plot = data.has("plot"); break;
    case 3:
      state.application = true;
      notice = t("Sample application TP-0271 recorded.", "নমুনা আবেদন TP-0271 নথিভুক্ত।");
      break;
  }
  context.step = Math.min(context.step + 1, 3);
}

app.addEventListener("click", (event) => {
  const tab = event.target.closest("[role=tab]");
  if (tab) activateTab(tab.parentElement, tab);
  const button = event.target.closest("[data-action]");
  if (button) handleAction(button);
});

app.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && app.querySelector(".sidebar[data-open]") &&
      !app.querySelector("dialog").open) {
    event.preventDefault();
    const menu = app.querySelector('[data-action="menu"]');
    handleAction(menu);
    menu.focus();
    return;
  }
  const tab = event.target.closest("[role=tab]");
  if (!tab || !["ArrowRight", "ArrowLeft", "Home", "End"].includes(event.key)) return;
  const list = tab.parentElement;
  const tabs = Array.from(list.querySelectorAll("[role=tab]"));
  const index = tabs.indexOf(tab);
  const positions = { ArrowRight: (index + 1) % tabs.length, ArrowLeft: (index - 1 + tabs.length) % tabs.length, Home: 0, End: tabs.length - 1 };
  event.preventDefault();
  activateTab(list, tabs[positions[event.key]]);
});

app.addEventListener("input", ({ target }) => {
  if (target.matches("[data-search]")) filterRecords(target.closest("[data-searchable]"));
  if (target.matches("[data-replay]")) {
    context.replayIndex = target.valueAsNumber;
    active.screen.updateReplay(app, context.replayIndex);
  }
});

app.addEventListener("change", ({ target }) => {
  if (target.matches("[data-filter]")) filterRecords(target.closest("[data-searchable]"));
  if (target.matches("[data-plot-reading] select")) {
    context.readingIndex = Number(target.value);
    active.screen.updateReading(app, context.readingIndex);
  }
  if (target.matches('.sidebar select[name="role"]')) location.hash = path(target.value);
  if (target.matches('[data-setting="scenario"] select')) {
    state.scenario = target.value;
    saveSession(state);
    render('[data-setting="scenario"] select');
  }
});

app.addEventListener("submit", (event) => {
  const form = event.target;
  if (!form.dataset.form) return;
  event.preventDefault();
  const data = new FormData(form);
  switch (form.dataset.form) {
    case "application":
      recordApplication(data);
      break;
    case "tenancy":
      state.tenancy = "confirmed";
      notice = t("Sample confirmation recorded.", "নমুনা নিশ্চিতকরণ নথিভুক্ত।");
      break;
    case "verification":
      state.visit = data.get("result");
      notice = t("Sample field report recorded.", "নমুনা মাঠ রিপোর্ট নথিভুক্ত।");
      break;
    case "dialog":
      notice = recordDialog(form.dataset.dialogAction, data, state);
      form.closest("dialog").close();
      break;
  }
  saveSession(state);
  render("#workspace-title");
  window.scrollTo(0, 0);
});

skip.addEventListener("click", (event) => {
  event.preventDefault();
  document.getElementById("workspace").focus();
});
window.addEventListener("hashchange", () => navigate());
navigate(false);
