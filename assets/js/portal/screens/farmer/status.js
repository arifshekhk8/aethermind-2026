import { person, repaymentDates, scenarios } from "../../data.js";
import { actions, banner, card, facts, local, next, p, panelTabs, status, t, table, title } from "../../ui.js";

export default {
  route: "farmer/status",
  name: title("Status, payments and alerts", "আবেদন, কিস্তি ও সতর্কতা"),
  render({ state }) {
    const plan = scenarios[state.scenario];
    const step = state.decision === "approved"
      ? t("See the sample dates in Repayment.", "কিস্তি অংশে নমুনা তারিখ দেখুন।")
      : state.decision === "rejected"
        ? t("Ask the branch about the recorded decision.", "সিদ্ধান্ত সম্পর্কে জানতে শাখায় কথা বলুন।")
        : state.application
          ? t("The branch will review your application and let you know what comes next.", "শাখা আপনার আবেদন দেখে পরের ধাপ জানাবে।")
          : t("Take your application reference to the branch to start the sample application.", "নমুনা আবেদন শুরু করতে আবেদনের নম্বর নিয়ে শাখায় যান।");
    return card(local(person.name) + " · " + person.application, panelTabs([
        ["status", t("Application status", "আবেদনের অবস্থা"), facts([
          [t("Credit review", "ঋণের সিদ্ধান্ত"), status(state.decision)],
          [t("Application", "আবেদন"), status(state.application ? "saved" : "pending")],
          [t("Requested", "চাওয়া ঋণ"), local(person.amount)],
          [t("Season", "মৌসুম"), local(person.season)],
          [t("Tenancy", "বর্গা"), status(state.tenancy)],
        ]) + banner(step, "neutral")],
        ["repayment", t("Repayment", "কিস্তি"), p("Illustrative dates and instalments after harvest.", "ফসল কাটার পর উদাহরণ তারিখ ও কিস্তি।")
          + table(t("Sample farmer instalments", "কৃষকের নমুনা কিস্তি"), [t("Due date", "তারিখ"), t("Sample amount", "নমুনা পরিমাণ")], [
            { cells: [local(repaymentDates[0]), local(plan.first)] }, { cells: [local(repaymentDates[1]), local(plan.second)] },
          ])],
        ["alerts", t("Alerts", "সতর্কতা"), banner(t("Replay · 24 Apr 2026: heavy flooding near the Baniachong sample plot.", "পুনর্দর্শন · ২৪ এপ্রিল ২০২৬: বানিয়াচংয়ের নমুনা প্লটের কাছে বন্যা।"), "water")
          + p("A lender could contact the farmer to discuss rescheduling if a flood affects the harvest.", "বন্যায় ফসলের ক্ষতি হলে ঋণদাতা কিস্তির সময় বদলাতে কৃষকের সঙ্গে কথা বলতে পারেন।")],
      ])) + actions(state.application ? "" : next("officer/application", "Continue to sample branch intake", "শাখায় নমুনা আবেদন শুরু করুন"),
        next("landowner/confirm", "Open the landowner SMS demo", "জমির মালিকের SMS ডেমো খুলুন"));
  },
};
