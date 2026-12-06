import { groups, routes } from "./routes.js";
import { recordDialog, showDialog } from "./dialogs.js";
import { demoGuide } from "./guide.js";
import { preferredLanguage, readSession, saveLanguage, saveSession } from "./session.js";
import { currentLanguage, escape, path, select, setLanguage, t } from "./ui.js";

const app = document.querySelector("#app");
const skip = document.querySelector(".skip-link");
const state = readSession();
const homeRoute = "officer/dashboard";
const context = { state, step: 0, replayIndex: 1, readingIndex: null };
let active;
let notice = "";

const inLanguage = (text) => text[currentLanguage()];

function render(focusSelector = "") {
  const { screen, group } = active;
  const heading = inLanguage(screen.heading || screen.name);
  const primaryScreen = group.screens[0];
  const backRoute = screen.back || primaryScreen.route;
  const backScreen = routes.get(backRoute).screen;
  document.documentElement.lang = currentLanguage();
  document.title = `${heading} | TerraProof AI`;
  skip.textContent = t("Skip to content", "মূল বিষয়বস্তুতে যান");
  app.innerHTML = `<p class="demo-banner on-dark"><strong>${t("Academic prototype.", "একাডেমিক প্রোটোটাইপ।")}</strong>
    ${t("Illustrative records and simulated workflows. No real loans or transactions.", "উদাহরণ রেকর্ড ও সিমুলেটেড ধাপ। কোনও বাস্তব ঋণ বা লেনদেন নয়।")}</p>
    <div class="app-layout workspace${group.sms ? " sms-workspace" : ""}">
      <aside class="sidebar on-dark" id="workspace-nav">
        <a class="brand" href="./index.html"><span class="brand-mark" aria-hidden="true"></span>TerraProof</a>
        <div class="sidebar-group sidebar-work"><p>${inLanguage(group.name)}</p>
          <nav aria-label="${t("Workspace navigation", "ওয়ার্কস্পেস নেভিগেশন")}">
            ${group.screens.map((item) => `<a href="${path(item.route)}"${item === screen ? ' aria-current="page"' : ""}>${inLanguage(item.name)}</a>`).join("")}
          </nav></div>
        <div class="sidebar-group sidebar-end">${select(t("Switch demo role", "ডেমো পোর্টাল বদলান"), "role",
          groups.map((item) => [item.screens[0].route, inLanguage(item.name)]), primaryScreen.route)}
          <nav aria-label="${t("Public pages", "সবার পেজ")}">
          <a href="./index.html">${t("Public website", "মূল ওয়েবসাইট")}</a><a href="./workspaces.html">${t("All workspaces", "সব ওয়ার্কস্পেস")}</a>
        </nav></div>
      </aside>
      <div class="app-main">
        <header class="portal-header"><div class="portal-heading">
          ${screen !== primaryScreen ? `<a class="portal-back" href="${path(backRoute)}"><span aria-hidden="true">‹</span> ${inLanguage(backScreen.name)}</a>` : ""}
          <p>${inLanguage(group.name)}</p><h1 id="workspace-title" tabindex="-1">${heading}</h1></div>
          <div class="toolbar">
            <button type="button" class="button utility mobile-menu" data-action="menu" aria-controls="workspace-nav" aria-expanded="false">${t("Menu", "মেনু")}</button>
            <button type="button" class="button utility" data-action="guide" aria-haspopup="dialog" aria-controls="demo-guide">${t("Demo guide", "ডেমোর ধাপ")}</button>
            <button type="button" class="button utility" data-action="language" lang="${t("bn", "en")}">${t("বাংলা", "English")}</button>
          </div>
        </header>
        <main id="workspace" class="workspace-content" aria-labelledby="workspace-title" tabindex="-1">
          <p class="portal-notice callout callout--ok" role="status">${escape(notice)}</p>
          ${screen.render(context)}
        </main>
        <footer class="portal-footer">TerraProof AI · ${t("Academic prototype. Do not enter personal or banking information.", "একাডেমিক প্রোটোটাইপ। ব্যক্তিগত বা ব্যাংকিং তথ্য দেবেন না।")}</footer>
      </div>
    </div><dialog id="workspace-action" class="portal-dialog" aria-labelledby="dialog-title"></dialog>${demoGuide(screen.route, groups)}`;
  if (focusSelector) app.querySelector(focusSelector)?.focus({ preventScroll: true });
}

function navigate(focus = true) {
  const route = location.hash.slice(2);
  active = routes.get(route) || routes.get(homeRoute);
  if (!routes.has(route)) history.replaceState(null, "", path(homeRoute));
  setLanguage(preferredLanguage(active.group.sms ? "bn" : "en"));
  notice = "";
  context.step = state.application ? 3 : 0;
  context.replayIndex = 1;
  context.readingIndex = null;
  render(focus ? "#workspace-title" : "");
  window.scrollTo(0, 0);
}

function activateTab(list, next, focus = true) {
  for (const tab of list.querySelectorAll("[role=tab]")) {
    const selected = tab === next;
    tab.tabIndex = selected ? 0 : -1;
    tab.setAttribute("aria-selected", String(selected));
    document.getElementById(tab.getAttribute("aria-controls")).hidden = !selected;
  }
  if (focus) next.focus();
}

const searchText = (value) => value.trim().toLocaleLowerCase()
  .replace(/[০-৯]/g, (digit) => String("০১২৩৪৫৬৭৮৯".indexOf(digit)));

function filterRecords(group) {
  const query = searchText(group.querySelector("[data-search]").value);
  const status = group.querySelector("[data-filter]")?.value;
  let hasMatch = false;
  for (const row of group.querySelectorAll("[data-record]")) {
    const matchesStatus = !status || row.dataset.category === status;
    row.hidden = !(matchesStatus && searchText(row.textContent).includes(query));
    if (!row.hidden) hasMatch = true;
  }
  group.querySelector(".empty-records").hidden = hasMatch;
}

function handleAction(button) {
  const action = button.dataset.action;
  switch (action) {
    case "language": {
      const selectedTabId = app.querySelector('[role="tab"][aria-selected="true"]')?.id;
      const language = currentLanguage() === "en" ? "bn" : "en";
      setLanguage(language);
      saveLanguage(language);
      notice = "";
      render('[data-action="language"]');
      const tab = selectedTabId && document.getElementById(selectedTabId);
      if (tab) activateTab(tab.parentElement, tab, false);
      break;
    }
    case "menu": {
      const expanded = button.getAttribute("aria-expanded") === "true";
      app.querySelector(".sidebar").toggleAttribute("data-open", !expanded);
      button.setAttribute("aria-expanded", String(!expanded));
      if (!expanded) app.querySelector('.sidebar [aria-current="page"]').focus();
      break;
    }
    case "guide":
      app.querySelector("#demo-guide").showModal();
      break;
    case "review-evidence-cases":
      app.querySelector("#evidence-cases").focus();
      break;
    case "previous-step":
      context.step -= 1;
      render("#workspace-title");
      window.scrollTo(0, 0);
      break;
    case "dialog":
      showDialog(app.querySelector("#workspace-action"), button.dataset.value, state);
      break;
    case "cancel-dialog":
      app.querySelector("#workspace-action").close();
      break;
  }
}

function recordApplication(data) {
  switch (context.step) {
    case 0: state.draft.purpose = data.get("purpose"); break;
    case 1: state.draft.consent = data.has("consent"); break;
    case 2: state.draft.plot = data.has("plot"); break;
    case 3:
      if (!state.application) addActivity("application", "saved");
      state.application = true;
      notice = t("Sample application TP-0271 recorded.", "নমুনা আবেদন TP-0271 নথিভুক্ত।");
      break;
  }
  context.step = Math.min(context.step + 1, 3);
}

function addActivity(kind, result) {
  state.activity = [...state.activity, { kind, result }].slice(-40);
}

app.addEventListener("click", (event) => {
  if (event.target.closest("#demo-guide a")) app.querySelector("#demo-guide").close();
  const replayStop = event.target.closest("[data-replay-stop]");
  if (replayStop) {
    const timeline = app.querySelector("[data-replay]");
    timeline.value = replayStop.dataset.replayStop;
    updateReplay(timeline.valueAsNumber);
  }
  const tab = event.target.closest("[role=tab]");
  if (tab) activateTab(tab.parentElement, tab);
  const button = event.target.closest("[data-action]");
  if (button) handleAction(button);
});

app.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && app.querySelector(".sidebar[data-open]") &&
      !app.querySelector("dialog[open]")) {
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

function updateReplay(index) {
  context.replayIndex = index;
  active.screen.updateReplay(app, index);
}

app.addEventListener("input", ({ target }) => {
  if (target.matches("[data-search]")) filterRecords(target.closest("[data-searchable]"));
  if (target.matches("[data-replay]")) updateReplay(target.valueAsNumber);
  if (target.matches('[data-form="tenancy"] [name="code"]') && target.validity.valid) {
    target.removeAttribute("aria-invalid");
    app.querySelector("#demo-code-error").hidden = true;
  }
});

app.addEventListener("invalid", ({ target }) => {
  if (!target.matches('[data-form="tenancy"] [name="code"]')) return;
  target.setAttribute("aria-invalid", "true");
  app.querySelector("#demo-code-error").hidden = false;
}, true);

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
      addActivity("tenancy", state.tenancy);
      notice = t("Sample confirmation recorded.", "নমুনা নিশ্চিতকরণ নথিভুক্ত।");
      break;
    case "verification":
      state.visit = data.get("result");
      if (state.visit === "verified" && state.decision === "needs-evidence") {
        state.decision = "pending";
        state.decisionReason = "";
      }
      addActivity("report", state.visit);
      notice = t("Sample field report recorded.", "নমুনা মাঠ রিপোর্ট নথিভুক্ত।");
      break;
    case "dialog": {
      const action = form.dataset.dialogAction;
      notice = recordDialog(action, data, state);
      if (action === "request") addActivity("photo", "requested");
      else if (action === "tenancy-dispute") addActivity("tenancy", state.tenancy);
      else if (action === "staff-role") addActivity("staff", "saved");
      else addActivity("decision", state.decision);
      form.closest("dialog").close();
      break;
    }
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
