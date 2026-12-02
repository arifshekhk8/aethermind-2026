import { person, photoTask, taskStatus } from "../../data.js";
import { actions, card, check, facts, grid, local, next, p, select, status, submit, t, title } from "../../ui.js";

export default {
  route: "verifier/report",
  name: title("Verification report", "যাচাই রিপোর্ট"),
  render({ state }) {
    return grid(card(t("Field visit record", "মাঠ পরিদর্শনের নথি"), facts([
      [t("Assignment", "কাজ"), person.task], [t("Plot", "প্লট"), person.plot],
      [t("Farmer", "কৃষক"), local(person.name)], [t("Location", "অবস্থান"), local(person.location)],
      [t("Due before planting", "রোপণের আগে শেষ তারিখ"), local(photoTask.due)], [t("Status", "অবস্থা"), status(taskStatus(state))],
    ]) + p("Frame the field edge so the loan officer can distinguish the two parcels.", "মাঠের সীমানা এমনভাবে দেখান যাতে ঋণ কর্মকর্তা দুই প্লট আলাদা করতে পারেন।")
      + (state.visit === "verified" ? actions(next("officer/repayment", "Continue to repayment", "পরিশোধের দৃশ্যপটে যান")) : "")),
    card(t("Verification and photo", "যাচাই ও ছবি"),
      p(state.evidence
        ? "Choose what you saw at the field boundary and attach the sample image."
        : "Open the evidence request to assign this sample visit before recording a report.",
      state.evidence
        ? "মাঠের সীমানায় কী দেখেছেন তা বাছুন এবং নমুনা ছবি যুক্ত করুন।"
        : "রিপোর্ট লেখার আগে প্রমাণের অনুরোধ খুলে নমুনা পরিদর্শনের দায়িত্ব দিন।")
      + `<div class="sample-attachment"><img src="./assets/maps/plot-growth.webp" width="648" height="468" alt="${t("Sample plot reference image", "নমুনা প্লটের ছবি")}"><p>${local(person.name)} · ${person.plot} · ${t("AI-assisted illustration of the proposed visit location", "প্রস্তাবিত পরিদর্শন স্থানের AI-সহায়তায় আঁকা নমুনা")}</p></div>`
      + (state.evidence ? `<form data-form="verification">${select(t("Observed result", "পর্যবেক্ষণের ফল"), "result", [
        ["verified", t("Cultivation visible at marked boundary", "চিহ্নিত সীমানায় চাষ দেখা যায়")],
        ["followup", t("Boundary unclear; request another visit", "সীমানা অস্পষ্ট; আরেকটি পরিদর্শন চান")],
      ], state.visit)}${check(t("Attach the sample image to the report.", "নমুনা ছবিটি রিপোর্টে যুক্ত করুন।"), "attachment", false, "required")}
        ${actions(submit("Record sample report", "নমুনা রিপোর্ট নথিভুক্ত করুন"))}</form>`
        : actions(next("officer/tasks", "Open evidence request first", "আগে প্রমাণের অনুরোধ খুলুন")))));
  },
};
