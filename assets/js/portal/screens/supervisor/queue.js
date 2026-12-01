import { person } from "../../data.js";
import { actions, card, link, local, next, p, searchable, stat, stats, status, t, title } from "../../ui.js";

export default {
  route: "supervisor/queue",
  name: title("Review queue", "পর্যালোচনার তালিকা"),
  render({ state }) {
    const stage = state.decision === "pending" && state.visit === "verified" ? "verified" : state.decision;
    return stats(stat(t("Boro applications", "বোরোর আবেদন"), "8"), stat(t("Awaiting review", "পর্যালোচনার অপেক্ষায়"), "3", "attention"))
      + card(t("Waiting for review", "পর্যালোচনার অপেক্ষায়"),
        searchable(t("Illustrative review queue", "নমুনা পর্যালোচনা তালিকা"),
          [t("Farmer", "কৃষক"), t("Upazila", "উপজেলা"), t("Amount", "পরিমাণ"), t("Status", "অবস্থা")], [
            { current: true, category: stage, cells: [link("supervisor/detail", local(person.name)), t("Baniachong", "বানিয়াচং"), local(person.amount), status(stage)] },
            { category: "pending", cells: [t("Mariam Akter", "মরিয়ম আক্তার"), t("Ajmiriganj", "আজমিরীগঞ্জ"), t("Tk 18,000", "৳১৮,০০০"), status("pending")] },
            { category: "overlap", cells: [t("Jalal Uddin", "জালাল উদ্দিন"), t("Madhabpur", "মাধবপুর"), t("Tk 24,000", "৳২৪,০০০"), status("overlap")] },
          ], [["pending", t("Pending", "অপেক্ষমাণ")], ["verified", t("Evidence complete", "প্রমাণ সম্পূর্ণ")],
            ["needs-evidence", t("More evidence", "আরও প্রমাণ")], ["overlap", t("Possible overlap", "সম্ভাব্য মিল")],
            ["approved", t("Approved", "অনুমোদিত")], ["rejected", t("Declined", "প্রত্যাখ্যাত")]])
        + p("Review the evidence trail and sample repayment schedule before opening the decision screen.", "সিদ্ধান্তের স্ক্রিনে যাওয়ার আগে প্রমাণের ইতিহাস ও নমুনা কিস্তি দেখুন।")
        + actions(next("supervisor/detail", "Review the sample application", "নমুনা আবেদন পর্যালোচনা করুন")));
  },
};
