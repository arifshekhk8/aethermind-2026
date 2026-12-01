import { person } from "../../data.js";
import { banner, card, searchable, status, t, title } from "../../ui.js";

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
      staff: ["access", t("Admin", "অ্যাডমিন"), t("Sample role changed", "নমুনা রোল বদলেছে"), "ST-016"],
    };
    const rows = [
      ...state.activity.map(({ kind, result, restored }, index) => {
        const [category, actor, summary, reference] = labels[kind];
        const when = restored ? t("Earlier demo state", "আগের ডেমোর অবস্থা") : t("This tab", "এই ট্যাব") + " · " + (index + 1);
        return { category, cells: [when, actor, summary, reference, status(result)] };
      }).reverse(),
      { category: "review", cells: ["30 Nov 2026 · 10:10", t("Admin", "অ্যাডমিন"), t("Evidence model card flagged", "প্রমাণ মডেল কার্ড চিহ্নিত"), person.plot, status("attention")] },
      { category: "workflow", cells: ["30 Nov 2026 · 10:05", t("Loan officer", "ঋণ কর্মকর্তা"), t("Example application viewed", "উদাহরণ আবেদন দেখা হয়েছে"), person.application, status("saved")] },
    ];
    return card(t("Illustrative audit trail", "উদাহরণ অডিট নথি"),
      banner(t("This view shows example entries and the sequence of demo actions taken in this tab.", "এখানে উদাহরণ এন্ট্রি ও এই ট্যাবের ডেমো কাজের ক্রম দেখা যায়।"), "neutral")
      + searchable(t("Sample audit log", "নমুনা অডিট লগ"), [t("When", "সময়"), t("Actor", "কে"), t("Event", "ঘটনা"), t("Reference", "নম্বর"), t("Result", "ফল")], rows,
        [["workflow", t("Application", "আবেদন")], ["review", t("Review", "পর্যালোচনা")], ["access", t("Role assignment", "রোল বরাদ্দ")]]));
  },
};
