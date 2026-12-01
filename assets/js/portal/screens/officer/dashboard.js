import { person } from "../../data.js";
import { actions, card, grid, link, local, next, p, searchable, stat, stats, status, t, title } from "../../ui.js";

export default {
  route: "officer/dashboard",
  name: title("Applications", "আবেদনসমূহ"),
  heading: title("Loan officer dashboard", "ঋণ কর্মকর্তার ড্যাশবোর্ড"),
  render({ state }) {
    const stage = state.visit === "verified" ? "verified" : state.evidence ? "requested" : "pending";
    return stats(stat(t("Applications", "আবেদন"), "24"), stat(t("Evidence to review", "প্রমাণ পর্যালোচনা"), "6", "attention"),
      stat(t("Ready for supervisor", "সুপারভাইজারের জন্য প্রস্তুত"), "8", "ok"))
      + grid(
        card(t("Boro 2027 applications", "বোরো ২০২৭-এর আবেদন"), searchable(t("Illustrative applications", "উদাহরণ আবেদন"),
          [t("Farmer", "কৃষক"), t("Plot", "প্লট"), t("Requested", "চাওয়া ঋণ"), t("Status", "অবস্থা")], [
            { current: true, category: stage, cells: [link("officer/evidence", local(person.name)), person.plot, local(person.amount), status(stage)] },
            { category: "verified", cells: [t("Mariam Akter", "মরিয়ম আক্তার"), "P-0471", t("Tk 18,000", "৳১৮,০০০"), status("verified")] },
            { category: "pending", cells: [t("Jalal Uddin", "জালাল উদ্দিন"), "P-0492", t("Tk 24,000", "৳২৪,০০০"), status("pending")] },
          ], [["pending", t("Pending", "অপেক্ষমাণ")], ["verified", t("Complete", "সম্পূর্ণ")], ["requested", t("Requested", "চাওয়া হয়েছে")]])
          + actions(next("officer/application", "New application", "নতুন আবেদন"))),
        card(t("Tasks by deadline", "সময়সীমা অনুযায়ী কাজ"),
          `<ul class="record-list"><li><strong>${t("Geotagged field photo", "অবস্থানসহ মাঠের ছবি")}</strong>${local(person.name)} · ${person.plot} · ${t("12 days left", "১২ দিন বাকি")}</li><li><strong>${t("Confirm tenancy", "বর্গা নিশ্চিত করুন")}</strong>${local(person.owner)} · ${t("16 days left", "১৬ দিন বাকি")}</li></ul>`
          + p("The sample task stays linked to the same application across staff workspaces.", "একই নমুনা কাজ সব স্টাফের কাছে একই আবেদনের সঙ্গে যুক্ত।")
          + actions(next("officer/tasks", "Open evidence tasks", "প্রমাণের কাজ দেখুন"))));
  },
};
