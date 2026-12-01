import { person, replay, seasons } from "../../data.js";
import { actions, banner, bars, button, card, facts, figure, grid, local, next, p, plotFacts, select, status, t, table, title } from "../../ui.js";

const readings = [
  { date: ["18 Mar 2024", "১৮ মার্চ ২০২৪"], map: "growth", ndvi: "0.78", radar: "−12.2 dB" },
  { date: ["17 Mar 2025", "১৭ মার্চ ২০২৫"], map: "growth", ndvi: "0.76", radar: "−12.3 dB" },
  ...replay,
  { date: ["20 Oct 2026", "২০ অক্টোবর ২০২৬"], map: "harvest", ndvi: "0.58", radar: "−14.2 dB" },
];

function readingView(frame) {
  return figure(frame.map, local(frame.date) + " · " +
    t("Sample satellite view for the selected date", "নির্বাচিত তারিখের নমুনা স্যাটেলাইট দৃশ্য"))
    + facts([[t("Greenness (NDVI)", "সবুজত্ব (NDVI)"), frame.ndvi],
      [t("Radar backscatter (VH)", "রাডার ব্যাকস্ক্যাটার (VH)"), frame.radar]]);
}

export default {
  route: "officer/evidence",
  name: title("Plot evidence", "প্লটের প্রমাণ"),
  heading: title("Plot P-0456, Kagapasha mauza", "প্লট P-0456, কাগাপাশা মৌজা"),
  render({ state, readingIndex }) {
    const selection = readingIndex ?? readings.length - 1;
    const chart = card(t("Three years from Sentinel-1 and Sentinel-2", "Sentinel-1 ও Sentinel-2 থেকে তিন বছরের প্রমাণ"),
      `<div data-plot-reading>${select(t("Observation date", "পর্যবেক্ষণের তারিখ"), "reading",
        readings.map((item, index) => [String(index), local(item.date)]), String(selection))}
        <div data-reading-frame>${readingView(readings[selection])}</div></div>`
        + bars(t("2026 NDVI samples", "২০২৬ সালের NDVI নমুনা"), replay.map((reading, index) =>
          [local(reading.date), [69, 7, 18][index], reading.ndvi]))
        + actions(next("portfolio/floods", "Explore flood replay", "বন্যার সময়রেখা দেখুন")), "evidence-visual on-dark");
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
  updateReading(root, index) {
    root.querySelector("[data-reading-frame]").innerHTML = readingView(readings[index]);
  },
};
