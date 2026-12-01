import { person, repaymentDates, scenarios } from "../../data.js";
import { actions, banner, card, facts, local, next, p, panelTabs, status, t, table, title } from "../../ui.js";

export default {
  route: "farmer/status",
  name: title("Status, payments and alerts", "আবেদন, কিস্তি ও সতর্কতা"),
  render({ state }) {
    const plan = scenarios[state.scenario];
    return banner(t("Sample farmer SMS link · no phone number or account is needed to explore it.", "কৃষকের নমুনা SMS লিংক · দেখতে ফোন নম্বর বা অ্যাকাউন্ট লাগবে না।"))
      + card(local(person.name) + " · " + person.application, panelTabs([
        ["status", t("Application status", "আবেদনের অবস্থা"), facts([
          [t("Season", "মৌসুম"), local(person.season)],
          [t("Requested", "চাওয়া ঋণ"), local(person.amount)],
          [t("Application", "আবেদন"), status(state.application ? "saved" : "pending")],
          [t("Tenancy", "বর্গা"), status(state.tenancy)],
          [t("Credit review", "ঋণ পর্যালোচনা"), status(state.decision)],
        ]) + p("The branch can use the application reference to answer questions.", "শাখায় আবেদনের নম্বর দিয়ে তথ্য জানতে পারবেন।")],
        ["repayment", t("Repayment", "কিস্তি"), p("Illustrative dates and instalments after harvest.", "ফসল কাটার পর উদাহরণ তারিখ ও কিস্তি।")
          + table(t("Sample farmer instalments", "কৃষকের নমুনা কিস্তি"), [t("Due date", "তারিখ"), t("Sample amount", "নমুনা পরিমাণ")], [
            { cells: [local(repaymentDates[0]), local(plan.first)] }, { cells: [local(repaymentDates[1]), local(plan.second)] },
          ])],
        ["alerts", t("Alerts", "সতর্কতা"), banner(t("Replay · 24 Apr 2026: heavy flooding near the Baniachong sample plot.", "পুনর্দর্শন · ২৪ এপ্রিল ২০২৬: বানিয়াচংয়ের নমুনা প্লটের কাছে বন্যা।"), "water")
          + p("A lender could contact the farmer to discuss rescheduling if a flood affects the harvest.", "বন্যায় ফসলের ক্ষতি হলে ঋণদাতা কিস্তির সময় বদলাতে কৃষকের সঙ্গে কথা বলতে পারেন।")],
      ])) + actions(next("landowner/confirm", "Open the landowner SMS demo", "জমির মালিকের SMS ডেমো খুলুন"));
  },
};
