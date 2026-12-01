import { activityKinds, decisionReasons, defaults, scenarios, tags } from "./data.js";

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
  const state = {
    ...defaults,
    application: saved?.application === true,
    tenancy: pick(saved?.tenancy, ["pending", "confirmed", "declined"], defaults.tenancy),
    evidence: saved?.evidence === true,
    visit: pick(saved?.visit, ["pending", "verified", "followup"], defaults.visit),
    scenario: pick(saved?.scenario, Object.keys(scenarios), defaults.scenario),
    decision: pick(saved?.decision, ["pending", "approved", "rejected", "needs-evidence"], defaults.decision),
    decisionReason: pick(saved?.decisionReason, Object.keys(decisionReasons), defaults.decisionReason),
    staffRole: pick(saved?.staffRole, ["officer", "reviewer"], defaults.staffRole),
    draft: {
      purpose: pick(saved?.draft?.purpose, ["boro", "irrigation"], defaults.draft.purpose),
      consent: saved?.draft?.consent === true,
      plot: saved?.draft?.plot === true,
    },
  };
  const events = Array.isArray(saved?.activity) ? saved.activity : [
    state.application && { kind: "application", result: "saved", restored: true },
    state.tenancy !== "pending" && { kind: "tenancy", result: state.tenancy, restored: true },
    state.evidence && { kind: "photo", result: "requested", restored: true },
    state.visit !== "pending" && { kind: "report", result: state.visit, restored: true },
    state.decision !== "pending" && { kind: "decision", result: state.decision, restored: true },
    state.staffRole && { kind: "staff", result: "saved", restored: true },
  ];
  state.activity = events.filter((event) => activityKinds.includes(event?.kind) && Object.hasOwn(tags, event.result))
    .slice(-40).map(({ kind, result, restored }) => ({ kind, result, restored: restored === true }));
  return state;
}

export function saveSession(state) {
  memory = state;
  try {
    sessionStorage.setItem(key, JSON.stringify(state));
  } catch {
    // The in-memory state is sufficient for navigation inside the workspace.
  }
}

export function preferredLanguage(fallback = "en") {
  try {
    return pick(sessionStorage.getItem("terraproof-language"), ["bn", "en"], fallback);
  } catch {
    return fallback;
  }
}

export function saveLanguage(language) {
  try {
    sessionStorage.setItem("terraproof-language", language);
  } catch {
    // The active document still switches language.
  }
}
