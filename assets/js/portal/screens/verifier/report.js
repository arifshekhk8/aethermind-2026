import { person } from "../../data.js";
import { actions, banner, card, check, grid, local, next, p, plotFacts, select, status, submit, t, title } from "../../ui.js";

export default {
  route: "verifier/report",
  name: title("Verification report", "যাচাই রিপোর্ট"),
  render({ state }) {
    return grid(card(t("Field visit record", "মাঠ পরিদর্শনের নথি"), plotFacts() + status(state.visit)
      + p(`Sample assignment ${person.task}. Photograph the field boundary to identify the cultivated plot.`,
        `নমুনা কাজ ${person.task}। চাষ করা প্লট শনাক্ত করতে মাঠের সীমানার ছবি দেখুন।`)
      + (state.visit !== "pending" ? actions(next("officer/repayment", "Continue to repayment", "পরিশোধের দৃশ্যপটে যান")) : "")),
    card(t("Verification and photo", "যাচাই ও ছবি"),
      banner(t("Use the included sample image. The demo stores only the selected report state for this tab.", "দেওয়া নমুনা ছবি ব্যবহার করুন। ডেমো এই ট্যাবে শুধু বাছাই করা রিপোর্টের অবস্থা রাখে।"))
      + `<div class="sample-attachment"><img src="./assets/maps/plot-growth.webp" width="648" height="468" alt="${t("Sample plot reference image", "নমুনা প্লটের ছবি")}"><p>${local(person.name)} · ${person.plot} · ${t("AI-assisted illustration of the proposed visit location", "প্রস্তাবিত পরিদর্শন স্থানের AI-সহায়তায় আঁকা নমুনা")}</p></div>`
      + (state.evidence ? `<form data-form="verification">${select(t("Observed result", "পর্যবেক্ষণের ফল"), "result", [
        ["verified", t("Cultivation visible at marked boundary", "চিহ্নিত সীমানায় চাষ দেখা যায়")],
        ["followup", t("Boundary unclear; request another visit", "সীমানা অস্পষ্ট; আরেকটি পরিদর্শন চান")],
      ], state.visit)}${check(t("Attach the sample image to the report.", "নমুনা ছবিটি রিপোর্টে যুক্ত করুন।"), "attachment", false, "required")}
        ${actions(submit("Record sample report", "নমুনা রিপোর্ট নথিভুক্ত করুন"))}</form>`
        : actions(next("officer/tasks", "Open evidence request first", "আগে প্রমাণের অনুরোধ খুলুন")))));
  },
};
