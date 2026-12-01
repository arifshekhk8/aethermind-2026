import { actions, banner, bars, card, facts, grid, next, p, status, t, table, title } from "../../ui.js";

export default {
  route: "admin/models",
  name: title("AI model monitoring", "AI মডেল পর্যবেক্ষণ"),
  render() {
    return banner(t("Simulated AI monitoring · fixed metrics and example model versions for the preliminary mockup.", "সিমুলেটেড AI পর্যবেক্ষণ · প্রাথমিক মকআপের নির্ধারিত মেট্রিক ও উদাহরণ মডেল সংস্করণ।"))
      + grid(card(t("Evidence model cards", "প্রমাণ মডেল কার্ড"),
        table(t("Illustrative model status", "উদাহরণ মডেল অবস্থা"), [t("Purpose", "উদ্দেশ্য"), t("Example version", "উদাহরণ সংস্করণ"), t("Review", "পর্যালোচনা")], [
          { cells: [t("Boro/Aman season detection", "বোরো ও আমন মৌসুম শনাক্তকরণ"), "demo-0.1", status("attention")] },
          { cells: [t("Flood evidence flag", "বন্যা প্রমাণের সংকেত"), "demo-0.1", status("normal")] },
        ]) + facts([[t("Example holdout", "উদাহরণ হোল্ডআউট"), t("Habiganj plots", "হবিগঞ্জের প্লট")],
          [t("Flagged sample", "চিহ্নিত নমুনা"), "P-0456"]]) + actions(next("officer/evidence", "View sample evidence", "নমুনা প্রমাণ দেখুন"))),
      card(t("Sample coverage by plot size", "প্লটের আয়তন অনুযায়ী নমুনা কভারেজ"),
        bars(t("Example coverage values", "উদাহরণ কভারেজ মান"), [
          [t("Under 0.25 ha", "০.২৫ হেক্টরের কম"), 62, "62%"], [t("0.25–0.5 ha", "০.২৫–০.৫ হেক্টর"), 78, "78%"], [t("Over 0.5 ha", "০.৫ হেক্টরের বেশি"), 89, "89%"],
        ]) + p("Sample review note: mixed boundaries and small fields would trigger extra evidence collection.", "নমুনা নোট: মিশ্র সীমানা ও ছোট মাঠে অতিরিক্ত প্রমাণ সংগ্রহের অনুরোধ আসতে পারে।")));
  },
};
