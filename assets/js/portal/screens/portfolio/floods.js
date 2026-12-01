import { replay } from "../../data.js";
import { actions, banner, card, facts, figure, grid, local, next, stat, stats, t, title } from "../../ui.js";

const mapView = (frame) => figure(frame.map, local(frame.date) + " · " + local(frame.phase), "portfolio");
const exposureView = (frame) =>
  stats(stat(t("Affected loans", "প্রভাবিত ঋণ"), frame.loans, "water"),
    stat(t("Sample outstanding", "নমুনা বকেয়া"), local(frame.balance)))
  + facts([[t("Sample greenness", "নমুনা সবুজত্ব"), frame.ndvi],
    [t("Sample radar", "নমুনা রাডার"), frame.radar]]);

export default {
  route: "portfolio/floods",
  name: title("Flood alerts and replay", "বন্যা সতর্কতা ও সময়রেখা"),
  render({ replayIndex }) {
    const frame = replay[replayIndex];
    return grid(card(t("April 2026 flash flood", "এপ্রিল ২০২৬-এর আকস্মিক বন্যা"),
      `<div data-replay-frame>${mapView(frame)}</div>`
      + `<label class="replay-control"><strong>${t("Replay date", "সময়রেখার তারিখ")}</strong><input type="range" min="0" max="2" step="1" value="${replayIndex}" data-replay aria-valuetext="${local(frame.date)}"><span class="replay-ticks" aria-hidden="true">${replay.map((item) => `<span>${local(item.date)}</span>`).join("")}</span></label>`),
    card(t("Exposure on this date", "এই তারিখে বন্যার প্রভাব"),
      `<div data-replay-summary>${exposureView(frame)}</div>`
      + banner(t("Historical replay using three fixed illustrative states.", "তিনটি নির্ধারিত উদাহরণ অবস্থা দিয়ে ঐতিহাসিক সময়রেখা।"), "water")
      + actions(next("portfolio/exposure", "Open peak exposure details", "সর্বোচ্চ প্রভাবের বিবরণ খুলুন"))));
  },
  updateReplay(root, index) {
    const frame = replay[index];
    root.querySelector("[data-replay-frame]").innerHTML = mapView(frame);
    root.querySelector("[data-replay-summary]").innerHTML = exposureView(frame);
    root.querySelector("[data-replay]").setAttribute("aria-valuetext", local(frame.date) + " · " + local(frame.phase));
  },
};
