import { portfolioTotals } from "../../data.js";
import { actions, bars, card, facts, grid, local, next, numberText, p, panelTabs, t, title } from "../../ui.js";

export default {
  route: "portfolio/analytics",
  name: title("Portfolio analytics", "ঋণ পোর্টফোলিও বিশ্লেষণ"),
  render() {
    const totalLoans = numberText(portfolioTotals.loans);
    const scale = t(`Bars show each group’s share of ${totalLoans} sample loans. Labels show loan counts.`,
      `বারে ${totalLoans}টি নমুনা ঋণের মধ্যে প্রতিটি দলের অংশ দেখা যায়। পাশে ঋণের সংখ্যা দেওয়া আছে।`);
    return `<section class="card portal-card portfolio-financials" aria-label="${t("Sample portfolio summary", "নমুনা ঋণ পোর্টফোলিওর সারাংশ")}">
      <div class="portfolio-balance"><h2>${t("Sample outstanding balance", "নমুনা ঋণের বকেয়া")}</h2><strong>${local(portfolioTotals.outstanding)}</strong></div>
      ${facts([[t("Active sample loans", "চলমান নমুনা ঋণ"), portfolioTotals.loans],
        [t("Tenant farmer examples", "বর্গাচাষির উদাহরণ"), "118"],
        [t("Sample follow-ups", "নমুনা পুনরায় যাচাই"), "14"]])}
    </section>` + grid(card(t("Lending mix", "ঋণের ধরন"), panelTabs([
        ["season", t("Crop season", "ফসলের মৌসুম"), bars(t("Sample loans by season", "মৌসুম অনুযায়ী নমুনা ঋণ"), [
          [t("Boro", "বোরো"), 63, "186"], [t("Aman", "আমন"), 29, "86"], [t("Other", "অন্যান্য"), 8, "24"],
        ], scale, true)],
        ["verify", t("Evidence use", "প্রমাণের ব্যবহার"), bars(t("Sample evidence pathways", "নমুনা প্রমাণের পথ"), [
          [t("Satellite review", "স্যাটেলাইট পর্যালোচনা"), 66, "196"], [t("Photo follow-up", "ছবি ফলোআপ"), 25, "74"],
          [t("Field visit", "মাঠ পরিদর্শন"), 9, "26"],
        ], scale, true)],
      ])), card(t("Review notes", "পর্যালোচনা নোট"),
        p("Use Crop season to see when lending is concentrated. Use Evidence use to compare the workload for satellite review, photo checks and field visits.", "কোন মৌসুমে বেশি ঋণ হয়েছে তা ফসলের মৌসুম অংশে দেখুন। স্যাটেলাইট পর্যালোচনা, ছবি যাচাই ও মাঠ পরিদর্শনের কাজ তুলনা করতে প্রমাণের ব্যবহার অংশ দেখুন।")
        + actions(next("portfolio/targets", "Review lending targets", "ঋণের লক্ষ্যমাত্রা দেখুন"), next("portfolio/floods", "Review flood alerts", "বন্যা সতর্কতা দেখুন", true))), true);
  },
};
