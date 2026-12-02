import { person, photoTask, replay, seasons, taskStatus } from "../../data.js";
import { actions, banner, bars, button, card, facts, figure, grid, link, local, p, panelTabs, plotFacts, select, status, t, table, title } from "../../ui.js";

const readings = [
  { date: ["18 Mar 2024", "১৮ মার্চ ২০২৪"], map: "growth", ndvi: "0.78", radar: "−12.2 dB" },
  { date: ["17 Mar 2025", "১৭ মার্চ ২০২৫"], map: "growth", ndvi: "0.76", radar: "−12.3 dB" },
  ...replay,
  { date: ["20 Oct 2026", "২০ অক্টোবর ২০২৬"], map: "harvest", ndvi: "0.58", radar: "−14.2 dB" },
];

function readingView(frame) {
  return figure(frame.map, local(frame.date) + " · " +
    t("Yellow outline marks sample plot P-0456", "হলুদ সীমানা নমুনা প্লট P-0456 দেখায়"))
    + facts([[t("Greenness (NDVI)", "সবুজত্ব (NDVI)"), frame.ndvi],
      [t("Radar backscatter (VH)", "রাডার ব্যাকস্ক্যাটার (VH)"), frame.radar]]);
}

function evidenceCases(state) {
  const stage = taskStatus(state);
  const boundaryActions = actions(
    state.evidence
      ? link("officer/tasks", t("View evidence task", "প্রমাণের কাজ দেখুন"), stage === "verified" ? "button button--secondary" : "button")
      : button(t("Request geotagged photo", "অবস্থানসহ ছবি চান"), "dialog", "request"),
    link("officer/repayment", t("Review repayment scenarios", "কিস্তির দৃশ্যপট দেখুন"), stage === "verified" ? "button" : "button button--secondary"),
  );
  const boundary = banner(t("P-0456 · Illustrative AI confidence before field verification: 68%.", "P-0456 · মাঠ যাচাইয়ের আগে AI-এর নমুনা আস্থার মাত্রা ৬৮%।"), stage === "verified" ? "neutral" : "attention")
    + facts([
      [t("Observed", "যা দেখা গেছে"), t("Boro and Aman crop patterns", "বোরো ও আমন চাষের ধারা")],
      [t("Uncertain", "যা অনিশ্চিত"), t("The field edge mixes signals from the next parcel", "পাশের জমির সংকেত সীমানায় মিশেছে")],
      [t("Landowner response", "জমির মালিকের উত্তর"), status(state.tenancy)],
      [t("Field evidence", "মাঠের প্রমাণ"), stage === "available" ? t("Boundary photo missing", "সীমানার ছবি পাওয়া যায়নি") : status(stage)],
      [t("Sample claim check", "নমুনা দাবি যাচাই"), t("No second claim shown", "দ্বিতীয় কোনো দাবি দেখা যায়নি")],
      [t("Check before planting", "রোপণের আগে যাচাই"), local(photoTask.due)],
    ])
    + (stage === "verified"
      ? p("The sample report confirmed cultivation at the marked edge. Review it alongside the satellite observations.", "নমুনা রিপোর্টে চিহ্নিত সীমানায় চাষ নিশ্চিত হয়েছে। স্যাটেলাইট তথ্যের সঙ্গে রিপোর্টটি দেখুন।")
      : stage === "followup"
        ? p("The report did not resolve the boundary question. Review the follow-up task before deciding if a visit is needed.", "রিপোর্টে সীমানা নিয়ে প্রশ্ন রয়ে গেছে। পরিদর্শন দরকার কি না ঠিক করার আগে আবার যাচাইয়ের কাজটি দেখুন।")
        : stage === "requested"
          ? p(`The boundary photo is assigned to ${local(photoTask.assignee)} in task ${person.task}.`,
            `সীমানার ছবির দায়িত্ব ${local(photoTask.assignee)}-কে দেওয়া হয়েছে। কাজের নম্বর ${person.task}।`)
          : p("Request one geotagged boundary photo first. It can distinguish the two fields before arranging a visit.", "আগে সীমানার একটি অবস্থানসহ ছবি চান। পরিদর্শন ঠিক করার আগেই সেই ছবি দিয়ে দুই মাঠ আলাদা করা যেতে পারে।"))
    + boundaryActions
    + `<details><summary>${t("Plot and tenancy details", "প্লট ও বর্গার তথ্য")}</summary>${plotFacts()}</details>`;
  const clear = banner(t("P-0471 · Mariam Akter · Comparison case", "P-0471 · মরিয়ম আক্তার · তুলনার নমুনা"), "ok")
    + facts([
      [t("Observed", "যা দেখা গেছে"), t("Both crop seasons agree across the sample observations", "নমুনা পর্যবেক্ষণে দুই মৌসুমের তথ্য মিলেছে")],
      [t("Supporting record", "সহায়ক নথি"), t("Tenancy receipt EV-012 received", "বর্গার রসিদ EV-012 পাওয়া গেছে")],
    ])
    + p("Review the existing evidence. This example has no unresolved field question that calls for a visit.", "বিদ্যমান প্রমাণ দেখুন। এই উদাহরণে পরিদর্শনের মতো কোনো প্রশ্ন বাকি নেই।");
  const overlap = banner(t("P-0492 · Jalal Uddin · Comparison case", "P-0492 · জালাল উদ্দিন · তুলনার নমুনা"), "attention")
    + facts([
      [t("Flagged", "যা চিহ্নিত হয়েছে"), t("Another sample application overlaps the plot this season", "এই মৌসুমের আরেকটি নমুনা আবেদনে প্লটের কিছু অংশ মিলে গেছে")],
      [t("Missing", "যে তথ্য নেই"), t("Which crop share each claim covers", "প্রতিটি দাবিতে ফসলের কোন অংশ আছে")],
    ])
    + p("Compare the claims and ask the landowner which shares apply. Joint cultivation can explain an overlap. Arrange a visit if the records and reply leave the question open.", "দাবিগুলো মিলিয়ে জমির মালিককে ফসলের ভাগ সম্পর্কে জিজ্ঞেস করুন। যৌথ চাষেও প্লট মিলে যেতে পারে। নথি ও উত্তরে প্রশ্নের সমাধান না হলে পরিদর্শন ঠিক করুন।");

  return panelTabs([
    ["case-boundary", t("Boundary unclear", "সীমানা অস্পষ্ট"), boundary],
    ["case-clear", t("Clear readings", "পর্যবেক্ষণে মিল"), clear],
    ["case-overlap", t("Claim overlap", "প্লটের দাবিতে মিল"), overlap],
  ]);
}

export default {
  route: "officer/evidence",
  name: title("Plot evidence", "প্লটের প্রমাণ"),
  heading: title("Plot P-0456, Kagapasha mauza", "প্লট P-0456, কাগাপাশা মৌজা"),
  render({ state, readingIndex }) {
    const selection = readingIndex ?? readings.length - 1;
    const chart = card(t("Three years from Sentinel-1 and Sentinel-2", "Sentinel-1 ও Sentinel-2 থেকে তিন বছরের প্রমাণ"),
      button(t("Compare verification cases", "যাচাইয়ের নমুনা তুলনা করুন"), "review-evidence-cases", "", "button--outline evidence-jump")
      + `<div data-plot-reading>${select(t("Observation date", "পর্যবেক্ষণের তারিখ"), "reading",
        readings.map((item, index) => [String(index), local(item.date)]), String(selection))}
        <div data-reading-frame>${readingView(readings[selection])}</div></div>`
        + bars(t("Greenness during the flood", "বন্যার সময় সবুজত্ব"), replay.map((reading, index) =>
          [local(reading.date), [62, 6, 16][index], reading.ndvi]), t("NDVI scale 0–1", "NDVI স্কেল ০–১"))
        + `<p class="signal-note">${t("NDVI measures greenness. Radar backscatter is the strength of the returning signal in dB. Read the two together when reviewing a flood.", "NDVI গাছপালার সবুজত্ব দেখায়। রাডারের ফিরে আসা সংকেতের শক্তি dB-তে দেখানো হয়। বন্যা বুঝতে দুটো মান একসঙ্গে দেখুন।")}</p>`
        + actions(link("portfolio/floods", t("Explore flood replay", "বন্যার সময়রেখা দেখুন"), "button button--outline")), "evidence-visual on-dark");
    const history = card(t("Seasons farmed", "চাষের মৌসুম"), table(t("Sample crop seasons", "নমুনা ফসলের মৌসুম"),
      [t("Year", "বছর"), t("Boro peak NDVI", "বোরোর সর্বোচ্চ NDVI"), t("Aman peak NDVI", "আমনের সর্বোচ্চ NDVI"), t("Sample radar VH", "নমুনা রাডার VH"), t("Reading", "পাঠ")],
      seasons.map((season) => ({ cells: [season.label, season.boro, season.aman, season.radar, local(season.result)] })))
      + p("The 2026 Boro greenness peak precedes the April flood. The radar column shows example readings on separate observation dates.", "২০২৬ সালে বোরোর সবুজত্ব এপ্রিলের বন্যার আগেই সর্বোচ্চ ছিল। রাডার কলামে আলাদা পর্যবেক্ষণের তারিখের নমুনা দেখানো হয়েছে।"));
    const task = card(t("Adaptive evidence selection", "প্রমাণ অনুযায়ী পরের যাচাই"),
      p("Compare three sample cases. The next check depends on which question remains open.", "তিনটি নমুনা তুলনা করুন। কোন প্রশ্নের উত্তর বাকি, তার ওপর পরের যাচাই নির্ভর করে।")
      + evidenceCases(state));
    return grid(chart, `<div id="evidence-cases" tabindex="-1">${task}</div>`, true)
      + history + banner(t(`Fixed sample readings for ${person.application}.`, `${person.application}-এর নির্ধারিত নমুনা পাঠ।`), "neutral");
  },
  updateReading(root, index) {
    root.querySelector("[data-reading-frame]").innerHTML = readingView(readings[index]);
  },
};
