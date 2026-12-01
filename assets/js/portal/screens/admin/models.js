import { actions, banner, bars, card, facts, grid, next, p, status, t, table, title } from "../../ui.js";

export default {
  route: "admin/models",
  name: title("AI model monitoring", "AI মডেল পর্যবেক্ষণ"),
  render() {
    return banner(t("AI monitoring example · all sample measurements and version names are illustrative.", "AI পর্যবেক্ষণের উদাহরণ · সব মাপ ও সংস্করণের নাম নমুনা।"), "neutral")
      + grid(card(t("Evidence model cards", "প্রমাণ মডেল কার্ড"),
        table(t("Illustrative model status", "উদাহরণ মডেল অবস্থা"), [t("Purpose", "উদ্দেশ্য"), t("Example version", "উদাহরণ সংস্করণ"), t("Review", "পর্যালোচনা")], [
          { cells: [t("Boro/Aman season detection", "বোরো ও আমন মৌসুম শনাক্তকরণ"), "demo-0.1", status("attention")] },
          { cells: [t("Flood evidence flag", "বন্যা প্রমাণের সংকেত"), "demo-0.1", status("normal")] },
        ]) + facts([[t("Example review set", "পর্যালোচনার উদাহরণ"), t("Habiganj plots", "হবিগঞ্জের প্লট")],
          [t("Flagged sample", "চিহ্নিত নমুনা"), "P-0456"]])
        + p("Check mixed boundary cases against field reports before treating a satellite reading as confirmed.", "স্যাটেলাইট পাঠ নিশ্চিত ধরে নেওয়ার আগে মিশ্র সীমানার ঘটনা মাঠ রিপোর্টের সঙ্গে মিলিয়ে দেখুন।")
        + actions(next("officer/evidence", "View sample evidence", "নমুনা প্রমাণ দেখুন"))),
      card(t("Sample coverage by plot size", "প্লটের আয়তন অনুযায়ী নমুনা কভারেজ"),
        bars(t("Example coverage values", "উদাহরণ কভারেজ মান"), [
          [t("Under 0.25 ha", "০.২৫ হেক্টরের কম"), 62, "62%"], [t("0.25–0.5 ha", "০.২৫–০.৫ হেক্টর"), 78, "78%"], [t("Over 0.5 ha", "০.৫ হেক্টরের বেশি"), 89, "89%"],
        ], t("Scale 0–100% of sample plots with usable evidence", "স্কেল ব্যবহারযোগ্য প্রমাণসহ নমুনা প্লটের ০–১০০%"))
        + p("Smaller plots are the first review group in this example.", "এই উদাহরণে ছোট প্লট প্রথমে পর্যালোচনা করা হয়।")));
  },
};
