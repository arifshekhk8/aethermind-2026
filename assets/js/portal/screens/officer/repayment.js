import { person, repaymentDates, scenarios } from "../../data.js";
import { actions, banner, card, facts, grid, local, next, p, select, t, table, title } from "../../ui.js";

export default {
  route: "officer/repayment",
  name: title("Repayment scenarios", "পরিশোধের দৃশ্যপট"),
  render({ state }) {
    const chosen = scenarios[state.scenario];
    return grid(card(t("Tenant share after costs", "খরচের পর বর্গাচাষির অংশ"),
        p("Choose a harvest to review the instalments for the Tk 20,000 sample loan at 8% a year.", "বছরে ৮% সুদে ৳২০,০০০ নমুনা ঋণের কিস্তি দেখতে ফলনের ধরন বাছুন।")
        + `<div data-setting="scenario">${select(t("Choose a sample harvest", "নমুনা ফলন বাছুন"), "scenario",
          Object.entries(scenarios).map(([id, scene]) => [id, local(scene.name)]), state.scenario)}</div>`
        + facts([
          [t("Crop share", "ফসলের ভাগ"), local(person.share)], [t("Value of share", "ভাগের মূল্য"), local(chosen.revenue)],
          [t("Tenant costs", "বর্গাচাষির খরচ"), local(chosen.costs)], [t("After costs", "খরচ বাদে"), local(chosen.net)],
        ])),
      card(t("Instalments for this harvest", "এই ফলনের জন্য কিস্তি"),
        table(t("Sample instalments", "নমুনা কিস্তি"), [t("After harvest", "ফসল কাটার পর"), t("Instalment", "কিস্তি")], [
          { cells: [local(repaymentDates[0]), local(chosen.first)] }, { cells: [local(repaymentDates[1]), local(chosen.second)] },
        ]) + facts([[t("Interest at 8% a year", "বছরে ৮% সুদ"), local(chosen.interest)]])
        + p("Each instalment repays part of the Tk 20,000 plus interest on the balance still owed, counted from disbursement on 10 Dec 2026.", "প্রতিটি কিস্তিতে ৳২০,০০০-এর একটি অংশ এবং ১০ ডিসেম্বর ২০২৬ থেকে বাকি ঋণের সুদ থাকে।")
        + p(...chosen.message)
        + actions(next("supervisor/detail", "Continue to supervisor review", "সুপারভাইজারের পর্যালোচনায় যান")), "phone-summary"))
      + card(t("Compare all three harvest cases", "তিন ধরনের ফলন তুলনা করুন"), table(t("Fixed harvest cases", "নির্ধারিত ফলনের নমুনা"),
        [t("Harvest", "ফলন"), t("After costs", "খরচ বাদে"), t("After Boro", "বোরোর পরে"), t("After Aman", "আমনের পরে")],
        Object.entries(scenarios).map(([id, scene]) => ({
          current: id === state.scenario,
          cells: [local(scene.name), local(scene.net), local(scene.first), local(scene.second)],
        }))));
  },
};
