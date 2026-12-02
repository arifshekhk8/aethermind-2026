import { person } from "../../data.js";
import { facts, numberText, searchable, status, t, title } from "../../ui.js";

export default {
  route: "admin/audit",
  name: title("Audit logs", "অডিট লগ"),
  render({ state }) {
    const labels = {
      application: ["workflow", t("Loan officer", "ঋণ কর্মকর্তা"), t("Application recorded", "আবেদন নথিভুক্ত"), person.application],
      tenancy: ["workflow", t("Landowner", "জমির মালিক"), t("Tenancy response recorded", "বর্গার উত্তর নথিভুক্ত"), person.application],
      photo: ["review", t("Loan officer", "ঋণ কর্মকর্তা"), t("Photo requested", "ছবি চাওয়া হয়েছে"), person.task],
      report: ["review", t("Field verifier", "মাঠ যাচাইকারী"), t("Report recorded", "রিপোর্ট নথিভুক্ত"), person.task],
      decision: ["review", t("Supervisor", "সুপারভাইজার"), t("Review outcome recorded", "পর্যালোচনার ফল নথিভুক্ত"), person.application],
      staff: ["access", t("Admin", "অ্যাডমিন"), t("Sample role changed", "নমুনা ভূমিকা বদলেছে"), "ST-016"],
    };
    const rows = [
      ...state.activity.map(({ kind, result, restored }, index) => {
        const [category, actor, summary, reference] = labels[kind];
        const when = restored ? t("Earlier demo state", "আগের ডেমোর অবস্থা") : t("This tab", "এই ট্যাব") + " · " + numberText(index + 1);
        return { category, cells: [when, actor, summary, reference, status(result)] };
      }).reverse(),
      { category: "review", cells: [t("30 Nov 2026 · 10:10", "৩০ নভেম্বর ২০২৬ · ১০:১০"), t("Admin", "অ্যাডমিন"), t("Evidence model card flagged", "প্রমাণ মডেল কার্ড চিহ্নিত"), person.plot, status("attention")] },
      { category: "workflow", cells: [t("30 Nov 2026 · 10:05", "৩০ নভেম্বর ২০২৬ · ১০:০৫"), t("Loan officer", "ঋণ কর্মকর্তা"), t("Example application viewed", "নমুনা আবেদন দেখা হয়েছে"), person.application, status("saved")] },
    ];
    return `<section class="card portal-card ops-register audit-register">
      <header><h2>${t("Illustrative audit trail", "নমুনা অডিট নথি")}</h2>
        ${facts([[t("Sample application", "নমুনা আবেদন"), person.application],
          [t("Demo actions recorded", "নথিভুক্ত ডেমো কাজ"), state.activity.length]])}
      </header>
      ${searchable(t("Sample audit log", "নমুনা অডিট লগ"), [t("When", "সময়"), t("Actor", "কে"), t("Event", "ঘটনা"), t("Reference", "রেফারেন্স"), t("Result", "ফল")], rows,
        [["workflow", t("Application", "আবেদন")], ["review", t("Review", "পর্যালোচনা")], ["access", t("Role assignment", "ভূমিকা বরাদ্দ")]],
        t("Event type", "ঘটনার ধরন"))}</section>`;
  },
};
