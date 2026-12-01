import { person, photoTask, replay, seasons, taskStatus } from "../../data.js";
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
        + bars(t("Greenness during the flood", "বন্যার সময় সবুজত্ব"), replay.map((reading, index) =>
          [local(reading.date), [62, 6, 16][index], reading.ndvi]), t("NDVI scale 0–1", "NDVI স্কেল ০–১"))
        + actions(next("portfolio/floods", "Explore flood replay", "বন্যার সময়রেখা দেখুন")), "evidence-visual on-dark");
    const history = card(t("Seasons farmed", "চাষের মৌসুম"), table(t("Sample crop seasons", "নমুনা ফসলের মৌসুম"),
      [t("Year", "বছর"), t("Boro peak NDVI", "বোরোর সর্বোচ্চ NDVI"), t("Aman peak NDVI", "আমনের সর্বোচ্চ NDVI"), t("Sample radar VH", "নমুনা রাডার VH"), t("Reading", "পাঠ")],
      seasons.map((season) => ({ cells: [season.label, season.boro, season.aman, season.radar, local(season.result)] })))
      + p("The 2026 Boro greenness peak precedes the April flood. The radar column shows example readings on separate observation dates.", "২০২৬ সালে বোরোর সবুজত্ব এপ্রিলের বন্যার আগেই সর্বোচ্চ ছিল। রাডার কলামে আলাদা পর্যবেক্ষণের তারিখের নমুনা দেখানো হয়েছে।"));
    const stage = taskStatus(state);
    const task = card(t("Evidence and next action", "প্রমাণ ও পরের কাজ"),
      banner(t("Illustrative AI output · 68% confidence before field verification.", "উদাহরণ AI ফল · মাঠ যাচাইয়ের আগে ৬৮% আস্থা।"), "neutral")
      + facts([
        [t("Observed", "যা দেখা গেছে"), t("Boro and Aman crop patterns", "বোরো ও আমন চাষের ধারা")],
        [t("Uncertain", "যা অনিশ্চিত"), t("The field edge overlaps signals from the next parcel", "পাশের জমির সংকেত সীমানায় মিশে গেছে")],
        [t("Tenancy response", "বর্গার উত্তর"), status(state.tenancy)],
        [t("Field evidence", "মাঠের প্রমাণ"), status(stage)],
        [t("Sample claim check", "নমুনা দাবি যাচাই"), t("No other sample claim for P-0456", "P-0456-এ অন্য কোনো নমুনা দাবি নেই")],
        [t("Planting window", "রোপণের সময়"), local(photoTask.due)],
      ])
      + (stage === "verified"
        ? p("The sample field report confirmed cultivation at the marked edge. Review the report alongside the satellite reading.", "নমুনা মাঠ রিপোর্টে চিহ্নিত সীমানায় চাষ নিশ্চিত হয়েছে। স্যাটেলাইট তথ্যের সঙ্গে রিপোর্টটি দেখুন।")
        : stage === "followup"
          ? p("The field report left a question about the boundary. Open the task to review a follow-up.", "মাঠ রিপোর্টে সীমানা নিয়ে প্রশ্ন রয়ে গেছে। পরের যাচাইয়ের জন্য কাজটি খুলুন।")
          : stage === "requested"
            ? p(`The boundary photo is assigned to ${local(photoTask.assignee)}. Check task ${person.task} for the result.`,
              `সীমানার ছবির দায়িত্ব ${local(photoTask.assignee)}-কে দেওয়া হয়েছে। ফলের জন্য ${person.task} দেখুন।`)
            : p("Start with one geotagged boundary photo. It can separate the two fields without scheduling a visit.", "সীমানার একটি অবস্থানসহ ছবি দিয়ে শুরু করুন। আলাদা পরিদর্শন ছাড়াই দুই মাঠ আলাদা করে দেখা যেতে পারে।"))
      + actions(state.evidence
        ? next("officer/tasks", "View evidence task", "প্রমাণের কাজ দেখুন")
        : button(t("Request geotagged photo", "অবস্থানসহ ছবি চান"), "dialog", "request"),
      next("officer/repayment", "Review repayment scenarios", "পরিশোধের দৃশ্যপট দেখুন"))
      + `<details><summary>${t("Plot and tenancy details", "প্লট ও বর্গার তথ্য")}</summary>${plotFacts()}</details>`);
    return grid(chart, task, true) + history + banner(t(`Fixed sample readings for ${person.application}.`, `${person.application}-এর নির্ধারিত নমুনা পাঠ।`), "neutral");
  },
  updateReading(root, index) {
    root.querySelector("[data-reading-frame]").innerHTML = readingView(readings[index]);
  },
};
