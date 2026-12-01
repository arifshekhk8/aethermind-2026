import { actions, bars, card, grid, next, p, panelTabs, stat, stats, t, title } from "../../ui.js";

export default {
  route: "portfolio/analytics",
  name: title("Portfolio analytics", "ঋণ পোর্টফোলিও বিশ্লেষণ"),
  render() {
    return stats(stat(t("Active sample loans", "চলমান নমুনা ঋণ"), "296"),
      stat(t("Tenant farmer examples", "বর্গাচাষির উদাহরণ"), "118", "ok"),
      stat(t("Sample follow-ups", "নমুনা ফলোআপ"), "14", "attention"))
      + grid(card(t("Lending mix", "ঋণের ধরন"), panelTabs([
        ["season", t("Crop season", "ফসলের মৌসুম"), bars(t("Sample loans by season", "মৌসুম অনুযায়ী নমুনা ঋণ"), [
          [t("Boro", "বোরো"), 63, "186"], [t("Aman", "আমন"), 29, "86"], [t("Other", "অন্যান্য"), 8, "24"],
        ], t("Bar length shows share of 296 sample loans", "বারের দৈর্ঘ্য ২৯৬টি নমুনা ঋণের অংশ দেখায়"))],
        ["verify", t("Evidence use", "প্রমাণের ব্যবহার"), bars(t("Sample evidence pathways", "নমুনা প্রমাণের পথ"), [
          [t("Satellite review", "স্যাটেলাইট পর্যালোচনা"), 66, "196"], [t("Photo follow-up", "ছবি ফলোআপ"), 25, "74"],
          [t("Field visit", "মাঠ পরিদর্শন"), 9, "26"],
        ], t("Bar length shows share of 296 sample loans", "বারের দৈর্ঘ্য ২৯৬টি নমুনা ঋণের অংশ দেখায়"))],
      ])), card(t("Review notes", "পর্যালোচনা নোট"),
        p("The evidence-use view shows the sample workload that reached a photo check or field visit. Use it alongside lending targets when discussing branch capacity.", "প্রমাণের ব্যবহার অংশে কত নমুনা ঋণে ছবি বা মাঠ পরিদর্শন লাগল তা দেখায়। শাখার কাজের চাপ বুঝতে লক্ষ্যমাত্রার সঙ্গে এটি দেখুন।")
        + actions(next("portfolio/targets", "Review lending targets", "ঋণের লক্ষ্যমাত্রা দেখুন"), next("portfolio/floods", "Review flood alerts", "বন্যা সতর্কতা দেখুন"))), true);
  },
};
