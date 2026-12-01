import { portfolio } from "../../data.js";
import { actions, card, figure, grid, local, next, searchable, stat, stats, status, t, title } from "../../ui.js";

export default {
  route: "portfolio/overview",
  name: title("Portfolio overview", "ঋণ পোর্টফোলিও"),
  heading: title("Portfolio and floods", "ঋণ পোর্টফোলিও ও বন্যা"),
  render() {
    return stats(stat(t("Active sample loans", "চলমান নমুনা ঋণ"), "296"),
      stat(t("Sample outstanding", "নমুনা বকেয়া"), t("Tk 66.2 lakh", "৳৬৬.২ লাখ")),
      stat(t("Loans on flood-prone plots", "বন্যাপ্রবণ প্লটে ঋণ"), "33", "water"))
      + grid(card(t("Financed plots around Baniachong", "বানিয়াচংয়ের ঋণপ্রাপ্ত প্লট"),
        figure("flood", t("24 Apr 2026 · White: financed plots · Red: financed plots in floodwater", "২৪ এপ্রিল ২০২৬ · সাদা: ঋণপ্রাপ্ত প্লট · লাল: বন্যার পানিতে ঋণপ্রাপ্ত প্লট"), "portfolio")
        + actions(next("portfolio/floods", "Open historical replay", "ঐতিহাসিক সময়রেখা খুলুন"))),
      card(t("Haor districts in the portfolio", "ঋণ পোর্টফোলিওর হাওর জেলা"),
        searchable(t("Illustrative district outstanding", "জেলার উদাহরণ বকেয়া"),
          [t("District", "জেলা"), t("Loans", "ঋণ"), t("Outstanding", "বকেয়া"), t("Flood risk", "বন্যার ঝুঁকি")],
          portfolio.map((item) => ({ cells: [local(item.district), item.loans, local(item.balance), status(item.risk)] })))
          + actions(next("portfolio/exposure", "Review flood exposure", "বন্যা ঝুঁকির হিসাব দেখুন"))));
  },
};
