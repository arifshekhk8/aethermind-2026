import { decisionReasons, person } from "../../data.js";
import { actions, banner, button, card, facts, local, next, status, t, title } from "../../ui.js";

export default {
  route: "supervisor/decision",
  name: title("Credit decision", "ঋণ সিদ্ধান্ত"),
  render({ state }) {
    const stage = state.decision;
    return card(`${person.application} · ${local(person.name)}`, banner(t("Simulated decision. The lender makes any real credit decision.", "সিমুলেটেড সিদ্ধান্ত। বাস্তব ঋণের সিদ্ধান্ত ঋণদাতার।"))
      + facts([
        [t("Requested", "চাওয়া ঋণ"), local(person.amount)],
        [t("Tenancy", "বর্গা"), status(state.tenancy)],
        [t("Field verification", "মাঠ যাচাই"), status(state.visit)],
        [t("Decision", "সিদ্ধান্ত"), status(stage)],
      ]) + (state.decisionReason ? `<p>${t("Recorded reason", "নথিভুক্ত কারণ")} · ${local(decisionReasons[state.decisionReason])}</p>` : "")
      + actions(button(t("Approve demo application", "ডেমো আবেদন অনুমোদন করুন"), "dialog", "approved"),
        button(t("Decline demo application", "ডেমো আবেদন প্রত্যাখ্যান করুন"), "dialog", "rejected", "button--danger"),
        button(t("Request more evidence", "আরও প্রমাণ চান"), "dialog", "needs-evidence", "button--secondary"))
      + actions(next("supervisor/detail", "Back to application", "আবেদনে ফিরুন"),
        stage === "needs-evidence" ? next("officer/tasks", "Open follow-up task", "আবার যাচাইয়ের কাজ খুলুন") : "")
      + (["approved", "rejected"].includes(stage) ? actions(next("portfolio/overview", "Continue to portfolio monitoring", "ঋণ পোর্টফোলিও পর্যবেক্ষণে যান"),
        next("farmer/status", "View farmer status", "কৃষকের অবস্থা দেখুন")) : ""));
  },
};
