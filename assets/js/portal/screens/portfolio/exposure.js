import { person, portfolio, replay } from "../../data.js";
import { actions, banner, card, next, local, searchable, stat, stats, status, t, title } from "../../ui.js";

export default {
  route: "portfolio/exposure",
  name: title("Flood exposure", "বন্যার প্রভাব"),
  render() {
    return banner(t("24 April 2026 replay. Exposure is the sample loan balance on plots within the mapped flood area. It is used here to prioritize outreach.", "২৪ এপ্রিল ২০২৬-এর দৃশ্য। মানচিত্রের বন্যা এলাকার প্লটে যে নমুনা ঋণ বাকি, সেটিই এক্সপোজার। আগে কার সঙ্গে কথা বলা হবে তা বুঝতে এই তথ্য দেখানো হয়েছে।"), "water")
      + stats(stat(t("Loans in flood footprint", "বন্যার এলাকায় ঋণ"), replay[1].loans, "water"), stat(t("Outstanding in flood footprint", "বন্যার এলাকার বকেয়া"), local(replay[1].balance)))
      + card(t("Flood-prone plots by district", "জেলাভিত্তিক বন্যাপ্রবণ প্লট"), searchable(t("Sample risk by district", "জেলার নমুনা ঝুঁকি"),
        [t("District", "জেলা"), t("Flood-prone loans", "বন্যাপ্রবণ ঋণ"), t("Total district balance", "জেলার মোট বকেয়া"), t("Risk signal", "ঝুঁকির সংকেত")],
        portfolio.map((item) => ({ category: item.risk, cells: [local(item.district), item.exposed, local(item.balance), status(item.risk)] })),
        [["flooded", t("Flood alert", "বন্যা সতর্কতা")], ["attention", t("Review", "পর্যালোচনা")], ["normal", t("Normal", "স্বাভাবিক")]]))
      + card(t("Highlighted sample parcel", "চিহ্নিত নমুনা প্লট"),
        banner(`${person.plot} · ${local(person.location)} · ${t("Inside the illustrated footprint", "উদাহরণ বন্যার এলাকার ভেতর")}`, "water")
        + actions(next("officer/evidence", "Review the same parcel", "একই প্লট পরীক্ষা করুন")));
  },
};
