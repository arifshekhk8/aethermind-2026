import { person, replay, seasons } from "../../data.js";
import { actions, banner, bars, button, card, figure, grid, local, next, p, plotFacts, status, t, table, title } from "../../ui.js";

export default {
  route: "officer/evidence",
  name: title("Plot evidence", "প্লটের প্রমাণ"),
  heading: title("Plot P-0456, Kagapasha mauza", "প্লট P-0456, কাগাপাশা মৌজা"),
  render({ state }) {
    const chart = card(t("Three years from Sentinel-1 and Sentinel-2", "Sentinel-1 ও Sentinel-2 থেকে তিন বছরের প্রমাণ"),
      figure("growth", t("Sample optical and radar evidence for the selected field", "নির্বাচিত মাঠের নমুনা অপটিক্যাল ও রাডার প্রমাণ"))
        + bars(t("2026 NDVI samples", "২০২৬ সালের NDVI নমুনা"), replay.map((reading, index) =>
          [local(reading.date), [69, 7, 18][index], reading.ndvi]))
        + actions(next("portfolio/floods", "Explore flood replay", "বন্যার সময়রেখা দেখুন")));
    const history = card(t("Seasons farmed", "চাষের মৌসুম"), table(t("Sample crop seasons", "নমুনা ফসলের মৌসুম"),
      [t("Year", "বছর"), t("Boro NDVI", "বোরো NDVI"), t("Aman NDVI", "আমন NDVI"), t("Radar VH", "রাডার VH"), t("Reading", "পাঠ")],
      seasons.map((season) => ({ cells: [season.label, season.boro, season.aman, season.radar, local(season.result)] })))
      + p("The sample April 2026 flood lowered both greenness and radar backscatter. The mixed boundary leaves a gap in the evidence.", "২০২৬ সালের এপ্রিলের নমুনা বন্যায় সবুজত্ব ও রাডার ব্যাকস্ক্যাটার কমেছে। মিশ্র সীমানায় প্রমাণের ঘাটতি রয়েছে।"));
    const task = card(t("Next step: one geotagged photo", "পরের ধাপ: অবস্থানসহ একটি ছবি"),
      banner(t("Illustrative AI output · 68% confidence before field verification.", "উদাহরণ AI ফল · মাঠ যাচাইয়ের আগে ৬৮% আস্থা।"))
      + p("A photo from the plot boundary would help distinguish new rice growth from the adjacent field.", "প্লটের সীমানার একটি ছবি পাশের মাঠ থেকে নতুন ধানের চারা আলাদা করতে সহায়তা করবে।")
      + plotFacts() + status(state.tenancy)
      + actions(state.evidence
        ? next("officer/tasks", "View evidence task", "প্রমাণের কাজ দেখুন")
        : button(t("Request geotagged photo", "অবস্থানসহ ছবি চান"), "dialog", "request"),
      next("officer/repayment", "Review repayment scenarios", "পরিশোধের দৃশ্যপট দেখুন")));
    return grid(chart, task) + history + banner(t(`Illustrative readings for ${person.application}. Values are fixed sample data.`, `${person.application}-এর উদাহরণ পাঠ। সব মান নির্ধারিত নমুনা।`));
  },
};
