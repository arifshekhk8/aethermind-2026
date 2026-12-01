import { replay } from "../../data.js";
import { actions, banner, card, facts, figure, grid, local, next, portfolioMapKey, stat, stats, t, title } from "../../ui.js";

const mapView = (frame) => figure(frame.map, local(frame.date) + " · " + local(frame.phase), "portfolio");
const exposureView = (frame) =>
  stats(stat(t("Loans in the mapped area", "মানচিত্রের এলাকার ঋণ"), frame.loans, "water"),
    stat(t("Outstanding balance in the area", "এলাকার বকেয়া ঋণ"), local(frame.balance)))
  + facts([[t("Sample greenness", "নমুনা সবুজত্ব"), frame.ndvi],
    [t("Sample radar", "নমুনা রাডার"), frame.radar]]);

export default {
  route: "portfolio/floods",
  name: title("Flood alerts and replay", "বন্যা সতর্কতা ও সময়রেখা"),
  render({ replayIndex }) {
    const frame = replay[replayIndex];
    return grid(card(t("April 2026 flash flood", "এপ্রিল ২০২৬-এর আকস্মিক বন্যা"),
      `<div data-replay-frame>${mapView(frame)}</div>`
      + portfolioMapKey()
      + `<label class="replay-control"><strong>${t("Replay date", "সময়রেখার তারিখ")}</strong><input type="range" min="0" max="2" step="1" value="${replayIndex}" data-replay aria-valuetext="${local(frame.date)}"></label>
        <div class="replay-stops" role="group" aria-label="${t("Replay dates", "সময়রেখার তারিখ")}">
          ${replay.map((item, index) => `<button class="button utility" type="button" data-replay-stop="${index}" aria-pressed="${replayIndex === index}">${local(item.date)}</button>`).join("")}
        </div>`),
    card(t("Exposure on this date", "এই তারিখে বন্যার প্রভাব"),
      `<div data-replay-summary>${exposureView(frame)}</div>`
      + banner(t("Exposure means the outstanding balance inside the illustrative flood area. Loss would require a separate assessment.", "উদাহরণ বন্যার এলাকার বকেয়াই এখানে এক্সপোজার। ক্ষতি জানতে আলাদা মূল্যায়ন দরকার।"), "water")
      + actions(next("portfolio/exposure", "Open peak exposure details", "সর্বোচ্চ প্রভাবের বিবরণ খুলুন"))), true);
  },
  updateReplay(root, index) {
    const frame = replay[index];
    root.querySelector("[data-replay-frame]").innerHTML = mapView(frame);
    root.querySelector("[data-replay-summary]").innerHTML = exposureView(frame);
    root.querySelector("[data-replay]").setAttribute("aria-valuetext", local(frame.date) + " · " + local(frame.phase));
    for (const stop of root.querySelectorAll("[data-replay-stop]")) {
      stop.setAttribute("aria-pressed", String(Number(stop.dataset.replayStop) === index));
    }
  },
};
