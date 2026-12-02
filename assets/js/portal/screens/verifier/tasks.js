import { person, photoTask, taskStatus } from "../../data.js";
import { actions, card, facts, link, local, next, p, searchable, status, t, title } from "../../ui.js";

export default {
  route: "verifier/tasks",
  name: title("Assigned tasks", "বরাদ্দ করা কাজ"),
  heading: title("Field verifier assignments", "মাঠ যাচাইকারীর কাজ"),
  render({ state }) {
    const stage = taskStatus(state);
    const visit = card(t("Priority field visit", "অগ্রাধিকার মাঠ পরিদর্শন"),
      facts([[t("Assignment", "কাজ"), person.task + " · " + person.plot], [t("Verifier", "যাচাইকারী"), local(photoTask.assignee)],
        [t("Before planting", "রোপণের আগে"), local(photoTask.due)], [t("Status", "অবস্থা"), status(stage)]])
      + p("At the marked edge, check whether the crop belongs to this field or the parcel next to it.", "চিহ্নিত সীমানায় দেখুন ফসলটি এই মাঠের নাকি পাশের জমির।")
      + actions(next("verifier/report", "Open verification report", "যাচাই রিপোর্ট খুলুন")), "task-focus");
    const assignments = card(t("My assignments", "আমার কাজ"), searchable(t("Sample field assignments", "নমুনা মাঠের কাজ"),
        [t("Reference", "নম্বর"), t("Plot and applicant", "প্লট ও আবেদনকারী"), t("Area", "এলাকা"), t("Status", "অবস্থা")], [
          { current: true, category: stage, cells: [link("verifier/report", person.task), `${person.plot} · ${local(person.name)}`, t("Baniachong", "বানিয়াচং"), status(stage)] },
          { category: "verified", cells: ["EV-009", t("P-0430 · Hosne Ara", "P-0430 · হোসনে আরা"), t("Ajmiriganj", "আজমিরীগঞ্জ"), status("verified")] },
        ], [["available", t("Ready", "প্রস্তুত")], ["requested", t("Requested", "চাওয়া হয়েছে")], ["verified", t("Complete", "সম্পূর্ণ")],
          ["followup", t("Follow-up", "পুনরায় যাচাই")]]));
    return `<div class="field-desk">${visit}${assignments}</div>`;
  },
};
