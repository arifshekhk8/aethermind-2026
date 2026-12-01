import { person } from "../../data.js";
import { actions, card, link, local, next, p, searchable, stat, stats, status, t, title } from "../../ui.js";

export default {
  route: "verifier/tasks",
  name: title("Assigned tasks", "বরাদ্দ করা কাজ"),
  heading: title("Field verifier assignments", "মাঠ যাচাইকারীর কাজ"),
  render({ state }) {
    const stage = state.visit === "pending" ? state.evidence ? "requested" : "available" : state.visit;
    return stats(stat(t("Verifier", "যাচাইকারী"), t("Nusrat Jahan", "নুসরাত জাহান")), stat(t("Plot visit due", "প্লট পরিদর্শনের তারিখ"), t("12 Dec 2026", "১২ ডিসেম্বর ২০২৬"), "attention"))
      + card(t("My assignments", "আমার কাজ"), searchable(t("Sample field assignments", "নমুনা মাঠের কাজ"),
        [t("Reference", "নম্বর"), t("Plot and applicant", "প্লট ও আবেদনকারী"), t("Area", "এলাকা"), t("Status", "অবস্থা")], [
          { current: true, category: stage, cells: [link("verifier/report", person.task), `${person.plot} · ${local(person.name)}`, t("Baniachong", "বানিয়াচং"), status(stage)] },
          { category: "verified", cells: ["EV-009", t("P-0430 · Hosne Ara", "P-0430 · হোসনে আরা"), t("Ajmiriganj", "আজমিরীগঞ্জ"), status("verified")] },
        ], [["requested", t("Requested", "চাওয়া হয়েছে")], ["verified", t("Complete", "সম্পূর্ণ")], ["followup", t("Follow-up", "পুনরায় যাচাই")]])
        + p("Verify the marked field against the assigned photo request.", "বরাদ্দ করা ছবির অনুরোধ অনুযায়ী চিহ্নিত মাঠ যাচাই করুন।")
        + actions(next("verifier/report", "Open verification report", "যাচাই রিপোর্ট খুলুন")));
  },
};
