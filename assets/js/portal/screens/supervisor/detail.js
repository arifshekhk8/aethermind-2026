import { person, repaymentDates, scenarios, taskStatus } from "../../data.js";
import { actions, banner, card, facts, local, next, panelTabs, plotFacts, status, t, table, title } from "../../ui.js";

export default {
  route: "supervisor/detail",
  name: title("Application details", "আবেদনের বিবরণ"),
  render({ state }) {
    const scenario = scenarios[state.scenario];
    return card(`${local(person.name)} · ${person.application}`,
      facts([[t("Requested", "চাওয়া ঋণ"), local(person.amount)], [t("Loan season", "ঋণের মৌসুম"), local(person.season)],
        [t("Credit decision", "ঋণের সিদ্ধান্ত"), status(state.decision)]])
      + panelTabs([
      ["application", t("Application", "আবেদন"), plotFacts()],
      ["evidence", t("Evidence trail", "প্রমাণের ইতিহাস"), facts([
        [t("Landowner confirmation", "জমির মালিকের নিশ্চিতকরণ"), status(state.tenancy)],
        [t("Boundary photo", "সীমানার ছবি"), status(taskStatus(state))],
        [t("Overlap check", "প্লটের মিল যাচাই"), t("No other sample claim for P-0456", "P-0456-এ অন্য কোনো নমুনা দাবি নেই")],
      ]) + banner(state.visit === "verified"
        ? t("The sample field report confirms cultivation at the marked edge.", "নমুনা মাঠ রিপোর্টে চিহ্নিত সীমানায় চাষ নিশ্চিত হয়েছে।")
        : t("The sample reading has 68% confidence at the boundary. Check the field report before deciding.", "সীমানায় নমুনা স্যাটেলাইট পাঠের আস্থার মাত্রা ৬৮%। সিদ্ধান্তের আগে মাঠের রিপোর্ট দেখুন।"),
      state.visit === "verified" ? "ok" : "attention")
        + actions(next("officer/evidence", "Open full plot evidence", "সম্পূর্ণ প্লট প্রমাণ খুলুন"))],
      ["schedule", t("Repayment", "পরিশোধ"), table(t("Sample repayment", "নমুনা পরিশোধ"), [t("Date", "তারিখ"), t("Instalment", "কিস্তি")], [
        { cells: [local(repaymentDates[0]), local(scenario.first)] }, { cells: [local(repaymentDates[1]), local(scenario.second)] },
      ]) + facts([[t("Harvest scenario", "ফলনের দৃশ্যপট"), local(scenario.name)]])],
    ]) + actions(next("supervisor/decision", "Open credit decision", "ঋণ সিদ্ধান্ত খুলুন")), "case-file");
  },
};
