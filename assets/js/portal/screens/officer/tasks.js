import { person } from "../../data.js";
import { actions, button, card, local, next, p, searchable, status, t, title } from "../../ui.js";

export default {
  route: "officer/tasks",
  name: title("Evidence tasks", "প্রমাণের কাজ"),
  render({ state }) {
    const stage = state.visit === "pending" ? state.evidence ? "requested" : "available" : state.visit;
    return card(t("Evidence requests", "প্রমাণের অনুরোধ"), searchable(t("Sample evidence requests", "নমুনা প্রমাণের অনুরোধ"),
      [t("Task", "কাজ"), t("Farmer and plot", "কৃষক ও প্লট"), t("Assigned to", "দায়িত্বপ্রাপ্ত"), t("Status", "অবস্থা")], [
        { current: true, category: stage, cells: [`${person.task} · ${t("Geotagged photo", "অবস্থানসহ ছবি")}`,
          `${local(person.name)} · ${person.plot}`, state.evidence ? t("Nusrat Jahan", "নুসরাত জাহান") : "—", status(stage)] },
        { category: "verified", cells: [t("EV-012 · Tenancy receipt", "EV-012 · বর্গার রসিদ"), "P-0471", t("Tanvir Hasan", "তানভীর হাসান"), status("verified")] },
      ], [["available", t("Ready for assignment", "বরাদ্দের জন্য প্রস্তুত")], ["requested", t("Photo requested", "ছবি চাওয়া হয়েছে")],
        ["verified", t("Evidence complete", "প্রমাণ সম্পূর্ণ")], ["followup", t("Follow-up", "পুনরায় যাচাই")]])
      + p("The sample photo request is assigned to the verifier workspace. Review the report there once it is recorded.", "নমুনা ছবির অনুরোধ যাচাইকারীর ওয়ার্কস্পেসে দেওয়া হয়। রিপোর্ট নথিভুক্ত হলে সেখানে দেখুন।")
      + actions(state.evidence ? next("verifier/tasks", "Open verifier assignments", "যাচাইকারীর কাজ খুলুন")
        : button(t("Assign photo request", "ছবির অনুরোধ বরাদ্দ করুন"), "dialog", "request"),
      next("officer/repayment", "Open repayment scenarios", "পরিশোধের দৃশ্যপট খুলুন")));
  },
};
