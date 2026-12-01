import { person, repaymentDates, scenarios } from "../../data.js";
import { actions, banner, card, facts, local, next, panelTabs, plotFacts, status, t, table, title } from "../../ui.js";

export default {
  route: "supervisor/detail",
  name: title("Application details", "আবেদনের বিবরণ"),
  render({ state }) {
    const scenario = scenarios[state.scenario];
    return card(`${local(person.name)} · ${person.application}`, panelTabs([
      ["application", t("Application", "আবেদন"), plotFacts() + facts([[t("Requested", "চাওয়া ঋণ"), local(person.amount)], [t("Period", "সময়"), local(person.season)]])],
      ["evidence", t("Evidence trail", "প্রমাণের ইতিহাস"), facts([
        [t("Landowner confirmation", "জমির মালিকের নিশ্চিতকরণ"), status(state.tenancy)],
        [t("Photo request", "ছবির অনুরোধ"), status(state.evidence ? "requested" : "available")],
        [t("Field report", "মাঠ রিপোর্ট"), status(state.visit)],
      ]) + banner(t("Illustrative AI reading · boundary uncertainty is flagged for field review.", "উদাহরণ AI ফল · সীমানার অনিশ্চয়তা মাঠ যাচাইয়ের জন্য চিহ্নিত।"))
        + actions(next("officer/evidence", "Open full plot evidence", "সম্পূর্ণ প্লট প্রমাণ খুলুন"))],
      ["schedule", t("Repayment", "পরিশোধ"), table(t("Sample repayment", "নমুনা পরিশোধ"), [t("Date", "তারিখ"), t("Instalment", "কিস্তি")], [
        { cells: [local(repaymentDates[0]), local(scenario.first)] }, { cells: [local(repaymentDates[1]), local(scenario.second)] },
      ]) + banner(t("Fixed illustrative amounts for supervisor review.", "সুপারভাইজারের পর্যালোচনার জন্য নির্ধারিত উদাহরণ পরিমাণ।"))],
    ]) + actions(next("supervisor/decision", "Open credit decision", "ঋণ সিদ্ধান্ত খুলুন")));
  },
};
