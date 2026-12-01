import { person, repaymentDates, scenarios } from "../../data.js";
import { actions, banner, card, facts, grid, local, next, p, select, stat, stats, t, table, title } from "../../ui.js";

export default {
  route: "officer/repayment",
  name: title("Repayment scenarios", "পরিশোধের দৃশ্যপট"),
  render({ state }) {
    const chosen = scenarios[state.scenario];
    return banner(t("Illustrative financial results · fixed scenarios for a Tk 20,000 sample application.", "উদাহরণ আর্থিক ফল · ৳২০,০০০ নমুনা আবেদনের জন্য নির্ধারিত দৃশ্যপট।"))
      + grid(card(t("Tenant share after costs", "খরচের পর বর্গাচাষির অংশ"),
        `<div data-setting="scenario">${select(t("Choose a sample harvest", "নমুনা ফলন বাছুন"), "scenario",
          Object.entries(scenarios).map(([id, scene]) => [id, local(scene.name)]), state.scenario)}</div>`
        + stats(stat(t("Harvest share", "ফসলের অংশ"), local(chosen.revenue)),
          stat(t("Costs", "খরচ"), local(chosen.costs)), stat(t("After costs", "খরচের পর"), local(chosen.net), "ok"))
        + facts([[t("Arrangement", "ব্যবস্থা"), local(person.share)], [t("Loan example", "উদাহরণ ঋণ"), local(person.amount)]])),
      card(t("Suggested sample plan", "প্রস্তাবিত নমুনা পরিকল্পনা"),
        table(t("Sample instalments", "নমুনা কিস্তি"), [t("After harvest", "ফসল কাটার পর"), t("Instalment", "কিস্তি")], [
          { cells: [local(repaymentDates[0]), local(chosen.first)] }, { cells: [local(repaymentDates[1]), local(chosen.second)] },
        ]) + `<p lang="bn">${chosen.message[1]}</p>`
        + p("Review the fixed schedule alongside the plot evidence before recording a demo decision.", "ডেমো সিদ্ধান্ত নথিভুক্ত করার আগে প্লটের প্রমাণসহ নির্ধারিত কিস্তি দেখুন।")
        + actions(next("supervisor/detail", "Continue to supervisor review", "সুপারভাইজারের পর্যালোচনায় যান"))));
  },
};
