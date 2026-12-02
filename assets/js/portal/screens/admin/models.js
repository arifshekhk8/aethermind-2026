import { person } from "../../data.js";
import { actions, bars, card, grid, next, p, status, t, table, title } from "../../ui.js";

export default {
  route: "admin/models",
  name: title("AI model monitoring", "AI মডেল পর্যবেক্ষণ"),
  render() {
    const details = card(t("Evidence model cards", "প্রমাণ মডেল কার্ড"),
        p("Model versions and measurements on this screen are illustrative.", "এখানে মডেলের সংস্করণ ও পরিমাপ নমুনা হিসেবে দেখানো হয়েছে।")
        + table(t("Illustrative model status", "নমুনা মডেলের অবস্থা"), [t("Purpose", "উদ্দেশ্য"), t("Example version", "উদাহরণ সংস্করণ"), t("Review", "পর্যালোচনা")], [
          { cells: [t("Boro/Aman season detection", "বোরো ও আমন মৌসুম শনাক্তকরণ"), "demo-0.1", status("attention")] },
          { cells: [t("Flood evidence flag", "বন্যা প্রমাণের সংকেত"), "demo-0.1", status("normal")] },
        ]), "ops-register");
    const coverage = card(t("Evidence coverage", "প্রমাণের আওতা"),
        bars(t("Usable evidence by sample plot size", "প্লটের আয়তন অনুযায়ী ব্যবহারযোগ্য প্রমাণ"), [
          [t("Under 0.25 ha", "০.২৫ হেক্টরের কম"), 62, "62%"], [t("0.25–0.5 ha", "০.২৫–০.৫ হেক্টর"), 78, "78%"], [t("Over 0.5 ha", "০.৫ হেক্টরের বেশি"), 89, "89%"],
        ], t("Share of sample plots with usable evidence on a 0–100% scale", "ব্যবহারযোগ্য প্রমাণ পাওয়া প্লটের হার, ০–১০০% স্কেলে")));
    const flagged = card(t("Flagged sample", "চিহ্নিত নমুনা"),
        `<div class="ops-record"><strong>${person.plot} · ${t("Habiganj", "হবিগঞ্জ")}</strong>${status("attention")}</div>`
        + p("Signals from the neighbouring field overlap at the marked boundary. Review the field photo before treating that part of the reading as confirmed.", "চিহ্নিত সীমানায় পাশের জমির সংকেত মিশেছে। ওই অংশের পাঠ নিশ্চিত করার আগে মাঠের ছবি দেখুন।")
        + actions(next("officer/evidence", "Open plot evidence", "প্লটের প্রমাণ খুলুন")), "ops-priority");
    return grid(`<div class="ops-stack">${details}${coverage}</div>`, flagged, true);
  },
};
