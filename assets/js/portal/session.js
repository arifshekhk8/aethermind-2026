import { decisionReasons, defaults, scenarios } from "./data.js";

const key = "terraproof-demo-v1";
const pick = (value, options, fallback) => options.includes(value) ? value : fallback;
let memory = {};

export function readSession() {
  let saved = memory;
  try {
    saved = JSON.parse(sessionStorage.getItem(key) || "{}");
  } catch {
    // A restrictive browser can still run the simulation in memory.
  }
  return {
    ...defaults,
    application: saved?.application === true,
    tenancy: pick(saved?.tenancy, ["pending", "confirmed", "declined"], defaults.tenancy),
    evidence: saved?.evidence === true,
    visit: pick(saved?.visit, ["pending", "verified", "followup"], defaults.visit),
    scenario: pick(saved?.scenario, Object.keys(scenarios), defaults.scenario),
    decision: pick(saved?.decision, ["pending", "approved", "rejected"], defaults.decision),
    decisionReason: pick(saved?.decisionReason, Object.keys(decisionReasons), defaults.decisionReason),
    staffRole: pick(saved?.staffRole, ["officer", "reviewer"], defaults.staffRole),
    draft: {
      purpose: pick(saved?.draft?.purpose, ["boro", "irrigation"], defaults.draft.purpose),
      consent: saved?.draft?.consent === true,
      plot: saved?.draft?.plot === true,
    },
  };
}

export function saveSession(state) {
  memory = state;
  try {
    sessionStorage.setItem(key, JSON.stringify(state));
  } catch {
    // The in-memory state is sufficient for navigation inside the workspace.
  }
}

export function preferredLanguage() {
  try {
    return sessionStorage.getItem("terraproof-language") === "bn" ? "bn" : "en";
  } catch {
    return "en";
  }
}

export function saveLanguage(language) {
  try {
    sessionStorage.setItem("terraproof-language", language);
  } catch {
    // The active document still switches language.
  }
}
