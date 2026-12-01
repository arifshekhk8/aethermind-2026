import { person } from "../../data.js";
import { banner, card, searchable, status, t, title } from "../../ui.js";

export default {
  route: "admin/audit",
  name: title("Audit logs", "অডিট লগ"),
  render({ state }) {
    const rows = [
      { category: "workflow", cells: ["30 Nov 2026 · 10:05", t("Example application viewed", "উদাহরণ আবেদন দেখা হয়েছে"), person.application, status("saved")] },
      { category: "review", cells: ["30 Nov 2026 · 10:10", t("Evidence model card flagged", "প্রমাণ মডেল কার্ড চিহ্নিত"), person.plot, status("attention")] },
    ];
    const session = t("This demo session", "এই ডেমো সেশন");
    if (state.application) rows.unshift({ category: "workflow", cells: [session, t("Sample application recorded", "নমুনা আবেদন নথিভুক্ত"), person.application, status("saved")] });
    if (state.tenancy !== "pending") rows.unshift({ category: "workflow", cells: [session, t("Sample tenancy response", "নমুনা বর্গার উত্তর"), person.application, status(state.tenancy)] });
    if (state.evidence) rows.unshift({ category: "review", cells: [session, t("Sample photo requested", "নমুনা ছবি চাওয়া হয়েছে"), person.task, status("requested")] });
    if (state.visit !== "pending") rows.unshift({ category: "review", cells: [session, t("Sample verification report", "নমুনা যাচাই রিপোর্ট"), person.task, status(state.visit)] });
    if (state.decision !== "pending") rows.unshift({ category: "review", cells: [session, t("Sample credit decision", "নমুনা ঋণ সিদ্ধান্ত"), person.application, status(state.decision)] });
    if (state.staffRole) rows.unshift({ category: "access", cells: [session, t("Sample role assignment changed", "নমুনা রোল বদলেছে"), "ST-016", status("saved")] });
    return card(t("Illustrative audit trail", "উদাহরণ অডিট নথি"),
      banner(t("Sample entries and actions recorded in this browser tab.", "নমুনা এন্ট্রি ও এই ব্রাউজার ট্যাবে নথিভুক্ত কাজ।"))
      + searchable(t("Sample audit log", "নমুনা অডিট লগ"), [t("When", "সময়"), t("Event", "ঘটনা"), t("Reference", "নম্বর"), t("Result", "ফল")], rows,
        [["workflow", t("Application", "আবেদন")], ["review", t("Review", "পর্যালোচনা")], ["access", t("Role assignment", "রোল বরাদ্দ")]]));
  },
};
