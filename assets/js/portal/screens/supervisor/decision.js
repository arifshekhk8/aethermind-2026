import { decisionReasons, person, repaymentDates, scenarios, taskStatus } from "../../data.js";
import { actions, button, card, facts, link, local, next, status, t, table, title } from "../../ui.js";

export default {
  route: "supervisor/decision",
  back: "supervisor/detail",
  name: title("Credit decision", "ঋণ সিদ্ধান্ত"),
  render({ state }) {
    const stage = state.decision;
    const scenario = scenarios[state.scenario];
    const evidenceReady = state.tenancy === "confirmed" && state.visit === "verified";
    const closed = stage === "approved" || stage === "rejected";
    const evidenceNote = state.visit === "verified"
      ? t("The field report confirms cultivation at the marked edge.", "মাঠের রিপোর্টে চিহ্নিত সীমানায় চাষের প্রমাণ মিলেছে।")
      : t("The boundary reading is uncertain. Check the field photo before relying on that part of the plot.", "সীমানায় স্যাটেলাইটের পাঠ অনিশ্চিত। প্লটের ওই অংশ যাচাই করতে মাঠের ছবি দেখুন।");
    const nextAction = stage === "needs-evidence"
      ? next("officer/tasks", "Open follow-up task", "আবার যাচাইয়ের কাজ খুলুন")
      : closed ? next("portfolio/overview", "Continue to portfolio monitoring", "ঋণ পোর্টফোলিও পর্যবেক্ষণে যান") : "";

    return `<div class="review-layout">
      <div class="review-file">${card(`${person.application} · ${local(person.name)}`,
        facts([[t("Requested", "চাওয়া ঋণ"), local(person.amount)], [t("Loan season", "ঋণের মৌসুম"), local(person.season)]])
        + `<section class="review-section"><h3>${t("Evidence and open questions", "প্রমাণ ও অসম্পূর্ণ যাচাই")}</h3>${facts([
          [t("Tenancy confirmation", "বর্গার নিশ্চিতকরণ"), status(state.tenancy)],
          [t("Boundary photo", "সীমানার ছবি"), status(taskStatus(state))],
        ])}<p>${evidenceNote}</p>
        ${link("officer/evidence", t("Open plot evidence", "প্লটের প্রমাণ খুলুন"))}</section>
        <section class="review-section"><h3>${t("Repayment under the selected scenario", "বাছাই করা ফলন অনুযায়ী কিস্তি")}</h3>
        <p>${local(scenario.name)}</p>${table(t("Sample repayment", "নমুনা কিস্তি"), [t("Due date", "কিস্তির তারিখ"), t("Instalment", "কিস্তির পরিমাণ")], [
          { cells: [local(repaymentDates[0]), local(scenario.first)] },
          { cells: [local(repaymentDates[1]), local(scenario.second)] },
        ])}</section>`, "case-file")}</div>
      ${card(t("Record a decision", "সিদ্ধান্ত নথিভুক্ত করুন"),
        facts([[t("Current decision", "বর্তমান সিদ্ধান্ত"), status(stage)]])
        + (state.decisionReason ? `<p class="decision-reason"><strong>${t("Recorded reason", "নথিভুক্ত কারণ")}</strong> ${local(decisionReasons[state.decisionReason])}</p>` : "")
        + (nextAction ? actions(nextAction, closed ? link("farmer/status", t("View farmer status", "কৃষকের অবস্থা দেখুন")) : "") : "")
        + `<p>${t("This records a sample outcome. The lender makes the actual credit decision.", "এখানে নমুনা সিদ্ধান্ত নথিভুক্ত হয়। বাস্তবে ঋণের সিদ্ধান্ত নেয় ঋণদাতা প্রতিষ্ঠান।")}</p>`
        + actions(
          button(t("Approve demo application", "ডেমো আবেদন অনুমোদন করুন"), "dialog", "approved", !closed && evidenceReady ? "" : "button--secondary"),
          button(t("Request more evidence", "আরও প্রমাণ চান"), "dialog", "needs-evidence", !closed && !evidenceReady && !nextAction ? "" : "button--secondary"),
          button(t("Decline demo application", "ডেমো আবেদন প্রত্যাখ্যান করুন"), "dialog", "rejected", "button--danger"))
        + `<p class="review-return">${link("supervisor/detail", t("Back to application", "আবেদনে ফিরুন"))}</p>`, "decision-panel")}
    </div>`;
  },
};
