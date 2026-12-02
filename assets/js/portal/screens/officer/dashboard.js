import { person, photoTask, taskStatus } from "../../data.js";
import { actions, card, grid, link, local, next, searchable, stat, stats, status, t, title } from "../../ui.js";

export default {
  route: "officer/dashboard",
  name: title("Applications", "আবেদনসমূহ"),
  heading: title("Loan officer dashboard", "ঋণ কর্মকর্তার ড্যাশবোর্ড"),
  render({ state }) {
    const stage = taskStatus(state);
    return stats(stat(t("Applications", "আবেদন"), "24"), stat(t("Evidence to review", "প্রমাণ পর্যালোচনা"), "6", "attention"),
      stat(t("Ready for supervisor", "সুপারভাইজারের জন্য প্রস্তুত"), "8", "ok"))
      + grid(
        card(t("Boro 2027 applications", "বোরো ২০২৭-এর আবেদন"), searchable(t("Illustrative applications", "উদাহরণ আবেদন"),
          [t("Farmer", "কৃষক"), t("Plot", "প্লট"), t("Requested", "চাওয়া ঋণ"), t("Status", "অবস্থা")], [
            { current: true, category: stage, cells: [link("officer/evidence", local(person.name)), person.plot, local(person.amount), status(stage)] },
            { category: "verified", cells: [t("Mariam Akter", "মরিয়ম আক্তার"), "P-0471", t("Tk 18,000", "৳১৮,০০০"), status("verified")] },
            { category: "overlap", cells: [t("Jalal Uddin", "জালাল উদ্দিন"), "P-0492", t("Tk 24,000", "৳২৪,০০০"), status("overlap")] },
          ], [["available", t("Ready for assignment", "বরাদ্দের জন্য প্রস্তুত")], ["verified", t("Complete", "সম্পূর্ণ")],
            ["requested", t("Requested", "চাওয়া হয়েছে")], ["followup", t("Follow-up", "পুনরায় যাচাই")], ["overlap", t("Possible overlap", "সম্ভাব্য মিল")]])
          + actions(next("officer/application", "New application", "নতুন আবেদন"))),
        card(t("Tasks by deadline", "সময়সীমা অনুযায়ী কাজ"),
          `<ul class="record-list">
            <li><strong>${link("officer/tasks", t("Boundary photo", "সীমানার ছবি"))}</strong>
              <span>${person.task} · ${person.plot} · ${t("Before planting", "রোপণের আগে")} · ${local(photoTask.due)}</span><br>${status(stage)}</li>
            <li><strong>${link("landowner/confirm", t("Check tenancy confirmation", "বর্গার নিশ্চিতকরণ দেখুন"))}</strong>
              <span>${local(person.owner)} · ${person.application}</span><br>${status(state.tenancy)}</li>
          </ul>`
          + actions(next("officer/tasks", "Open evidence tasks", "প্রমাণের কাজ দেখুন", true)), "task-focus"), true);
  },
};
