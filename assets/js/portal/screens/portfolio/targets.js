import { bars, card, grid, p, panelTabs, stat, stats, t, table, title } from "../../ui.js";

export default {
  route: "portfolio/targets",
  name: title("Lending targets", "কৃষিঋণ লক্ষ্যমাত্রা"),
  render() {
    const headings = [t("District", "জেলা"), t("Illustrative target", "উদাহরণ লক্ষ্য"), t("Disbursed", "বিতরণ"), t("Progress", "অগ্রগতি")];
    return stats(stat(t("Branch target example", "শাখার লক্ষ্য উদাহরণ"), t("Tk 90 lakh", "৳৯০ লাখ")),
      stat(t("Sample disbursement", "নমুনা বিতরণ"), t("Tk 54 lakh", "৳৫৪ লাখ"), "ok"))
      + grid(card(t("Agricultural lending progress", "কৃষিঋণের অগ্রগতি"), panelTabs([
        ["district", t("By district", "জেলাভিত্তিক"), table(t("Fixed district targets", "নির্ধারিত জেলা লক্ষ্য"), headings, [
          { cells: [t("Habiganj", "হবিগঞ্জ"), t("Tk 40 lakh", "৳৪০ লাখ"), t("Tk 27 lakh", "৳২৭ লাখ"), "67.5%"] },
          { cells: [t("Sunamganj", "সুনামগঞ্জ"), t("Tk 30 lakh", "৳৩০ লাখ"), t("Tk 16 lakh", "৳১৬ লাখ"), "53.3%"] },
          { cells: [t("Kishoreganj", "কিশোরগঞ্জ"), t("Tk 20 lakh", "৳২০ লাখ"), t("Tk 11 lakh", "৳১১ লাখ"), "55%"] },
        ])],
        ["quarter", t("By quarter", "ত্রৈমাসিক"), bars(t("Illustrative disbursement as share of target", "লক্ষ্যের তুলনায় উদাহরণ বিতরণ"), [
          [t("Q1", "প্রথম"), 21, "21%"], [t("Q2", "দ্বিতীয়"), 42, "42%"], [t("Q3", "তৃতীয়"), 60, "60%"],
        ])],
      ])), card(t("Planning context", "পরিকল্পনার বিষয়"),
        p("Use the sample progress view to spot a district that may need help reaching tenant farmers.", "বর্গাচাষিদের কাছে পৌঁছাতে কোন জেলার সহায়তা প্রয়োজন তা নমুনা অগ্রগতিতে দেখুন।")
        + p("Targets and disbursements are illustrative branch planning amounts.", "লক্ষ্য ও বিতরণ শাখা পরিকল্পনার উদাহরণ পরিমাণ।")));
  },
};
